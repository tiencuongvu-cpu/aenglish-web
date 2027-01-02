import type { ReadingTest } from "../types";

/** Academic Reading Test 32. Original passages written for Aenglish. */
export const R32: ReadingTest = {
  "id": "reading-32",
  "skill": "reading",
  "title": "Academic Reading Test 32",
  "topics": [
    "How ketchup conquered the world",
    "The promise of hydrogen",
    "Should cities grow up or out?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "From Fish Sauce to Tomato Ketchup",
      "subtitle": "How a sauce from Asia became one of the best-known foods in the world.",
      "paragraphs": [
        {
          "text": "Few foods are as closely linked to one country as ketchup is to the United States. Americans buy hundreds of millions of bottles every year, and the red sauce sits on restaurant tables from New York to Los Angeles. Yet ketchup did not begin in America, and for most of its history it was not made from tomatoes at all. Its story is one of borrowing, experiment and, eventually, careful science."
        },
        {
          "text": "The name probably comes from southern China, where a sauce called ke-tsiap was made from fermented fish. In the seventeenth century, British sailors and traders in South-East Asia came across similar fish sauces and took a taste for them home. Because the original ingredients were difficult to find in Britain, cooks there began to make their own versions using whatever was available. Eighteenth-century English recipe books contain ketchups made from mushrooms, walnuts, oysters and even lemons. Some of these sauces were made to last for months, which made them useful on long sea voyages. These were thin, dark and salty sauces, used to add flavour to meat and soups rather than poured over food at the table."
        },
        {
          "text": "Tomatoes were slow to join the list. Although they had been brought to Europe from the Americas in the sixteenth century, many people in Britain and North America regarded them with suspicion, partly because the plant belongs to the same family as some poisonous species. For many years the tomato was grown mainly as a decorative plant, admired for its bright fruit rather than eaten. The first known recipe for tomato ketchup was published in Philadelphia in 1812 by a scientist and gardener named James Mease. His sauce contained tomato pulp, spices and brandy, but no vinegar or sugar, and it would taste very strange to a modern customer."
        },
        {
          "text": "During the following decades, tomato ketchup became popular in the United States, but it had a serious problem: it did not keep well. Tomatoes were only available for a few months each year, and home-made sauces quickly went bad. When companies began to produce ketchup in factories in the middle of the nineteenth century, many of them solved the problem in a dangerous way. To save money, some used waste from tomato canning factories, such as skins and cores, which were left in open barrels for days. They then added artificial colours to make the product look red and chemical preservatives, including one called sodium benzoate, to stop it from spoiling. Critics claimed that some of these additives were harmful to health."
        },
        {
          "text": "The man who changed this was Henry J. Heinz, a businessman from Pittsburgh who had started his career selling horseradish in clear glass bottles so that customers could see it was pure. In the 1870s his company began to sell tomato ketchup, and at the start of the twentieth century it developed a recipe that needed no artificial preservative. The secret was to use ripe red tomatoes, which contain more natural pectin, a substance that thickens the sauce, and to greatly increase the amount of vinegar and sugar. Both act as natural preservatives. The new recipe was thicker and sweeter than earlier ketchups, and it is very close to the sauce that most people know today."
        },
        {
          "text": "Heinz also supported a new law. In 1906 the United States passed the Pure Food and Drug Act, which aimed to protect customers from unsafe food. While many food companies opposed the law, Heinz publicly backed it and used it in his advertising, presenting his ketchup as clean and trustworthy. Factory visits, in which members of the public could watch the sauce being made in bright, spotless rooms, became part of the company's marketing. By the early twentieth century, Heinz was producing tens of millions of bottles a year, and its recipe had become the standard that other makers copied."
        },
        {
          "text": "Food scientists have suggested another reason for ketchup's lasting success. A popular theory holds that the modern sauce contains all five basic tastes: sweetness from sugar, sourness from vinegar, saltiness, a little bitterness from spices, and the savoury taste known as umami, which ripe tomatoes contain in large amounts. This combination may explain why ketchup goes well with such a wide range of foods. Its thick texture also matters: the sauce clings to chips and burgers rather than running off them, and generations of customers have learned to tap the bottle to make it flow. Whatever the reason, the sauce has travelled far from its origins. Today it is sold around the world, and in some countries it is made with local ingredients again, such as the banana ketchup of the Philippines, which was first produced during the Second World War when tomatoes were in short supply."
        }
      ],
      "sections": [
        {
          "instruction": "Complete the flow-chart below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "How tomato ketchup developed",
            "lines": [
              "> 1600s: British sailors and traders take home a taste for Asian {1} sauces",
              "> 1700s: English cooks make thin, dark and {2} ketchups from mushrooms, walnuts and oysters",
              "> 1812: the first known tomato ketchup recipe uses tomato pulp, spices and {3}",
              "> mid-1800s: factory ketchups often contain waste such as tomato skins and {4}",
              "> colours and chemical {5} are added to make the sauce look red and keep it from spoiling",
              "> early 1900s: Heinz uses ripe tomatoes and much more vinegar and {6}"
            ],
            "answers": {
              "1": {
                "a": [
                  "fish"
                ],
                "why": "British sailors and traders came across fish sauces similar to ke-tsiap and took a taste for them home.",
                "quote": "came across similar fish sauces and took a taste for them home",
                "para": "\"take home a taste for\" = \"took a taste for them home\"",
                "trap": "\"Fermented\" describes the Chinese sauce, but the flow-chart needs the main ingredient.",
                "tip": "Read the words around the gap in the flow-chart: \"Asian ___ sauces\" needs a kind of sauce."
              },
              "2": {
                "a": [
                  "salty"
                ],
                "why": "Eighteenth-century English ketchups were thin, dark and salty sauces.",
                "quote": "These were thin, dark and salty sauces",
                "para": "\"thin, dark and ___\" repeats the passage's own list",
                "trap": "\"Mushrooms\" and \"walnuts\" come in the same paragraph, but they are already given in the flow-chart.",
                "tip": "When part of a list is given in the question, the missing word is usually the last item of the same list."
              },
              "3": {
                "a": [
                  "brandy"
                ],
                "why": "Mease's sauce contained tomato pulp, spices and brandy.",
                "quote": "His sauce contained tomato pulp, spices and brandy",
                "para": "\"uses tomato pulp, spices and ___\" = \"contained tomato pulp, spices and brandy\"",
                "trap": "Vinegar and sugar are mentioned, but the passage says Mease's sauce had NO vinegar or sugar.",
                "tip": "Watch for \"but no\": words after it are NOT the answer."
              },
              "4": {
                "a": [
                  "cores"
                ],
                "why": "Some factories used canning waste, such as skins and cores.",
                "quote": "such as skins and cores",
                "para": "\"waste such as tomato skins and ___\" = \"waste ... such as skins and cores\"",
                "trap": "\"Barrels\" were where the waste was kept, not part of the waste.",
                "tip": "A flow-chart usually follows the order of the passage, so look just after the answer to Q3."
              },
              "5": {
                "a": [
                  "preservatives"
                ],
                "why": "Factories added artificial colours and chemical preservatives to stop the ketchup spoiling.",
                "quote": "chemical preservatives, including one called sodium benzoate, to stop it from spoiling",
                "para": "\"keep it from spoiling\" = \"to stop it from spoiling\"",
                "trap": "\"Sodium benzoate\" is one preservative, but it is two words and too specific for \"chemical ___\".",
                "tip": "Choose the general word that fits the grammar, not a single example of it."
              },
              "6": {
                "a": [
                  "sugar"
                ],
                "why": "Heinz greatly increased the amount of vinegar and sugar, which act as natural preservatives.",
                "quote": "to greatly increase the amount of vinegar and sugar",
                "para": "\"much more vinegar and ___\" = \"greatly increase the amount of vinegar and sugar\"",
                "trap": "Pectin is also mentioned, but it comes from the ripe tomatoes and thickens the sauce.",
                "tip": "\"Much more\" in the question matches \"greatly increase\" in the passage."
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
                "n": 7,
                "text": "The word \"ketchup\" probably comes from China.",
                "answer": "TRUE",
                "why": "The passage says the name probably comes from southern China.",
                "quote": "The name probably comes from southern China",
                "para": "\"probably comes from China\" = \"probably comes from southern China\"",
                "trap": "The sauce was later made in Britain and America, but the name came from China.",
                "tip": "\"Probably\" in both the statement and the passage keeps the meaning the same."
              },
              {
                "n": 8,
                "text": "In eighteenth-century England, ketchup was mainly poured over food at the table.",
                "answer": "FALSE",
                "why": "English ketchups were used to add flavour to meat and soups, not poured over food at the table.",
                "quote": "used to add flavour to meat and soups rather than poured over food at the table",
                "para": "\"mainly poured over food at the table\" contradicts \"rather than poured over food at the table\"",
                "trap": "Modern ketchup is poured at the table, which makes the statement sound normal.",
                "tip": "\"Rather than\" introduces what something was NOT used for."
              },
              {
                "n": 9,
                "text": "Some people believed tomatoes could be dangerous to eat.",
                "answer": "TRUE",
                "why": "Many people regarded tomatoes with suspicion because the plant is related to some poisonous species.",
                "quote": "partly because the plant belongs to the same family as some poisonous species",
                "para": "\"believed tomatoes could be dangerous\" = \"regarded them with suspicion ... poisonous species\"",
                "trap": "Tomatoes came from the Americas, which is a fact about their origin, not about danger.",
                "tip": "Connect the cause (related to poisonous plants) with the attitude (suspicion)."
              },
              {
                "n": 10,
                "text": "James Mease sold his tomato ketchup in shops in Philadelphia.",
                "answer": "NOT GIVEN",
                "why": "The passage says Mease published a recipe in Philadelphia, but not that he sold ketchup.",
                "para": "Only a published recipe is mentioned; selling is not.",
                "trap": "Philadelphia appears in the passage, which makes the statement look supported.",
                "tip": "A place name in both texts is not enough; check what the person actually did there."
              },
              {
                "n": 11,
                "text": "Henry J. Heinz began his career by selling tomato ketchup.",
                "answer": "FALSE",
                "why": "Heinz started his career selling horseradish, and his company began selling ketchup in the 1870s.",
                "quote": "had started his career selling horseradish in clear glass bottles",
                "para": "\"began his career by selling tomato ketchup\" contradicts \"started his career selling horseradish\"",
                "trap": "Heinz became famous for ketchup, so the statement seems likely.",
                "tip": "Check \"first\" and \"began\" statements against the order of events in the passage."
              },
              {
                "n": 12,
                "text": "Visitors had to pay to tour the Heinz factories.",
                "answer": "NOT GIVEN",
                "why": "Factory visits were part of the company's marketing, but the passage says nothing about a fee.",
                "para": "Factory visits are mentioned; payment is not.",
                "trap": "\"Marketing\" may suggest money, but no price for visitors is given.",
                "tip": "Don't use your own ideas about how businesses work; use only the passage."
              },
              {
                "n": 13,
                "text": "Banana ketchup was first made because tomatoes were difficult to get.",
                "answer": "TRUE",
                "why": "Banana ketchup was first produced in the Philippines during the Second World War, when tomatoes were in short supply.",
                "quote": "when tomatoes were in short supply",
                "para": "\"difficult to get\" = \"in short supply\"",
                "trap": "\"Local ingredients\" describes many modern ketchups, not the reason for this one.",
                "tip": "\"In short supply\" means there is not enough of something."
              }
            ]
          }
        }
      ]
    },
    {
      "title": "The Promise of Hydrogen",
      "subtitle": "Hydrogen could help cut carbon emissions, but only if it is used in the right places.",
      "paragraphs": [
        {
          "text": "Hydrogen is the simplest and most common element in the universe, and for more than a century people have imagined using it as a fuel. When hydrogen is burned, or combined with oxygen in a device called a fuel cell, the only waste product is water. For countries trying to cut the carbon emissions that cause climate change, this makes it an attractive idea. Enthusiasm for hydrogen has risen and fallen several times in recent decades, often following changes in the price of oil. Yet hydrogen still provides only a tiny share of the world's energy, and experts disagree sharply about how large its role should become."
        },
        {
          "text": "The first difficulty is that hydrogen is almost never found on its own on Earth. It is locked up in other substances, mainly water and natural gas, and energy must be used to separate it. At present, most hydrogen is made from natural gas in a process called steam reforming, in which methane reacts with very hot steam. This method is cheap, but it releases large amounts of carbon dioxide, so hydrogen produced in this way, often called grey hydrogen, does little to help the climate. If the carbon dioxide is captured and stored underground, the product is known as blue hydrogen, although critics point out that capture systems rarely trap all of the gas."
        },
        {
          "text": "The cleanest option is green hydrogen, which is made by passing electricity through water in a machine called an electrolyser. This splits water into hydrogen and oxygen, and if the electricity comes from wind or solar power, the process produces almost no emissions. The problem is cost. Green hydrogen is currently two to three times as expensive as grey hydrogen in most places, mainly because electrolysers are costly and because a great deal of electricity is needed. Supporters argue that costs will fall quickly as factories produce electrolysers in larger numbers, just as the price of solar panels fell dramatically over the past twenty years. Others are more cautious, noting that the cost of the electricity itself, rather than of the equipment, may remain the largest part of the price."
        },
        {
          "text": "A second difficulty is storage and transport. Hydrogen is the lightest of all gases, so a given amount takes up a very large space. To be moved efficiently, it must either be squeezed to very high pressure or cooled to minus 253 degrees Celsius, at which point it becomes a liquid. Both processes use energy. Hydrogen can also escape through tiny gaps and can make some metals brittle, which means that many existing gas pipes cannot safely carry it. One proposed solution is to convert hydrogen into ammonia, which is easier to ship, and then turn it back into hydrogen at its destination, although this again loses some energy along the way."
        },
        {
          "text": "These losses lie at the centre of the debate. When electricity is used to make hydrogen, which is then stored, transported and converted back into electricity or movement, much of the original energy is lost. For cars, studies suggest that a battery-electric vehicle can use around two to three times less electricity per kilometre than one powered by green hydrogen. For this reason, many energy researchers now believe that hydrogen cars are unlikely to compete with battery cars, and that hydrogen should not be used where electricity can do the job directly, such as heating homes."
        },
        {
          "text": "However, there are areas where direct electricity is hard to use, and here hydrogen looks more promising. Steel-making is one example. Traditionally, iron ore is turned into iron using coal, a process that makes the steel industry one of the largest sources of carbon emissions. Replacing it is difficult, because the coal does more than supply heat: it also removes oxygen from the ore, a job that hydrogen is able to do instead. In northern Sweden, a pilot project has already produced steel using green hydrogen in place of coal, and similar plants are planned elsewhere in Europe. Hydrogen is also already used in large amounts to make fertiliser and in oil refining, so replacing grey hydrogen with green hydrogen in these industries would reduce emissions without any change to the final product."
        },
        {
          "text": "Long-distance transport may also benefit. Batteries are heavy, which makes them less suitable for ships and aircraft that travel very long distances. Fuels made from hydrogen, such as ammonia for ships or synthetic fuels for planes, could fill this gap. Developing engines and refuelling systems for these fuels will take time, however, and the first commercial vessels designed to use them have only recently entered service. Some researchers also see hydrogen as a way to store surplus electricity from wind and solar farms for weeks or months, something batteries cannot do cheaply. Many governments now have hydrogen plans, but most experts agree that its future depends on choosing the right uses rather than trying to use it everywhere."
        }
      ],
      "sections": [
        {
          "instruction": "Do the following statements agree with the information given in Reading Passage 2? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          "group": {
            "kind": "tfng",
            "items": [
              {
                "n": 14,
                "text": "When hydrogen is used as a fuel, water is the only waste it produces.",
                "answer": "TRUE",
                "why": "Burned or used in a fuel cell, hydrogen produces only water as waste.",
                "quote": "the only waste product is water",
                "para": "\"water is the only waste\" = \"the only waste product is water\"",
                "trap": "Carbon dioxide is mentioned later, but it comes from making hydrogen, not from using it.",
                "tip": "Separate what happens when a fuel is made from what happens when it is used."
              },
              {
                "n": 15,
                "text": "Most hydrogen today is produced from water.",
                "answer": "FALSE",
                "why": "At present most hydrogen is made from natural gas by steam reforming.",
                "quote": "At present, most hydrogen is made from natural gas",
                "para": "\"produced from water\" contradicts \"made from natural gas\"",
                "trap": "Hydrogen CAN be made from water (green hydrogen), but this is not the most common way.",
                "tip": "\"Most\" statements are FALSE when the passage gives a different majority."
              },
              {
                "n": 16,
                "text": "Carbon capture systems normally collect all of the carbon dioxide.",
                "answer": "FALSE",
                "why": "Critics say capture systems rarely trap all of the gas.",
                "quote": "capture systems rarely trap all of the gas",
                "para": "\"normally collect all\" contradicts \"rarely trap all\"",
                "trap": "Blue hydrogen is described as better than grey, which may suggest capture works fully.",
                "tip": "\"Rarely\" means almost never, the opposite of \"normally\"."
              },
              {
                "n": 17,
                "text": "Electrolysers were first developed in the twentieth century.",
                "answer": "NOT GIVEN",
                "why": "The passage explains what electrolysers do and why they are expensive, but not when they were invented.",
                "para": "Their use and cost are described; their history is not.",
                "trap": "The passage mentions \"the past twenty years\" for solar panels, not for electrolysers.",
                "tip": "When a statement asks WHEN, check whether the passage gives any date for that thing."
              },
              {
                "n": 18,
                "text": "Solar panels have become much cheaper in the last twenty years.",
                "answer": "TRUE",
                "why": "The price of solar panels fell dramatically over the past twenty years.",
                "quote": "the price of solar panels fell dramatically over the past twenty years",
                "para": "\"much cheaper\" = \"price ... fell dramatically\"",
                "trap": "This is the supporters' comparison, but it is stated as a fact about solar panels.",
                "tip": "\"Dramatically\" = a lot; \"two decades\" = twenty years."
              },
              {
                "n": 19,
                "text": "Turning hydrogen into ammonia allows it to be transported with no loss of energy.",
                "answer": "FALSE",
                "why": "Converting hydrogen to ammonia and back again loses some energy along the way.",
                "quote": "although this again loses some energy along the way",
                "para": "\"no loss of energy\" contradicts \"loses some energy\"",
                "trap": "Ammonia is described as easier to ship, which sounds like a complete solution.",
                "tip": "Words like \"although\" often add a disadvantage after a solution."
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
            "text": "Which TWO problems with storing and moving hydrogen are mentioned in the passage?",
            "options": [
              "It takes up a lot of space.",
              "It has a strong smell.",
              "It can damage some metals.",
              "It is heavier than other fuels.",
              "It must be kept underground."
            ],
            "answer": [
              "A",
              "C"
            ],
            "why": "Hydrogen takes up a very large space and can make some metals brittle.",
            "quote": "can make some metals brittle",
            "para": "A = \"a given amount takes up a very large space\"; C = \"can make some metals brittle\"",
            "trap": "D is the opposite: hydrogen is the LIGHTEST gas. Underground storage (E) is about carbon dioxide.",
            "tip": "\"Brittle\" means easily broken, so it is a kind of damage."
          }
        },
        {
          "instruction": "Choose TWO letters, A–E.",
          "group": {
            "kind": "multi",
            "ns": [
              22,
              23
            ],
            "text": "Which TWO uses of hydrogen do many researchers think should be avoided?",
            "options": [
              "heating homes",
              "making steel",
              "powering cars",
              "producing fertiliser",
              "fuelling ships"
            ],
            "answer": [
              "A",
              "C"
            ],
            "why": "Researchers think hydrogen cars are unlikely to compete with battery cars and that hydrogen should not be used to heat homes.",
            "quote": "hydrogen cars are unlikely to compete with battery cars",
            "para": "A = \"should not be used where electricity can do the job directly, such as heating homes\"; C = \"hydrogen cars are unlikely to compete\"",
            "trap": "Steel, fertiliser and ships are all described as promising uses.",
            "tip": "Find the paragraph with the negative view first, then pick the examples inside it."
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "Where hydrogen may be most useful",
            "lines": [
              "Hydrogen looks most promising where electricity is hard to use directly. In steel-making, green hydrogen can take the place of {24}, which is traditionally used to turn iron ore into iron. Large amounts of hydrogen are already used to make {25} and to refine oil. Ships and aircraft may also benefit, because batteries are {26} and so less suited to very long journeys."
            ],
            "answers": {
              "24": {
                "a": [
                  "coal"
                ],
                "why": "A Swedish pilot project has produced steel using green hydrogen in place of coal.",
                "quote": "using green hydrogen in place of coal",
                "para": "\"take the place of\" = \"in place of\"",
                "trap": "\"Iron ore\" is the raw material, not what hydrogen replaces.",
                "tip": "Look for a synonym of the summary's verb phrase: take the place of = replace = in place of."
              },
              "25": {
                "a": [
                  "fertiliser",
                  "fertilizer"
                ],
                "why": "Hydrogen is already used in large amounts to make fertiliser and in oil refining.",
                "quote": "Hydrogen is also already used in large amounts to make fertiliser",
                "para": "\"Large amounts ... already used to make\" = \"already used in large amounts to make\"",
                "trap": "Ammonia is linked to ships in the passage, not to this sentence.",
                "tip": "Both British and American spellings are accepted, but spell the word correctly."
              },
              "26": {
                "a": [
                  "heavy"
                ],
                "why": "Batteries are heavy, so they are less suitable for ships and aircraft travelling very long distances.",
                "quote": "Batteries are heavy",
                "para": "\"less suited\" = \"less suitable\"",
                "trap": "\"Costly\" appears earlier but describes electrolysers, not batteries.",
                "tip": "The answer usually comes right before the reason word \"so\" or \"which makes\"."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Up or Out?",
      "subtitle": "How should growing cities find space for their people?",
      "paragraphs": [
        {
          "text": "By the middle of this century, around two thirds of the world's population is expected to live in cities. Housing all these people raises a question that planners have argued about for decades: should cities grow upwards, with taller buildings packed closely together, or outwards, with new suburbs spreading into the surrounding countryside? The question matters because buildings and roads, once built, shape the way people live for a century or more. Each side presents its answer as obvious. In my view, the evidence suggests that neither is a simple solution, and that the real choice is more interesting than the debate usually allows."
        },
        {
          "text": "The case for building upwards rests largely on efficiency. When people live close together, public transport becomes practical, because enough passengers live near each station or bus stop to justify a frequent service. Journeys are shorter, and more of them can be made on foot or by bicycle. The economist Dr Helen Marsh has argued that dense cities are also more productive, since businesses and workers benefit from being close to one another, sharing ideas and finding suitable staff more easily. She points out that many of the world's richest urban areas are also among the most crowded. Supporters of density add that compact cities protect farmland and forests that would otherwise be covered by houses and roads."
        },
        {
          "text": "Environmental figures appear to support this view. Studies of household emissions in the United States have found that people in central city neighbourhoods tend to produce less carbon from transport than those in distant suburbs, simply because they drive less. Yet this does not mean that the tallest buildings are always the greenest. Very high towers require large amounts of steel and concrete, as well as powerful lifts and pumps, and the transport engineer Professor Tomas Oduya has calculated that above a certain height, the extra materials and energy can cancel out some of the benefits of living close together. In his opinion, cities can reach high density without skyscrapers, through streets of medium-rise buildings of perhaps five to eight floors, a pattern found in central Paris or Barcelona."
        },
        {
          "text": "The case for growing outwards is often based on what people say they want. Surveys in many countries show that families, in particular, value private gardens, quiet streets and more space indoors, and these are easier and cheaper to provide in suburbs. Land on the edge of a city usually costs far less than land in the centre, and some economists argue that strict limits on outward growth push up house prices, making cities less affordable for young people. In many countries, owning a house with a garden has long been seen as a sign of success. The urban historian Dr Kenji Arata notes that almost every large city in history has expanded outwards whenever transport has allowed it, first with railways and later with cars, and he believes that planners who try to stop this are fighting a very strong human preference."
        },
        {
          "text": "I find this argument less convincing than it first appears. People's preferences are shaped by what is available, and in many cities a spacious flat close to good schools, parks and transport simply does not exist at a price ordinary families can afford. Where such homes have been built, they have often proved popular. The problem with suburbs is not that they exist, but that many were designed only for cars, with shops, schools and workplaces too far apart to reach on foot. Residents of such areas may spend a large part of their income and time on driving, costs that are rarely included when suburban homes are described as cheap. Longer journeys also leave less time for family life, exercise and rest, a cost that is harder to measure but no less real."
        },
        {
          "text": "For this reason, the most promising ideas avoid the choice between up and out. The planner Dr Laura Benn has studied a number of cities that have encouraged so-called gentle density: adding small blocks of flats, terraced houses or extra homes in gardens to existing low-rise neighbourhoods, especially close to railway stations. This approach can house many more people without changing the character of an area dramatically, and it makes better use of roads, schools and other services that are already there. Other cities are planning new districts on their edges but building them around public transport and local centres from the start."
        },
        {
          "text": "None of this is easy. Existing residents often oppose new buildings near their homes, and transport must be paid for before people arrive rather than after. Changing old planning rules, many of which were written for a world in which almost every household was expected to own a car, can also take many years. But the question is not really whether cities should grow up or out. It is whether they grow in a way that lets people reach what they need without depending on a car."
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
                "text": "People on both sides of the debate believe their answer is clear.",
                "answer": "YES",
                "why": "The writer says that each side presents its answer as obvious.",
                "quote": "Each side presents its answer as obvious.",
                "para": "\"believe their answer is clear\" = \"presents its answer as obvious\"",
                "trap": "The writer disagrees with both sides, but the statement is only about how they present their views.",
                "tip": "Separate what the writer reports about others from what the writer thinks."
              },
              {
                "n": 28,
                "text": "The tallest buildings are always the best choice for the environment.",
                "answer": "NO",
                "why": "The writer says the tallest buildings are not always the greenest.",
                "quote": "this does not mean that the tallest buildings are always the greenest",
                "para": "\"always the best choice for the environment\" contradicts \"does not mean ... always the greenest\"",
                "trap": "The paragraph begins with evidence that supports density, so YES may seem likely.",
                "tip": "\"Yet\" in the middle of a paragraph often turns the argument the other way."
              },
              {
                "n": 29,
                "text": "Surveys of what people want are a reliable guide for planners.",
                "answer": "NO",
                "why": "The writer finds the preference argument unconvincing because preferences are shaped by what is available.",
                "quote": "People's preferences are shaped by what is available",
                "para": "\"a reliable guide\" contradicts \"less convincing\" and \"shaped by what is available\"",
                "trap": "Paragraph D reports the surveys in a neutral way; the writer's view comes in paragraph E.",
                "tip": "When a paragraph starts \"I find this argument...\", it gives the writer's opinion of the paragraph before."
              },
              {
                "n": 30,
                "text": "The cost of driving is often ignored when suburban homes are called cheap.",
                "answer": "YES",
                "why": "The writer says driving costs are rarely included when suburban homes are described as cheap.",
                "quote": "costs that are rarely included when suburban homes are described as cheap",
                "para": "\"often ignored\" = \"rarely included\"",
                "trap": "Land on the edge of a city IS cheaper, but the writer adds hidden costs.",
                "tip": "\"Rarely included\" and \"often ignored\" are two ways to say the same thing."
              },
              {
                "n": 31,
                "text": "Gentle density costs local governments less than building new suburbs.",
                "answer": "NOT GIVEN",
                "why": "The writer says gentle density uses existing services well, but compares no costs for governments.",
                "para": "Better use of existing services is mentioned; a cost comparison is not.",
                "trap": "\"Makes better use of roads, schools\" may suggest saving money, but no cost is stated.",
                "tip": "Don't turn an advantage into a cost comparison unless the passage makes it."
              }
            ]
          }
        },
        {
          "instruction": "Look at the following statements and the list of researchers below. Match each statement with the correct researcher, A, B, C or D. You may use any letter more than once.",
          "group": {
            "kind": "match",
            "prompt": "Researchers",
            "reuse": true,
            "options": [
              {
                "key": "A",
                "text": "Dr Helen Marsh"
              },
              {
                "key": "B",
                "text": "Professor Tomas Oduya"
              },
              {
                "key": "C",
                "text": "Dr Kenji Arata"
              },
              {
                "key": "D",
                "text": "Dr Laura Benn"
              }
            ],
            "items": [
              {
                "n": 32,
                "text": "Cities have usually spread outwards when new transport made it possible.",
                "answer": "C",
                "why": "Arata notes that almost every large city has expanded outwards whenever transport allowed it.",
                "quote": "almost every large city in history has expanded outwards whenever transport has allowed it",
                "para": "\"when new transport made it possible\" = \"whenever transport has allowed it\"",
                "trap": "Oduya is a transport engineer, but his point is about tall buildings.",
                "tip": "A researcher's job title can be a trap; match the idea, not the profession."
              },
              {
                "n": 33,
                "text": "Being close to each other helps businesses find the right workers.",
                "answer": "A",
                "why": "Marsh argues that businesses and workers benefit from being close, including finding suitable staff more easily.",
                "quote": "finding suitable staff more easily",
                "para": "\"find the right workers\" = \"finding suitable staff\"",
                "trap": "Benn also discusses housing near stations, but not businesses.",
                "tip": "\"Staff\" = \"workers\"; \"suitable\" = \"right\"."
              },
              {
                "n": 34,
                "text": "Above a certain height, buildings may lose some of the advantages of density.",
                "answer": "B",
                "why": "Oduya calculated that above a certain height the extra materials and energy can cancel out some benefits.",
                "quote": "the extra materials and energy can cancel out some of the benefits of living close together",
                "para": "\"lose some of the advantages\" = \"cancel out some of the benefits\"",
                "trap": "Marsh supports density in general and doesn't discuss height.",
                "tip": "\"Cancel out\" means remove the effect of something."
              },
              {
                "n": 35,
                "text": "Extra homes near stations can house more people without greatly changing an area.",
                "answer": "D",
                "why": "Benn studied gentle density, which can house many more people without dramatically changing an area.",
                "quote": "This approach can house many more people without changing the character of an area dramatically",
                "para": "\"without greatly changing an area\" = \"without changing the character of an area dramatically\"",
                "trap": "The writer also likes this idea, but the study belongs to Benn.",
                "tip": "Check whose research or words a quoted idea comes from."
              },
              {
                "n": 36,
                "text": "Cities can be crowded without very tall buildings.",
                "answer": "B",
                "why": "Oduya believes cities can reach high density without skyscrapers, through medium-rise streets.",
                "quote": "cities can reach high density without skyscrapers",
                "para": "\"crowded without very tall buildings\" = \"high density without skyscrapers\"",
                "trap": "Benn's gentle density also avoids towers, but the medium-rise idea is Oduya's.",
                "tip": "The same researcher can match more than one statement when the instructions allow it."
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
                "text": "According to the passage, public transport works better in dense cities because",
                "options": [
                  "land near stations is cheaper.",
                  "buildings there are taller.",
                  "cars are not allowed in the centre.",
                  "enough passengers live near each stop."
                ],
                "answer": "D",
                "why": "When people live close together, enough passengers live near each stop to justify a frequent service.",
                "quote": "enough passengers live near each station or bus stop to justify a frequent service",
                "para": "\"works better\" = \"becomes practical\"",
                "trap": "Taller buildings (B) are one way to be dense, but the reason given is the number of passengers.",
                "tip": "Find the \"because\" idea in the passage: here it follows \"public transport becomes practical\"."
              },
              {
                "n": 38,
                "text": "What do the studies of US households show?",
                "options": [
                  "People in city centres produce less carbon from transport.",
                  "Suburbs have better public transport than most city centres.",
                  "All households produce similar amounts of carbon.",
                  "People in tall buildings produce the least carbon."
                ],
                "answer": "A",
                "why": "People in central neighbourhoods tend to produce less transport carbon than those in distant suburbs because they drive less.",
                "quote": "people in central city neighbourhoods tend to produce less carbon from transport than those in distant suburbs",
                "para": "\"city centres\" = \"central city neighbourhoods\"",
                "trap": "D is the claim the writer questions in the very next sentence.",
                "tip": "The sentence after a study often limits it; don't choose the idea the writer rejects."
              },
              {
                "n": 39,
                "text": "What is the writer's main criticism of many suburbs?",
                "options": [
                  "They are more expensive than city flats.",
                  "They have taken over farmland.",
                  "They have too few gardens.",
                  "They were planned only for cars."
                ],
                "answer": "D",
                "why": "The writer says the problem is that many suburbs were designed only for cars.",
                "quote": "many were designed only for cars",
                "para": "\"planned only for cars\" = \"designed only for cars\"",
                "trap": "Farmland is mentioned by supporters of density, not as the writer's main criticism.",
                "tip": "\"The problem with X is not ... but ...\" gives the writer's real point after \"but\"."
              },
              {
                "n": 40,
                "text": "What is the writer's main conclusion?",
                "options": [
                  "Cities should stop growing outwards.",
                  "Skyscrapers are the best way to house more people in a growing city.",
                  "Local residents should choose where new buildings go.",
                  "Growth matters less than whether people can manage without a car."
                ],
                "answer": "D",
                "why": "The writer concludes that the real question is whether cities grow in a way that lets people reach what they need without a car.",
                "quote": "whether they grow in a way that lets people reach what they need without depending on a car",
                "para": "\"manage without a car\" = \"reach what they need without depending on a car\"",
                "trap": "Residents' opposition (C) is mentioned as a difficulty, not as the conclusion.",
                "tip": "The last sentence of an argument passage often states the writer's conclusion."
              }
            ]
          }
        }
      ]
    }
  ]
};
