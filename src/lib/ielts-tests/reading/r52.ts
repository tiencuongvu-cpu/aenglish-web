import type { ReadingTest } from "../types";

/** Academic Reading Test 52. Original passages written for Aenglish. */
export const R52: ReadingTest = {
  "id": "reading-52",
  "skill": "reading",
  "title": "Academic Reading Test 52",
  "topics": [
    "The Antikythera mechanism",
    "How the immune system remembers infections",
    "Should robots help care for older people?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "The Antikythera Mechanism",
      "subtitle": "How a lump of corroded bronze from a shipwreck changed our view of ancient technology.",
      "paragraphs": [
        {
          "text": "In the spring of 1900, a group of sponge divers from the island of Symi were sheltering from a storm near Antikythera, a small island between Crete and the Greek mainland. When the weather cleared, one of them dived to look for sponges and returned to the surface with a strange report: the seabed, more than 40 metres down, was scattered with bronze and marble figures. The divers had found the wreck of a large cargo ship from the ancient world. Over the following months, with the support of the Greek government, they brought up statues, glassware, pottery and coins. It was one of the first major underwater archaeological operations in history, and it was carried out without modern diving equipment. The work was dangerous: one diver died and two others were left paralysed after returning to the surface too quickly."
        },
        {
          "text": "Among the objects taken to the National Archaeological Museum in Athens was a shapeless lump of corroded bronze and wood, roughly the size of a large book. For several months nobody paid it much attention. Then, in 1902, as the wood dried out and the lump split apart, the archaeologist Valerios Stais noticed that one of the pieces contained a toothed wheel. Gears of this kind were not thought to have existed in ancient Greece, and many experts concluded that the object must be a later item that had somehow become mixed up with the wreck. Others suggested it was a kind of astrolabe, a far simpler astronomical instrument. With the technology of the time, there was no way to look inside the fragments, and the puzzle remained unsolved for half a century."
        },
        {
          "text": "The first serious attempt to understand the device was made by the British-born physicist and historian Derek de Solla Price, who began studying it in the 1950s. Working with a Greek radiologist, he used X-ray and gamma-ray images to see the hidden gears, and in 1974 he published his conclusions in a study entitled Gears from the Greeks. Price counted the teeth on the wheels and argued that the mechanism was a calculating machine for showing the positions of the sun and moon. His reconstruction contained mistakes, but his central claim, that the ancient Greeks had built a geared device of real complexity, has been confirmed by every study since. Later, a curator at the Science Museum in London spent many years examining the fragments and building working models, adding important details that Price had missed."
        },
        {
          "text": "The most dramatic advances came in 2005, when an international team brought new imaging equipment to Athens. One machine, weighing several tonnes, produced three-dimensional X-ray scans that showed every surviving gear in detail. Another, which photographed the surfaces under light from many different angles, made it possible to read faint inscriptions that had been invisible to the naked eye. In all, the team identified thousands of letters of Greek text, some of which turned out to be a kind of instruction manual explaining what the device displayed. Today the mechanism survives as 82 fragments, which together hold 30 bronze gears, although the original almost certainly contained many more."
        },
        {
          "text": "What these studies revealed was astonishing. The mechanism was housed in a wooden case and was operated by turning a handle on its side. On the front, pointers moved around a dial marked with the signs of the zodiac and the days of the Egyptian calendar, showing the positions of the sun and moon on any chosen date, while a small rotating ball, half pale and half dark, showed the phase of the moon. On the back, two large spiral dials tracked long astronomical cycles. One of these predicted eclipses of the sun and moon, giving their month and, in some cases, even the time of day. Most ingeniously, a pair of gears linked by a pin and a slot made the moon pointer speed up and slow down, reproducing the way the moon appears to move faster at some points in its orbit than at others. A smaller dial showed a four-year cycle of athletic games, among them the Olympics."
        },
        {
          "text": "Who built the device, and exactly when, remains uncertain. The style of the lettering suggests that it was made in the second century BC, somewhat earlier than the ship sank, and some researchers have argued that its eclipse calendar begins in the 200s BC. The astronomical theories it uses are associated with Greek scholars such as Hipparchus, who worked on the island of Rhodes, and the Roman writer Cicero described similar devices built by Greek scientists. Yet nothing remotely like it has survived from the ancient world, and no device of comparable complexity is known until the astronomical clocks of medieval Europe, more than a thousand years later. For historians, the mechanism is a warning against assuming that technology simply advances in a straight line: knowledge of this kind could be developed, and then almost entirely lost."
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
                "text": "The divers who found the wreck were searching for ancient objects at the time.",
                "answer": "FALSE",
                "why": "The diver went down to look for sponges, not for ancient objects; the wreck was found by chance.",
                "quote": "one of them dived to look for sponges",
                "para": "\"searching for ancient objects\" contradicts \"dived to look for sponges\"",
                "trap": "Statues and coins were brought up later, so it is easy to think the divers were looking for them from the start.",
                "tip": "Check the purpose of an action: what people were looking for may differ from what they found."
              },
              {
                "n": 2,
                "text": "Some of the divers suffered serious harm during the recovery work.",
                "answer": "TRUE",
                "why": "The recovery was dangerous: one diver died and two were left paralysed.",
                "quote": "one diver died and two others were left paralysed",
                "para": "\"suffered serious harm\" = \"died\" and \"were left paralysed\"; \"the recovery work\" = \"The work\"",
                "trap": "\"Some\" may seem too vague, but one death and two paralysed divers are clearly more than one person being harmed.",
                "tip": "General words in a statement (\"serious harm\") often sum up specific details in the passage (\"died\", \"paralysed\")."
              },
              {
                "n": 3,
                "text": "The importance of the mechanism was recognised as soon as it reached the museum.",
                "answer": "FALSE",
                "why": "Nobody paid the lump much attention for several months after it arrived in Athens.",
                "quote": "For several months nobody paid it much attention.",
                "para": "\"recognised as soon as it reached the museum\" contradicts \"For several months nobody paid it much attention\"",
                "trap": "The passage later calls the discovery astonishing, but that was decades afterwards, not on arrival.",
                "tip": "Time phrases such as \"as soon as\" are often what makes a statement FALSE; compare them with the passage's timing."
              },
              {
                "n": 4,
                "text": "Some experts believed the object had not originally been part of the ship's cargo.",
                "answer": "TRUE",
                "why": "Many experts thought it must be a later item that had become mixed up with the wreck.",
                "quote": "the object must be a later item that had somehow become mixed up with the wreck",
                "para": "\"had not originally been part of the ship's cargo\" = \"a later item that had somehow become mixed up with the wreck\"",
                "trap": "The next sentence gives another view (a simple astrolabe), but the statement only says \"some experts\", so one group is enough.",
                "tip": "\"Some experts\" in a statement is TRUE if at least one group in the passage held that view."
              },
              {
                "n": 5,
                "text": "Price's study was widely accepted by other experts when it was first published.",
                "answer": "NOT GIVEN",
                "why": "The passage says Price's central claim has been confirmed since, but it says nothing about how experts reacted in 1974.",
                "para": "\"has been confirmed by every study since\" is about later research, not about the first reaction to the book.",
                "trap": "\"Confirmed by every study since\" sounds like acceptance, but later confirmation is not the same as acceptance at the time.",
                "tip": "Separate what happened later from what happened at the time; if the passage gives only one, the other is NOT GIVEN."
              },
              {
                "n": 6,
                "text": "The 2005 team brought its equipment to Athens because the fragments were not allowed to leave Greece.",
                "answer": "NOT GIVEN",
                "why": "The passage says the team brought equipment to Athens, but it gives no reason for this.",
                "para": "\"brought new imaging equipment to Athens\" is stated; the reason in the statement is not.",
                "trap": "It seems a likely reason, but the passage never says the fragments could not be moved.",
                "tip": "When a statement adds a reason with \"because\", check that the passage gives the same reason, not just the same event."
              },
              {
                "n": 7,
                "text": "All of the gears from the original mechanism have now been found.",
                "answer": "FALSE",
                "why": "Only 30 gears survive, and the original almost certainly had many more.",
                "quote": "the original almost certainly contained many more",
                "para": "\"All of the gears ... have now been found\" contradicts \"the original almost certainly contained many more\"",
                "trap": "The scans \"showed every surviving gear\", but \"every surviving\" gear is not every gear that once existed.",
                "tip": "Watch for small limiting words such as \"surviving\"; they can change the meaning of \"every\" or \"all\"."
              }
            ]
          }
        },
        {
          "instruction": "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "How the Antikythera mechanism worked",
            "lines": [
              "## Using the device",
              "- kept in a wooden case and worked by turning a {8}",
              "## Front",
              "- pointers showed the sun and moon against the zodiac and the days of the {9} calendar",
              "- a ball that turned showed the moon's {10}",
              "## Back",
              "- two large {11} dials followed long astronomical cycles",
              "- one of these could predict {12}, sometimes with the time of day",
              "## Inside",
              "- two gears joined by a pin and a {13} made the moon pointer change speed"
            ],
            "answers": {
              "8": {
                "a": [
                  "handle"
                ],
                "why": "The mechanism was housed in a wooden case and operated by turning a handle on its side.",
                "quote": "was operated by turning a handle on its side",
                "para": "\"worked by turning a\" = \"was operated by turning a\"",
                "trap": "\"Case\" is in the same sentence, but the case held the device; it was not turned.",
                "tip": "Look for the verb in the notes (\"turning\") and copy the noun that follows it in the passage."
              },
              "9": {
                "a": [
                  "Egyptian"
                ],
                "why": "The front dial was marked with the zodiac and the days of the Egyptian calendar.",
                "quote": "the days of the Egyptian calendar",
                "para": "\"the days of the ... calendar\" is the same in the passage",
                "trap": "\"Greek\" may seem likely for a Greek device, but the passage names the Egyptian calendar.",
                "tip": "Do not use your own knowledge; copy the word the passage actually uses."
              },
              "10": {
                "a": [
                  "phase"
                ],
                "why": "A small rotating ball, half pale and half dark, showed the phase of the moon.",
                "quote": "showed the phase of the moon",
                "para": "\"a ball that turned\" = \"a small rotating ball\"; \"the moon's ...\" = \"the ... of the moon\"",
                "trap": "\"Position\" is also linked to the moon, but positions were shown by the pointers, not the ball.",
                "tip": "Notes often change \"the X of the moon\" into \"the moon's X\"; look for both patterns."
              },
              "11": {
                "a": [
                  "spiral"
                ],
                "why": "On the back, two large spiral dials tracked long astronomical cycles.",
                "quote": "two large spiral dials tracked long astronomical cycles",
                "para": "\"followed\" = \"tracked\"; \"two large ... dials\" is the same in the passage",
                "trap": "\"Smaller\" describes the dial for the athletic games, not the two large dials on the back.",
                "tip": "A gap between an adjective and a noun usually needs another adjective."
              },
              "12": {
                "a": [
                  "eclipses"
                ],
                "why": "One of the back dials predicted eclipses of the sun and moon, in some cases with the time of day.",
                "quote": "One of these predicted eclipses of the sun and moon",
                "para": "\"could predict\" = \"predicted\"; \"sometimes\" = \"in some cases\"",
                "trap": "\"Cycles\" is in the line before, but the dials tracked cycles; what one of them predicted was eclipses.",
                "tip": "Check plural or singular: the passage says \"eclipses\", and the notes need the same form."
              },
              "13": {
                "a": [
                  "slot"
                ],
                "why": "A pair of gears linked by a pin and a slot made the moon pointer speed up and slow down.",
                "quote": "a pair of gears linked by a pin and a slot",
                "para": "\"two gears joined by\" = \"a pair of gears linked by\"; \"change speed\" = \"speed up and slow down\"",
                "trap": "\"Pointer\" comes later in the sentence, but it is what the gears moved, not what joined them.",
                "tip": "When a pair of nouns is joined by \"and\", the gap often needs the second noun of the pair."
              }
            }
          }
        }
      ]
    },
    {
      "title": "How the Immune System Remembers",
      "subtitle": "Why some diseases strike only once, and why others return.",
      "paragraphs": [
        {
          "label": "A",
          "text": "In 430 BC, during a devastating epidemic in Athens, the historian Thucydides noticed something curious. Those who had caught the disease and recovered, he wrote, were never attacked a second time, or at least not fatally. More than two thousand years later, in 1846, a young Danish doctor named Peter Panum was sent to the Faroe Islands, where measles had broken out after an absence of 65 years. Thousands of islanders fell ill, but Panum observed that elderly people who had caught measles as children during the previous epidemic escaped completely. Their protection had lasted for well over half a century, without any further contact with the disease."
        },
        {
          "label": "B",
          "text": "We now know that this lasting protection is the work of the adaptive immune system, and in particular of two kinds of white blood cell, known as B cells and T cells. The body contains billions of these cells, and each one carries receptors with a slightly different shape, so that between them they can recognise almost any molecule a germ might produce. When an infection begins, only the few cells whose receptors happen to fit the invader are activated. These cells then divide rapidly, producing a large army of identical copies: B cells release antibodies, proteins that attach themselves to the germ and mark it for destruction, while some T cells kill infected cells directly. This first response is slow, typically taking a week or more to reach full strength, which is why we can be ill for some time before recovering. Once the infection is defeated, the great majority of these cells die, since maintaining such a huge army would waste the body's energy. A small proportion, however, survive as memory cells."
        },
        {
          "label": "C",
          "text": "If the same germ returns, memory cells give the body a crucial head start. There are far more of them than there were of the original cells that recognised the germ, so the invader is likely to be detected sooner, and they need less stimulation before they become active. As a result, the second response is both faster and stronger, and the infection is frequently cleared before the person notices any symptoms at all. The antibodies produced in this second response also tend to fit the germ more closely. During the first infection, activated B cells gather in small structures in the lymph nodes called germinal centres, where the genes that shape their antibodies mutate at a high rate. Cells whose antibodies bind more tightly are selected to survive and multiply, so that the quality of the response improves over time, a process known as affinity maturation."
        },
        {
          "label": "D",
          "text": "Where is this memory stored? Part of the answer lies in the bone marrow, where long-lived plasma cells, which develop from B cells, settle after an infection and carry on releasing antibodies, sometimes for the rest of a person's life. Some memory T cells circulate through the blood, while others, known as tissue-resident memory cells, remain permanently in places where infections often begin, such as the skin, the lungs and the lining of the gut. Such memory can be remarkably durable. In 2008, researchers found that people who had lived through the influenza pandemic of 1918 still carried antibodies against that virus ninety years later."
        },
        {
          "label": "E",
          "text": "Not all immune memory, though, is so reliable. Protection from some vaccines, such as the one against tetanus, gradually declines, which is why adults are advised to have booster doses at intervals. With other diseases, the difficulty lies with the germ rather than the host. Influenza viruses constantly change the proteins on their surface, so that antibodies made against last year's strain may barely recognise this year's, and a new vaccine is needed almost every season. Memory can even work against us. The first strains of influenza a person meets in childhood appear to shape their responses for life, so that the immune system tends to react to a new strain by producing antibodies against an older one it already knows. Scientists call this effect imprinting."
        },
        {
          "label": "F",
          "text": "Perhaps the most striking example of memory being lost comes from measles itself. As well as causing illness, the measles virus infects and destroys memory cells. Studies published in 2019 compared blood samples taken from unvaccinated children before and after they caught measles, and found that the infection had wiped out a substantial part of their existing antibodies, in some cases more than half. In effect, their immune systems had partly forgotten infections they had already overcome. This 'immune amnesia' may last for two or three years, which means that the measles vaccine probably saves far more lives than measles alone would suggest."
        },
        {
          "label": "G",
          "text": "For a long time, memory was thought to belong only to the adaptive system. The innate immune system, which provides the body's first and fastest line of defence, was regarded as having no ability to learn from experience. That view is now being revised. Researchers have found that innate cells exposed to certain germs or vaccines can respond more vigorously to later infections, even unrelated ones, for months afterwards, a phenomenon now called trained immunity. Some of the first clues came from observations that the BCG vaccine, developed a century ago against tuberculosis, seemed to reduce deaths from other infections in young children. This kind of memory is shorter and less precise than that of B and T cells, but understanding it could help scientists to design vaccines that offer broader protection."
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
                "text": "the reason why most of the cells made during an infection do not survive",
                "answer": "B",
                "why": "Paragraph B says most cells die after an infection because keeping such a huge army would waste the body's energy.",
                "quote": "since maintaining such a huge army would waste the body's energy",
                "para": "\"do not survive\" = \"die\"; \"the reason why\" = \"since\"",
                "trap": "Paragraph F also describes cells being destroyed, but those are memory cells killed by the measles virus.",
                "tip": "\"The reason why\" often matches a linking word such as \"since\" or \"because\"; find the link, not just the topic."
              },
              {
                "n": 15,
                "text": "a description of how antibodies become a better fit for a germ",
                "answer": "C",
                "why": "Paragraph C explains that B cells in germinal centres mutate, and those whose antibodies bind more tightly are selected.",
                "quote": "Cells whose antibodies bind more tightly are selected to survive and multiply",
                "para": "\"become a better fit\" = \"fit the germ more closely\" and \"bind more tightly\"",
                "trap": "Paragraph B introduces antibodies, but only says what they do, not how they improve.",
                "tip": "When a key word (antibodies) appears in several paragraphs, look for the one that matches the action in the question."
              },
              {
                "n": 16,
                "text": "a doctor's observation that some older people avoided an illness",
                "answer": "A",
                "why": "Paragraph A describes Peter Panum noticing that elderly islanders who had had measles as children escaped the 1846 epidemic.",
                "quote": "Panum observed that elderly people who had caught measles as children during the previous epidemic escaped completely",
                "para": "\"a doctor's observation\" = \"Panum observed\"; \"older people\" = \"elderly people\"; \"avoided an illness\" = \"escaped completely\"",
                "trap": "Paragraph D mentions survivors of the 1918 pandemic, but they were studied by researchers and did not avoid that illness.",
                "tip": "Check every part of the information: here it must be a doctor, older people and avoiding illness."
              },
              {
                "n": 17,
                "text": "examples of parts of the body where some memory cells remain permanently",
                "answer": "D",
                "why": "Paragraph D names the skin, the lungs and the lining of the gut as places where tissue-resident memory cells stay.",
                "quote": "remain permanently in places where infections often begin, such as the skin, the lungs and the lining of the gut",
                "para": "\"parts of the body\" = \"places ... such as the skin, the lungs and the lining of the gut\"; \"remain permanently\" is the same",
                "trap": "Lymph nodes appear in paragraph C, but B cells only gather there during an infection; they are not said to stay.",
                "tip": "\"Examples of\" in the question means the paragraph will list items, often after \"such as\"."
              },
              {
                "n": 18,
                "text": "mention of a vaccine that seemed to help against diseases other than its target",
                "answer": "G",
                "why": "Paragraph G says the BCG vaccine, made against tuberculosis, seemed to reduce deaths from other infections.",
                "quote": "seemed to reduce deaths from other infections in young children",
                "para": "\"diseases other than its target\" = \"other infections\" besides tuberculosis",
                "trap": "Paragraph E mentions tetanus and flu vaccines, but only to show that protection fades or needs updating.",
                "tip": "Do not stop at the first paragraph that mentions the key word (vaccine); read on to see which one matches the whole idea."
              }
            ],
            "reuse": false
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "When immune memory is less reliable",
            "lines": [
              "Immune memory does not always last or work well. Protection from some vaccines, such as the tetanus vaccine, slowly weakens, so adults are advised to have {19} doses from time to time. Influenza causes a different problem, because the virus keeps changing the proteins on its {20}, which means that a new vaccine is required nearly every {21}. In addition, the flu strains that people meet during {22} seem to influence how they react to the disease for the rest of their lives, an effect known as imprinting."
            ],
            "answers": {
              "19": {
                "a": [
                  "booster"
                ],
                "why": "Protection from the tetanus vaccine declines, so adults are advised to have booster doses at intervals.",
                "quote": "adults are advised to have booster doses at intervals",
                "para": "\"from time to time\" = \"at intervals\"; \"slowly weakens\" = \"gradually declines\"",
                "trap": "\"Tetanus\" is already given in the summary; the gap needs the kind of dose.",
                "tip": "The word before \"doses\" must describe the doses; copy the adjective-like word that sits there in the passage."
              },
              "20": {
                "a": [
                  "surface"
                ],
                "why": "Influenza viruses constantly change the proteins on their surface.",
                "quote": "Influenza viruses constantly change the proteins on their surface",
                "para": "\"keeps changing\" = \"constantly change\"; \"its\" = \"their\"",
                "trap": "\"Strain\" appears in the same sentence, but the proteins are on the surface; a strain is a type of virus.",
                "tip": "After \"on its\", you need a noun for a place or part of something."
              },
              "21": {
                "a": [
                  "season"
                ],
                "why": "Because flu changes, a new vaccine is needed almost every season.",
                "quote": "a new vaccine is needed almost every season",
                "para": "\"required nearly every\" = \"needed almost every\"",
                "trap": "\"Year\" may sound natural here, but the passage says \"season\", and \"year\" is used about strains, not vaccines.",
                "tip": "Copy the passage's word even if a more common word seems to fit; only words from the text score."
              },
              "22": {
                "a": [
                  "childhood"
                ],
                "why": "The first flu strains a person meets in childhood appear to shape their responses for life.",
                "quote": "The first strains of influenza a person meets in childhood appear to shape their responses for life",
                "para": "\"meet during\" = \"meets in\"; \"for the rest of their lives\" = \"for life\"",
                "trap": "\"Life\" is in the same sentence, but it is how long the effect lasts, not when the strains are met.",
                "tip": "Check that your word fits grammatically: \"during\" needs a noun for a time or period."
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
            "text": "Which TWO reasons does the writer give for the second response to a germ being faster than the first?",
            "options": [
              "Memory cells are present in greater numbers.",
              "Memory cells need less stimulation to become active.",
              "Memory cells produce a different kind of antibody.",
              "Memory cells are kept close to the skin.",
              "Memory cells can recognise several different germs."
            ],
            "answer": [
              "A",
              "B"
            ],
            "why": "Paragraph C says there are far more memory cells than original cells, and they need less stimulation before they become active.",
            "quote": "they need less stimulation before they become active",
            "para": "A = \"There are far more of them\"; B = \"need less stimulation before they become active\"",
            "trap": "C is wrong: antibodies \"fit the germ more closely\", but they are not a different kind. D mixes in tissue-resident cells from paragraph D; E describes trained immunity in paragraph G.",
            "tip": "For Choose TWO, find the paragraph first, then tick only options whose idea is stated there, not merely connected."
          }
        },
        {
          "instruction": "Answer the questions below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "NO MORE THAN TWO WORDS",
            "lines": [
              "What name is given to the loss of immune memory caused by measles? {25}",
              "What term describes the ability of innate cells to respond more strongly to later infections? {26}"
            ],
            "answers": {
              "25": {
                "a": [
                  "immune amnesia"
                ],
                "why": "Measles destroys memory cells so that the body partly forgets past infections; this is called 'immune amnesia'.",
                "quote": "This 'immune amnesia' may last for two or three years",
                "para": "\"the loss of immune memory\" = \"immune systems had partly forgotten infections\"",
                "trap": "\"Memory cells\" is two words from the same paragraph, but it names the cells destroyed, not the effect.",
                "tip": "Short-answer questions asking for a \"name\" or \"term\" often point to words in quotation marks or after \"called\"."
              },
              "26": {
                "a": [
                  "trained immunity"
                ],
                "why": "Innate cells exposed to certain germs or vaccines can respond more vigorously later, which is called trained immunity.",
                "quote": "a phenomenon now called trained immunity",
                "para": "\"respond more strongly\" = \"respond more vigorously\"; \"term describes\" = \"now called\"",
                "trap": "\"Innate immune system\" is three words and names the whole system, not the ability.",
                "tip": "Count the words before you write: an answer of the right meaning but too many words scores nothing."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Should Robots Care for Older People?",
      "subtitle": "Machines may ease a growing shortage of carers, but only if they are used for the right tasks.",
      "paragraphs": [
        {
          "text": "Almost every wealthy country is ageing. In Japan, more than a quarter of the population is already over 65, and similar proportions are expected across much of Europe and East Asia within a generation. People are living longer, often with several long-term conditions, and the number who need daily help with washing, dressing, eating and moving around is rising steeply. At the same time, the supply of people willing to do this work is not keeping pace. Care work is physically demanding, emotionally draining and, in most countries, poorly paid. The Japanese government has warned of a shortfall of several hundred thousand care workers within two decades, and care homes across Europe already struggle to fill vacancies. Into this gap, engineers and policymakers have proposed an obvious candidate: the robot."
        },
        {
          "text": "The range of machines on offer is wider than the word 'robot' suggests. Some are essentially powered tools: wearable suits that help carers lift a person from a bed to a wheelchair without injuring their own backs, or beds that convert into wheelchairs. Others are designed to monitor, such as sensors under mattresses or in ceilings that detect when a resident gets up at night or has fallen. A third group is intended for social interaction, from robots that lead exercise sessions to soft, animal-shaped companions. The best known of these is a robotic baby seal, developed in Japan and used in care homes in many countries since the 2000s, which responds to touch and voice by moving its head, opening its eyes and making gentle sounds."
        },
        {
          "text": "Enthusiasts argue that such machines can only make care better. A robot does not become tired at the end of a twelve-hour shift, does not lose patience and does not need a salary. Lifting devices protect carers from back injuries that drive many of them out of the profession. Several small studies have reported that residents with dementia who spend time with the robotic seal appear calmer and need fewer sedative drugs. And some older people say they would rather be helped to the toilet by a machine than by a stranger, because it spares them embarrassment. These are serious points, and critics who dismiss all care robots as cold or dehumanising have, in my view, rarely spent much time in an understaffed care home at night."
        },
        {
          "text": "Yet the evidence from places that have actually introduced robots is more sobering than the advertising. Japan has spent heavily on developing and subsidising care robots, but surveys suggest that only a small minority of care homes use them regularly. An anthropologist who spent months observing a Japanese care home that took part in a government trial found that the machines often created more work rather than less. Staff had to move the robots around, charge them, clean them, keep residents interested in them and deal with them when they went wrong. One lifting machine took a long time to set up and was impractical in small rooms. After the trial ended, most of the robots were put away in a cupboard. The lesson, I would argue, is not that the technology is useless but that it was designed with little understanding of what care work actually involves."
        },
        {
          "text": "A deeper objection concerns what care is for. Washing and feeding someone are not merely technical tasks to be completed as efficiently as possible; for many older people, they are among the few moments in the day when someone touches them, speaks to them and pays attention to them as individuals. If robots are introduced chiefly to cut costs, the likely result is that these human moments will disappear, and residents who are already isolated will become lonelier still. There is also a question of honesty. A resident with advanced dementia who strokes a robotic seal may believe that it is a living animal, and some ethicists regard this as a form of deception that fails to respect the person's dignity. I am less troubled by this than they are; we do not usually accuse parents of deceiving their children when they give them a teddy bear. The worry becomes serious, however, if machines are used to provide the appearance of companionship in place of the real thing."
        },
        {
          "text": "Privacy raises further concerns. Monitoring systems work by collecting information about people's most intimate moments, and it is often unclear who owns these data, how long they are kept and whether they might be passed to insurers or relatives without the resident's consent. Older people, especially those with memory problems, are poorly placed to object. Clear rules on these questions should be agreed before such systems are widely installed, not afterwards."
        },
        {
          "text": "So should robots help to care for older people? I believe they should, but on two conditions. The first is that they take over the tasks that harm carers, or that residents themselves would prefer not to share with another person, freeing human staff for the conversation and companionship that no machine can supply. The second is that carers and residents are involved in designing and testing them from the start, rather than being presented with finished products by engineers who have never worked a night shift. Robots will not solve the care crisis on their own; that will require better pay and greater respect for the people who do this work. Used wisely, however, they could make that work less exhausting and give carers more time to be what residents value most: human."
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
                "text": "In the first paragraph, the writer describes the nature of care work in order to",
                "options": [
                  "explain why there are not enough people to do it.",
                  "argue that care workers deserve higher pay.",
                  "show that robots could do it more efficiently.",
                  "suggest that older people often receive poor care."
                ],
                "answer": "A",
                "why": "The writer says the supply of care workers is not keeping pace, and then explains that the work is demanding, draining and poorly paid.",
                "quote": "Care work is physically demanding, emotionally draining and, in most countries, poorly paid.",
                "para": "\"not enough people to do it\" = \"the supply of people willing to do this work is not keeping pace\"",
                "trap": "B is tempting because \"poorly paid\" is mentioned and the writer calls for better pay at the end, but not in the first paragraph.",
                "tip": "For \"in order to\" questions, ask what the detail does in its paragraph, not what the writer says elsewhere."
              },
              {
                "n": 28,
                "text": "What does the writer say about the robotic seal?",
                "options": [
                  "It was designed especially for people with dementia.",
                  "It reacts when people touch it or talk to it.",
                  "It is used mainly in Japanese care homes.",
                  "It can lead groups of residents in exercise."
                ],
                "answer": "B",
                "why": "The seal responds to touch and voice by moving its head, opening its eyes and making sounds.",
                "quote": "which responds to touch and voice by moving its head",
                "para": "\"reacts when people touch it or talk to it\" = \"responds to touch and voice\"",
                "trap": "C is wrong because it is used \"in many countries\"; D describes a different kind of social robot.",
                "tip": "When options mix details from one sentence, check which subject each detail belongs to."
              },
              {
                "n": 29,
                "text": "The writer suggests that some critics of care robots",
                "options": [
                  "have little first-hand knowledge of the problems robots are meant to solve.",
                  "have not read the studies about residents with dementia.",
                  "are mainly concerned about the cost of buying and repairing the machines.",
                  "fail to see that older people prefer machines to humans."
                ],
                "answer": "A",
                "why": "The writer says critics who dismiss all care robots have rarely spent much time in an understaffed care home at night.",
                "quote": "have, in my view, rarely spent much time in an understaffed care home at night",
                "para": "\"little first-hand knowledge\" = \"rarely spent much time in\"; \"the problems\" = \"an understaffed care home\"",
                "trap": "D goes too far: only \"some older people\" prefer a machine, and only for one personal task.",
                "tip": "Phrases like \"in my view\" mark the writer's opinion; the answer to a writer's-view question is usually close by."
              },
              {
                "n": 30,
                "text": "Why does the writer mention a teddy bear?",
                "options": [
                  "to show that people of all ages need comfort",
                  "to argue that a comforting object is not necessarily a form of deception",
                  "to suggest that care robots should be designed to look like toys",
                  "to criticise ethicists for treating older people like children"
                ],
                "answer": "B",
                "why": "The writer uses the teddy bear to show that giving someone a comforting object is not normally seen as deceiving them.",
                "quote": "we do not usually accuse parents of deceiving their children when they give them a teddy bear",
                "para": "\"not necessarily a form of deception\" = \"we do not usually accuse parents of deceiving\"",
                "trap": "D is tempting because the writer disagrees with the ethicists, but the writer never accuses them of treating older people like children.",
                "tip": "An example in an argument usually supports the sentence just before it; read that sentence to find its purpose."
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
                "text": "The arguments in favour of care robots deserve to be taken seriously.",
                "answer": "YES",
                "why": "After listing the enthusiasts' arguments, the writer says they are serious points.",
                "quote": "These are serious points",
                "para": "\"deserve to be taken seriously\" = \"These are serious points\"",
                "trap": "The paragraph begins with what \"enthusiasts argue\", which is not the writer's view, but the writer then agrees with them.",
                "tip": "When a paragraph reports other people's views, look for the writer's own comment, often at the end."
              },
              {
                "n": 32,
                "text": "The results of the Japanese trial show that care robots are of no real use.",
                "answer": "NO",
                "why": "The writer says the lesson of the trial is not that the technology is useless.",
                "quote": "The lesson, I would argue, is not that the technology is useless",
                "para": "\"of no real use\" contradicts \"not that the technology is useless\"",
                "trap": "The robots were put away in a cupboard, which seems to support the statement, but the writer draws a different lesson.",
                "tip": "Facts in the passage can seem to prove a statement; for YES/NO, what matters is the conclusion the writer draws."
              },
              {
                "n": 33,
                "text": "Robots introduced mainly to save money are likely to make residents more isolated.",
                "answer": "YES",
                "why": "The writer says that if robots are brought in chiefly to cut costs, isolated residents will become lonelier still.",
                "quote": "If robots are introduced chiefly to cut costs, the likely result is that these human moments will disappear, and residents who are already isolated will become lonelier still",
                "para": "\"mainly to save money\" = \"chiefly to cut costs\"; \"more isolated\" = \"lonelier still\"",
                "trap": "\"If\" may make the claim seem uncertain, but the statement also uses a condition (\"introduced mainly to save money\").",
                "tip": "A statement with a condition matches a passage sentence with \"if\"; check that both the condition and the result agree."
              },
              {
                "n": 34,
                "text": "Letting a resident with dementia believe a robotic seal is alive is as troubling as some ethicists claim.",
                "answer": "NO",
                "why": "The writer says they are less troubled by this than the ethicists are.",
                "quote": "I am less troubled by this than they are",
                "para": "\"as troubling as some ethicists claim\" contradicts \"less troubled by this than they are\"",
                "trap": "The writer does see a serious worry, but only when machines replace real companionship, which is a different point.",
                "tip": "Comparisons (\"as ... as\", \"less ... than\") are often the key to YES/NO; check the direction of the comparison."
              },
              {
                "n": 35,
                "text": "Most care homes that use monitoring systems already pass residents' data to insurers.",
                "answer": "NOT GIVEN",
                "why": "The writer only says it is often unclear whether data might be passed to insurers; nothing is said about what most homes do.",
                "para": "\"whether they might be passed to insurers\" is a worry about what could happen, not a claim about what most homes do.",
                "trap": "Insurers are mentioned, so the statement looks connected, but a possible risk is not a statement of fact.",
                "tip": "Words like \"might\" and \"unclear\" describe uncertainty; a statement that presents the same idea as a fact is often NOT GIVEN."
              },
              {
                "n": 36,
                "text": "Engineers who design care robots should be required to work in care homes first.",
                "answer": "NOT GIVEN",
                "why": "The writer wants carers and residents involved in design, and criticises engineers without care experience, but does not say engineers should work in care homes.",
                "para": "\"engineers who have never worked a night shift\" is criticism; the writer's actual proposal is to involve carers and residents.",
                "trap": "The mention of engineers who \"never worked a night shift\" makes this statement feel likely, but the writer proposes something else.",
                "tip": "Do not turn a writer's criticism into a recommendation; check what the writer actually proposes."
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
                "text": "the machines had been designed with little knowledge of what care involves."
              },
              {
                "key": "B",
                "text": "being helped by a stranger can cause embarrassment."
              },
              {
                "key": "C",
                "text": "people in this situation are in a weak position to raise objections."
              },
              {
                "key": "D",
                "text": "a lasting solution will also require better pay and greater respect for carers."
              },
              {
                "key": "E",
                "text": "machines do not become tired or lose patience."
              },
              {
                "key": "F",
                "text": "relatives are seldom told how personal information is used."
              }
            ],
            "items": [
              {
                "n": 37,
                "text": "According to the writer, most robots in the Japanese trial ended up in a cupboard because",
                "answer": "A",
                "why": "The writer says the lesson of the trial is that the robots were designed with little understanding of what care work involves.",
                "quote": "it was designed with little understanding of what care work actually involves",
                "para": "\"little knowledge of what care involves\" = \"little understanding of what care work actually involves\"",
                "trap": "E is an advantage of robots from the enthusiasts' paragraph; it does not explain why the trial robots were put away.",
                "tip": "For sentence endings, find the stem's key words first (Japanese trial, cupboard), then read the sentences around them."
              },
              {
                "n": 38,
                "text": "Some older people would prefer a machine to help them to the toilet because",
                "answer": "B",
                "why": "Some older people say a machine spares them the embarrassment of being helped by a stranger.",
                "quote": "because it spares them embarrassment",
                "para": "\"being helped by a stranger can cause embarrassment\" = \"rather be helped ... by a machine than by a stranger, because it spares them embarrassment\"",
                "trap": "E is in the same paragraph, but it is the enthusiasts' general argument, not the reason older people themselves give.",
                "tip": "When two reasons appear close together, match the one linked to the right person or group in the stem."
              },
              {
                "n": 39,
                "text": "Older people with memory problems are at particular risk from monitoring systems because",
                "answer": "C",
                "why": "The writer says older people, especially those with memory problems, are poorly placed to object.",
                "quote": "especially those with memory problems, are poorly placed to object",
                "para": "\"in a weak position to raise objections\" = \"poorly placed to object\"",
                "trap": "F mentions relatives, who appear in this paragraph, but the passage never says how often relatives are told anything.",
                "tip": "An ending that uses a word from the paragraph (relatives) can still be wrong; check that its whole idea is stated."
              },
              {
                "n": 40,
                "text": "The writer believes that robots alone cannot end the crisis in care because",
                "answer": "D",
                "why": "The writer says robots will not solve the care crisis on their own, and that better pay and greater respect are needed.",
                "quote": "that will require better pay and greater respect for the people who do this work",
                "para": "\"robots alone cannot end the crisis\" = \"Robots will not solve the care crisis on their own\"; \"carers\" = \"the people who do this work\"",
                "trap": "A explains why the trial failed, not why robots in general cannot solve the crisis.",
                "tip": "The last paragraph of an argument usually holds the writer's conclusion; stems with \"the writer believes\" often point there."
              }
            ],
            "reuse": false
          }
        }
      ]
    }
  ]
};
