import type { ReadingTest } from "../types";

/** Academic Reading Test 54. Original passages written for Aenglish. */
export const R54: ReadingTest = {
  "id": "reading-54",
  "skill": "reading",
  "title": "Academic Reading Test 54",
  "topics": [
    "The history of the passport",
    "How limestone caves form",
    "Should students take a gap year?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "Permission to Pass: A Short History of the Passport",
      "subtitle": "How a royal letter of request became a booklet with a computer chip.",
      "paragraphs": [
        {
          "label": "A",
          "text": "The small booklet that most international travellers carry today is a surprisingly recent invention, but the idea behind it is very old. One of the earliest written references to a travel document appears in the Hebrew Bible, in the Book of Nehemiah. Around 450 BC, Nehemiah, an official serving the king of Persia, asked for permission to travel to Judea and requested letters addressed to the governors of the lands beyond the River Euphrates, asking them to let him pass safely. The king agreed. Documents of this kind were not proof of identity in the modern sense. They were requests from one powerful person to another, and their value depended entirely on the authority of whoever had signed them."
        },
        {
          "label": "B",
          "text": "Similar letters were used throughout the Middle Ages. In England, an Act of Parliament passed in 1414, during the reign of Henry V, set out rules for issuing 'safe conducts' to travellers, and for this reason some historians describe it as the first passport law. Safe conducts were given to foreigners as well as to the king's own subjects, and they were often written in Latin so that officials in different countries could read them. The origin of the word 'passport' itself is less certain. It is generally agreed to come from French, but scholars disagree about whether it first referred to permission to pass through a sea port or through the gate of a walled town."
        },
        {
          "label": "C",
          "text": "For several centuries, travel documents remained a matter for individual rulers, and their use rose and fell with political conditions. Then, in the nineteenth century, the railway changed everything. Trains carried far more people, far more quickly, than horse-drawn coaches had ever done, and officials at borders simply could not inspect every passenger without causing long delays. At the same time, governments that wanted to encourage trade saw little reason to slow travellers down. France abolished its passport requirement in 1861, and by the early twentieth century a traveller could cross most of Europe without one. A British visitor to Italy or Germany in 1910 might carry a passport as a precaution, but would rarely be asked to show it."
        },
        {
          "label": "D",
          "text": "The First World War brought this period of free movement to a sudden end. Fearing spies, governments across Europe reintroduced strict controls, and many of them never removed them. Britain issued its first modern passport in 1915. It consisted of a single sheet of paper folded into eight and kept in a cardboard cover, and it was valid for two years. For the first time, it included a photograph of the holder, together with a written description of the holder's face, noting the shape of the forehead, nose and chin. Many travellers disliked the new system. Some complained that being described in this way made them feel like criminals, and others objected to having to supply an official photograph at all."
        },
        {
          "label": "E",
          "text": "After the war, the newly formed League of Nations tried to bring some order to the great variety of documents in use. In 1920 it held a conference in Paris at which delegates agreed on guidelines for a standard passport: a booklet of thirty-two pages, of a fixed size, printed in at least two languages, one of which should be French, then the main language of diplomacy. Two years later, the League introduced a special identity certificate for refugees who had lost their nationality after the Russian Revolution. Known as the Nansen passport, after the Norwegian explorer who proposed it, the document was eventually recognised by more than fifty governments and allowed hundreds of thousands of stateless people to travel and find work."
        },
        {
          "label": "F",
          "text": "The next major change came with computers. From 1980, the International Civil Aviation Organization published standards for passports that could be read by machine. These added two lines of letters, numbers and symbols at the bottom of the photograph page, allowing border officers to check a passenger's details in seconds rather than typing them in by hand. In 1998 Malaysia became the first country to issue a passport containing an electronic chip, which stores the holder's details and a digital copy of the photograph. Within a decade, many other countries had followed, encouraged by new security rules introduced after 2001, and today most passports issued around the world contain such a chip."
        },
        {
          "label": "G",
          "text": "Some experts believe that the paper passport may itself soon disappear. Several countries have tested digital travel documents stored on mobile phones, and some airports already use cameras that compare each traveller's face with the image held on the passport chip. Others are more cautious, pointing out that a paper document still works when computer systems fail, and that many travellers are uneasy about governments holding ever more personal data. Whatever happens, the basic purpose of the document has changed remarkably little since Nehemiah's day: it is still a request, made by one authority to another, to let the bearer pass."
        }
      ],
      "sections": [
        {
          "instruction": "Reading Passage 1 has seven paragraphs, A–G. Which paragraph contains the following information?",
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
                "n": 1,
                "text": "a document created for people who no longer belonged to any country",
                "answer": "E",
                "why": "Paragraph E describes the Nansen passport, made for refugees who had lost their nationality after the Russian Revolution.",
                "quote": "a special identity certificate for refugees who had lost their nationality after the Russian Revolution",
                "para": "\"no longer belonged to any country\" = \"had lost their nationality\" and \"stateless people\"",
                "trap": "Paragraph B also mentions documents for foreigners, but foreigners still have a nationality of their own.",
                "tip": "Matching information questions rarely use the passage's words; turn each phrase into a simpler idea before you scan."
              },
              {
                "n": 2,
                "text": "an explanation of why checking every traveller became impractical",
                "answer": "C",
                "why": "Paragraph C says trains carried so many people so quickly that border officials could not inspect every passenger.",
                "quote": "officials at borders simply could not inspect every passenger without causing long delays",
                "para": "\"impractical\" = \"could not inspect every passenger without causing long delays\"",
                "trap": "Paragraph F is about checks becoming faster, not about checks becoming impossible.",
                "tip": "\"An explanation of why\" means the paragraph must give a cause, not just describe a change."
              },
              {
                "n": 3,
                "text": "an example of how people reacted negatively to a new type of document",
                "answer": "D",
                "why": "Paragraph D says many travellers disliked the 1915 passport and felt like criminals because of the way they were described.",
                "quote": "Many travellers disliked the new system.",
                "para": "\"reacted negatively\" = \"disliked\" and \"complained\"",
                "trap": "Paragraph G mentions travellers who are \"uneasy\", but that is about a possible future change, not a reaction to a new document.",
                "tip": "Look for feeling words such as disliked, complained or objected when a question asks about reactions."
              },
              {
                "n": 4,
                "text": "a reference to experts disagreeing about where a word came from",
                "answer": "B",
                "why": "Paragraph B says scholars disagree about whether 'passport' first referred to a sea port or a town gate.",
                "quote": "scholars disagree about whether it first referred to permission to pass through a sea port or through the gate of a walled town",
                "para": "\"experts disagreeing\" = \"scholars disagree\"; \"where a word came from\" = \"The origin of the word\"",
                "trap": "Paragraph G also mentions experts with different opinions, but they disagree about the future, not about a word.",
                "tip": "When two paragraphs share a key word (experts), check what the disagreement is actually about."
              },
              {
                "n": 5,
                "text": "a description of a development that saved officials time",
                "answer": "F",
                "why": "Paragraph F explains that machine-readable lines let officers check details in seconds instead of typing them by hand.",
                "quote": "allowing border officers to check a passenger's details in seconds rather than typing them in by hand",
                "para": "\"saved officials time\" = \"in seconds rather than typing them in by hand\"",
                "trap": "Paragraph C talks about long delays at borders, but there the delays were avoided by stopping checks, not by a new development.",
                "tip": "Watch for questions that sound alike; decide which paragraph matches every part of the description."
              }
            ]
          }
        },
        {
          "instruction": "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          "group": {
            "kind": "tfng",
            "items": [
              {
                "n": 6,
                "text": "The letters that Nehemiah carried proved who he was in the same way that a modern passport does.",
                "answer": "FALSE",
                "why": "The passage says documents of this kind were not proof of identity in the modern sense; they were requests.",
                "quote": "Documents of this kind were not proof of identity in the modern sense.",
                "para": "\"proved who he was in the same way\" contradicts \"not proof of identity in the modern sense\"",
                "trap": "The letters were early travel documents, so it is tempting to think they worked like passports.",
                "tip": "A clear negative in the passage (not, never) against a positive statement usually gives FALSE."
              },
              {
                "n": 7,
                "text": "Safe conducts were often written in a language that officials in other countries could understand.",
                "answer": "TRUE",
                "why": "Safe conducts were often written in Latin so that officials in different countries could read them.",
                "quote": "they were often written in Latin so that officials in different countries could read them",
                "para": "\"a language that officials in other countries could understand\" = \"Latin so that officials in different countries could read them\"",
                "trap": "The statement does not name Latin, but it describes exactly what Latin did, so it still agrees.",
                "tip": "A statement can be TRUE even when it describes a detail in general words instead of naming it."
              },
              {
                "n": 8,
                "text": "France abolished its passport requirement mainly to attract foreign tourists.",
                "answer": "NOT GIVEN",
                "why": "The passage gives the date France abolished the requirement but never states France's reason or mentions tourism.",
                "para": "The date 1861 is given; a reason linked to tourists is not.",
                "trap": "The paragraph says some governments wanted to encourage trade, which may make you assume a similar reason for France.",
                "tip": "If the passage gives only the date of an event, do not invent a reason for it."
              },
              {
                "n": 9,
                "text": "The 1920 conference recommended that passports should be printed in only one language.",
                "answer": "FALSE",
                "why": "The guidelines said passports should be printed in at least two languages, one of them French.",
                "quote": "printed in at least two languages, one of which should be French",
                "para": "\"only one language\" contradicts \"at least two languages\"",
                "trap": "French is singled out as the main language of diplomacy, which may suggest that one language was enough.",
                "tip": "Check numbers and limiting words like only and at least; they often decide the answer."
              }
            ]
          }
        },
        {
          "instruction": "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD AND/OR A NUMBER",
            "title": "Changes to the passport in the twentieth century",
            "lines": [
              "## The first modern British passport (1915)",
              "- a single sheet of paper folded into {10}, with a cardboard cover",
              "- could be used for {11} years",
              "- included a photograph and a written description of the holder's {12}",
              "## Later developments",
              "- from 1980: standards for passports that could be read by machine",
              "- 1998: {13} issued the first passport containing an electronic chip"
            ],
            "answers": {
              "10": {
                "a": [
                  "eight",
                  "8"
                ],
                "why": "The 1915 passport was one sheet of paper folded into eight and kept in a cardboard cover.",
                "quote": "a single sheet of paper folded into eight and kept in a cardboard cover",
                "para": "\"with a cardboard cover\" = \"kept in a cardboard cover\"",
                "trap": "Other numbers are close by, such as 1915 and two years; only eight describes the folding.",
                "tip": "Read the words around the gap in the notes and find the same words in the passage before you choose a number."
              },
              "11": {
                "a": [
                  "two",
                  "2"
                ],
                "why": "The passport was valid for two years.",
                "quote": "it was valid for two years",
                "para": "\"could be used for\" = \"was valid for\"",
                "trap": "Thirty-two appears later, but it is the number of pages in the 1920 booklet, not a period of time.",
                "tip": "\"Valid for\" is a common way of saying how long a document can be used."
              },
              "12": {
                "a": [
                  "face"
                ],
                "why": "Besides the photograph, the passport gave a written description of the holder's face.",
                "quote": "a written description of the holder's face",
                "para": "\"a written description of the holder's\" is copied from the passage; the gap needs the noun after it",
                "trap": "Forehead, nose and chin are parts of the face listed as examples; one of them alone is too narrow.",
                "tip": "When a list of examples follows, the answer is often the general word that comes before it."
              },
              "13": {
                "a": [
                  "Malaysia"
                ],
                "why": "Malaysia was the first country to issue a passport with an electronic chip, in 1998.",
                "quote": "In 1998 Malaysia became the first country to issue a passport containing an electronic chip",
                "para": "\"issued the first passport containing an electronic chip\" = \"the first country to issue a passport containing an electronic chip\"",
                "trap": "The International Civil Aviation Organization appears in the same paragraph, but it set standards and is too many words.",
                "tip": "Dates in notes are excellent scanning targets: find 1998 in the passage first."
              }
            }
          }
        }
      ]
    },
    {
      "title": "How Limestone Caves Form",
      "subtitle": "Weak acid, running water and immense spans of time shape a hidden underground world.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Beneath many of the world's most striking landscapes lies a hidden world of passages, chambers and underground rivers. Most of the world's large caves are found in limestone, a sedimentary rock made largely of calcium carbonate. Much of this rock began as the shells and skeletons of tiny sea creatures, which settled on the floors of warm, shallow seas millions of years ago and were gradually pressed into solid stone. Movements of the Earth's crust later lifted these layers above sea level, sometimes to the tops of mountains. Limestone is hard enough to form steep cliffs, yet it has one important weakness: unlike granite or sandstone, it slowly dissolves in water that is even slightly acidic."
        },
        {
          "label": "B",
          "text": "The acid involved is a very weak one. As rain falls through the atmosphere, it absorbs a small amount of carbon dioxide, forming carbonic acid, the same substance that gives fizzy drinks their sharp taste. Far more carbon dioxide is picked up when the water soaks through soil, where roots and decaying plant material release the gas in large quantities. For this reason, caves tend to develop fastest in regions with a warm, wet climate and thick vegetation, and much more slowly in deserts or cold places where soils are thin. The slightly acidic water then sinks into the rock below, following the natural weaknesses in the stone: vertical cracks known as joints, and the horizontal boundaries between layers, called bedding planes."
        },
        {
          "label": "C",
          "text": "At first, these cracks are no wider than a hair, and water moves through them extremely slowly. Over thousands of years, however, the acid dissolves their walls, and the widest cracks begin to carry more water than the others. Because more water means more dissolving, these routes grow faster still, until a few of them take almost all the flow. Geologists believe that much of this early growth happens at or just below the water table, the level beneath which the rock is completely saturated. Here the passages are entirely filled with water under pressure, which dissolves the rock equally on all sides. The result is a passage with a smooth, rounded cross-section, rather like a pipe. Estimates vary, but it may take a hundred thousand years or more for such a tube to become wide enough for a person to enter."
        },
        {
          "label": "D",
          "text": "The cave changes character when the water drains away. This often happens when a river on the surface cuts its valley deeper, lowering the water table in the surrounding rock. The old tubes are left filled with air, and any stream that still flows through them now runs along the floor rather than filling the whole passage. Instead of dissolving the rock in every direction, the stream cuts downwards, carving a narrow trench into the floor of the tube. Many caves therefore have a distinctive shape when seen in cross-section: a rounded upper part from the flooded stage, above a tall, narrow slot cut later by running water. Cave explorers often call this a keyhole passage. Where the water table has fallen several times, a cave may have several levels, one above another, each marking a former position of the water table."
        },
        {
          "label": "E",
          "text": "Once a cave is filled with air, a different process begins, one that adds rock rather than removing it. Water dripping from the ceiling contains dissolved calcium carbonate. When a drop meets the cave air, which holds less carbon dioxide than the soil above, some of the gas escapes from the water, and a tiny amount of the mineral calcite is left behind as a solid. Drop by drop, a thin hollow tube known as a soda straw grows downwards from the ceiling. If its centre becomes blocked, water runs down the outside and the straw thickens into a stalactite. Where drops fall to the floor, the mineral builds upwards into a stalagmite, and the two may eventually meet to form a column. Growth is usually extremely slow, often less than a millimetre a year, and in a dry period it may stop altogether."
        },
        {
          "label": "F",
          "text": "Caves are far more than curiosities. The landscapes above them, known as karst after a limestone region in Slovenia, are marked by sinkholes, streams that vanish underground and large springs. By some estimates, water from karst rock supplies around a quarter of the world's population. Yet this water is unusually vulnerable to pollution, because it flows quickly through open passages instead of being filtered slowly through sand or soil, so that chemicals spread on a field can reach a spring within days. Stalagmites, meanwhile, have become valuable to scientists who study past climates. Their thin growth layers can be dated precisely, and the chemistry of each layer records changes in rainfall and temperature, in some cases over hundreds of thousands of years, providing a record that in some regions is more detailed than any other."
        }
      ],
      "sections": [
        {
          "instruction": "Reading Passage 2 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
          "group": {
            "kind": "headings",
            "options": [
              {
                "key": "i",
                "text": "A strong rock with one weakness"
              },
              {
                "key": "ii",
                "text": "Where the acid comes from"
              },
              {
                "key": "iii",
                "text": "Tiny cracks slowly widen into flooded passages"
              },
              {
                "key": "iv",
                "text": "A new shape once the water has gone"
              },
              {
                "key": "v",
                "text": "Building up instead of wearing away"
              },
              {
                "key": "vi",
                "text": "A resource that needs protection and a source of information"
              },
              {
                "key": "vii",
                "text": "The dangers faced by cave explorers"
              },
              {
                "key": "viii",
                "text": "Methods of measuring the age of a cave"
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "Paragraph A",
                "answer": "i",
                "why": "Paragraph A explains that limestone is hard enough to form cliffs but dissolves in slightly acidic water.",
                "quote": "yet it has one important weakness",
                "para": "\"A strong rock\" = \"hard enough to form steep cliffs\"; \"one weakness\" = \"one important weakness\"",
                "trap": "Most of the paragraph describes how limestone formed from sea creatures, but this leads up to the key point in the last sentence.",
                "tip": "In headings questions, the main idea can come at the end of a paragraph, often after \"yet\" or \"but\"."
              },
              {
                "n": 15,
                "text": "Paragraph B",
                "answer": "ii",
                "why": "Paragraph B explains how rainwater gets carbon dioxide from the air and the soil, forming a weak acid.",
                "quote": "The acid involved is a very weak one.",
                "para": "\"Where the acid comes from\" = carbon dioxide absorbed from the atmosphere and soil, \"forming carbonic acid\"",
                "trap": "Joints and bedding planes appear at the end of the paragraph, but they show where the acid goes next, not where it comes from.",
                "tip": "Ask what most sentences in the paragraph are about; a single final detail rarely decides the heading."
              },
              {
                "n": 16,
                "text": "Paragraph C",
                "answer": "iii",
                "why": "Paragraph C shows hair-thin cracks widening over thousands of years at or below the water table into rounded, water-filled passages.",
                "quote": "The result is a passage with a smooth, rounded cross-section, rather like a pipe.",
                "para": "\"Tiny cracks\" = \"no wider than a hair\"; \"slowly widen\" = \"Over thousands of years ... the acid dissolves their walls\"; \"flooded passages\" = \"entirely filled with water\"",
                "trap": "The time a tube takes to grow is mentioned, but this is not about measuring a cave's age (heading viii).",
                "tip": "Follow the process: a paragraph that starts with \"At first\" and ends with a result often describes a change."
              },
              {
                "n": 17,
                "text": "Paragraph D",
                "answer": "iv",
                "why": "Paragraph D explains that after the water drains, a stream cuts a trench, giving the cave a keyhole shape.",
                "quote": "The cave changes character when the water drains away.",
                "para": "\"once the water has gone\" = \"when the water drains away\"; \"A new shape\" = \"a distinctive shape\"",
                "trap": "Cave explorers are mentioned only because they named the shape; the paragraph is not about their dangers.",
                "tip": "A person or group mentioned in passing is rarely the topic of the whole paragraph."
              },
              {
                "n": 18,
                "text": "Paragraph E",
                "answer": "v",
                "why": "Paragraph E describes a process that adds rock, as calcite builds stalactites and stalagmites.",
                "quote": "a different process begins, one that adds rock rather than removing it",
                "para": "\"Building up instead of wearing away\" = \"adds rock rather than removing it\"",
                "trap": "Growth rates are given, but they describe how slowly the formations grow, not how to date a cave.",
                "tip": "Contrast structures (rather than, instead of) are often paraphrased directly in the correct heading."
              },
              {
                "n": 19,
                "text": "Paragraph F",
                "answer": "vi",
                "why": "Paragraph F covers karst water, which is easily polluted, and stalagmites, which record past climates.",
                "quote": "Yet this water is unusually vulnerable to pollution",
                "para": "\"needs protection\" = \"vulnerable to pollution\"; \"a source of information\" = records \"changes in rainfall and temperature\"",
                "trap": "Dating stalagmite layers is mentioned, but the aim is to study past climates, not the age of the cave.",
                "tip": "Choose a two-part heading only when the paragraph clearly develops both parts."
              }
            ]
          }
        },
        {
          "instruction": "Choose TWO letters, A–E.",
          "group": {
            "kind": "multi",
            "ns": [
              20,
              21
            ],
            "text": "Which TWO conditions help caves to develop more quickly?",
            "options": [
              "dense plant cover above the rock",
              "very thin soils",
              "rock with no joints or bedding planes",
              "high temperatures and plenty of rain",
              "a high level of carbon dioxide in the cave air"
            ],
            "answer": [
              "A",
              "D"
            ],
            "why": "Caves develop fastest where the climate is warm and wet and vegetation is thick, because plants add carbon dioxide to the water.",
            "quote": "caves tend to develop fastest in regions with a warm, wet climate and thick vegetation",
            "para": "A \"dense plant cover\" = \"thick vegetation\"; D \"high temperatures and plenty of rain\" = \"a warm, wet climate\"",
            "trap": "Thin soils slow caves down (B); water needs cracks to enter (C); cave air holds less carbon dioxide, which helps stalactites, not caves (E).",
            "tip": "In choose TWO questions, both answers are often in one sentence; check each option against it carefully."
          }
        },
        {
          "instruction": "Complete the flow chart below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "The development of a limestone cave",
            "lines": [
              "> Rainwater takes in carbon dioxide from the air and, in larger amounts, from the {22}",
              "> The weak acid enters the limestone along bedding planes and along vertical cracks called {23}",
              "> Below the water table, the rock dissolves equally on all sides, creating a passage shaped like a {24}",
              "> A river on the surface deepens its {25}, so the water table falls",
              "> A stream cuts into the floor of the old tube, giving a keyhole shape",
              "> If the water table falls several times, the cave may develop several {26}, one above another"
            ],
            "answers": {
              "22": {
                "a": [
                  "soil"
                ],
                "why": "Much more carbon dioxide is picked up as the water soaks through soil, where plants release the gas.",
                "quote": "Far more carbon dioxide is picked up when the water soaks through soil",
                "para": "\"in larger amounts\" = \"Far more\"; \"takes in\" = \"picked up\"",
                "trap": "\"Atmosphere\" is where the small amount comes from; the gap asks for the larger source.",
                "tip": "Comparison words in a flow chart (in larger amounts) tell you which of two sources is needed."
              },
              "23": {
                "a": [
                  "joints"
                ],
                "why": "The vertical cracks that water follows into the rock are called joints.",
                "quote": "vertical cracks known as joints",
                "para": "\"vertical cracks called\" = \"vertical cracks known as\"",
                "trap": "Bedding planes are already in the flow chart and are horizontal, so they cannot fill this gap.",
                "tip": "When the passage gives a technical name (known as, called), the flow chart usually wants that name."
              },
              "24": {
                "a": [
                  "pipe",
                  "tube"
                ],
                "why": "Water under pressure dissolves the rock on all sides, giving a rounded passage rather like a pipe.",
                "quote": "The result is a passage with a smooth, rounded cross-section, rather like a pipe.",
                "para": "\"shaped like a\" = \"rather like a\"",
                "trap": "\"Cross-section\" and \"passage\" are nearby, but they do not say what the shape looks like.",
                "tip": "Like, similar to and resembles often introduce the word you need in a shape or comparison gap."
              },
              "25": {
                "a": [
                  "valley"
                ],
                "why": "The water drains when a river cuts its valley deeper, lowering the water table.",
                "quote": "a river on the surface cuts its valley deeper, lowering the water table",
                "para": "\"deepens its\" = \"cuts its ... deeper\"; \"the water table falls\" = \"lowering the water table\"",
                "trap": "\"Floor\" and \"trench\" belong to the stream inside the cave, not to the river on the surface.",
                "tip": "A cause and effect in the chart (so the water table falls) usually matches a participle such as lowering in the passage."
              },
              "26": {
                "a": [
                  "levels"
                ],
                "why": "Where the water table has fallen several times, a cave may have several levels, one above another.",
                "quote": "Where the water table has fallen several times, a cave may have several levels, one above another",
                "para": "\"If the water table falls several times\" = \"Where the water table has fallen several times\"",
                "trap": "The singular \"level\" is wrong here because \"several\" needs a plural noun; \"passages\" is not the word the passage uses.",
                "tip": "Check that your word fits the grammar around the gap (several ___ needs a plural) as well as the meaning."
              }
            }
          }
        }
      ]
    },
    {
      "title": "The Gap Year: Rite of Passage or Expensive Detour?",
      "subtitle": "A writer examines the evidence on delaying university.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Few educational choices attract such strong and contradictory opinions as the decision to delay university for a year. To its admirers, the gap year is a rite of passage that turns anxious school leavers into confident adults. To its critics, it is an indulgence for the comfortably off, a year of drifting dressed up as personal development. Both pictures, I would argue, owe more to anecdote than to evidence. The question worth asking is not whether a gap year is good or bad in general, which is about as useful as asking whether holidays are good, but under what conditions it produces benefits that could not have been gained in some other way."
        },
        {
          "label": "B",
          "text": "Advocates usually begin with the research. A number of studies, in countries including Australia, Britain and the United States, have reported that students who start university after a year out achieve slightly higher marks and are less likely to drop out than those who arrive straight from school. These findings are frequently quoted by organisations that sell gap-year programmes, and it is easy to see why. Yet they suffer from a familiar weakness. Students who choose to take a year out are not a random sample of school leavers. On average, they come from wealthier families, attended better-resourced schools and were already more confident before they left. Comparing them with everyone else and attributing the difference to the gap year is rather like concluding that expensive running shoes make people fit because marathon runners tend to own them."
        },
        {
          "label": "C",
          "text": "Some researchers have attempted to deal with this problem by comparing students with similar backgrounds and school results. When they do so, the advantage generally shrinks, but in several studies it does not disappear entirely, particularly for students whose final school grades were lower than they had hoped. This seems to me the most interesting result in the whole field, and it is rarely mentioned. It suggests that the benefit of a year out may lie less in travel or adventure than in a simple recovery of motivation: students who left school exhausted or disappointed return to education with renewed purpose. If that is correct, then those who stand to gain most are precisely the students whom teachers tend to push straight on to university, for fear that they will never return, and that advice, in my view, often does them a disservice."
        },
        {
          "label": "D",
          "text": "A second argument, which I find more persuasive, concerns the choice of course. In many countries, students must decide what to study at the age of seventeen, often with little knowledge of what the subject involves at university level, let alone of the careers it leads to. A significant proportion change course or withdraw in their first year, at considerable cost to themselves and to the institutions that taught them. A year spent working, even in an unrelated job, gives young people a clearer sense of what they want, and allows them to apply with their school results already known. Applying after results, rather than on the basis of teachers' predictions, is in itself a considerable advantage, and one that requires no travel at all."
        },
        {
          "label": "E",
          "text": "Against this, economists have pointed to the cost. A student who delays university by a year will, all else being equal, enter the workforce a year later and so lose a year of graduate earnings. Over a working life this sounds substantial. I believe the argument is weaker than it first appears. The year that is lost is not the first year of a career but, in effect, the last, decades in the future, when many people are reducing their hours anyway. Set against the cost of a wrong choice of course, which can mean a year or more of wasted fees and living costs at the very start of adult life, the calculation looks very different."
        },
        {
          "label": "F",
          "text": "The strongest objection is one of fairness. The image of the gap year is dominated by expensive organised programmes abroad, and a student who must earn money to support a family has no access to these. Critics are right to point this out, but I do not accept the conclusion that is often drawn from it, namely that universities should therefore discourage deferral. Restricting an opportunity because not everyone can afford its most expensive version is a strange way to promote equality. A better response would be to widen the range of affordable options: paid placements with local employers, community projects that provide a living allowance, and schemes that combine work with part-time study. In several Nordic countries, where it is common for students to begin university in their early twenties, a period of work before higher education is regarded as entirely normal rather than as a privilege."
        },
        {
          "label": "G",
          "text": "None of this means that a gap year should be compulsory, as some commentators have suggested. Students who know exactly what they want to study and are eager to begin gain little from waiting, and forcing them to do so would simply add a year to their education. What is needed instead is a change of attitude. Schools should stop presenting the year out either as a luxury or as a sign of failure, and universities should make deferred entry straightforward, guaranteeing places to those who apply after their results. A gap year is a tool, not a cure. Used deliberately, it can prevent a poor decision before it is made; used aimlessly, it is merely a delay."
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
                "text": "What point does the writer make in the first paragraph?",
                "options": [
                  "Critics of the gap year have stronger evidence than its supporters.",
                  "Both supporters and critics rely mainly on personal stories.",
                  "A gap year is similar in value to a long holiday.",
                  "It is impossible to say whether a gap year is useful."
                ],
                "answer": "B",
                "why": "The writer says both the admirers' and the critics' pictures owe more to anecdote than to evidence.",
                "quote": "Both pictures, I would argue, owe more to anecdote than to evidence.",
                "para": "\"personal stories\" = \"anecdote\"; \"Both supporters and critics\" = \"Both pictures\"",
                "trap": "D is wrong: the writer rejects only the general question and asks a more useful one about conditions.",
                "tip": "Learn common academic words such as anecdote; the options often explain them in plain English."
              },
              {
                "n": 28,
                "text": "The writer mentions running shoes in order to",
                "options": [
                  "show that wealthy students spend more on their year out.",
                  "criticise the way gap-year programmes are advertised.",
                  "illustrate a mistake in reasoning about cause and effect.",
                  "suggest that physical activity is part of many gap years."
                ],
                "answer": "C",
                "why": "The comparison shows that a difference between two groups is wrongly treated as caused by one shared feature.",
                "quote": "rather like concluding that expensive running shoes make people fit because marathon runners tend to own them",
                "para": "\"a mistake in reasoning about cause and effect\" = wrongly \"attributing the difference to the gap year\"",
                "trap": "B is tempting because programme sellers quote the research, but the shoes example is about the logic of the comparison.",
                "tip": "For \"in order to\" questions about an example, ask what point the example supports, not what it literally describes."
              },
              {
                "n": 29,
                "text": "According to paragraph C, when students from similar backgrounds were compared,",
                "options": [
                  "the advantage of a gap year disappeared completely.",
                  "students who had taken a gap year did less well in their final exams.",
                  "some advantage remained, especially for students with disappointing grades.",
                  "only students who had travelled showed any advantage."
                ],
                "answer": "C",
                "why": "The advantage shrinks but does not disappear entirely, particularly for students whose grades were lower than they had hoped.",
                "quote": "the advantage generally shrinks, but in several studies it does not disappear entirely, particularly for students whose final school grades were lower than they had hoped",
                "para": "\"some advantage remained\" = \"does not disappear entirely\"; \"disappointing grades\" = \"lower than they had hoped\"",
                "trap": "A takes \"shrinks\" too far; D is the opposite of the writer's point that the benefit lies less in travel.",
                "tip": "Notice how far a change goes: shrinks is not the same as disappears."
              },
              {
                "n": 30,
                "text": "In paragraph D, the writer says that one advantage of a year out is that students",
                "options": [
                  "can apply to university knowing their actual results.",
                  "earn enough money to pay for all of their course.",
                  "have time to visit a range of universities.",
                  "find it easier to change course later."
                ],
                "answer": "A",
                "why": "A year out allows students to apply with their school results already known, which the writer calls a considerable advantage.",
                "quote": "allows them to apply with their school results already known",
                "para": "\"knowing their actual results\" = \"with their school results already known\", not \"teachers' predictions\"",
                "trap": "D twists the paragraph: changing course is described as a costly problem that a year out helps to avoid.",
                "tip": "Be careful with options that reuse words from the passage (change course) but reverse their role."
              },
              {
                "n": 31,
                "text": "Why does the writer think the economists' calculation is misleading?",
                "options": [
                  "Graduate salaries have been falling for many years.",
                  "Most students earn a good deal of money in their gap year.",
                  "The earnings that are lost would come at the end of a career.",
                  "University fees increase every year."
                ],
                "answer": "C",
                "why": "The writer argues that the lost year is in effect the last year of a career, decades away, when many work less.",
                "quote": "The year that is lost is not the first year of a career but, in effect, the last",
                "para": "\"would come at the end of a career\" = \"in effect, the last ... decades in the future\"",
                "trap": "B sounds reasonable, since paragraph D mentions a year spent working, but it is not the writer's reply to the economists.",
                "tip": "When a question asks why the writer disagrees, look for the sentence straight after \"I believe\" or \"I think\"."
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
                "n": 32,
                "text": "Students who take a gap year tend to have been more confident than average even before leaving school.",
                "answer": "YES",
                "why": "The writer says that, on average, students who take a year out were already more confident before they left.",
                "quote": "were already more confident before they left",
                "para": "\"even before leaving school\" = \"already ... before they left\"",
                "trap": "Supporters claim the gap year creates confidence, but the writer says the confidence was there already.",
                "tip": "\"Already\" and \"even before\" signal that something existed earlier; look for matching time words."
              },
              {
                "n": 33,
                "text": "Teachers are right to send students with disappointing results straight on to university.",
                "answer": "NO",
                "why": "The writer says these are the very students who stand to gain most from a year out, and that pushing them straight on often does them a disservice.",
                "quote": "that advice, in my view, often does them a disservice",
                "para": "\"send ... straight on\" = \"push straight on\"; the writer thinks these students \"stand to gain most\" from waiting",
                "trap": "The writer mentions the teachers' reason (fear they will never return), but does not agree with it.",
                "tip": "Reporting someone's reason is not the same as agreeing with it; check the writer's own judgement."
              },
              {
                "n": 34,
                "text": "The economists' argument about lost earnings is stronger than it seems at first.",
                "answer": "NO",
                "why": "The writer says the argument is weaker than it first appears.",
                "quote": "I believe the argument is weaker than it first appears.",
                "para": "\"stronger than it seems at first\" contradicts \"weaker than it first appears\"",
                "trap": "\"Over a working life this sounds substantial\" gives the economists' view before the writer replies to it.",
                "tip": "Separate the view the writer reports from the view the writer holds; the second usually follows a turn."
              },
              {
                "n": 35,
                "text": "Organised gap-year programmes abroad have become more expensive in recent years.",
                "answer": "NOT GIVEN",
                "why": "The writer says such programmes are expensive but never compares their price now with the past.",
                "para": "\"expensive organised programmes abroad\" is mentioned; any change in price over time is not.",
                "trap": "The word expensive appears, so a change in cost may seem to be implied.",
                "tip": "A statement about change over time needs two points in time in the passage; one description is not enough."
              },
              {
                "n": 36,
                "text": "More low-cost alternatives to organised programmes abroad should be made available.",
                "answer": "YES",
                "why": "The writer says a better response to unfairness would be to widen the range of affordable options.",
                "quote": "A better response would be to widen the range of affordable options",
                "para": "\"More low-cost alternatives ... made available\" = \"widen the range of affordable options\"",
                "trap": "The writer rejects the critics' conclusion, but still agrees that fairness is a problem that needs a response.",
                "tip": "Phrases such as \"a better response would be\" show the writer's own recommendation."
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
                "text": "they are not typical of school leavers as a whole."
              },
              {
                "key": "B",
                "text": "they often recover the motivation they had lost."
              },
              {
                "key": "C",
                "text": "it would simply make their education longer."
              },
              {
                "key": "D",
                "text": "limiting an opportunity does not make it fairer."
              },
              {
                "key": "E",
                "text": "they have usually travelled more widely."
              },
              {
                "key": "F",
                "text": "they often know little about what it involves at university level."
              }
            ],
            "items": [
              {
                "n": 37,
                "text": "Students find it hard to choose a course at seventeen because",
                "answer": "F",
                "why": "Students must decide at seventeen with little knowledge of what the subject involves at university level.",
                "quote": "often with little knowledge of what the subject involves at university level",
                "para": "\"know little about what it involves\" = \"with little knowledge of what the subject involves\"",
                "trap": "A also gives a reason about students, but it explains why research comparisons are unreliable, not why choosing is hard.",
                "tip": "Read the stem first and find its idea in the passage; then choose the ending from that same part."
              },
              {
                "n": 38,
                "text": "Students who left school exhausted or disappointed may benefit from a year out because",
                "answer": "B",
                "why": "The writer suggests these students return to education with renewed purpose after a recovery of motivation.",
                "quote": "a simple recovery of motivation: students who left school exhausted or disappointed return to education with renewed purpose",
                "para": "\"recover the motivation they had lost\" = \"a simple recovery of motivation\" and \"renewed purpose\"",
                "trap": "E is wrong: the writer says the benefit lies less in travel or adventure.",
                "tip": "Eliminate endings that contradict a clear statement, then check the remaining one against the exact sentence."
              },
              {
                "n": 39,
                "text": "Making a gap year compulsory would not help students who know exactly what they want to study because",
                "answer": "C",
                "why": "Such students gain little from waiting, and forcing them to do so would simply add a year to their education.",
                "quote": "forcing them to do so would simply add a year to their education",
                "para": "\"make their education longer\" = \"add a year to their education\"",
                "trap": "D also follows \"because\", but it belongs to the argument about fairness in paragraph F.",
                "tip": "Make sure the ending is both grammatical and about the same group of people as the stem."
              },
              {
                "n": 40,
                "text": "The writer disagrees that universities should discourage deferral because",
                "answer": "D",
                "why": "The writer says restricting an opportunity because not everyone can afford it is a strange way to promote equality.",
                "quote": "Restricting an opportunity because not everyone can afford its most expensive version is a strange way to promote equality.",
                "para": "\"limiting an opportunity\" = \"Restricting an opportunity\"; \"does not make it fairer\" = \"a strange way to promote equality\"",
                "trap": "A is about who takes gap years, not about why discouraging them would be wrong.",
                "tip": "Irony such as \"a strange way to\" means the writer thinks something does not work."
              }
            ]
          }
        }
      ]
    }
  ]
};
