import type { ReadingTest } from "../types";

/** Academic Reading Test 41. Original passages written for Aenglish. */
export const R41: ReadingTest = {
  "id": "reading-41",
  "skill": "reading",
  "title": "Academic Reading Test 41",
  "topics": [
    "How paper travelled from China to Europe",
    "Tracking microplastics in the ocean",
    "Should we bring back extinct species?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "Paper's Long Journey West",
      "subtitle": "How a Chinese invention took more than a thousand years to reach Europe.",
      "paragraphs": [
        {
          "label": "A",
          "text": "For most of human history, people wrote on whatever durable surface they could find. In ancient China, records were kept on narrow strips of bamboo or wood tied together with cord, or on silk, which was far too expensive for everyday use. Around the Mediterranean, the Egyptians wrote on papyrus, made from the pressed stems of a water plant, while later scribes in Europe and western Asia came to rely on parchment, a material prepared from the skins of sheep, goats and calves. Each had serious drawbacks. Bamboo was heavy and bulky: one well-known Chinese story describes a scholar whose written proposal to the emperor was so heavy that it took two men to carry it. Papyrus grew well only in the Nile valley and became brittle in damp climates, while parchment took weeks to prepare and was costly."
        },
        {
          "label": "B",
          "text": "According to the official history of the Han dynasty, paper was invented in 105 CE by Cai Lun, a court official who presented the emperor with a new writing material made from tree bark, hemp, old rags and worn-out fishing nets. Archaeologists, however, have found fragments of paper in north-west China that are more than a century older, so Cai Lun probably improved an existing craft rather than created it. What is not in doubt is the basic method, which changed remarkably little over the following 1,800 years. Plant fibres were soaked and beaten into a soft pulp, which was stirred into a vat of water. The papermaker dipped a mould, a flat frame covered with a fine screen, into the vat and lifted it out level. As the water drained away, a thin layer of tangled fibres was left on the screen. This wet sheet was turned out, pressed to squeeze out more water and finally hung up to dry."
        },
        {
          "label": "C",
          "text": "In China, by the fourth century, paper had largely replaced bamboo and silk as a writing surface, and it was put to many other uses as well: households used it for wrapping goods, for covering windows and, by the late sixth century, even as toilet paper. Knowledge of papermaking passed to Korea, and from there, according to Japanese tradition, a Korean monk brought the techniques to Japan in 610. Japanese makers later developed their own methods, producing paper that was thin but exceptionally strong."
        },
        {
          "label": "D",
          "text": "The westward journey of paper is often linked to a single event. In 751, an Arab army defeated Chinese forces at the Battle of Talas in Central Asia, and according to a story told by later Arab writers, some of the Chinese prisoners were skilled papermakers who taught their craft in the city of Samarkand. Modern historians treat this account with caution. Letters written on paper had been carried along the Silk Road centuries earlier, and paper was probably already being made in Central Asia before the battle took place. Within fifty years of the battle, a paper mill had been set up in Baghdad, the capital of the Abbasid caliphate."
        },
        {
          "label": "E",
          "text": "In the Islamic world, paper was adopted with remarkable speed. Government offices in Baghdad began to use it for official records, partly because ink soaked into paper and could not easily be scraped off and replaced without leaving a mark, which made forgery harder. Papermakers also adapted the Chinese method to local conditions. The mulberry trees whose bark was widely used in China did not grow well in the region, so they relied mainly on linen and hemp, often in the form of old rags. By the eleventh century, paper had almost entirely replaced papyrus in Egypt, ending a tradition of papyrus production that had lasted for thousands of years."
        },
        {
          "label": "F",
          "text": "Paper reached Europe through regions in close contact with the Islamic world. By the middle of the twelfth century, paper was being made at Xàtiva, near Valencia in Muslim-ruled Spain, and a geographer of the time praised the town's paper as unequalled anywhere. Yet Europeans were slow to accept the new material. Many regarded it as fragile compared with parchment, and some associated it with the Muslim world, with which Christian kingdoms were frequently at war. In 1231, the Holy Roman Emperor Frederick II went as far as to forbid the use of paper for official public documents, insisting that they be written on parchment, which was expected to last longer."
        },
        {
          "label": "G",
          "text": "The turning point came in Italy. In the second half of the thirteenth century, the town of Fabriano became a major centre of production, and its papermakers introduced a series of improvements. They used water-powered hammers to beat rags into pulp, far quicker than beating by hand. They coated their sheets with gelatine made from animal hides, which gave a hard surface for quill pens and which, unlike the starch used by earlier makers, did not attract insects. They also began to sew a shaped wire onto the mould, leaving a faint design in each sheet: a watermark that identified the mill. Italian paper soon became cheaper and better than imported paper, and mills slowly spread north. By the late fifteenth century, the printing press had transformed demand. A single copy of a large Bible printed on parchment needed the skins of well over a hundred animals, whereas paper could be made in great quantities from rags, and within a few decades most European books were being printed on it."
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
                "text": "a reason why one material made official records more difficult to alter",
                "answer": "E",
                "why": "Paragraph E says Baghdad offices used paper partly because ink could not be scraped off without leaving a mark, so forgery was harder.",
                "quote": "ink soaked into paper and could not easily be scraped off and replaced without leaving a mark, which made forgery harder",
                "para": "\"more difficult to alter\" = \"could not easily be scraped off and replaced\"; \"forgery harder\"",
                "trap": "Paragraph F mentions official documents too, but there the point is that parchment was thought to last longer, not that it prevented changes.",
                "tip": "When two paragraphs share a key word (official documents), check that the reason matches, not just the topic."
              },
              {
                "n": 2,
                "text": "a description of how a sheet of paper was formed and dried",
                "answer": "B",
                "why": "Paragraph B explains the method step by step: pulp in a vat, a mould dipped and lifted, the wet sheet pressed and hung up to dry.",
                "quote": "This wet sheet was turned out, pressed to squeeze out more water and finally hung up to dry.",
                "para": "\"formed and dried\" = fibres \"left on the screen\" and \"hung up to dry\"",
                "trap": "Paragraph G describes improvements to the process at Fabriano, but not the basic steps of making a sheet.",
                "tip": "For a 'description of a process', look for a paragraph full of sequence words like then, as and finally."
              },
              {
                "n": 3,
                "text": "an example of an early writing material being hard to transport",
                "answer": "A",
                "why": "Paragraph A tells the story of a written proposal on bamboo so heavy that two men had to carry it.",
                "quote": "it took two men to carry it",
                "para": "\"hard to transport\" = \"heavy and bulky\", \"took two men to carry it\"",
                "trap": "Paragraph D mentions letters carried along the Silk Road, but they were on paper and nothing says they were difficult to carry.",
                "tip": "'An example of' usually points to a short story or case, not a general statement."
              },
              {
                "n": 4,
                "text": "a reference to paper being used for purposes other than writing",
                "answer": "C",
                "why": "Paragraph C lists wrapping goods, covering windows and toilet paper as other uses in China.",
                "quote": "it was put to many other uses as well",
                "para": "\"purposes other than writing\" = \"many other uses\" such as wrapping and covering windows",
                "trap": "Paragraph G mentions printing books, but printing is still a way of putting words on paper.",
                "tip": "Paraphrase the task phrase in your head first: 'other purposes' may appear as 'other uses' or a list of examples."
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
                "n": 5,
                "text": "Archaeological finds suggest that paper was being made before 105 CE.",
                "answer": "TRUE",
                "why": "Fragments of paper found in north-west China are more than a century older than Cai Lun's date of 105 CE.",
                "quote": "have found fragments of paper in north-west China that are more than a century older",
                "para": "\"Archaeological finds\" = \"Archaeologists ... have found fragments\"; \"before 105 CE\" = \"more than a century older\"",
                "trap": "The official history names 105 CE, which may make you choose FALSE, but the passage then says this date is not the true beginning.",
                "tip": "Read past words like 'however': the sentence after them often changes the meaning of the one before."
              },
              {
                "n": 6,
                "text": "The Korean monk who took papermaking to Japan had learned the craft in China.",
                "answer": "NOT GIVEN",
                "why": "The passage says papermaking passed to Korea and a Korean monk took it to Japan, but it never says where the monk learned it.",
                "para": "Nothing is said about the monk's own training.",
                "trap": "Because papermaking reached Korea from China, it is tempting to assume the monk studied in China.",
                "tip": "Don't fill a gap in the passage with what seems likely; if the link is not stated, choose NOT GIVEN."
              },
              {
                "n": 7,
                "text": "Historians agree that papermaking reached Samarkand because of the Battle of Talas.",
                "answer": "FALSE",
                "why": "Modern historians treat the Talas story with caution and think paper was probably already made in Central Asia before the battle.",
                "quote": "Modern historians treat this account with caution.",
                "para": "\"Historians agree\" contradicts \"treat this account with caution\"",
                "trap": "The story is told in detail, so it can look like an accepted fact if you stop reading too early.",
                "tip": "Check whose opinion a story is: 'according to a story told by later writers' is not the same as fact."
              },
              {
                "n": 8,
                "text": "Papermakers in the Islamic world mostly used mulberry bark as their raw material.",
                "answer": "FALSE",
                "why": "Mulberry trees did not grow well in the region, so papermakers relied mainly on linen and hemp, often old rags.",
                "quote": "they relied mainly on linen and hemp, often in the form of old rags",
                "para": "\"mostly used mulberry bark\" contradicts \"relied mainly on linen and hemp\"",
                "trap": "Mulberry bark is mentioned in the same sentence, but as the material used in China.",
                "tip": "When the passage names two places, check which fact belongs to which place."
              },
              {
                "n": 9,
                "text": "Some Europeans were suspicious of paper partly because of its link with a rival culture.",
                "answer": "TRUE",
                "why": "Some Europeans associated paper with the Muslim world, with which Christian kingdoms were often at war.",
                "quote": "some associated it with the Muslim world, with which Christian kingdoms were frequently at war",
                "para": "\"link with a rival culture\" = \"associated it with the Muslim world\" where kingdoms were \"frequently at war\"",
                "trap": "Fragility is the first reason given, but the statement says \"partly\", so a second reason is enough.",
                "tip": "'Partly' in a statement means one of several reasons; you only need to find that one."
              }
            ]
          }
        },
        {
          "instruction": "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "Papermaking in Fabriano",
            "lines": [
              "## Improvements made by Fabriano's papermakers",
              "- rags were beaten into pulp by water-powered {10}",
              "- sheets were coated with {11} made from animal hides",
              "- unlike starch, this coating did not attract {12}",
              "- a {13} in each sheet showed which mill had made it"
            ],
            "answers": {
              "10": {
                "a": [
                  "hammers"
                ],
                "why": "Fabriano's makers used water-powered hammers to beat rags into pulp, which was quicker than beating by hand.",
                "quote": "They used water-powered hammers to beat rags into pulp",
                "para": "\"rags were beaten into pulp by water-powered\" = \"used water-powered hammers to beat rags into pulp\"",
                "trap": "\"Mills\" also appears in the paragraph, but the machines that beat the rags were hammers.",
                "tip": "Notes often turn an active sentence into a passive one; find the same nouns and verbs in a new order."
              },
              "11": {
                "a": [
                  "gelatine",
                  "gelatin"
                ],
                "why": "The sheets were coated with gelatine made from animal hides.",
                "quote": "They coated their sheets with gelatine made from animal hides",
                "para": "\"coated with ... made from animal hides\" = \"coated their sheets with gelatine made from animal hides\"",
                "trap": "\"Starch\" is also a coating, but it was the material used by earlier makers.",
                "tip": "Use the words after the gap to find the exact sentence, then copy the noun before them."
              },
              "12": {
                "a": [
                  "insects"
                ],
                "why": "Unlike the starch used earlier, gelatine did not attract insects.",
                "quote": "unlike the starch used by earlier makers, did not attract insects",
                "para": "\"unlike starch\" = \"unlike the starch used by earlier makers\"",
                "trap": "The plural matters: \"insect\" without the final s does not match the passage.",
                "tip": "Copy the word exactly as it is written, including a plural -s."
              },
              "13": {
                "a": [
                  "watermark"
                ],
                "why": "A shaped wire left a faint design in each sheet, a watermark that identified the mill.",
                "quote": "a watermark that identified the mill",
                "para": "\"showed which mill had made it\" = \"identified the mill\"",
                "trap": "\"Wire\" made the design, but the gap needs the thing in the sheet that identified the mill.",
                "tip": "Check the grammar and meaning: here the gap is something 'in each sheet', not the tool that made it."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Counting the Invisible",
      "subtitle": "How scientists track the smallest pieces of plastic through the ocean.",
      "paragraphs": [
        {
          "label": "A",
          "text": "The word 'microplastic' entered the vocabulary of science only in 2004, when a group of British marine researchers used it to describe the tiny plastic fragments they had found in beach sand and seawater. Today the term is generally applied to any piece of plastic less than five millimetres across, a definition that covers an enormous range of sizes. Pieces smaller than one micrometre, a thousandth of a millimetre, are usually placed in a separate category and called nanoplastics. The question behind much of the research seems simple: how much of this material is in the ocean, and where is it? Answering it has proved far harder than expected, because the methods for collecting and identifying such small particles are still being developed, and different laboratories often produce results that cannot be directly compared."
        },
        {
          "label": "B",
          "text": "The most common way of sampling the sea surface is to tow a fine net behind a boat. One widely used design, known as a manta trawl because its metal frame with two side 'wings' resembles the fish of that name, skims the top few centimetres of water. Its mesh openings are usually about a third of a millimetre wide, which means that anything smaller simply passes through. Since studies suggest that the number of particles rises steeply as their size falls, surface trawls may miss the great majority of pieces in the water. To capture these, some teams pump large volumes of seawater through a series of increasingly fine filters, a slower process that can sample only a much smaller area. The two methods can produce figures that differ a thousandfold or more."
        },
        {
          "label": "C",
          "text": "Once a sample reaches the laboratory, the next challenge is to decide which particles are actually plastic. Early studies relied on scientists sorting fragments by eye under a microscope, judging them by colour, shape and texture. This approach turned out to be unreliable: in some checks, a large proportion of the 'plastic' fibres picked out by trained observers were later shown to be natural materials such as cotton or wool. Researchers now increasingly use spectroscopy, in which a beam of infrared light or a laser is directed at each particle. Because every type of plastic absorbs or scatters light in its own characteristic pattern, the returning signal acts as a chemical fingerprint, revealing not only whether a particle is plastic but which kind of plastic it is. The drawback is time: analysing a single sample particle by particle can take several days. To speed up the work, some laboratories first stain their samples with a dye that makes plastic glow under particular light, so that likely candidates can be located quickly."
        },
        {
          "label": "D",
          "text": "A further difficulty is that microplastics are everywhere, including in the laboratory itself. Synthetic fibres shed from researchers' clothing, from carpets and from the air can settle on samples and be counted by mistake. Careful teams now take elaborate precautions. They wear cotton lab coats, replace plastic equipment with glass or metal wherever possible and work in cabinets supplied with filtered air. They also prepare 'blanks' – dishes of clean water or empty filters that are exposed to the laboratory air and handled in exactly the same way as real samples. Any particles found in the blanks show how much contamination has occurred, and that number can be subtracted from the results. Many earlier studies took few of these precautions, so some of their figures are probably overestimates."
        },
        {
          "label": "E",
          "text": "Measurement problems aside, it is clear that most microplastic does not remain at the surface. Some plastics, such as the polyester used in many clothes, are denser than seawater and sink fairly quickly. Others, including the polyethylene in plastic bags and food wrap, are lighter and ought to float indefinitely, yet they too are found far below the surface. One explanation is biofouling: within weeks, floating particles become coated with a film of bacteria and algae, which adds weight until they begin to sink. Marine animals also play a part. Tiny drifting animals called zooplankton swallow particles that resemble their food and later release them packed inside their droppings, which sink much faster than loose particles would. Other particles become trapped in 'marine snow', the clumps of dead organisms and mucus that drift slowly down towards the ocean floor."
        },
        {
          "label": "F",
          "text": "The final destination of much of this material appears to be the sea bed. Samples of sediment taken from deep-sea plains and trenches almost always contain microplastics, and in 2020 researchers working in the Mediterranean reported up to 1.9 million fragments in a single square metre of sediment, the highest concentration recorded on the sea floor at that time. Their study showed that the particles were not spread evenly. Instead, slow but powerful currents running along the ocean floor had swept them into particular areas, much as the wind piles snow into drifts, creating what the researchers called microplastic hotspots. Because the same currents carry oxygen and nutrients, these hotspots may coincide with areas rich in deep-sea life. Sediment may also serve as a historical record: cores drilled from the sea bed show plastic appearing in layers laid down since the mid-twentieth century and increasing sharply in more recent layers, a clear marker of the age of mass plastic production."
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
                "text": "Why floating particles do not stay afloat"
              },
              {
                "key": "ii",
                "text": "A term that covers a wide range"
              },
              {
                "key": "iii",
                "text": "Telling plastic apart from other materials"
              },
              {
                "key": "iv",
                "text": "Nets that catch only part of the picture"
              },
              {
                "key": "v",
                "text": "Guarding against errors from the surroundings"
              },
              {
                "key": "vi",
                "text": "Where currents finally leave the particles"
              },
              {
                "key": "vii",
                "text": "The damage done to marine animals"
              },
              {
                "key": "viii",
                "text": "A ban on plastic equipment in laboratories"
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "Paragraph A",
                "answer": "ii",
                "why": "Paragraph A explains that 'microplastic' means any piece under five millimetres, which includes an enormous range of sizes.",
                "quote": "a definition that covers an enormous range of sizes",
                "para": "\"A term that covers a wide range\" = \"a definition that covers an enormous range of sizes\"",
                "trap": "The paragraph ends with the problem of comparing results, but that only introduces the paragraphs that follow.",
                "tip": "In a first paragraph, the closing question often introduces the passage; the heading usually matches the main body of the paragraph."
              },
              {
                "n": 15,
                "text": "Paragraph B",
                "answer": "iv",
                "why": "Paragraph B shows that surface nets let small particles through and may miss most of the pieces in the water.",
                "quote": "surface trawls may miss the great majority of pieces in the water",
                "para": "\"catch only part of the picture\" = \"may miss the great majority of pieces\"",
                "trap": "Filters are also described, but only as the answer to the problem with nets.",
                "tip": "A heading can use an image ('part of the picture'); match its meaning, not its literal words."
              },
              {
                "n": 16,
                "text": "Paragraph C",
                "answer": "iii",
                "why": "Paragraph C is about deciding which particles are plastic, first by eye and now by spectroscopy.",
                "quote": "the next challenge is to decide which particles are actually plastic",
                "para": "\"Telling plastic apart from other materials\" = deciding \"which particles are actually plastic\" rather than \"cotton or wool\"",
                "trap": "The time spectroscopy takes and the dye used to speed it up are details that support the main topic of identification.",
                "tip": "The first sentence of a paragraph often names its 'challenge' or topic directly."
              },
              {
                "n": 17,
                "text": "Paragraph D",
                "answer": "v",
                "why": "Paragraph D describes precautions against fibres from clothing, carpets and the air contaminating samples.",
                "quote": "Synthetic fibres shed from researchers' clothing, from carpets and from the air can settle on samples and be counted by mistake.",
                "para": "\"errors from the surroundings\" = fibres from the laboratory that are \"counted by mistake\"",
                "trap": "Heading viii goes too far: teams replace plastic equipment \"wherever possible\", which is not a ban.",
                "tip": "Be careful with strong words such as 'ban' in a heading; check that the paragraph is just as strong."
              },
              {
                "n": 18,
                "text": "Paragraph E",
                "answer": "i",
                "why": "Paragraph E explains how even light plastics sink, through biofouling, zooplankton droppings and marine snow.",
                "quote": "it is clear that most microplastic does not remain at the surface",
                "para": "\"do not stay afloat\" = \"does not remain at the surface\"",
                "trap": "Zooplankton swallow particles, but the paragraph explains how this moves plastic downwards, not how it harms them, so vii is wrong.",
                "tip": "When animals appear in a science paragraph, ask what role they play in the main idea."
              },
              {
                "n": 19,
                "text": "Paragraph F",
                "answer": "vi",
                "why": "Paragraph F says the sea bed is the final destination and that currents sweep particles into hotspots there.",
                "quote": "The final destination of much of this material appears to be the sea bed.",
                "para": "\"Where currents finally leave the particles\" = \"final destination\", currents \"had swept them into particular areas\"",
                "trap": "Sediment cores as a record of history come at the end, but they are an extra point, not the main idea.",
                "tip": "Words like 'final destination' or 'end up' can match headings about where something goes."
              }
            ]
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "How microplastics reach the sea floor",
            "lines": [
              "Polyethylene is less dense than seawater, but particles made of it are still found deep below the surface. Within weeks, a layer of bacteria and {20} grows on floating particles and makes them heavier. Zooplankton swallow particles that look like their {21}, and these are released in droppings that sink quickly. Particles can also be caught in falling clumps of dead organisms and {22}. On the sea floor, strong {23} collect them into hotspots, which may also be places with plenty of deep-sea {24}."
            ],
            "answers": {
              "20": {
                "a": [
                  "algae"
                ],
                "why": "Floating particles become coated with a film of bacteria and algae, which adds weight.",
                "quote": "a film of bacteria and algae",
                "para": "\"a layer of bacteria and\" = \"a film of bacteria and\"",
                "trap": "\"Biofouling\" is the name of the process, not what grows on the particles.",
                "tip": "When a summary copies part of a phrase ('bacteria and'), the answer is usually the word that completes it."
              },
              "21": {
                "a": [
                  "food"
                ],
                "why": "Zooplankton swallow particles that resemble their food.",
                "quote": "swallow particles that resemble their food",
                "para": "\"look like their\" = \"resemble their\"",
                "trap": "\"Droppings\" is in the same sentence, but zooplankton do not mistake particles for droppings.",
                "tip": "Learn common paraphrases: 'look like' = 'resemble', 'similar to'."
              },
              "22": {
                "a": [
                  "mucus"
                ],
                "why": "Marine snow is made of clumps of dead organisms and mucus that drift down.",
                "quote": "the clumps of dead organisms and mucus",
                "para": "\"falling clumps of dead organisms and\" = \"clumps of dead organisms and mucus that drift slowly down\"",
                "trap": "\"Snow\" names the clumps; it is not what they are made of.",
                "tip": "If a summary leaves out a name in quotation marks, the gap often asks for what the thing is made of."
              },
              "23": {
                "a": [
                  "currents"
                ],
                "why": "Slow but powerful currents along the ocean floor swept particles into hotspots.",
                "quote": "slow but powerful currents running along the ocean floor had swept them into particular areas",
                "para": "\"strong\" = \"powerful\"; \"collect them into hotspots\" = \"swept them into particular areas\"",
                "trap": "The comparison with wind piling snow is only an image; \"wind\" is not the answer.",
                "tip": "Ignore comparisons ('much as the wind...') when the gap asks for the real cause."
              },
              "24": {
                "a": [
                  "life"
                ],
                "why": "Because currents bring oxygen and nutrients, hotspots may coincide with areas rich in deep-sea life.",
                "quote": "these hotspots may coincide with areas rich in deep-sea life",
                "para": "\"places with plenty of deep-sea\" = \"areas rich in deep-sea life\"",
                "trap": "\"Nutrients\" and \"oxygen\" are carried by currents, but the passage says the areas are rich in life.",
                "tip": "'Rich in' often becomes 'plenty of' or 'a lot of' in a summary."
              }
            }
          }
        },
        {
          "instruction": "Choose TWO letters, A–E.",
          "group": {
            "kind": "multi",
            "ns": [
              25,
              26
            ],
            "text": "Which TWO precautions against contamination in the laboratory are mentioned in the passage?",
            "options": [
              "wearing lab coats made of cotton",
              "testing every sample in two different laboratories",
              "using equipment made of glass or metal",
              "keeping samples in complete darkness",
              "drying samples before they are examined"
            ],
            "answer": [
              "A",
              "C"
            ],
            "why": "Careful teams wear cotton lab coats and replace plastic equipment with glass or metal wherever possible.",
            "quote": "They wear cotton lab coats, replace plastic equipment with glass or metal wherever possible",
            "para": "A = \"wear cotton lab coats\"; C = \"replace plastic equipment with glass or metal\"",
            "trap": "B sounds like the problem of laboratories getting different results (paragraph A), but it is not a precaution. Light (D) is mentioned only for dyes in paragraph C.",
            "tip": "For a Choose TWO question, find the list in one paragraph and tick each option against it."
          }
        }
      ]
    },
    {
      "title": "Bringing Back the Dead?",
      "subtitle": "The science and ethics of de-extinction.",
      "paragraphs": [
        {
          "label": "A",
          "text": "In 2003, a team of scientists in Spain achieved something that had never been done before: they brought an extinct animal back to life. The last Pyrenean ibex, a wild mountain goat known locally as the bucardo, had died in northern Spain three years earlier, but researchers had taken and frozen samples of her skin cells. Using the same cloning technique that had produced Dolly the sheep, they placed the nucleus of one of these cells into an egg cell from a domestic goat and implanted the resulting embryos in surrogate mothers. Of the dozens of surrogates that received embryos, only one gave birth, and the newborn died within minutes because of a defect in its lungs. The bucardo had become, briefly, the first animal to go extinct twice."
        },
        {
          "label": "B",
          "text": "Since then, 'de-extinction' has moved from science fiction to serious, if controversial, research. Three broad approaches are now being explored. Cloning, as in the case of the bucardo, is possible only when living cells have been preserved, which rules it out for animals that disappeared long ago. Back-breeding attempts to recover the appearance of an extinct animal by selectively breeding its living descendants; projects in Europe have spent decades breeding cattle that resemble the aurochs, the wild ancestor of modern cows. The most ambitious approach relies on genetic engineering. Because DNA breaks down over time, no complete, working genome survives for long-extinct species such as the woolly mammoth or the passenger pigeon. Instead, scientists propose to read whatever fragments can be recovered and then edit the genes of a close living relative – the Asian elephant in the case of the mammoth – so that it carries some of the extinct animal's traits, such as thick hair or a layer of fat that protects against the cold."
        },
        {
          "label": "C",
          "text": "It is worth being clear about what such a creature would be. An elephant with a few dozen mammoth genes is not a mammoth; it is a cold-adapted elephant. Many supporters of the research now accept this and speak instead of 'functional proxies' – animals that could perform the ecological role of a lost species without being identical to it. This is a more honest description, but it also undermines much of the public appeal of de-extinction, which rests on the romantic notion of seeing a vanished animal walk the earth again. Moreover, much of what made a species what it was cannot be recovered from DNA at all. Many animals learn essential behaviour from their parents and from others of their kind: which routes to migrate along, which foods are safe to eat, how to avoid predators. A passenger pigeon raised by a different species would have no flock to teach it how to be a passenger pigeon."
        },
        {
          "label": "D",
          "text": "Advocates nonetheless make a serious ecological case. They argue that some extinct animals were 'ecosystem engineers' whose activities shaped entire landscapes. Mammoths and other large grazers, the argument runs, trampled shrubs and young trees, maintaining the Arctic grasslands. Restoring such grazing could, in theory, help to keep the ground frozen, because snow that has been trampled flat by heavy animals insulates the soil far less effectively than deep, undisturbed snow, allowing the winter cold to penetrate further. If this slowed the thawing of the permafrost, it could reduce the release of the greenhouse gases stored in the frozen soil. I find this argument intriguing but premature. It depends on herds of many thousands of animals, and a single elephant calf takes almost two years to be born. Even under the most optimistic assumptions, any benefit to the climate would arrive decades too late to matter."
        },
        {
          "label": "E",
          "text": "The ethical objections are of several kinds. The first concerns the welfare of the animals involved. Cloning and genetic engineering have high failure rates, and each attempt puts surrogate mothers through repeated procedures and may produce newborns with serious defects, as the cloned bucardo showed. For an animal as social and intelligent as the elephant, these costs are particularly hard to justify. A second worry, sometimes called 'moral hazard', is that the promise of de-extinction may weaken efforts to protect species that still exist: if extinction can be reversed, it no longer seems so final, and governments may feel less pressure to protect habitats. There is little direct evidence yet that this has happened, but the risk deserves to be taken seriously. Finally, there is the question of money. One study by conservation scientists concluded that the funds needed to recreate and maintain populations of extinct species could, if spent on existing conservation programmes, save several times as many species that are still alive."
        },
        {
          "label": "F",
          "text": "None of this means that the research is worthless. Some of its most valuable results may come from applying its tools to species that are endangered rather than extinct. In 2020, scientists in the United States produced a healthy clone of a black-footed ferret, an endangered species, from cells that had been frozen more than thirty years earlier, restoring some of the genetic variety that the small surviving population had lost. In my view, this is where the real promise lies. Rather than devoting large sums to recreating animals whose habitats have largely disappeared, we should use the same knowledge to keep alive the species we still have. Preventing an extinction will always be cheaper, kinder and more certain than attempting to reverse one."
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
                "text": "Calling recreated animals 'functional proxies' is more accurate than presenting them as revived species.",
                "answer": "YES",
                "why": "The writer says an edited elephant is not a mammoth and calls 'functional proxies' a more honest description.",
                "quote": "This is a more honest description",
                "para": "\"more accurate\" = \"more honest\"",
                "trap": "The writer adds that the term weakens public appeal, but this does not change the view that it is more honest.",
                "tip": "In YES/NO/NOT GIVEN, look for evaluative words such as 'honest', 'worth' or 'premature' that show the writer's opinion."
              },
              {
                "n": 28,
                "text": "An extinct animal's behaviour could be reproduced from its genetic information alone.",
                "answer": "NO",
                "why": "The writer says much of what made a species cannot be recovered from DNA, because many behaviours are learned from others.",
                "quote": "much of what made a species what it was cannot be recovered from DNA at all",
                "para": "\"from its genetic information alone\" contradicts \"cannot be recovered from DNA at all\"",
                "trap": "Paragraph B describes reading DNA fragments to give traits such as thick hair, but those are physical traits, not behaviour.",
                "tip": "Words like 'alone' or 'only' in a statement are often directly contradicted by the writer."
              },
              {
                "n": 29,
                "text": "The ecological argument made by supporters of de-extinction deserves to be taken seriously.",
                "answer": "YES",
                "why": "The writer calls the advocates' ecological case serious and the argument intriguing, though premature.",
                "quote": "Advocates nonetheless make a serious ecological case.",
                "para": "\"deserves to be taken seriously\" = \"a serious ecological case\", \"intriguing\"",
                "trap": "The writer doubts the timing of any benefit, but still treats the argument as serious, so NO is wrong.",
                "tip": "A writer can respect an argument and still doubt it; separate 'is it serious?' from 'is it right?'."
              },
              {
                "n": 30,
                "text": "The possibility that de-extinction could weaken conservation efforts should not be ignored.",
                "answer": "YES",
                "why": "Although there is little evidence yet, the writer says the risk of moral hazard deserves to be taken seriously.",
                "quote": "the risk deserves to be taken seriously",
                "para": "\"should not be ignored\" = \"deserves to be taken seriously\"",
                "trap": "\"Little direct evidence\" may suggest NO, but the writer still says the risk matters.",
                "tip": "Read the whole sentence: a clause after 'but' often gives the writer's real position."
              },
              {
                "n": 31,
                "text": "Private companies are likely to provide most of the future funding for de-extinction research.",
                "answer": "NOT GIVEN",
                "why": "The writer discusses the cost of de-extinction and governments' pressure to protect habitats, but never says who will fund the research.",
                "para": "Funding sources for de-extinction are not discussed.",
                "trap": "Money is discussed in paragraph E, so it is easy to think the writer gives a view on who pays.",
                "tip": "A topic being mentioned (money) is not enough; the specific claim (who will pay) must be there for YES or NO."
              }
            ]
          }
        },
        {
          "instruction": "Complete each sentence with the correct ending, A–H, below.",
          "group": {
            "kind": "match",
            "prompt": "Endings",
            "options": [
              {
                "key": "A",
                "text": "no living cells from them have been kept."
              },
              {
                "key": "B",
                "text": "only broken fragments of its DNA survive today."
              },
              {
                "key": "C",
                "text": "it would have no others of its kind to learn from."
              },
              {
                "key": "D",
                "text": "they are both highly social and intelligent."
              },
              {
                "key": "E",
                "text": "their pregnancies last almost two years."
              },
              {
                "key": "F",
                "text": "it added genetic variety to a small population."
              },
              {
                "key": "G",
                "text": "the habitats they need have largely disappeared."
              },
              {
                "key": "H",
                "text": "the procedure is too costly for most laboratories."
              }
            ],
            "items": [
              {
                "n": 32,
                "text": "Cloning cannot be used to recreate animals that disappeared long ago because",
                "answer": "A",
                "why": "Cloning is possible only when living cells have been preserved, which rules it out for animals that disappeared long ago.",
                "quote": "is possible only when living cells have been preserved, which rules it out for animals that disappeared long ago",
                "para": "\"no living cells from them have been kept\" = only possible \"when living cells have been preserved\"",
                "trap": "B is about the mammoth's DNA surviving only in fragments, which the passage links to genetic engineering, not to cloning.",
                "tip": "When two endings look similar, go back to the exact sentence and check which method each one describes."
              },
              {
                "n": 33,
                "text": "Scientists cannot simply read the complete genome of the woolly mammoth because",
                "answer": "B",
                "why": "DNA breaks down over time, so no complete, working genome survives for long-extinct species such as the mammoth.",
                "quote": "Because DNA breaks down over time, no complete, working genome survives",
                "para": "\"only broken fragments of its DNA survive\" = \"DNA breaks down over time\", \"no complete ... genome survives\", \"whatever fragments can be recovered\"",
                "trap": "A may seem to fit, but the passage connects missing living cells with cloning, not with reading a genome.",
                "tip": "'Because' in the passage is a strong signal for a sentence-ending question about reasons."
              },
              {
                "n": 34,
                "text": "A recreated passenger pigeon might not behave like the original species because",
                "answer": "C",
                "why": "A passenger pigeon raised by a different species would have no flock to teach it how to behave.",
                "quote": "would have no flock to teach it how to be a passenger pigeon",
                "para": "\"no others of its kind to learn from\" = \"no flock to teach it\"",
                "trap": "G (lost habitats) appears in paragraph F about recreating animals in general, not about learned behaviour.",
                "tip": "Make sure the ending completes the stem logically: behaviour links to learning, not to habitat."
              },
              {
                "n": 35,
                "text": "The writer believes the welfare costs are especially hard to justify for elephants because",
                "answer": "D",
                "why": "The writer says these costs are particularly hard to justify for an animal as social and intelligent as the elephant.",
                "quote": "For an animal as social and intelligent as the elephant, these costs are particularly hard to justify.",
                "para": "\"especially hard to justify\" = \"particularly hard to justify\"",
                "trap": "E is true of elephants (almost two years to be born), but the writer uses it to argue about the climate, not welfare.",
                "tip": "A true fact can still be the wrong ending if the passage uses it to support a different point."
              },
              {
                "n": 36,
                "text": "The cloning of the black-footed ferret was valuable because",
                "answer": "F",
                "why": "The clone restored some of the genetic variety that the small surviving population had lost.",
                "quote": "restoring some of the genetic variety that the small surviving population had lost",
                "para": "\"added genetic variety to a small population\" = \"restoring some of the genetic variety that the small surviving population had lost\"",
                "trap": "The cells were frozen for thirty years, but the age of the cells is not why the clone mattered.",
                "tip": "Look for the result in a participle clause ('restoring...'); it often explains why something mattered."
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
                "text": "What is the writer's main purpose in the first paragraph?",
                "options": [
                  "to explain how Dolly the sheep was produced",
                  "to describe how and why the Pyrenean ibex became extinct",
                  "to argue that cloning should be banned",
                  "to show the problems of an early attempt at de-extinction"
                ],
                "answer": "D",
                "why": "The paragraph describes the first de-extinction attempt and its failure, ending with the bucardo going extinct twice.",
                "quote": "The bucardo had become, briefly, the first animal to go extinct twice.",
                "para": "\"problems of an early attempt\" = only one birth, the newborn \"died within minutes\"",
                "trap": "Dolly is mentioned only to name the technique (A), and the writer never calls for a ban (C).",
                "tip": "For a 'purpose' question, ask why the writer tells this story, not just what the story says."
              },
              {
                "n": 38,
                "text": "In the second paragraph, the aurochs is given as an example of",
                "options": [
                  "an animal brought back by cloning.",
                  "an animal recreated in a laboratory through the use of genetic engineering.",
                  "an extinct animal whose appearance is being recreated by selective breeding.",
                  "the closest living relative of an extinct species."
                ],
                "answer": "C",
                "why": "Back-breeding projects in Europe have bred cattle that resemble the aurochs, the wild ancestor of modern cows.",
                "quote": "projects in Europe have spent decades breeding cattle that resemble the aurochs",
                "para": "\"appearance is being recreated by selective breeding\" = \"recover the appearance ... by selectively breeding\"",
                "trap": "D sounds possible because the aurochs is an ancestor of cows, but the closest living relative example is the Asian elephant.",
                "tip": "Identify which of the listed methods each example belongs to; examples usually follow the method they illustrate."
              },
              {
                "n": 39,
                "text": "According to the writer, restoring large grazing animals in the Arctic would not help the climate in time because",
                "options": [
                  "elephants could not survive the Arctic cold.",
                  "building up large herds would take too long.",
                  "trampled snow is a better insulator than deep snow.",
                  "most of the permafrost has already thawed."
                ],
                "answer": "B",
                "why": "The plan needs herds of many thousands, and each calf takes almost two years to be born, so benefits would come decades too late.",
                "quote": "any benefit to the climate would arrive decades too late to matter",
                "para": "\"would not help the climate in time\" = \"decades too late to matter\"",
                "trap": "C reverses the passage: trampled snow insulates the soil less effectively than deep snow.",
                "tip": "Watch for options that reverse a comparison; check which side is 'more' and which is 'less'."
              },
              {
                "n": 40,
                "text": "Which of the following best summarises the writer's conclusion?",
                "options": [
                  "De-extinction research should be stopped immediately.",
                  "The tools of de-extinction are best used to protect species that still survive.",
                  "Extinct animals should be recreated only where their habitats remain.",
                  "Governments should spend more on de-extinction than on conservation."
                ],
                "answer": "B",
                "why": "The writer says the research is not worthless and that its real promise lies in keeping alive the species we still have.",
                "quote": "we should use the same knowledge to keep alive the species we still have",
                "para": "\"protect species that still survive\" = \"keep alive the species we still have\"",
                "trap": "A is too strong: the writer begins the last paragraph by saying the research is not worthless.",
                "tip": "The writer's conclusion is often signalled by phrases such as 'In my view' near the end."
              }
            ]
          }
        }
      ]
    }
  ]
};
