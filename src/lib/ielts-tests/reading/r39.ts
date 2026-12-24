import type { ReadingTest } from "../types";

/** Academic Reading Test 39. Original passages written for Aenglish. */
export const R39: ReadingTest = {
  "id": "reading-39",
  "skill": "reading",
  "title": "Academic Reading Test 39",
  "topics": [
    "The history of tin mining in Cornwall",
    "How deserts spread and what is being done to stop them",
    "Is remote work good or bad for cities?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "Tin Mining in Cornwall",
      "subtitle": "How a soft, silvery metal shaped the history of a corner of Britain for four thousand years.",
      "paragraphs": [
        {
          "label": "A",
          "text": "On the cliffs and moors of Cornwall, in the far south-west of Britain, stand hundreds of ruined stone buildings, each with a tall chimney beside it. These are engine houses, the remains of an industry that shaped the region for some four thousand years. Much of Cornwall's wealth came from tin, a soft, silvery metal that is found in large quantities in only a few places in the world. Tin is seldom used on its own, but when roughly one part of tin is melted together with nine parts of copper, the result is bronze, a metal much harder than either of them. Once people across Europe and the Mediterranean had learned to make bronze, the few places where tin could be found suddenly became very important, and Cornwall was one of them."
        },
        {
          "label": "B",
          "text": "The earliest tinners did not need to dig deep. Rain and rivers had worn away the rocks that contained tin ore and carried heavy grains of it down into the valleys, where they settled in beds of gravel. Workers simply dug up this gravel and washed it in running water, so that the lighter material was carried away and the heavy, dark ore remained. This method, known as streaming, was used in Cornwall for thousands of years. By the first century BC, the trade was famous enough to be described by the Greek historian Diodorus Siculus. Drawing on the account of an earlier traveller, he wrote that the people of the region were especially friendly to strangers, and that they carried their tin to an island which could be reached on foot at low tide. Some historians have suggested that this island was St Michael's Mount, although there is no firm evidence for this."
        },
        {
          "label": "C",
          "text": "In the Middle Ages, tin brought Cornwall unusual privileges. Because the Crown collected a tax on all the tin produced, kings wanted the tinners kept at work. In 1201 King John granted a charter confirming that tinners were free to search for tin on open, uncultivated land, and that in most matters they were answerable to their own courts, known as stannary courts, rather than to the ordinary courts of the country. Later, Cornwall also had a Stannary Parliament, which could make its own laws about mining. All tin had to be carried to one of a small number of 'coinage towns', where officials cut a corner from each block to test its quality before the tax was paid. Only then could the tin be legally sold."
        },
        {
          "label": "D",
          "text": "By the sixteenth century, much of the easily reached tin in the valleys had been removed, and miners began to follow the veins of ore, known as lodes, into the rock itself. The deeper a mine went, the more it filled with water. Miners dug long drainage tunnels, called adits, which ran from the mine to a nearby valley and allowed water to flow out naturally, but an adit could only drain a mine down to the level of the valley floor. Below that, water had to be lifted out, by hand or by machinery turned by horses or water wheels, and the cost of doing this often decided whether a mine could stay open."
        },
        {
          "label": "E",
          "text": "The answer came with steam. From the early eighteenth century, Cornish mines began to install engines of the type designed by Thomas Newcomen to drive their pumps. These engines worked, but they burned enormous quantities of coal, and Cornwall had none of its own: every ton had to be brought by sea from South Wales. When James Watt and his partner Matthew Boulton developed a far more efficient engine in the 1770s, Cornish mine owners were among their first customers. Rather than simply charging a fixed price, Boulton and Watt asked each mine to pay them, every year, one third of the money it saved on coal, an arrangement that led to bitter disputes when the mine owners came to feel that the payments were too high. Local engineers, such as Richard Trevithick, then went further, building engines that used steam at high pressure."
        },
        {
          "label": "F",
          "text": "For much of the eighteenth and early nineteenth centuries, in fact, copper rather than tin was Cornwall's main source of mining wealth. Tin often lay below the copper, however, so as the copper ran out, many mines simply went deeper and became tin mines. Work underground was hard and dangerous. Miners climbed down hundreds of metres of ladders at the start of each shift, and many died young from accidents or lung disease. Above ground, women and girls known as bal maidens broke up the ore with hammers, while children, some no older than eight or nine, helped to sort it."
        },
        {
          "label": "G",
          "text": "The decline, when it came, was rapid. In the 1860s the price of copper collapsed, and from the 1870s Cornish tin faced competition from cheaper tin dug from shallow deposits in Malaya and Australia. Thousands of miners took their skills overseas, to South Africa, Australia and the Americas. Historians estimate that around a quarter of a million people left Cornwall between the early nineteenth century and the First World War. The last working mine, South Crofty, closed in 1998 after years of low world prices. In 2006 the old mining areas of Cornwall and West Devon became a UNESCO World Heritage Site, and the engine houses that once seemed symbols of failure now attract visitors from across the world."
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
                "text": "Bronze contains more tin than copper.",
                "answer": "FALSE",
                "why": "Bronze is made from roughly one part of tin to nine parts of copper, so it contains much more copper than tin.",
                "quote": "roughly one part of tin is melted together with nine parts of copper",
                "para": "\"more tin than copper\" contradicts \"one part of tin ... nine parts of copper\"",
                "trap": "Tin is the main subject of the passage, so it is easy to assume it is the main metal in bronze.",
                "tip": "When a statement compares two amounts, find both numbers in the passage and check which is bigger."
              },
              {
                "n": 2,
                "text": "Streaming involved using water to separate tin ore from lighter material.",
                "answer": "TRUE",
                "why": "Workers washed the gravel in running water so that the lighter material was carried away and the heavy ore remained.",
                "quote": "washed it in running water, so that the lighter material was carried away and the heavy, dark ore remained",
                "para": "\"using water to separate\" = \"washed it in running water, so that the lighter material was carried away\"",
                "trap": "The method is named only after it is described, so you need to read the sentences before the word \"streaming\".",
                "tip": "A technical name often comes after its description: read backwards from the name to find what it means."
              },
              {
                "n": 3,
                "text": "It has been proved that the island described by Diodorus Siculus was St Michael's Mount.",
                "answer": "FALSE",
                "why": "Some historians have suggested the island was St Michael's Mount, but there is no firm evidence for this.",
                "quote": "although there is no firm evidence for this",
                "para": "\"It has been proved\" contradicts \"there is no firm evidence\"",
                "trap": "The passage does name St Michael's Mount, so the statement looks right until you read the last clause.",
                "tip": "Words like \"suggested\" and \"no firm evidence\" show an idea is uncertain, so a statement saying it is proved is FALSE."
              },
              {
                "n": 4,
                "text": "The tax on tin was the Crown's largest source of income from Cornwall.",
                "answer": "NOT GIVEN",
                "why": "The passage says the Crown collected a tax on all tin produced, but it never compares this with any other income from Cornwall.",
                "para": "\"collected a tax on all the tin produced\" is mentioned; \"largest source of income\" is not.",
                "trap": "The tax clearly mattered to the kings, which tempts you to choose TRUE, but importance is not the same as being the largest.",
                "tip": "Superlatives such as \"largest\" need a comparison in the passage; if there is none, the answer is NOT GIVEN."
              },
              {
                "n": 5,
                "text": "After 1201, tinners were usually judged in special courts of their own.",
                "answer": "TRUE",
                "why": "The charter said that in most matters tinners answered to their own stannary courts, not the ordinary courts.",
                "quote": "in most matters they were answerable to their own courts, known as stannary courts",
                "para": "\"usually\" = \"in most matters\"; \"special courts of their own\" = \"their own courts, known as stannary courts\"",
                "trap": "The Stannary Parliament made laws, but the question is about courts, so do not let the parliament distract you.",
                "tip": "Check small qualifying words: \"usually\" matches \"in most matters\", so the statement is not too strong."
              },
              {
                "n": 6,
                "text": "Tin could be sold legally before it reached a coinage town.",
                "answer": "FALSE",
                "why": "Tin had to be taken to a coinage town to be tested and taxed; only then could it be legally sold.",
                "quote": "Only then could the tin be legally sold.",
                "para": "\"before it reached a coinage town\" contradicts \"Only then\" (after testing and tax in the coinage town)",
                "trap": "The statement repeats the words \"sold legally\" from the passage, which can make it look correct at first.",
                "tip": "\"Only then\" sets an order of events; a statement that reverses that order is FALSE."
              },
              {
                "n": 7,
                "text": "Using horses to lift water was cheaper than using water wheels.",
                "answer": "NOT GIVEN",
                "why": "Horses and water wheels are both mentioned as ways of lifting water, but their costs are never compared.",
                "para": "\"machinery turned by horses or water wheels\" is mentioned; which was cheaper is not.",
                "trap": "The paragraph does talk about cost, which may make you think a comparison is given.",
                "tip": "When two things are only listed together with \"or\", the passage is not comparing them."
              }
            ]
          }
        },
        {
          "instruction": "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "Steam power and later mining in Cornwall",
            "lines": [
              "## Steam engines",
              "- Newcomen engines needed huge amounts of {8}, which Cornwall had to import",
              "- Paying Boulton and Watt a third of the savings led to bitter {9}",
              "- Trevithick built engines that used steam at high {10}",
              "## Mining in the nineteenth century",
              "- Many tin mines had first produced {11}",
              "- Miners often died young because of accidents or lung {12}",
              "- Bal maidens used {13} to break up the ore"
            ],
            "answers": {
              "8": {
                "a": [
                  "coal"
                ],
                "why": "Newcomen engines burned enormous quantities of coal, and Cornwall had to bring it by sea from South Wales.",
                "quote": "they burned enormous quantities of coal",
                "para": "\"needed huge amounts of\" = \"burned enormous quantities of\"",
                "trap": "\"Wales\" is where the fuel came from, not what the engines used.",
                "tip": "Before you write, ask what kind of word the gap needs: here, a material that an engine burns."
              },
              "9": {
                "a": [
                  "disputes"
                ],
                "why": "The payment arrangement led to bitter disputes when mine owners felt the payments were too high.",
                "quote": "an arrangement that led to bitter disputes",
                "para": "\"led to bitter\" is the same in the passage",
                "trap": "\"payments\" appears close by, but the notes ask for the result of the payments, not the payments themselves.",
                "tip": "When the words before a gap are copied from the passage, the answer is usually the very next word."
              },
              "10": {
                "a": [
                  "pressure"
                ],
                "why": "Trevithick and other local engineers built engines that used steam at high pressure.",
                "quote": "building engines that used steam at high pressure",
                "para": "\"used steam at high\" is the same in the passage",
                "trap": "\"efficient\" describes Watt's engine, not Trevithick's, so it does not belong here.",
                "tip": "Check whose achievement each note describes, especially when several people are named in one paragraph."
              },
              "11": {
                "a": [
                  "copper"
                ],
                "why": "Tin often lay below the copper, so as the copper ran out many mines went deeper and became tin mines.",
                "quote": "as the copper ran out, many mines simply went deeper and became tin mines",
                "para": "\"had first produced\" = mines that worked copper before they \"became tin mines\"",
                "trap": "\"tin\" is what the mines produced later, so it is the opposite of the answer.",
                "tip": "Words like \"first\" and \"later\" in notes help you choose between two things mentioned in the same sentence."
              },
              "12": {
                "a": [
                  "disease"
                ],
                "why": "Many miners died young from accidents or lung disease.",
                "quote": "many died young from accidents or lung disease",
                "para": "\"because of\" = \"from\"",
                "trap": "\"ladders\" made the work tiring, but the passage does not say they caused deaths.",
                "tip": "A noun after an adjective like \"lung\" often completes a fixed phrase; copy the phrase exactly."
              },
              "13": {
                "a": [
                  "hammers"
                ],
                "why": "Above ground, bal maidens broke up the ore with hammers.",
                "quote": "broke up the ore with hammers",
                "para": "\"used ... to break up the ore\" = \"broke up the ore with\"",
                "trap": "Children helped to sort the ore; they did not break it up, so do not look at the end of the sentence.",
                "tip": "Check singular or plural: the passage says \"hammers\", so \"hammer\" would be marked wrong."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Holding Back the Desert",
      "subtitle": "Why dry land loses its life, and the methods being used to restore it.",
      "paragraphs": [
        {
          "label": "A",
          "text": "The word 'desertification' often brings to mind images of sand dunes rolling forward to bury villages and fields. In reality, the process is usually far less dramatic. Scientists use the term to describe the gradual loss of productivity in land that is already dry, rather than the expansion of existing deserts. Drylands, which receive little rain and lose much of it to evaporation, cover around 40 per cent of the Earth's land surface and are home to roughly two billion people, many of whom depend directly on farming and herding. When the soil in these regions loses its fertility, its ability to hold water and its covering of plants, the land can no longer support the people who live on it. The United Nations estimates that millions of hectares of land are affected in this way every year."
        },
        {
          "label": "B",
          "text": "Desertification has two broad causes: changes in climate and the way people use the land. Long droughts reduce plant cover, but in most cases it is human activity that turns a temporary problem into a lasting one. When too many animals graze an area, or when trees and shrubs are cut for fuel, the soil is left bare. Rain then falls on a hard surface and runs off instead of soaking in, carrying the fertile top layer of soil with it, while in the dry season the wind blows the loose soil away. Poorly managed irrigation can cause damage too: as water evaporates from fields, it leaves salt behind, which builds up until crops can no longer grow. Some scientists believe that the process can also feed itself. Bare ground reflects more sunlight than ground covered with plants and releases less moisture into the air, which may in turn reduce local rainfall."
        },
        {
          "label": "C",
          "text": "One of the best-known cases of land degradation took place not in Africa or Asia but in the United States. In the early twentieth century, farmers on the southern Great Plains ploughed up millions of hectares of natural grassland to grow wheat. The deep roots of the grasses had held the soil in place, and when a severe drought struck in the 1930s, the exposed soil simply blew away. Enormous dust storms, some of which carried soil as far as the Atlantic coast, gave the region its name: the Dust Bowl. The government responded by teaching farmers new methods, such as ploughing along the contours of slopes and leaving fields unplanted to recover, and by planting more than 200 million trees in long rows to slow the wind. These measures, together with the return of the rains, gradually brought the land back into use."
        },
        {
          "label": "D",
          "text": "Since then, planting trees has become the most visible weapon against desertification. In 1978 China began a programme to plant a vast belt of forest across its dry north, with the aim of stopping sand from reaching farmland and cities. The project, which is planned to continue until 2050, has planted billions of trees, and official figures show that forest cover in the region has increased. Critics point out, however, that many trees were planted in areas too dry to support them; large numbers died, and others used up scarce groundwater. In Africa, a similar plan known as the Great Green Wall was launched in 2007. The original idea was a strip of trees some 8,000 kilometres long, running along the southern edge of the Sahara from Senegal to Djibouti. Progress has been slower than hoped, and the project is now described less as a wall than as a patchwork of different ways of restoring land."
        },
        {
          "label": "E",
          "text": "Some of the most successful approaches have cost far less. In Niger, farmers realised that many of the trees which had been cleared from their fields were not really dead: their roots were still alive underground and kept sending up new shoots. Instead of planting new trees, farmers began to protect the strongest of these shoots and cut back the rest, allowing them to grow into trees again. This method, known as farmer-managed natural regeneration, spread from village to village and is thought to have re-greened around five million hectares since the 1980s. In neighbouring Burkina Faso, farmers have revived a traditional technique called zai, in which small pits are dug in hard, crusted ground and filled with manure. The pits catch rainwater, and the manure attracts termites, whose tunnels break up the soil and allow water to reach the roots of crops."
        },
        {
          "label": "F",
          "text": "Elsewhere, solutions have been designed for particular problems. Along a railway that crosses a sandy desert in northern China, workers have since the 1950s pushed straw into moving dunes in a pattern of squares, each roughly one metre across. The straw slows the wind at ground level and holds the sand in place long enough for hardy plants to become established. Satellites are also playing a growing role, allowing scientists to measure changes in plant cover across whole regions and to identify land at risk before the damage becomes severe. Yet experts agree that no technique works for long without the support of the people who live on the land. Projects tend to last only when local communities have a say in how they are run and are confident that they will benefit from the land they restore."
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
                "text": "A term that is often misunderstood"
              },
              {
                "key": "ii",
                "text": "How people make dry land worse"
              },
              {
                "key": "iii",
                "text": "An early example from North America"
              },
              {
                "key": "iv",
                "text": "Ambitious planting schemes and their weaknesses"
              },
              {
                "key": "v",
                "text": "Cheap methods developed by farmers"
              },
              {
                "key": "vi",
                "text": "Targeted solutions and the need for local support"
              },
              {
                "key": "vii",
                "text": "The financial cost of losing farmland"
              },
              {
                "key": "viii",
                "text": "Why deserts are growing faster than ever"
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "Paragraph A",
                "answer": "i",
                "why": "Paragraph A explains that desertification does not mean moving sand dunes but the loss of productivity in dry land.",
                "quote": "In reality, the process is usually far less dramatic.",
                "para": "\"often misunderstood\" = the word \"often brings to mind images\" that are not the \"reality\"",
                "trap": "Heading viii repeats the popular image that the paragraph rejects: it says desertification is not \"the expansion of existing deserts\".",
                "tip": "\"In reality\" often introduces the main point by correcting a common belief."
              },
              {
                "n": 15,
                "text": "Paragraph B",
                "answer": "ii",
                "why": "Paragraph B explains that overgrazing, cutting trees and poor irrigation turn droughts into lasting damage.",
                "quote": "in most cases it is human activity that turns a temporary problem into a lasting one",
                "para": "\"How people make dry land worse\" = \"human activity that turns a temporary problem into a lasting one\"",
                "trap": "Climate is mentioned first, but the paragraph quickly says that human activity is usually the bigger cause.",
                "tip": "When a paragraph opens with two ideas, read on to see which one the rest of it develops."
              },
              {
                "n": 16,
                "text": "Paragraph C",
                "answer": "iii",
                "why": "Paragraph C describes the Dust Bowl in the United States in the 1930s and how the land recovered.",
                "quote": "took place not in Africa or Asia but in the United States",
                "para": "\"North America\" = \"the United States\"; \"An early example\" = \"in the early twentieth century\"",
                "trap": "Tree planting is mentioned at the end, but only as one part of the response to this one case.",
                "tip": "\"Not ... but\" tells you which of two places or ideas the paragraph is really about."
              },
              {
                "n": 17,
                "text": "Paragraph D",
                "answer": "iv",
                "why": "Paragraph D describes China's forest belt and Africa's Great Green Wall, and the problems with both.",
                "quote": "Critics point out, however, that many trees were planted in areas too dry to support them",
                "para": "\"Ambitious planting schemes\" = \"a vast belt of forest\", \"8,000 kilometres long\"; \"weaknesses\" = what \"Critics point out\" and \"slower than hoped\"",
                "trap": "Heading vi also mentions solutions, but the paragraph is about huge national projects, not targeted ones.",
                "tip": "A two-part heading needs both parts: here the schemes and the problems with them."
              },
              {
                "n": 18,
                "text": "Paragraph E",
                "answer": "v",
                "why": "Paragraph E describes farmer-managed natural regeneration in Niger and zai pits in Burkina Faso, both low-cost methods.",
                "quote": "Some of the most successful approaches have cost far less.",
                "para": "\"Cheap methods\" = \"cost far less\"; \"developed by farmers\" = \"farmers realised\", \"farmers have revived\"",
                "trap": "The termites are a detail of the zai method, not the topic of the paragraph.",
                "tip": "The first sentence of a paragraph is often a summary; check that the examples below it support the same idea."
              },
              {
                "n": 19,
                "text": "Paragraph F",
                "answer": "vi",
                "why": "Paragraph F describes straw squares and satellites, then says projects last only with the support of local people.",
                "quote": "no technique works for long without the support of the people who live on the land",
                "para": "\"Targeted solutions\" = \"solutions ... designed for particular problems\"; \"the need for local support\" = \"the support of the people who live on the land\"",
                "trap": "Satellites are one example in the paragraph, and money is never discussed, so heading vii does not fit.",
                "tip": "Words like \"Yet\" near the end of a paragraph can add a second main idea that the heading must include."
              }
            ]
          }
        },
        {
          "instruction": "Look at the following statements and the list of methods below. Match each statement with the correct method, A–F.",
          "group": {
            "kind": "match",
            "prompt": "Methods",
            "options": [
              {
                "key": "A",
                "text": "tree planting on the Great Plains"
              },
              {
                "key": "B",
                "text": "China's northern forest belt"
              },
              {
                "key": "C",
                "text": "the Great Green Wall"
              },
              {
                "key": "D",
                "text": "farmer-managed natural regeneration"
              },
              {
                "key": "E",
                "text": "zai pits"
              },
              {
                "key": "F",
                "text": "straw squares"
              }
            ],
            "items": [
              {
                "n": 20,
                "text": "It makes use of root systems that are still alive.",
                "answer": "D",
                "why": "Farmers in Niger protected new shoots growing from the living roots of trees that had been cleared.",
                "quote": "their roots were still alive underground and kept sending up new shoots",
                "para": "\"root systems that are still alive\" = \"roots were still alive underground\"",
                "trap": "Grass roots are mentioned in the Dust Bowl paragraph, but they had already been ploughed up, not used.",
                "tip": "Look for the same idea, not the same word: \"roots\" appears in two paragraphs, but only one matches the statement."
              },
              {
                "n": 21,
                "text": "Its original plan has been replaced by a mix of approaches.",
                "answer": "C",
                "why": "The Great Green Wall was first planned as a single strip of trees but is now described as a patchwork of methods.",
                "quote": "the project is now described less as a wall than as a patchwork of different ways of restoring land",
                "para": "\"replaced by a mix of approaches\" = \"a patchwork of different ways of restoring land\"; \"original plan\" = \"The original idea\"",
                "trap": "China's project is also huge and long-term, but nothing says that its plan has changed.",
                "tip": "Words like \"original\" and \"now\" signal a change over time; find the project where both appear."
              },
              {
                "n": 22,
                "text": "It relies partly on insects to improve the soil.",
                "answer": "E",
                "why": "In zai, manure in the pits attracts termites, whose tunnels break up the soil.",
                "quote": "the manure attracts termites, whose tunnels break up the soil",
                "para": "\"insects\" = \"termites\"; \"improve the soil\" = \"break up the soil and allow water to reach the roots\"",
                "trap": "Straw squares also hold soil in place, but they do it by slowing the wind, with no living creatures involved.",
                "tip": "Expect general words in the question (\"insects\") to stand for specific ones in the passage (\"termites\")."
              },
              {
                "n": 23,
                "text": "Some of the trees it involved have reduced supplies of underground water.",
                "answer": "B",
                "why": "Critics say some trees in China's forest belt used up scarce groundwater.",
                "quote": "others used up scarce groundwater",
                "para": "\"reduced supplies of underground water\" = \"used up scarce groundwater\"",
                "trap": "The Great Green Wall is described in the same paragraph, but the criticism about water belongs to the Chinese project.",
                "tip": "When two projects share one paragraph, check carefully which sentence belongs to which."
              }
            ]
          }
        },
        {
          "instruction": "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "NO MORE THAN TWO WORDS",
            "title": "How land becomes desert",
            "lines": [
              "Droughts reduce plant cover, but human activity usually makes the damage permanent. Overgrazing and the cutting of trees and shrubs for {24} leave the ground bare. When rain falls on this hard surface, it {25} and takes the fertile topsoil with it. Bad irrigation can also leave salt in the soil. In addition, bare ground reflects more {26} than land covered by plants, which may reduce local rainfall."
            ],
            "answers": {
              "24": {
                "a": [
                  "fuel"
                ],
                "why": "Trees and shrubs are cut for fuel, which leaves the soil bare.",
                "quote": "when trees and shrubs are cut for fuel, the soil is left bare",
                "para": "\"the cutting of trees and shrubs for\" = \"trees and shrubs are cut for\"",
                "trap": "\"farmland\" might seem logical, but the passage gives fuel as the reason for cutting trees here.",
                "tip": "In a summary, the gap often comes after a preposition like \"for\": find the same preposition in the passage."
              },
              "25": {
                "a": [
                  "runs off"
                ],
                "why": "Rain falling on hard, bare ground runs off instead of soaking in.",
                "quote": "runs off instead of soaking in",
                "para": "\"takes the fertile topsoil with it\" = \"carrying the fertile top layer of soil with it\"",
                "trap": "\"soaking in\" is what does NOT happen, so it is the opposite of the answer.",
                "tip": "A two-word limit lets you write a phrasal verb such as \"runs off\"; keep the verb form that fits the subject \"it\"."
              },
              "26": {
                "a": [
                  "sunlight"
                ],
                "why": "Bare ground reflects more sunlight than ground covered with plants.",
                "quote": "Bare ground reflects more sunlight than ground covered with plants",
                "para": "\"land covered by plants\" = \"ground covered with plants\"",
                "trap": "\"moisture\" is in the same sentence, but bare ground releases LESS moisture; it does not reflect it.",
                "tip": "Check the verb before the gap: \"reflects\" goes with sunlight, while \"releases\" goes with moisture."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Remote Work and the Future of the City",
      "subtitle": "Offices are quieter than before. Is that bad news for cities?",
      "paragraphs": [
        {
          "text": "In the spring of 2020, as offices emptied almost overnight, a number of commentators announced the death of the city. Several years later, those predictions look badly mistaken. The populations of most large cities have recovered, restaurants are full again, and housing in popular urban areas remains as expensive as ever. Yet something has clearly changed. In several large American cities, office use in 2023 was still only around half of its pre-pandemic level,, and even where the fall was smaller, business districts remain noticeably quiet on Mondays and Fridays. The real question, then, is not whether cities will survive remote work, but what kind of cities will emerge from it."
        },
        {
          "text": "The case for pessimism rests on one of the oldest ideas in urban economics. As long ago as 1890, the economist Alfred Marshall observed that when people in the same trade work close to one another, knowledge seems to pass between them almost without effort: new methods are discussed, copied and improved. Modern economists call the benefits of such closeness agglomeration, and they have found that workers in large cities tend to be more productive, and better paid, than similar workers elsewhere. If people no longer gather in one place, the argument goes, this advantage will be lost. I find the basic idea convincing: face-to-face contact does help ideas to spread within an industry. But the argument is often stretched too far. A great deal of office work consists of tasks done alone at a screen, such as writing reports, answering emails and processing data, and it is hard to see what such work gains from a long journey to a crowded tower."
        },
        {
          "text": "A more immediate danger is what some analysts have called an 'urban doom loop'. In this scenario, empty offices lose value, which reduces the property taxes on which many cities depend; with less money, cities cut services such as street cleaning, policing and public transport, which makes the centre less attractive and drives even more businesses away. Public transport faces a similar problem, since fewer commuters mean lower income from fares while running costs stay largely the same. This risk is real, and it would be foolish to dismiss it. But a loop of this kind is not a law of nature. It describes what happens if cities do nothing, and whether it occurs depends largely on the choices that city governments make in the next few years."
        },
        {
          "text": "Meanwhile, the benefits of remote work are easy to overlook, because they are spread thinly across millions of households. The most obvious is time. A worker who no longer commutes for an hour each way gains several hundred hours a year, and this is a genuine improvement in people's lives that critics of remote work too often ignore. Fewer journeys also mean less traffic, although the environmental gains are smaller than they first appear, because homes must now be heated, cooled and lit during the working day. Money that workers once spent near the office, on lunches and coffees, is now spent closer to home, and shops and cafés in residential neighbourhoods have benefited from this shift. Beyond the big cities, some smaller cities and towns have attracted new residents who keep well-paid jobs elsewhere while enjoying lower living costs, spreading prosperity more widely than before."
        },
        {
          "text": "One popular response to empty offices is to turn them into homes, and in principle this seems ideal: it would bring life back to business districts while easing housing shortages. In practice, it is much harder. Many modern office buildings have very deep floors, so that daylight cannot reach the middle of the building, and adding kitchens and bathrooms to every flat requires new pipes throughout. Studies in several cities have concluded that only a modest share of office buildings could be converted at a reasonable cost. Such projects are worth pursuing where they make sense, but they are not the simple solution they are sometimes presented as."
        },
        {
          "text": "The strongest argument for the office, in my view, concerns not productivity but learning. Junior employees learn a great deal simply by watching and listening to more experienced colleagues: how a difficult client is handled, or how a problem is broken down. Some studies have found that young workers receive considerably less feedback when their teams work remotely. This is a serious concern, and it suggests that organisations which give up shared workplaces entirely may struggle to train the next generation. Yet it is an argument for regular time together, not for a return to five days a week in the office, which few employees now seem willing to accept."
        },
        {
          "text": "What, then, should cities do? First, they should accept that the business district given over almost entirely to offices, empty in the evenings and at weekends, was a product of the twentieth century rather than a permanent feature of urban life. Cities flourished for thousands of years before the office tower was invented, as places where people traded, studied and entertained themselves. The centres that do well in future will be those that become places people choose to visit rather than places they are required to visit. That means more homes in central areas, more cultural and leisure facilities, and streets designed for people rather than for commuters. Remote work, in short, is neither the end of the city nor a passing fashion. It is a test, and the cities that adapt will pass it."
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
                "text": "The predictions made in 2020 about the end of cities have turned out to be correct.",
                "answer": "NO",
                "why": "The writer says the predictions now look badly mistaken, because city populations have recovered.",
                "quote": "those predictions look badly mistaken",
                "para": "\"turned out to be correct\" contradicts \"look badly mistaken\"",
                "trap": "The writer agrees that office use has fallen, but that is not the same as cities ending.",
                "tip": "Separate what the writer says has changed from what the writer says has not; both can appear in one paragraph."
              },
              {
                "n": 28,
                "text": "Meeting in person helps ideas to spread among people working in the same industry.",
                "answer": "YES",
                "why": "The writer finds the basic idea convincing and says face-to-face contact does help ideas spread within an industry.",
                "quote": "face-to-face contact does help ideas to spread within an industry",
                "para": "\"Meeting in person\" = \"face-to-face contact\"; \"among people working in the same industry\" = \"within an industry\"",
                "trap": "The writer goes on to criticise the argument, which may make you choose NO, but the criticism is about how far it is stretched.",
                "tip": "\"I find ... convincing\" shows the writer's own view, even when a \"But\" follows it."
              },
              {
                "n": 29,
                "text": "Cities should lower public transport fares to bring commuters back.",
                "answer": "NOT GIVEN",
                "why": "The writer explains that fewer commuters mean lower fare income, but says nothing about whether fares should be cut.",
                "para": "\"lower income from fares\" is mentioned; a recommendation to lower fares is not.",
                "trap": "The word \"fares\" appears in the passage, so the statement looks connected, but the writer gives no opinion on it.",
                "tip": "For YES/NO/NOT GIVEN, look for the writer's opinion on the exact action in the statement, not just the same topic."
              },
              {
                "n": 30,
                "text": "The time workers save by not commuting is a benefit that deserves more attention.",
                "answer": "YES",
                "why": "The writer calls the time saved a genuine improvement in people's lives that critics too often ignore.",
                "quote": "this is a genuine improvement in people's lives that critics of remote work too often ignore",
                "para": "\"deserves more attention\" = critics \"too often ignore\" it; \"a benefit\" = \"a genuine improvement\"",
                "trap": "The writer says the environmental gains are smaller than they seem, but that point is about traffic, not time.",
                "tip": "Criticising others for ignoring something is a way for the writer to say it matters."
              },
              {
                "n": 31,
                "text": "Cities only became successful after office towers appeared.",
                "answer": "NO",
                "why": "The writer says cities flourished for thousands of years before the office tower was invented.",
                "quote": "Cities flourished for thousands of years before the office tower was invented",
                "para": "\"only became successful after\" contradicts \"flourished for thousands of years before\"",
                "trap": "The writer talks about the business district of the twentieth century, which may suggest offices made cities successful.",
                "tip": "Watch for \"before\" and \"after\": swapping them is a common way to make a NO statement."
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
                "n": 32,
                "text": "Why does the writer think the agglomeration argument is often stretched too far?",
                "options": [
                  "Workers in large cities are not actually better paid.",
                  "Much office work is done by individuals working alone.",
                  "The idea is too old to apply to modern economies.",
                  "Most new ideas now come from small towns."
                ],
                "answer": "B",
                "why": "The writer says much office work is done alone at a screen and gains little from a long journey to an office.",
                "quote": "A great deal of office work consists of tasks done alone at a screen",
                "para": "\"done by individuals working alone\" = \"tasks done alone at a screen\"",
                "trap": "A is the opposite of what the passage says: workers in large cities tend to be more productive and better paid.",
                "tip": "In \"why\" questions, find the sentence straight after the writer's claim; it usually gives the reason."
              },
              {
                "n": 33,
                "text": "What does the writer say about the 'urban doom loop'?",
                "options": [
                  "It has already happened in most large American cities.",
                  "It is a risk that is too small to worry about.",
                  "It can be avoided through the decisions that cities make.",
                  "It affects public transport more than city services."
                ],
                "answer": "C",
                "why": "The writer says the doom loop is a real risk but not a law of nature: it depends on what city governments decide.",
                "quote": "whether it occurs depends largely on the choices that city governments make in the next few years",
                "para": "\"can be avoided through the decisions\" = \"depends largely on the choices that city governments make\"",
                "trap": "B reverses the writer's view: the writer says it would be foolish to dismiss the risk.",
                "tip": "When a writer says \"This risk is real ... But\", the answer usually combines both halves of the view."
              },
              {
                "n": 34,
                "text": "According to the writer, the strongest reason for keeping offices is that",
                "options": [
                  "young staff learn by observing more experienced colleagues.",
                  "managers need to check that employees are working.",
                  "most employees want to work in an office five days a week.",
                  "workers are more productive when they are together."
                ],
                "answer": "A",
                "why": "The writer says the strongest argument for the office concerns learning, because junior employees learn by watching experienced colleagues.",
                "quote": "Junior employees learn a great deal simply by watching and listening to more experienced colleagues",
                "para": "\"young staff learn\" = \"Junior employees learn\"; \"by observing\" = \"by watching and listening\"",
                "trap": "D is the opposite: the writer says the argument is \"not productivity but learning\".",
                "tip": "Phrases like \"in my view\" and \"the strongest argument\" point straight to the writer's answer."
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
                "text": "people's homes use more energy during the day."
              },
              {
                "key": "B",
                "text": "people now spend money closer to where they live."
              },
              {
                "key": "C",
                "text": "they can keep well-paid jobs while paying less to live."
              },
              {
                "key": "D",
                "text": "light cannot reach the centre of each floor."
              },
              {
                "key": "E",
                "text": "their owners want to keep charging high rents."
              },
              {
                "key": "F",
                "text": "fewer tourists now visit business districts."
              }
            ],
            "items": [
              {
                "n": 35,
                "text": "The environmental benefits of less commuting are limited because",
                "answer": "A",
                "why": "The gains are smaller than they appear because homes must be heated, cooled and lit during the working day.",
                "quote": "because homes must now be heated, cooled and lit during the working day",
                "para": "\"use more energy during the day\" = \"must now be heated, cooled and lit during the working day\"",
                "trap": "B is also about homes, but it explains why local shops have done well, not why emissions fall less.",
                "tip": "Match the ending to the cause the passage gives with \"because\", not to an ending that only shares a word."
              },
              {
                "n": 36,
                "text": "Shops and cafés in residential areas have done well because",
                "answer": "B",
                "why": "Money once spent near the office is now spent closer to home, which has helped local shops and cafés.",
                "quote": "Money that workers once spent near the office, on lunches and coffees, is now spent closer to home",
                "para": "\"spend money closer to where they live\" = \"is now spent closer to home\"",
                "trap": "F mentions business districts, but tourists are never discussed in the passage.",
                "tip": "Eliminate endings that introduce people or ideas the passage never mentions, such as tourists."
              },
              {
                "n": 37,
                "text": "Some smaller towns have gained new residents because",
                "answer": "C",
                "why": "New residents can keep well-paid jobs elsewhere while enjoying lower living costs.",
                "quote": "who keep well-paid jobs elsewhere while enjoying lower living costs",
                "para": "\"paying less to live\" = \"lower living costs\"",
                "trap": "B is about spending near home, which happens everywhere, not only in smaller towns.",
                "tip": "An ending must fit the grammar and the logic: \"they\" in C refers back to the new residents."
              },
              {
                "n": 38,
                "text": "Many office buildings are hard to convert into flats because",
                "answer": "D",
                "why": "Their very deep floors mean that daylight cannot reach the middle of the building.",
                "quote": "so that daylight cannot reach the middle of the building",
                "para": "\"light cannot reach the centre\" = \"daylight cannot reach the middle\"",
                "trap": "E sounds realistic, but rents and owners' wishes are not mentioned as a reason.",
                "tip": "Real-world knowledge can mislead you; choose only an ending the passage itself states."
              }
            ]
          }
        },
        {
          "instruction": "Choose TWO letters, A–E.",
          "group": {
            "kind": "multi",
            "ns": [
              39,
              40
            ],
            "text": "Which TWO changes to city centres does the writer recommend?",
            "options": [
              "more homes in central areas",
              "lower taxes for the owners of office buildings",
              "more cultural and leisure facilities",
              "new office towers with better designs",
              "free public transport for commuters"
            ],
            "answer": [
              "A",
              "C"
            ],
            "why": "The writer says successful centres will need more homes in central areas and more cultural and leisure facilities.",
            "quote": "That means more homes in central areas, more cultural and leisure facilities",
            "para": "A = \"more homes in central areas\"; C = \"more cultural and leisure facilities\"; both follow \"That means\", the writer's recommendation",
            "trap": "E mentions commuters, but the writer wants streets designed for people \"rather than for commuters\", not free transport.",
            "tip": "In a choose-TWO question, both answers are often in one list; check each option against every item in that list."
          }
        }
      ]
    }
  ]
};
