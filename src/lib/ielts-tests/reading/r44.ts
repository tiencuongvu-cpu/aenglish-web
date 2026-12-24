import type { ReadingTest } from "../types";

/** Academic Reading Test 44. Original passages written for Aenglish. */
export const R44: ReadingTest = {
  "id": "reading-44",
  "skill": "reading",
  "title": "Academic Reading Test 44",
  "topics": [
    "The building of the Eiffel Tower",
    "How ant colonies organise themselves without leaders",
    "Do standardised tests measure intelligence?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "The Iron Tower of Paris",
      "subtitle": "How a temporary exhibition structure became a lasting symbol.",
      "paragraphs": [
        {
          "label": "A",
          "text": "In 1884, as France prepared for a great international exhibition to mark the hundredth anniversary of the French Revolution, two engineers in Gustave Eiffel's construction company began sketching a tower of unprecedented height. Maurice Koechlin and Émile Nouguier imagined an iron pylon made of four lattice columns that would curve inwards and meet at the top. Their first drawing was a bare engineering diagram, and Eiffel himself was not enthusiastic at first. It was the company's architect, Stephen Sauvestre, who made the design more attractive to the public, adding large decorative arches at the base and a glass hall on the first level. Convinced by the new version, Eiffel bought the rights to the patent from his two engineers."
        },
        {
          "label": "B",
          "text": "In 1886 the French government announced a competition for a monument to stand at the entrance to the exhibition grounds on the Champ de Mars. More than a hundred proposals were submitted. Among the rival ideas was a huge granite column topped with a powerful lamp which, its designer claimed, could light the whole of Paris. Eiffel's plan was chosen, but the state agreed to contribute only 1.5 million francs, less than a quarter of the final cost of nearly eight million. In return for meeting the rest of the bill, Eiffel's company was allowed to keep the money paid by visitors during the exhibition and for twenty years afterwards, after which the tower would become the property of the city."
        },
        {
          "label": "C",
          "text": "Not everyone welcomed the decision. In February 1887, shortly after work had begun, a newspaper published a letter of protest signed by a group of well-known artists and writers. They called the planned tower useless and monstrous, and claimed that it would rise above the city's historic buildings like an enormous black factory chimney. In reply, Eiffel compared his project to the pyramids of Egypt and argued that the curves of its four legs had been determined by calculations of wind resistance and would give the structure a beauty of its own."
        },
        {
          "label": "D",
          "text": "The speed of construction astonished observers. Work on the foundations started in January 1887, and the tower was finished in just over two years. One reason was that very little was left to chance on the site itself. Each of the tower's 18,000 or so iron parts was designed in detail at the company's workshops on the edge of Paris, where around fifty engineers and draughtsmen produced thousands of drawings. The holes for the rivets were drilled in advance with an accuracy of a tenth of a millimetre, and parts were joined into sections about five metres long before being taken across the city by horse and cart. As a result, very few parts had to be altered once they arrived."
        },
        {
          "label": "E",
          "text": "The most difficult engineering problems were at ground level. The two legs nearest the River Seine stood on soft, wet ground, so their foundations were dug inside sealed metal boxes filled with compressed air, which kept the water out while men worked below the level of the river. As the four legs rose at an angle, they were held up by temporary wooden towers until they could be joined by horizontal beams at the first level. To make these beams fit exactly, the engineers had placed hydraulic jacks beneath the legs, so that the position of each leg could be adjusted by tiny amounts."
        },
        {
          "label": "F",
          "text": "Conditions for the workers were hard. They worked long days at great heights, exposed to the wind and, in winter, to freezing temperatures. In total the tower contains around 2.5 million rivets, and those fixed on site were put in by teams of four men: one heated each rivet until it was red-hot, one held it in place, one shaped its head and the fourth struck it with a heavy hammer. As the rivet cooled, it shrank, pulling the iron parts tightly together. In 1888 the workers went on strike, demanding higher pay for their long hours and the dangers they faced, and Eiffel agreed to a pay rise."
        },
        {
          "label": "G",
          "text": "The tower was completed on 31 March 1889. At 300 metres, it was the tallest structure in the world, a record it held until 1930. It opened to the public in May, but the lifts were not yet working, so the first visitors had to climb the stairs. Nearly two million people came during the exhibition alone, and their entrance fees covered most of the construction costs within a year. Yet the tower had been intended as a temporary structure, and its future beyond twenty years was uncertain. Eiffel worked hard to show that it had scientific value, encouraging experiments in weather observation and air resistance and allowing early radio aerials to be fixed to the top. In the end, its usefulness for military radio persuaded the authorities to extend its permit in 1910, and the structure that many had wanted to pull down became the most recognisable symbol of Paris."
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
                "text": "a reference to a competing proposal for the exhibition monument",
                "answer": "B",
                "why": "Paragraph B describes a rival idea: a huge granite column with a lamp that its designer said could light the whole of Paris.",
                "quote": "Among the rival ideas was a huge granite column topped with a powerful lamp",
                "para": "\"a competing proposal\" = \"the rival ideas\"; \"the exhibition monument\" = \"a monument to stand at the entrance to the exhibition grounds\"",
                "trap": "Paragraph A also describes a design, but it is the plan that Eiffel's own company developed, not one competing with it.",
                "tip": "In matching-information tasks, look for the idea, not the same words: \"rival\" is the clue for \"competing\"."
              },
              {
                "n": 2,
                "text": "the way the builders dealt with difficulties caused by the ground",
                "answer": "E",
                "why": "Paragraph E explains that the legs near the Seine stood on soft, wet ground, so their foundations were dug inside sealed boxes of compressed air.",
                "quote": "The two legs nearest the River Seine stood on soft, wet ground",
                "para": "\"difficulties caused by the ground\" = \"soft, wet ground\"; \"dealt with\" = \"kept the water out\"",
                "trap": "Paragraph D mentions work on the foundations starting in 1887, but it gives only a date, not a problem or a solution.",
                "tip": "When a paragraph is named by a problem, look for a paragraph that gives both the problem and how it was solved."
              },
              {
                "n": 3,
                "text": "the contribution of a person who made the original design more appealing",
                "answer": "A",
                "why": "Paragraph A says the architect Stephen Sauvestre made the bare engineering design more attractive by adding arches and a glass hall.",
                "quote": "who made the design more attractive to the public",
                "para": "\"more appealing\" = \"more attractive to the public\"; \"the original design\" = \"Their first drawing\"",
                "trap": "Paragraph C is about how the tower looked too, but there the artists attack the design rather than improve it.",
                "tip": "Words of opinion such as \"appealing\" are often paraphrased by synonyms like \"attractive\" or \"pleasing\"."
              },
              {
                "n": 4,
                "text": "a disagreement between the workers and the person who employed them",
                "answer": "F",
                "why": "Paragraph F says the workers went on strike for higher pay and that Eiffel agreed to a pay rise.",
                "quote": "In 1888 the workers went on strike, demanding higher pay",
                "para": "\"a disagreement\" = \"went on strike, demanding higher pay\"; \"the person who employed them\" = \"Eiffel\"",
                "trap": "Paragraph C also describes an argument, but it is between Eiffel and artists and writers, not his workers.",
                "tip": "Check who is involved: two paragraphs may both describe a conflict, but with different people."
              },
              {
                "n": 5,
                "text": "the reason why the tower was not pulled down",
                "answer": "G",
                "why": "Paragraph G says the tower's usefulness for military radio persuaded the authorities to extend its permit in 1910.",
                "quote": "its usefulness for military radio persuaded the authorities to extend its permit in 1910",
                "para": "\"the reason\" = \"persuaded the authorities\"; \"not pulled down\" = \"extend its permit\"",
                "trap": "Paragraph B mentions the twenty-year arrangement, but it does not explain why the tower survived after that time.",
                "tip": "\"Reason\" questions often match words like \"persuaded\", \"because\" or \"led to\" in the paragraph."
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
                "text": "Eiffel paid his two engineers for the rights to their design.",
                "answer": "TRUE",
                "why": "Eiffel bought the patent rights from Koechlin and Nouguier, so he paid them for the design.",
                "quote": "Eiffel bought the rights to the patent from his two engineers",
                "para": "\"paid ... for the rights\" = \"bought the rights\"; \"their design\" = \"the patent\"",
                "trap": "Eiffel was \"not enthusiastic at first\", which may make you think he did not take the design. He changed his mind after Sauvestre's version.",
                "tip": "\"Bought\" and \"paid for\" mean the same thing; do not look for the word \"paid\" in the passage."
              },
              {
                "n": 7,
                "text": "Eiffel's plan was the most expensive of the proposals submitted.",
                "answer": "NOT GIVEN",
                "why": "The passage gives the final cost of the tower and the government's share, but it never compares the cost of Eiffel's plan with the other proposals.",
                "para": "The cost of the tower is given; the cost of the other proposals is not.",
                "trap": "The large figure of nearly eight million francs may make the plan seem the most expensive, but there is nothing to compare it with.",
                "tip": "A superlative (most, largest) needs a comparison in the passage; one number alone cannot prove it."
              },
              {
                "n": 8,
                "text": "Eiffel claimed that the shape of the tower's legs was based on scientific calculations.",
                "answer": "TRUE",
                "why": "Eiffel argued that the curves of the legs had been determined by calculations of wind resistance.",
                "quote": "argued that the curves of its four legs had been determined by calculations of wind resistance",
                "para": "\"claimed\" = \"argued\"; \"the shape of the tower's legs\" = \"the curves of its four legs\"; \"based on\" = \"determined by\"",
                "trap": "The comparison with the pyramids comes first in the same sentence, but it is not the reason Eiffel gave for the shape of the legs.",
                "tip": "When a statement reports what someone claimed, find the verb of speaking (argued, said) and read what follows it."
              },
              {
                "n": 9,
                "text": "Many iron parts had to be changed after they were delivered to the site.",
                "answer": "FALSE",
                "why": "Because the parts were prepared so carefully in the workshop, very few had to be altered once they arrived.",
                "quote": "very few parts had to be altered once they arrived",
                "para": "\"Many ... had to be changed\" contradicts \"very few parts had to be altered\"",
                "trap": "\"Very few\" still means that some parts were changed, but the statement says \"many\", which is the opposite.",
                "tip": "Compare quantity words carefully: \"many\" and \"very few\" contradict each other."
              }
            ]
          }
        },
        {
          "instruction": "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD AND/OR A NUMBER",
            "title": "Building the tower",
            "lines": [
              "## The legs",
              "- Legs closest to the river: foundations dug below river level inside metal boxes full of compressed {10}",
              "- Sloping legs supported by temporary {11} towers until joined at the first level",
              "- Exact position of each leg adjusted with {12} jacks",
              "## Fixing the rivets",
              "- Each rivet put in on site by a team of {13} men",
              "- Rivet shrank as it cooled, pulling the parts together"
            ],
            "answers": {
              "10": {
                "a": [
                  "air"
                ],
                "why": "The foundations of the two legs nearest the Seine were dug inside sealed metal boxes filled with compressed air.",
                "quote": "sealed metal boxes filled with compressed air",
                "para": "\"metal boxes full of compressed {10}\" = \"sealed metal boxes filled with compressed air\"",
                "trap": "\"Water\" is in the same sentence, but the air was used to keep the water out.",
                "tip": "Read the words after the gap in the text too: \"which kept the water out\" shows what the boxes held."
              },
              "11": {
                "a": [
                  "wooden"
                ],
                "why": "While the legs rose at an angle, they were held up by temporary wooden towers.",
                "quote": "they were held up by temporary wooden towers",
                "para": "\"supported by temporary {11} towers\" = \"held up by temporary wooden towers\"",
                "trap": "\"Wood\" is not the word in the passage; the gap needs the adjective \"wooden\" before \"towers\".",
                "tip": "If the gap comes before a noun, you may need an adjective; copy its exact form from the passage."
              },
              "12": {
                "a": [
                  "hydraulic"
                ],
                "why": "To make the beams fit, the engineers placed hydraulic jacks beneath the legs so each leg could be moved slightly.",
                "quote": "the engineers had placed hydraulic jacks beneath the legs",
                "para": "\"adjusted with {12} jacks\" = \"placed hydraulic jacks beneath the legs, so that the position of each leg could be adjusted\"",
                "trap": "\"Horizontal\" is nearby, but it describes the beams, not the jacks.",
                "tip": "Check that the word you choose describes the same noun as in the notes, not a noun next to it."
              },
              "13": {
                "a": [
                  "four",
                  "4"
                ],
                "why": "The rivets fixed on site were put in by teams of four men, each with a different job.",
                "quote": "those fixed on site were put in by teams of four men",
                "para": "\"put in on site by a team of {13} men\" = \"those fixed on site were put in by teams of four men\"",
                "trap": "The large figure of 2.5 million is in the same sentence, but it is the number of rivets, not men.",
                "tip": "When a sentence contains two numbers, check which noun each number goes with."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Order Without Orders",
      "subtitle": "How ant colonies organise themselves without leaders.",
      "paragraphs": [
        {
          "label": "A",
          "text": "It is tempting to imagine an ant colony as a kind of kingdom, with a queen at its centre giving instructions to obedient workers. The name encourages this picture, but it is almost entirely wrong. In most species the queen's only role is to lay eggs. She does not decide where the colony will search for food, when a damaged wall will be repaired or how many workers will care for the young. In many colonies she rarely leaves the deepest chamber of the nest, and could not know what was happening at the surface even if she wished to direct it. No single ant holds an overall plan. Yet colonies of many thousands of workers feed themselves, defend their territory and maintain complex nests, adjusting their activities from hour to hour."
        },
        {
          "label": "B",
          "text": "Part of the explanation lies in a division of labour based on age. In many species, a newly emerged worker spends its first weeks deep inside the nest, feeding larvae and tending the queen. As it grows older, it moves towards the outer chambers, where it may help to build and repair the nest, and only late in life does it begin to forage outside. From the colony's point of view, this sequence makes sense. The outside world is full of predators and extreme temperatures, and foragers die at a far higher rate than ants working indoors. By giving the most dangerous work to its oldest members, which have the least working life remaining, the colony loses less when an ant fails to return. The pattern is not rigid, however: if more foragers are suddenly needed, younger workers can move outside earlier than usual."
        },
        {
          "label": "C",
          "text": "Age cannot explain everything, because colonies also respond quickly to sudden changes in demand. One influential explanation is the idea of response thresholds. Each worker reacts to a particular signal, such as the smell of hungry larvae or a rise in temperature inside the nest, only when that signal becomes strong enough, and the level at which it reacts varies from ant to ant. When the larvae are only slightly hungry, just the few workers with the lowest thresholds begin feeding them. If the need grows, the signal strengthens and ants with higher thresholds join in; once the need has been met, the signal weakens and they return to other activities. The number of ants on a task therefore rises and falls with the size of the job, without any ant having to count the others. In some species, differences in body size add another layer. Among leafcutter ants, the tiniest workers ride on the pieces of leaf being carried home, protecting the carriers from parasitic flies."
        },
        {
          "label": "D",
          "text": "Ants also gather information from the individuals they meet. When two workers touch antennae, each can detect a thin layer of waxy chemicals on the other's body. This mixture differs slightly according to the work an ant has been doing; foragers, for instance, spend hours in sun and dry air, which alters the chemicals on their outer surface. An ant inside the nest therefore learns something not only from whom it meets but from how often it meets them. A worker that encounters many successful foragers in a short time is more likely to go out and collect food itself, while one that meets very few tends to stay inside. Each contact carries only a tiny piece of information, but thousands of contacts every minute allow the colony as a whole to follow changing conditions."
        },
        {
          "label": "E",
          "text": "Perhaps the most striking example of collective decision-making occurs when a colony has to move. Small ants of the genus Temnothorax, which live in cracks in rocks or inside hollow nuts, have been studied in laboratories, where researchers can damage a nest and offer the ants a choice of new sites. A few scouts set out, and a scout that finds a promising cavity inspects it carefully, assessing features such as the size of the space, the width of the entrance and how dark the interior is. If the site is suitable, the scout returns and leads a single nestmate to it in a so-called tandem run. Scouts that have found better sites start recruiting sooner, so good sites gain supporters faster. Once the number of ants at a new site passes a certain level, known as a quorum, the scouts switch from leading followers to simply carrying nestmates, a method about three times as fast. The colony therefore commits to a site only when enough individuals have independently judged it acceptable, and it usually chooses the best option, even though few ants ever visit more than one site."
        },
        {
          "label": "F",
          "text": "Observers are often surprised by how many workers appear to do nothing at all. In some studies, a large proportion of the workers in a colony were inactive for most of the time they were watched. Several explanations have been suggested. Some idle ants may be too young or too old to be useful, while others may store food in their bodies to pass on to nestmates later. Another possibility is that they act as a reserve: when researchers removed the most active workers from small colonies, some previously inactive ants took over their tasks within days. If so, apparent laziness may be part of what makes a leaderless colony so resilient, allowing it to cope with sudden losses without any central authority reorganising the work."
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
                "text": "A title that gives the wrong impression"
              },
              {
                "key": "ii",
                "text": "Changing jobs over a lifetime"
              },
              {
                "key": "iii",
                "text": "Why some workers respond before others"
              },
              {
                "key": "iv",
                "text": "Learning from brief encounters"
              },
              {
                "key": "v",
                "text": "Agreeing on a new home"
              },
              {
                "key": "vi",
                "text": "The possible value of idleness"
              },
              {
                "key": "vii",
                "text": "How a queen is replaced"
              },
              {
                "key": "viii",
                "text": "Defending the nest against rival colonies"
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "Paragraph A",
                "answer": "i",
                "why": "Paragraph A explains that the idea of a queen ruling the colony, which the name suggests, is almost entirely wrong.",
                "quote": "The name encourages this picture, but it is almost entirely wrong.",
                "para": "\"A title that gives the wrong impression\" = \"The name encourages this picture, but it is almost entirely wrong\"",
                "trap": "The queen is mentioned throughout, so heading vii may tempt you, but nothing is said about replacing her.",
                "tip": "A heading may describe the writer's point about a topic rather than the topic itself; ask what is said about the queen."
              },
              {
                "n": 15,
                "text": "Paragraph B",
                "answer": "ii",
                "why": "Paragraph B describes how a worker moves from caring for larvae, to repairing the nest, to foraging as it gets older.",
                "quote": "Part of the explanation lies in a division of labour based on age.",
                "para": "\"Changing jobs over a lifetime\" = \"a division of labour based on age\": nursing first, then building, then foraging \"late in life\"",
                "trap": "Danger and predators are mentioned, but only to explain why old ants forage, so they are a detail.",
                "tip": "Follow time words such as \"first weeks\", \"as it grows older\" and \"late in life\"; they show the paragraph's structure."
              },
              {
                "n": 16,
                "text": "Paragraph C",
                "answer": "iii",
                "why": "Paragraph C explains response thresholds: ants with low thresholds react to a weak signal first, and others join only as it grows stronger.",
                "quote": "just the few workers with the lowest thresholds begin feeding them",
                "para": "\"respond before others\" = workers \"with the lowest thresholds\" act first; ants \"with higher thresholds join in\" later",
                "trap": "Leafcutter ants protecting the leaf carriers might suggest defence (heading viii), but they are a short final example, and the flies are not a rival colony.",
                "tip": "The final sentences of a paragraph may add an example; base the heading on the main explanation."
              },
              {
                "n": 17,
                "text": "Paragraph D",
                "answer": "iv",
                "why": "Paragraph D shows that ants learn about each other's work from short contacts, and that the rate of contact affects their behaviour.",
                "quote": "Each contact carries only a tiny piece of information",
                "para": "\"Learning\" = \"gather information\"; \"brief encounters\" = \"touch antennae\", \"contacts\"",
                "trap": "Foragers collecting food are mentioned, but the paragraph is about what ants learn when they meet, not about finding food.",
                "tip": "Look for a word repeated through the paragraph (meet, contact, encounter); it often points to the heading."
              },
              {
                "n": 18,
                "text": "Paragraph E",
                "answer": "v",
                "why": "Paragraph E describes how Temnothorax scouts judge new sites and how the colony commits to one only after a quorum is reached.",
                "quote": "the most striking example of collective decision-making occurs when a colony has to move",
                "para": "\"Agreeing\" = \"collective decision-making\", \"enough individuals have independently judged it acceptable\"; \"a new home\" = \"new sites\"",
                "trap": "Researchers damaging a nest might suggest a heading about danger or defence (viii), but the paragraph is about how the colony chooses where to live.",
                "tip": "\"Collective\" and \"together\" are common paraphrases of \"agreeing\" or \"group decision\"."
              },
              {
                "n": 19,
                "text": "Paragraph F",
                "answer": "vi",
                "why": "Paragraph F reports that many workers seem inactive and suggests they may be useful as a reserve or as food stores.",
                "quote": "apparent laziness may be part of what makes a leaderless colony so resilient",
                "para": "\"idleness\" = \"inactive\", \"apparent laziness\"; \"possible value\" = \"may be part of what makes a leaderless colony so resilient\"",
                "trap": "Ants that are \"too young or too old to be useful\" is one explanation, but it does not show any value, so it is not the main idea.",
                "tip": "Hedging words like \"may\" and \"possibility\" in the paragraph often match \"possible\" in a heading."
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
            "text": "Which TWO features of a possible nest site does a Temnothorax scout assess?",
            "options": [
              "the amount of space inside it",
              "its distance from the old nest",
              "how dry it is",
              "how much light enters it",
              "its temperature"
            ],
            "answer": [
              "A",
              "D"
            ],
            "why": "Scouts assess the size of the space, the width of the entrance and how dark the interior is; size matches A and darkness matches D.",
            "quote": "assessing features such as the size of the space, the width of the entrance and how dark the interior is",
            "para": "A = \"the size of the space\"; D = \"how dark the interior is\" (dark = little light)",
            "trap": "Temperature (E) and dry air (C) appear in paragraphs C and D, but not as things a scout checks; distance (B) is never mentioned.",
            "tip": "For Choose TWO, find the list in the passage and match each option; reject options taken from other paragraphs."
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "How ants share out work",
            "lines": [
              "In many species, newly emerged workers spend their first few {22} inside the nest, feeding the larvae and caring for the queen. Older workers are sent out to forage, since the colony loses less if an ant near the end of its working life is killed. Colonies can also react to sudden needs. According to the theory of response {23}, a worker acts only when a signal becomes strong enough, and this level is different for each ant. In leafcutter colonies, the smallest workers travel on the leaves to guard the carriers against {24}. Information is also passed through touch: a layer of {25} chemicals on an ant's body shows what work it has been doing, and an ant that meets many successful {26} is more likely to go out for food itself."
            ],
            "answers": {
              "22": {
                "a": [
                  "weeks"
                ],
                "why": "A newly emerged worker spends its first weeks deep inside the nest, feeding larvae and tending the queen.",
                "quote": "a newly emerged worker spends its first weeks deep inside the nest",
                "para": "\"spend their first few {22} inside the nest\" = \"spends its first weeks deep inside the nest\"",
                "trap": "\"Larvae\" is in the same sentence, but the summary already mentions feeding the larvae; after \"first few\" the gap needs a period of time.",
                "tip": "If the summary already uses some words from a sentence, the answer is usually a different word from that sentence."
              },
              "23": {
                "a": [
                  "thresholds"
                ],
                "why": "The idea that each worker reacts only when a signal is strong enough is called response thresholds.",
                "quote": "One influential explanation is the idea of response thresholds.",
                "para": "\"the theory of response {23}\" = \"the idea of response thresholds\"",
                "trap": "Write the plural \"thresholds\", as in the name of the theory; \"threshold\" alone is not the form the passage uses.",
                "tip": "When the gap is part of the name of a theory or term, copy the term exactly, including any plural ending."
              },
              "24": {
                "a": [
                  "flies"
                ],
                "why": "The tiniest leafcutter workers ride on pieces of leaf to protect the carriers from parasitic flies.",
                "quote": "protecting the carriers from parasitic flies",
                "para": "\"guard the carriers against {24}\" = \"protecting the carriers from parasitic flies\"",
                "trap": "\"Parasitic\" is an adjective, so it cannot follow \"against\" on its own, and \"parasitic flies\" is two words.",
                "tip": "With ONE WORD ONLY, choose the noun that carries the meaning; drop adjectives that the gap has no room for."
              },
              "25": {
                "a": [
                  "waxy"
                ],
                "why": "When ants touch antennae, they detect a thin layer of waxy chemicals on each other's bodies.",
                "quote": "a thin layer of waxy chemicals",
                "para": "\"a layer of {25} chemicals\" = \"a thin layer of waxy chemicals\"",
                "trap": "\"Thin\" also comes before \"layer\" in the text, but the gap sits before \"chemicals\", so it needs the word that describes the chemicals.",
                "tip": "Look at the word straight after the gap; it tells you where to look in the passage's phrase."
              },
              "26": {
                "a": [
                  "foragers"
                ],
                "why": "A worker that meets many successful foragers in a short time is more likely to go out and collect food.",
                "quote": "A worker that encounters many successful foragers in a short time is more likely to go out and collect food itself",
                "para": "\"meets many successful {26}\" = \"encounters many successful foragers\"; \"go out for food\" = \"go out and collect food\"",
                "trap": "\"Workers\" or \"contacts\" might seem possible, but the passage says the successful ants are foragers.",
                "tip": "Use the grammar of the gap: after \"many successful\" you need a plural noun for a kind of ant."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Do Standardised Tests Measure Intelligence?",
      "subtitle": "What a test score can and cannot tell us.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Few educational tools provoke stronger feelings than the standardised test. To its supporters, a test that is set and marked in exactly the same way for everyone is the fairest means of comparing candidates from different schools and backgrounds. To its critics, it reduces the rich variety of human ability to a single number. Much of the argument turns on one question: do such tests actually measure intelligence? My own view is that they measure something real and important, but something considerably narrower than the word 'intelligence' suggests, and that the trouble begins when we forget the difference."
        },
        {
          "label": "B",
          "text": "It is worth recalling what the first modern intelligence test was designed to do. In 1905 the French psychologist Alfred Binet and his colleague Théodore Simon produced a series of tasks to identify children who were struggling in ordinary classrooms and needed extra support. Binet was cautious about what his scale could show. He did not believe that it measured a fixed quantity, and he argued that with suitable teaching a child's ability could be improved. Within a few years, however, his work had been taken up in the United States, where the psychologist Lewis Terman published a revised version in 1916 and made the term 'intelligence quotient', or IQ, widely known. Terman held that scores largely reflected inherited ability, and he promoted the use of tests to place children in different educational streams. A tool designed to help individual children had become a means of sorting whole populations."
        },
        {
          "label": "C",
          "text": "Defenders of testing can point to impressive evidence. As early as 1904, the British psychologist Charles Spearman observed that children who did well on one kind of mental task tended to do well on others, whether the tasks involved words, numbers or shapes. He proposed that a single general factor, which he called 'g', lay behind this pattern, and a century of later research has confirmed that scores on very different tests are positively related. Scores also predict later outcomes reasonably well: people who score highly tend, on average, to achieve better grades and to stay longer in education. I see no reason to dismiss these findings. A measure that predicts so much is clearly capturing an ability that matters."
        },
        {
          "label": "D",
          "text": "Yet a strong link with success at school is not the same as a measure of intelligence in any broad sense. Standardised tests reward a particular style of thinking: working quickly, alone and under time pressure on problems that have one correct answer. Many of the qualities we most admire in intelligent people, such as judging wisely in uncertain situations, understanding others, or developing original ideas over months of effort, are barely touched by a timed paper. Nor is it surprising that tests predict school grades well, since schools themselves largely reward the same skills. The relationship may tell us as much about the design of schools as about the nature of the mind."
        },
        {
          "label": "E",
          "text": "There is also strong evidence that scores depend on experience as well as ability. In the 1980s the New Zealand researcher James Flynn drew attention to a remarkable trend: in many countries, average scores on intelligence tests had risen by around three points every decade during the twentieth century. Change this rapid cannot be explained by genetics, which alters far too slowly. Flynn himself did not conclude that people had become dramatically cleverer in everyday life. Instead, he suggested that modern schooling and work had trained people to think in more abstract ways, classifying objects and reasoning about hypothetical situations, which are precisely the habits that tests reward. Other studies have shown that scores rise with coaching or with familiarity with the type of question, and some experiments have found that children score higher when they are offered small rewards for correct answers, which suggests that effort plays a part too. A score, in other words, reflects what a person has been taught, and how hard they tried on the day, as well as any inner capacity."
        },
        {
          "label": "F",
          "text": "None of this means that standardised tests should be abolished, as some campaigners demand. The alternatives, such as interviews and teachers' assessments, are not free from bias; indeed, they may be more open to the personal preferences of whoever is doing the judging. Removing tests entirely could therefore harm the very students it is intended to help, such as able children from schools with weak reputations, whose talents a common test can reveal. Indeed, several universities that stopped requiring entrance tests later brought them back, arguing that scores had helped them to identify promising applicants they might otherwise have missed. The problem lies less in the tests themselves than in the weight we place on them."
        },
        {
          "label": "G",
          "text": "What is needed, then, is a more modest description of what a test score is. It is a useful snapshot of certain reasoning skills, taken on one occasion and under particular conditions. Treated in this way, and combined with other evidence about a person's achievements and interests, it can support good decisions. Treated as a permanent verdict on someone's intelligence, it becomes exactly what Binet feared: a label that limits a child rather than a means of helping them."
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
                "text": "Standardised tests measure a wider range of abilities than the word 'intelligence' suggests.",
                "answer": "NO",
                "why": "The writer says tests measure something considerably narrower than the word 'intelligence' suggests, not wider.",
                "quote": "something considerably narrower than the word 'intelligence' suggests",
                "para": "\"a wider range\" contradicts \"considerably narrower\"",
                "trap": "The writer also says tests measure \"something real and important\", which sounds positive, but importance is not the same as range.",
                "tip": "In YES/NO/NOT GIVEN, a comparative (wider, narrower) must match the writer's comparative exactly."
              },
              {
                "n": 28,
                "text": "The evidence that test scores predict school performance should be taken seriously.",
                "answer": "YES",
                "why": "After describing how scores predict grades and time in education, the writer says there is no reason to dismiss these findings.",
                "quote": "I see no reason to dismiss these findings.",
                "para": "\"should be taken seriously\" = \"no reason to dismiss these findings\"",
                "trap": "Paragraph D criticises what the link means, which may make you choose NO. The writer questions the interpretation, not the evidence itself.",
                "tip": "Look for first-person phrases (\"I see\", \"My own view\"); they show the writer's claim rather than other people's."
              },
              {
                "n": 29,
                "text": "Schools should change the way they assess students in order to reward creativity.",
                "answer": "NOT GIVEN",
                "why": "The writer says schools reward the same skills as tests, but never says how schools should change their assessment.",
                "para": "The writer describes what schools reward; no recommendation for schools is made.",
                "trap": "The writer admires \"developing original ideas\", so you may assume they want schools to reward it, but they do not say so.",
                "tip": "If a statement gives advice with \"should\", the writer must give that advice; a description is not enough."
              },
              {
                "n": 30,
                "text": "Genetic change is an unlikely explanation for the rise in average test scores.",
                "answer": "YES",
                "why": "The writer states that scores rose too quickly to be explained by genetics, which changes far too slowly.",
                "quote": "Change this rapid cannot be explained by genetics, which alters far too slowly.",
                "para": "\"an unlikely explanation\" = \"cannot be explained by\"; \"the rise in average test scores\" = \"Change this rapid\"",
                "trap": "The statement is softer (\"unlikely\") than the passage (\"cannot\"), but it still agrees with the writer; it does not contradict it.",
                "tip": "A weaker statement can still be YES if it points in the same direction as the writer's stronger claim."
              },
              {
                "n": 31,
                "text": "Interviews are a fairer way of selecting students than standardised tests.",
                "answer": "NO",
                "why": "The writer says interviews are not free from bias and may be more open to the personal preferences of the judge, so they are not fairer.",
                "quote": "they may be more open to the personal preferences of whoever is doing the judging",
                "para": "\"a fairer way\" contradicts \"not free from bias\" and \"more open to the personal preferences\"",
                "trap": "Paragraph A mentions critics who dislike tests, but these are other people's views, and the writer goes on to disagree with abolishing tests.",
                "tip": "Separate the writer's view from the views of \"critics\" or \"campaigners\" that the writer reports."
              }
            ]
          }
        },
        {
          "instruction": "Look at the following statements and the list of researchers below. Match each statement with the correct researcher, A–D. You may use any letter more than once.",
          "group": {
            "kind": "match",
            "prompt": "Researchers",
            "reuse": true,
            "options": [
              {
                "key": "A",
                "text": "Alfred Binet"
              },
              {
                "key": "B",
                "text": "Lewis Terman"
              },
              {
                "key": "C",
                "text": "Charles Spearman"
              },
              {
                "key": "D",
                "text": "James Flynn"
              }
            ],
            "items": [
              {
                "n": 32,
                "text": "noticed that people who succeed on one type of mental task often succeed on others",
                "answer": "C",
                "why": "Spearman observed that children who did well on one kind of mental task tended to do well on others.",
                "quote": "children who did well on one kind of mental task tended to do well on others",
                "para": "\"succeed on one type of mental task\" = \"did well on one kind of mental task\"; \"often\" = \"tended to\"",
                "trap": "Flynn also noticed a pattern in scores, but his was a rise in average scores over time, not a link between tasks.",
                "tip": "Match the kind of pattern: a link between different tasks is not the same as a change over decades."
              },
              {
                "n": 33,
                "text": "believed that test scores mainly showed abilities that people are born with",
                "answer": "B",
                "why": "Terman held that scores largely reflected inherited ability.",
                "quote": "Terman held that scores largely reflected inherited ability",
                "para": "\"believed\" = \"held\"; \"mainly\" = \"largely\"; \"abilities that people are born with\" = \"inherited ability\"",
                "trap": "Binet is the opposite: he did not believe his scale measured a fixed quantity.",
                "tip": "\"Inherited\", \"innate\" and \"born with\" are common paraphrases of each other."
              },
              {
                "n": 34,
                "text": "explained a change in scores by pointing to new ways of thinking encouraged by modern life",
                "answer": "D",
                "why": "Flynn suggested that schooling and work had trained people to think more abstractly, which is what tests reward.",
                "quote": "he suggested that modern schooling and work had trained people to think in more abstract ways",
                "para": "\"new ways of thinking\" = \"think in more abstract ways\"; \"encouraged by modern life\" = \"modern schooling and work had trained people\"",
                "trap": "Binet also believed teaching could improve ability, but he was writing about individual children, not a change in scores across a population.",
                "tip": "Check the scale of the idea: one child's progress is different from a change across whole countries."
              },
              {
                "n": 35,
                "text": "doubted that his test measured an amount of ability that could not change",
                "answer": "A",
                "why": "Binet did not believe his scale measured a fixed quantity, and thought teaching could improve ability.",
                "quote": "He did not believe that it measured a fixed quantity",
                "para": "\"doubted\" = \"did not believe\"; \"an amount of ability that could not change\" = \"a fixed quantity\"",
                "trap": "Terman published a version of the same test, but he held the opposite view, that scores reflected inherited ability.",
                "tip": "Negative verbs like \"doubted\" often match \"did not believe\" or \"questioned\" in the text."
              },
              {
                "n": 36,
                "text": "supported using test results to put children into separate groups",
                "answer": "B",
                "why": "Terman promoted the use of tests to place children in different educational streams.",
                "quote": "he promoted the use of tests to place children in different educational streams",
                "para": "\"supported\" = \"promoted\"; \"put children into separate groups\" = \"place children in different educational streams\"",
                "trap": "Binet's test identified children who needed extra support, but that was to help them, not to sort children into streams.",
                "tip": "When a letter can be used more than once, do not reject an answer just because you have already used that letter."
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
                "text": "schools largely value the same skills that the tests reward."
              },
              {
                "key": "B",
                "text": "genetic change happens far too slowly."
              },
              {
                "key": "C",
                "text": "scores are affected by what people have learned."
              },
              {
                "key": "D",
                "text": "able students from schools with weak reputations might be overlooked."
              },
              {
                "key": "E",
                "text": "most candidates prefer to be judged by teachers."
              },
              {
                "key": "F",
                "text": "high scorers usually stay longer in education."
              }
            ],
            "items": [
              {
                "n": 37,
                "text": "According to the writer, it is not surprising that tests predict school grades well because",
                "answer": "A",
                "why": "The writer says tests predict grades well since schools themselves largely reward the same skills.",
                "quote": "since schools themselves largely reward the same skills",
                "para": "\"not surprising\" = \"Nor is it surprising\"; \"because\" = \"since\"; \"value\" = \"reward\"",
                "trap": "F is a fact from paragraph C about what high scorers do, but it is an outcome the tests predict, not the reason they predict well.",
                "tip": "In sentence endings, look for linking words in the passage (since, because, so) that join the same two ideas."
              },
              {
                "n": 38,
                "text": "The fact that coaching can raise test results suggests that",
                "answer": "C",
                "why": "Coaching and familiarity raise scores, and the writer concludes that a score reflects what a person has been taught.",
                "quote": "A score, in other words, reflects what a person has been taught",
                "para": "\"scores are affected by what people have learned\" = \"reflects what a person has been taught\"",
                "trap": "B also comes from paragraph E, but it explains why the rise in average scores was not genetic, not what coaching shows.",
                "tip": "\"In other words\" introduces the writer's conclusion; it often matches the ending you need."
              },
              {
                "n": 39,
                "text": "Abolishing standardised tests could be harmful because",
                "answer": "D",
                "why": "The writer says removing tests could harm able children from schools with weak reputations, whose talents a common test can reveal.",
                "quote": "able children from schools with weak reputations, whose talents a common test can reveal",
                "para": "\"able students from schools with weak reputations\" = \"able children from schools with weak reputations\"; \"overlooked\" = their talents would not be revealed",
                "trap": "E mentions teachers, who appear in the same paragraph, but the passage never says what candidates prefer.",
                "tip": "Reject endings that add an idea, such as people's preferences, that the passage never states."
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
                "n": 40,
                "text": "What is the writer's main purpose in Reading Passage 3?",
                "options": [
                  "to argue that standardised tests should be replaced by other forms of assessment",
                  "to show that intelligence is mainly inherited",
                  "to argue that test scores are useful but should be interpreted with care",
                  "to describe how the first intelligence tests were developed"
                ],
                "answer": "C",
                "why": "The writer accepts that tests measure something real and useful, but argues that a score is only a snapshot and must not be treated as a permanent verdict.",
                "quote": "It is a useful snapshot of certain reasoning skills, taken on one occasion and under particular conditions.",
                "para": "\"useful\" = \"a useful snapshot\"; \"interpreted with care\" = \"a more modest description of what a test score is\"",
                "trap": "A is the campaigners' view, which the writer rejects in paragraph F; D describes only paragraph B.",
                "tip": "For a main-purpose question, read the first and last paragraphs; an option that fits one paragraph only is too narrow."
              }
            ]
          }
        }
      ]
    }
  ]
};
