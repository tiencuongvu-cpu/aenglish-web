import type { ReadingTest } from "../types";

/** Academic Reading Test 42. Original passages written for Aenglish. */
export const R42: ReadingTest = {
  "id": "reading-42",
  "skill": "reading",
  "title": "Academic Reading Test 42",
  "topics": [
    "The early history of the marathon race",
    "How bamboo grows so fast and how it is used",
    "Do university rankings help students?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "The Early History of the Marathon Race",
      "subtitle": "How an ancient legend became one of the world's best-known races.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Each year, around a million runners worldwide complete a marathon, a race of exactly 42.195 kilometres. Few of them, however, could explain where this unusual distance comes from, or why a long-distance race carries the name of a small coastal plain in Greece. The answer involves an ancient legend, a nineteenth-century poem, a French language scholar and a British royal family. It also shows how a modern sporting tradition can be built on a story that may never actually have happened."
        },
        {
          "label": "B",
          "text": "The legend concerns the Battle of Marathon in 490 BC, in which the army of Athens defeated a much larger Persian force that had landed on the coast north-east of the city. According to the popular version, a messenger named Pheidippides ran all the way from the battlefield to Athens, a distance of roughly 40 kilometres, to announce the victory. Having delivered his message, he collapsed and died. Historians, however, treat this story with caution. Herodotus, the Greek historian whose account of the battle was written only a few decades after it took place, does mention a runner called Pheidippides. In his version, though, the man was sent from Athens to Sparta before the fighting began, to ask for military help, and covered about 240 kilometres, arriving, Herodotus says, on the day after he set out. The dramatic run from Marathon to Athens appears only in works written several hundred years later, and these do not even agree on the messenger's name."
        },
        {
          "label": "C",
          "text": "For centuries the legend was known mainly to scholars of the ancient world. Its wider fame came in 1879, when the English poet Robert Browning published a poem retelling the story, in which the exhausted messenger dies moments after announcing the victory. The poem was widely read, and it helped to fix the image of the heroic runner in the public imagination. At the same time, interest in ancient Greece was growing across Europe. In 1894 the French educator Pierre de Coubertin persuaded sports officials from a number of countries to revive the Olympic Games, and it was agreed that the first modern Games would be held in Athens two years later."
        },
        {
          "label": "D",
          "text": "The idea of a long race based on the legend came not from an athlete but from Michel Bréal, a French expert on languages and a friend of Coubertin. Bréal suggested that a race from Marathon to Athens would link the new Games with the glory of the ancient world, and he offered a silver cup for the winner. The organisers accepted the proposal, although many doubted whether anyone could run so far without suffering serious harm. Nothing of the kind had been held at the ancient Olympics, whose longest running race was only a few kilometres. To prepare, Greece held trial races over the course in the weeks before the Games, partly in order to select its own team."
        },
        {
          "label": "E",
          "text": "The Olympic race itself was run over dusty roads in April 1896. Several of the foreign runners, who were experienced athletes over shorter distances, led during the early stages, but one by one they slowed down or dropped out. The eventual winner was Spyridon Louis, a Greek water carrier, who entered the marble stadium in Athens alone to enormous celebrations, having completed the course in just under three hours. Greek runners also crossed the line in second and third places. However, the man who finished third was later found to have travelled part of the way in a carriage. He was disqualified, and third place was awarded instead to a runner from Hungary."
        },
        {
          "label": "F",
          "text": "The Athens race inspired imitators almost immediately. Within a year, the Boston Athletic Association in the United States had organised its own marathon, first held in April 1897, which is today the world's oldest annual marathon. Races were soon being held in other cities too. However, there was still no agreed distance. The marathons at the next few Olympic Games varied in length from about 40 kilometres to almost 43, depending on the routes that were available in each host city, and organisers saw no particular reason to make them all the same."
        },
        {
          "label": "G",
          "text": "The modern distance was fixed, largely by chance, at the 1908 Olympic Games in London. The course began at Windsor Castle, according to a popular account so that the royal children could watch the start, and ended in front of the royal box in the new stadium at White City. This produced a distance of 26 miles and 385 yards, or 42.195 kilometres. The 1908 race also became famous for its dramatic finish. The Italian runner Dorando Pietri entered the stadium first but, confused and exhausted, fell several times and was helped across the line by officials. He was disqualified, and the gold medal went to Johnny Hayes of the United States. Nevertheless, Pietri's courage made him an international celebrity, and the next day Queen Alexandra presented him with a special cup of his own. The London distance was used again at later Games, and in 1921 it was officially adopted as the standard length of the marathon."
        }
      ],
      "sections": [
        {
          "instruction": "Reading Passage 1 has seven paragraphs, A–G. Which paragraph contains the following information? You may use any letter more than once.",
          "group": {
            "kind": "match",
            "prompt": "Paragraphs",
            "reuse": true,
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
                "text": "a reason why some people had doubts about holding the race",
                "answer": "D",
                "why": "Paragraph D says that many people doubted that anyone could run so far without being seriously harmed.",
                "quote": "many doubted whether anyone could run so far without suffering serious harm",
                "para": "\"had doubts\" = \"many doubted\"; \"a reason\" = the fear of \"serious harm\"",
                "trap": "Paragraph B describes a runner dying, but that is the legend, not a doubt about holding the race.",
                "tip": "Matching information questions are not in passage order, so scan the whole passage for the idea."
              },
              {
                "n": 2,
                "text": "an example of a runner who used transport during a race",
                "answer": "E",
                "why": "Paragraph E says the man who came third had travelled part of the way in a carriage and was disqualified.",
                "quote": "the man who finished third was later found to have travelled part of the way in a carriage",
                "para": "\"used transport\" = \"travelled part of the way in a carriage\"",
                "trap": "Pietri in paragraph G was also disqualified, but because officials helped him, not because he used transport.",
                "tip": "Two paragraphs may both mention a disqualification; check the exact reason the question gives."
              },
              {
                "n": 3,
                "text": "a description of how a piece of writing made a story widely known",
                "answer": "C",
                "why": "Paragraph C explains that Browning's poem of 1879 was widely read and spread the image of the heroic runner.",
                "quote": "it helped to fix the image of the heroic runner in the public imagination",
                "para": "\"a piece of writing\" = \"a poem\"; \"widely known\" = \"wider fame\" and \"widely read\"",
                "trap": "Herodotus in paragraph B also wrote about a runner, but his account did not make the legend famous.",
                "tip": "\"A piece of writing\" in a question may stand for a poem, a book, a letter or an article."
              },
              {
                "n": 4,
                "text": "a reference to differences in the length of early races",
                "answer": "F",
                "why": "Paragraph F says the next few Olympic marathons varied from about 40 to almost 43 kilometres.",
                "quote": "varied in length from about 40 kilometres to almost 43",
                "para": "\"differences in the length\" = \"varied in length\"",
                "trap": "Paragraph G gives the exact modern distance, which is one length, not a difference between races.",
                "tip": "Words like \"varied\", \"ranged\" and \"differed\" show a comparison of several things."
              },
              {
                "n": 5,
                "text": "mention of a journey much longer than the one in the popular legend",
                "answer": "B",
                "why": "Herodotus says Pheidippides ran about 240 kilometres to Sparta, far more than the 40 kilometres in the legend.",
                "quote": "covered about 240 kilometres",
                "para": "\"much longer\" = 240 kilometres compared with \"roughly 40 kilometres\"",
                "trap": "Paragraph G gives distances in miles and kilometres, but it does not compare a journey with the legend.",
                "tip": "When a question compares two things, find the paragraph that contains both of them."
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
                "text": "The later writers who described the run from Marathon to Athens all gave the messenger the same name.",
                "answer": "FALSE",
                "why": "The passage says these later works do not even agree on the messenger's name.",
                "quote": "these do not even agree on the messenger's name",
                "para": "\"all gave ... the same name\" contradicts \"do not even agree on the messenger's name\"",
                "trap": "The popular version uses the name Pheidippides, which may make you think every writer used it.",
                "tip": "\"All\" and \"the same\" are strong words; one exception in the passage makes the statement FALSE."
              },
              {
                "n": 7,
                "text": "Bréal wanted the race to connect the modern Olympics with ancient history.",
                "answer": "TRUE",
                "why": "Bréal suggested the race because it would link the new Games with the glory of the ancient world.",
                "quote": "would link the new Games with the glory of the ancient world",
                "para": "\"connect\" = \"link\"; \"the modern Olympics\" = \"the new Games\"; \"ancient history\" = \"the ancient world\"",
                "trap": "Bréal was not an athlete, but the statement is about his purpose, not his background.",
                "tip": "Expect three or more paraphrases in one TRUE statement; match each part separately."
              },
              {
                "n": 8,
                "text": "The ancient Olympic Games included a running race similar in length to the modern marathon.",
                "answer": "FALSE",
                "why": "Nothing like the marathon was held at the ancient Olympics; their longest race was only a few kilometres.",
                "quote": "Nothing of the kind had been held at the ancient Olympics, whose longest running race was only a few kilometres.",
                "para": "\"similar in length\" contradicts \"only a few kilometres\"",
                "trap": "The legend is ancient, so it is easy to assume the race was ancient too.",
                "tip": "Don't confuse the age of a story with the age of an event based on it."
              },
              {
                "n": 9,
                "text": "Spyridon Louis had won one of the Greek trial races held before the Games.",
                "answer": "NOT GIVEN",
                "why": "The passage says Greece held trial races to select its team, but it does not say who won them.",
                "para": "Trial races are mentioned in paragraph D and Louis in paragraph E; nothing links him to a trial result.",
                "trap": "Louis won the Olympic race, so it seems likely he won a trial too, but the passage does not say so.",
                "tip": "If you have to join two facts with your own guess, the answer is NOT GIVEN."
              }
            ]
          }
        },
        {
          "instruction": "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD AND/OR A NUMBER",
            "title": "The first Olympic marathons",
            "lines": [
              "## 1896, Athens",
              "- winner: Spyridon Louis, who worked as a {10} carrier",
              "## 1908, London",
              "- the course started at Windsor {11}",
              "- Dorando Pietri was disqualified but received a {12} from the queen",
              "- the London distance became the official standard in {13}"
            ],
            "answers": {
              "10": {
                "a": [
                  "water"
                ],
                "why": "Spyridon Louis is described as a Greek water carrier.",
                "quote": "a Greek water carrier",
                "para": "\"worked as a ... carrier\" = \"a Greek water carrier\"",
                "trap": "\"Greek\" also comes before \"water carrier\", but it is his nationality, not his job.",
                "tip": "Read the words after the gap: \"carrier\" tells you a noun is needed before it."
              },
              "11": {
                "a": [
                  "Castle"
                ],
                "why": "The 1908 course began at Windsor Castle.",
                "quote": "The course began at Windsor Castle",
                "para": "\"started at\" = \"began at\"",
                "trap": "\"White City\" is where the race ended, not where it started.",
                "tip": "In notes about a route, check which place is the start and which is the finish."
              },
              "12": {
                "a": [
                  "cup"
                ],
                "why": "The day after the race, Queen Alexandra gave Pietri a special cup of his own.",
                "quote": "Queen Alexandra presented him with a special cup of his own",
                "para": "\"received ... from the queen\" = \"Queen Alexandra presented him with\"",
                "trap": "\"Medal\" is wrong: the gold medal went to Johnny Hayes. Bréal's silver cup was for the 1896 winner.",
                "tip": "Make sure the answer belongs to the right person and the right year."
              },
              "13": {
                "a": [
                  "1921"
                ],
                "why": "In 1921 the London distance was officially adopted as the standard length.",
                "quote": "in 1921 it was officially adopted as the standard length of the marathon",
                "para": "\"became the official standard\" = \"was officially adopted as the standard length\"",
                "trap": "1908 is the year the distance was first used, not the year it became official.",
                "tip": "When several years appear close together, match the event in the notes to the exact year."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Bamboo: The Plant That Grows Too Fast to Watch",
      "subtitle": "Why bamboo grows so quickly, and how people have put it to use.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Some people claim that if you stand still in a bamboo forest in spring, you can hear the plants growing. The claim is an exaggeration, but not by much. Bamboo holds the record as the fastest-growing plant on Earth: under ideal conditions, some species can add almost a metre to their height in a single day. Despite its woody stems and its size, with the largest species reaching more than 30 metres, bamboo is not a tree at all. It is a member of the grass family, and there are more than 1,400 known species, growing naturally on every continent except Europe and Antarctica. It is also famous as the main food of the giant panda."
        },
        {
          "label": "B",
          "text": "The secret of this speed lies in the way a bamboo stem, known as a culm, is built. Most trees grow taller only at the tips of their branches, and they grow wider each year as new layers of wood form beneath the bark. Bamboo does neither. A new shoot comes out of the ground already as wide as it will ever be, and all the sections of the future stem are present inside it, packed tightly together like the parts of a closed telescope. Each section is separated from the next by a solid joint called a node, and just above every node there is a band of tissue that can produce new cells. When the shoot begins to grow, all of these bands work at the same time, so the stem lengthens at dozens of points at once rather than at a single tip."
        },
        {
          "label": "C",
          "text": "Growth this rapid requires a great deal of energy, and a young shoot, which has no leaves of its own, cannot produce it. Instead, it draws on food stored in an underground network of stems called rhizomes, which connects it to the older culms around it. Over previous seasons, these mature culms have used their leaves to make sugars, much of which has been sent below ground and stored as starch. In spring, these reserves are moved into the new shoots, which can reach their full height within two or three months. After this, the culm never grows taller again. Over the next three to five years, however, its walls become harder and denser as a tough substance called lignin builds up inside them, and only then is it strong enough to be cut and used for building."
        },
        {
          "label": "D",
          "text": "The rhizomes also determine how a bamboo plant spreads. In what gardeners call clumping bamboos, the rhizomes are short and thick, and each new shoot appears close to the parent plant, so the plant forms a tight group that expands only slowly. In running bamboos, by contrast, the rhizomes are long and thin and can travel several metres underground in a single season before sending up new shoots. This makes running species useful for holding soil together on steep slopes and river banks, but it also means that they can escape from gardens and invade neighbouring land, where they are extremely difficult to remove."
        },
        {
          "label": "E",
          "text": "One of the strangest features of bamboo is the way it flowers. Many species flower only once every few decades, and some at intervals of more than a hundred years. When they do, all the plants of the same species across a whole region tend to flower at the same time, whatever the local conditions, and then die. Mass flowering can have serious consequences for people. In the hill state of Mizoram in north-east India, one common species flowers roughly every 48 years, producing huge quantities of seed. This sudden supply of food causes the number of rats to rise dramatically, and when the seed runs out, the rats move on to farmers' crops. Such events in the late 1950s and again in the 2000s caused severe food shortages in the region."
        },
        {
          "label": "F",
          "text": "People have used bamboo for thousands of years, for everything from food and paper to musical instruments. Its young shoots are eaten across East and South-East Asia, and in Hong Kong, bamboo scaffolding, with its poles tied together by hand, has long been a familiar sight around high-rise buildings. Engineers value the material because its fibres make it very strong when it is pulled, while its hollow, jointed structure keeps it light. In the late nineteenth century, Thomas Edison's company even used thin strips of carbonised bamboo as the glowing filaments in some of its early electric light bulbs. Today, manufacturers are developing engineered bamboo, in which strips are glued and pressed into boards and beams that can replace timber in floors and building frames."
        },
        {
          "label": "G",
          "text": "Bamboo is now often promoted as an environmentally friendly material, and in many ways this reputation is deserved. It grows back from its rhizomes after it has been cut, so there is no need to replant it, and it generally needs little fertiliser. However, some experts warn that this green image can be misleading. Much of the soft bamboo cloth sold in shops is in fact a type of rayon, made by dissolving the plant in strong chemicals, a process that can pollute rivers if it is poorly controlled. Bamboo products are also often shipped long distances, and in some places natural forests have been cleared to make way for bamboo plantations. Whether a particular bamboo product is truly sustainable, these experts argue, depends on how it was grown, processed and transported."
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
                "text": "Supplies of energy from below ground"
              },
              {
                "key": "ii",
                "text": "Growing at many points at the same time"
              },
              {
                "key": "iii",
                "text": "A record-breaking member of the grass family"
              },
              {
                "key": "iv",
                "text": "Two different patterns of spreading"
              },
              {
                "key": "v",
                "text": "A rare event with harmful effects"
              },
              {
                "key": "vi",
                "text": "A material with a wide range of uses"
              },
              {
                "key": "vii",
                "text": "Reasons to question an environmental reputation"
              },
              {
                "key": "viii",
                "text": "The threat to the panda's food supply"
              },
              {
                "key": "ix",
                "text": "How climate affects the speed of growth"
              },
              {
                "key": "x",
                "text": "Why bamboo is replacing steel in construction"
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "Paragraph A",
                "answer": "iii",
                "why": "Paragraph A introduces bamboo as the fastest-growing plant on Earth and explains that it is a grass, not a tree.",
                "quote": "Bamboo holds the record as the fastest-growing plant on Earth",
                "para": "\"record-breaking\" = \"holds the record\"; \"member of the grass family\" is the same in the passage",
                "trap": "The panda is mentioned in the last sentence only, and no threat to its food is described, so viii is wrong.",
                "tip": "An introduction paragraph usually needs a general heading, not one about its final detail."
              },
              {
                "n": 15,
                "text": "Paragraph B",
                "answer": "ii",
                "why": "Paragraph B explains that every section of the stem grows together, so the stem lengthens at many points.",
                "quote": "the stem lengthens at dozens of points at once rather than at a single tip",
                "para": "\"many points at the same time\" = \"dozens of points at once\"",
                "trap": "Trees are described too, but only as a contrast with the way bamboo grows.",
                "tip": "\"Rather than\" often separates the main idea from the contrast; the main idea comes first."
              },
              {
                "n": 16,
                "text": "Paragraph C",
                "answer": "i",
                "why": "Paragraph C says a young shoot uses food stored in the underground rhizomes because it cannot make its own energy.",
                "quote": "it draws on food stored in an underground network of stems called rhizomes",
                "para": "\"Supplies of energy\" = \"food stored\" and \"reserves\"; \"below ground\" = \"underground\"",
                "trap": "Lignin and building use come at the end, but they are details about what happens after growth.",
                "tip": "Underline the problem and solution in a paragraph: here the shoot needs energy and gets it from the rhizomes."
              },
              {
                "n": 17,
                "text": "Paragraph D",
                "answer": "iv",
                "why": "Paragraph D compares clumping bamboos, which spread slowly, with running bamboos, which spread far underground.",
                "quote": "The rhizomes also determine how a bamboo plant spreads.",
                "para": "\"Two different patterns\" = clumping bamboos versus running bamboos, linked by \"by contrast\"",
                "trap": "The problem of invading neighbouring land is only one result of running bamboo, not the topic of the paragraph.",
                "tip": "\"By contrast\" in a paragraph often points to a heading about two types or two sides."
              },
              {
                "n": 18,
                "text": "Paragraph E",
                "answer": "v",
                "why": "Paragraph E describes bamboo flowering only once in decades and the rats and food shortages that can follow.",
                "quote": "Mass flowering can have serious consequences for people.",
                "para": "\"A rare event\" = flowering \"only once every few decades\"; \"harmful effects\" = \"serious consequences\"",
                "trap": "The plants die after flowering, but the heading must also cover the effects on people.",
                "tip": "A heading with two parts, such as an event and its effects, needs both parts in the paragraph."
              },
              {
                "n": 19,
                "text": "Paragraph F",
                "answer": "vi",
                "why": "Paragraph F lists many uses of bamboo: food, scaffolding, light-bulb filaments and engineered boards.",
                "quote": "for everything from food and paper to musical instruments",
                "para": "\"a wide range of uses\" = \"for everything from food and paper to musical instruments\"",
                "trap": "Bamboo is compared with timber, not steel, and the passage never says it is replacing steel, so x is wrong.",
                "tip": "Check every word of a heading: one wrong detail, such as \"steel\", makes it the wrong choice."
              },
              {
                "n": 20,
                "text": "Paragraph G",
                "answer": "vii",
                "why": "Paragraph G accepts that bamboo is often seen as green but gives experts' reasons why this image can mislead.",
                "quote": "some experts warn that this green image can be misleading",
                "para": "\"question an environmental reputation\" = \"this green image can be misleading\"",
                "trap": "The paragraph starts by saying the reputation is deserved, but \"However\" introduces its main point.",
                "tip": "After \"However\" in the second or third sentence, expect the real focus of the paragraph."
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
            "text": "Which TWO statements about running bamboos are made in the passage?",
            "options": [
              "They can help to stop soil from moving on hillsides.",
              "They grow taller than clumping bamboos.",
              "Their rhizomes can spread several metres in one season.",
              "They flower more often than other bamboos.",
              "They are the species most used in building."
            ],
            "answer": [
              "A",
              "C"
            ],
            "why": "Running bamboos hold soil together on steep slopes, and their rhizomes can travel several metres underground in a single season.",
            "quote": "can travel several metres underground in a single season",
            "para": "A = \"useful for holding soil together on steep slopes\"; C = \"several metres ... in a single season\"",
            "trap": "Height, flowering and building use are all discussed in other paragraphs, but never as features of running bamboos.",
            "tip": "In Choose TWO questions, find the one paragraph about the topic and test each option against it."
          }
        },
        {
          "instruction": "Answer the questions below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "NO MORE THAN TWO WORDS",
            "lines": [
              "What separates one section of a bamboo stem from the next? {23}",
              "What substance makes the walls of a culm harder over several years? {24}",
              "Which animals attack farmers' crops after bamboo flowers in Mizoram? {25}",
              "Which part of some early light bulbs was made from bamboo? {26}"
            ],
            "answers": {
              "23": {
                "a": [
                  "node",
                  "solid joint",
                  "joint",
                  "a node"
                ],
                "why": "Each section of the stem is separated from the next by a solid joint called a node.",
                "quote": "Each section is separated from the next by a solid joint called a node",
                "para": "\"separates one section ... from the next\" = \"Each section is separated from the next\"",
                "trap": "\"Band of tissue\" is above the node and produces new cells; it does not separate the sections.",
                "tip": "In short-answer questions, the words in the question often appear in the passage in a different grammatical form."
              },
              "24": {
                "a": [
                  "lignin"
                ],
                "why": "Over three to five years, lignin builds up inside the culm walls and makes them harder.",
                "quote": "its walls become harder and denser as a tough substance called lignin builds up inside them",
                "para": "\"makes the walls ... harder\" = \"walls become harder and denser\"; \"over several years\" = \"three to five years\"",
                "trap": "\"Starch\" is also a substance in the paragraph, but it is the stored food, not what hardens the walls.",
                "tip": "When a question asks for a substance, look for words like \"called\" or \"known as\" before a technical term."
              },
              "25": {
                "a": [
                  "rats"
                ],
                "why": "The flood of seed makes the number of rats rise, and when the seed runs out the rats eat farmers' crops.",
                "quote": "the rats move on to farmers' crops",
                "para": "\"attack farmers' crops\" = \"move on to farmers' crops\"",
                "trap": "Copy the plural form \"rats\"; the question asks which animals, so one rat is not enough.",
                "tip": "Check singular and plural: copy the form used in the passage."
              },
              "26": {
                "a": [
                  "filaments",
                  "filament",
                  "glowing filaments"
                ],
                "why": "Edison's company used thin strips of carbonised bamboo as the glowing filaments in some early bulbs.",
                "quote": "used thin strips of carbonised bamboo as the glowing filaments",
                "para": "\"Which part ... was made from bamboo\" = bamboo was used \"as the glowing filaments\"",
                "trap": "\"Thin strips\" describes the bamboo itself, not the part of the bulb.",
                "tip": "Ask what the bamboo was used \"as\": the noun after \"as\" names its role."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Do University Rankings Help Students?",
      "subtitle": "A writer asks what league tables can and cannot tell applicants.",
      "paragraphs": [
        {
          "text": "Each year, several organisations publish league tables that claim to show which universities are the best in the world. The results are reported widely in the press, displayed proudly on university websites and studied closely by governments, some of which use them to decide where students may use public scholarships to study abroad. For many young people choosing where to apply, these tables have become one of the first things they look at. The question I want to consider is whether rankings actually help such students to make better decisions. My conclusion is that they can provide a useful starting point, but that, as they are currently put together, they tell applicants far less about their own likely experience than their popularity suggests."
        },
        {
          "text": "It is worth beginning with what rankings do well. Before they existed, information about universities in other countries was scattered and difficult to compare, and applicants often relied on a university's age or on the opinions of relatives. A ranking gathers a large amount of data into a single list that anyone can understand. For students from families with no experience of higher education, in particular, this may be the only comparative information they can easily find. Rankings have also, arguably, put pressure on universities to publish more information about themselves, which benefits everyone. I therefore do not accept the view, held by some critics, that rankings are simply a marketing exercise with no value at all."
        },
        {
          "text": "The difficulty lies in what is actually measured. The most influential global tables rely heavily on indicators of research: the number of articles a university's staff publish, how often those articles are cited by other scholars and, in one well-known table, the number of former students and staff who have won Nobel Prizes. Many also give considerable weight to reputation surveys, in which academics around the world are asked to name the institutions they consider strongest in their field. Such surveys tend to reward universities that are already famous, since a lecturer in one country may know little about a university abroad beyond its name. Very little of this has any direct connection with the quality of teaching an undergraduate will receive. A professor whose work is cited thousands of times may give excellent lectures, but there is no guarantee that he or she will ever meet a first-year student."
        },
        {
          "text": "Where rankings do attempt to measure teaching, they usually do so indirectly. The ratio of staff to students is a common example, based on the assumption that more teachers per student means more individual attention. Yet a university may employ large numbers of researchers who do little or no teaching, so a favourable ratio on paper may not be reflected in the size of a student's seminar group. Other tables include the proportion of graduates in employment, but this figure is strongly influenced by the subjects a university offers and by the social background of the students it admits in the first place. A university that recruits mainly from wealthy families is likely to see its graduates do well, whatever happens in its classrooms."
        },
        {
          "text": "A second problem is that a single overall position combines very different things. A university might rank highly because of outstanding medical research while offering only an average education in history or engineering. Some organisations now publish tables for individual subjects, which is a welcome improvement, but these often rely on the same research-based methods and receive far less attention. Moreover, small differences in score can produce large differences in position. Near the middle of a table, two institutions separated by thirty places may be almost identical in practice, yet a student, or a parent, may understandably see one as clearly superior."
        },
        {
          "text": "Perhaps the most serious concern is the effect that rankings have on universities themselves. When an organisation is judged by a number, it tends to change its behaviour in order to improve that number, even when this does not serve its real purpose. There is evidence that some universities have hired well-known researchers mainly for their citation records, or have directed money towards activities that count in the tables rather than towards teaching and student support, which count for little. In this sense, rankings may not merely fail to measure what matters to students; they may actively draw resources away from it."
        },
        {
          "text": "What, then, should applicants do? I would not advise them to ignore rankings entirely, any more than I would advise someone buying a car to ignore its price. But they should treat a ranking as one source of information among several. National student surveys, which ask current students what they think of their courses, are a better guide to the quality of teaching, and details of class sizes, contact hours and support services are often available to applicants who look for them. Speaking to current students, where possible, is more revealing still. Above all, students should begin by asking what they themselves want from their education, and only then look for the universities that offer it. A list compiled for everyone cannot tell any one person where they will flourish."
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
                "text": "University rankings currently give applicants a full picture of what studying at a university will be like.",
                "answer": "NO",
                "why": "The writer concludes that rankings tell applicants far less about their own likely experience than their popularity suggests.",
                "quote": "they tell applicants far less about their own likely experience than their popularity suggests",
                "para": "\"a full picture of what studying ... will be like\" contradicts \"far less about their own likely experience\"",
                "trap": "The writer calls rankings \"a useful starting point\", but a starting point is not a full picture.",
                "tip": "The writer's overall position is often stated at the end of the first paragraph, after words like \"My conclusion\"."
              },
              {
                "n": 28,
                "text": "Rankings may be particularly helpful to students whose families have not been to university.",
                "answer": "YES",
                "why": "The writer says that for such students a ranking may be the only comparative information they can easily find.",
                "quote": "For students from families with no experience of higher education, in particular, this may be the only comparative information they can easily find.",
                "para": "\"particularly\" = \"in particular\"; \"families have not been to university\" = \"families with no experience of higher education\"",
                "trap": "\"May be\" is cautious, but it still expresses the writer's view, so the answer is not NOT GIVEN.",
                "tip": "Cautious words such as \"may\" or \"arguably\" still show what the writer believes."
              },
              {
                "n": 29,
                "text": "Rankings have no value apart from advertising universities.",
                "answer": "NO",
                "why": "The writer rejects the critics' view that rankings are only a marketing exercise with no value.",
                "quote": "I therefore do not accept the view, held by some critics, that rankings are simply a marketing exercise with no value at all.",
                "para": "\"no value apart from advertising\" = \"simply a marketing exercise with no value at all\", which the writer does \"not accept\"",
                "trap": "The statement repeats the critics' words, but the writer reports their view in order to reject it.",
                "tip": "Separate the writer's opinion from opinions the writer only reports, such as those of \"some critics\"."
              },
              {
                "n": 30,
                "text": "Reputation surveys favour institutions that are already well known.",
                "answer": "YES",
                "why": "The writer says reputation surveys tend to reward universities that are already famous.",
                "quote": "Such surveys tend to reward universities that are already famous",
                "para": "\"favour\" = \"tend to reward\"; \"already well known\" = \"already famous\"",
                "trap": "The reason given is about lecturers abroad, but the question only asks whether the writer holds this view.",
                "tip": "When the statement matches the passage closely in meaning, don't look for a hidden trick."
              },
              {
                "n": 31,
                "text": "Tables for individual subjects will soon become more popular than overall rankings.",
                "answer": "NOT GIVEN",
                "why": "The writer welcomes subject tables but says nothing about whether they will become more popular in future.",
                "para": "Subject tables are \"a welcome improvement\" that \"receive far less attention\"; no prediction is made.",
                "trap": "\"Welcome improvement\" may suggest that the writer expects them to grow, but no future is mentioned.",
                "tip": "A statement about the future needs a prediction in the passage; a present opinion is not enough."
              }
            ]
          }
        },
        {
          "instruction": "Look at the following statements and the list of measures below. Match each statement with the correct measure, A–E.",
          "group": {
            "kind": "match",
            "prompt": "Measures",
            "options": [
              {
                "key": "A",
                "text": "reputation surveys"
              },
              {
                "key": "B",
                "text": "citations of research articles"
              },
              {
                "key": "C",
                "text": "the ratio of staff to students"
              },
              {
                "key": "D",
                "text": "the proportion of graduates in employment"
              },
              {
                "key": "E",
                "text": "national student surveys"
              }
            ],
            "items": [
              {
                "n": 32,
                "text": "It may be affected by the kind of students a university admits.",
                "answer": "D",
                "why": "The writer says graduate employment depends partly on the social background of the students a university admits.",
                "quote": "by the social background of the students it admits in the first place",
                "para": "\"the kind of students a university admits\" = \"the social background of the students it admits\"",
                "trap": "The staff-student ratio is in the same paragraph, but its problem is about staff who do not teach.",
                "tip": "Two measures in one paragraph need extra care: match each problem to its own measure."
              },
              {
                "n": 33,
                "text": "It can look better on paper than it is in reality, because some staff do not teach.",
                "answer": "C",
                "why": "Many researchers do little or no teaching, so a good staff-student ratio may not mean small seminar groups.",
                "quote": "a favourable ratio on paper may not be reflected in the size of a student's seminar group",
                "para": "\"look better on paper than ... in reality\" = \"favourable ratio on paper may not be reflected\"",
                "trap": "Citations also involve staff, but the writer does not say citation figures are misleading in this way.",
                "tip": "\"On paper\" contrasts the official figure with real life; look for a word like \"Yet\" nearby."
              },
              {
                "n": 34,
                "text": "It collects the opinions of people who are studying at the university now.",
                "answer": "E",
                "why": "National student surveys ask current students what they think of their courses.",
                "quote": "which ask current students what they think of their courses",
                "para": "\"people who are studying ... now\" = \"current students\"; \"opinions\" = \"what they think\"",
                "trap": "Reputation surveys also collect opinions, but from academics, not from students.",
                "tip": "Check whose opinions are collected: the same word \"survey\" can refer to very different groups."
              },
              {
                "n": 35,
                "text": "It relies on the judgements of academics who may know little about some institutions.",
                "answer": "A",
                "why": "In reputation surveys, academics name the strongest institutions, though they may know little about universities abroad.",
                "quote": "a lecturer in one country may know little about a university abroad beyond its name",
                "para": "\"academics who may know little\" = \"a lecturer ... may know little about a university abroad\"",
                "trap": "Citations are counted from other scholars' work, but they are not judgements about institutions.",
                "tip": "Matching features: one option is often extra, so don't force every letter into an answer."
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
                "text": "charge their students higher fees."
              },
              {
                "key": "B",
                "text": "conceal the fact that some of its subjects are only average."
              },
              {
                "key": "C",
                "text": "lose their best researchers to other universities."
              },
              {
                "key": "D",
                "text": "represent very little real difference between them."
              },
              {
                "key": "E",
                "text": "move money away from teaching and student support."
              },
              {
                "key": "F",
                "text": "show which subjects are growing fastest."
              }
            ],
            "items": [
              {
                "n": 36,
                "text": "A university's high overall position may",
                "answer": "B",
                "why": "A university may rank highly for medical research but offer only an average education in other subjects.",
                "quote": "while offering only an average education in history or engineering",
                "para": "\"conceal the fact that some of its subjects are only average\" = rank highly \"while offering only an average education in history or engineering\"",
                "trap": "F mentions subjects, but the passage does not discuss which subjects are growing.",
                "tip": "All the endings fit the grammar after \"may\", so decide by meaning and find the sentence about one overall position."
              },
              {
                "n": 37,
                "text": "Two institutions thirty places apart in the middle of a table may",
                "answer": "D",
                "why": "The writer says institutions thirty places apart may be almost identical in practice.",
                "quote": "two institutions separated by thirty places may be almost identical in practice",
                "para": "\"represent very little real difference\" = \"almost identical in practice\"",
                "trap": "Students may see one as clearly superior, but the writer says this view is mistaken.",
                "tip": "Make sure the ending gives the writer's point, not the mistaken belief that the writer describes."
              },
              {
                "n": 38,
                "text": "When universities try to improve their position in the tables, they may",
                "answer": "E",
                "why": "Some universities have directed money towards activities that count in the tables rather than teaching and support.",
                "quote": "have directed money towards activities that count in the tables rather than towards teaching and student support",
                "para": "\"move money away from teaching\" = \"directed money ... rather than towards teaching and student support\"",
                "trap": "C is the opposite: universities hire well-known researchers; they are not said to lose them.",
                "tip": "When every ending fits the grammar, look for the one the passage states; A and C may sound realistic but are not said."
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
                "n": 39,
                "text": "Why does the writer mention the price of a car?",
                "options": [
                  "to show that rankings are expensive to produce",
                  "to suggest that rankings should be one factor in a decision",
                  "to argue that students should rely mainly on rankings",
                  "to explain why some universities charge higher fees"
                ],
                "answer": "B",
                "why": "Just as a car buyer should not ignore the price, applicants should not ignore rankings, but they are one factor among several.",
                "quote": "I would not advise them to ignore rankings entirely, any more than I would advise someone buying a car to ignore its price.",
                "para": "\"one factor among several\" = \"one source of information among several\"",
                "trap": "C goes too far: the writer says rankings should not be ignored, but they are only one source among several.",
                "tip": "When a writer uses a comparison, ask what point the comparison is making about the main topic."
              },
              {
                "n": 40,
                "text": "What is the writer's main point in the final paragraph?",
                "options": [
                  "Rankings should no longer be published.",
                  "Students should use only national student surveys.",
                  "Students should first decide what they want from university.",
                  "Visiting several universities is the best way to choose one."
                ],
                "answer": "C",
                "why": "The writer says students should first decide what they want from their education and then find universities that offer it.",
                "quote": "Above all, students should begin by asking what they themselves want from their education",
                "para": "\"first decide what they want\" = \"begin by asking what they themselves want\"",
                "trap": "B uses \"only\"; the writer recommends student surveys but as one source among several.",
                "tip": "\"Above all\" marks the most important point in a paragraph."
              }
            ]
          }
        }
      ]
    }
  ]
};
