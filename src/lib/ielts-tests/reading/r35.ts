import type { ReadingTest } from "../types";

/** Academic Reading Test 35. Original passages written for Aenglish. */
export const R35: ReadingTest = {
  "id": "reading-35",
  "skill": "reading",
  "title": "Academic Reading Test 35",
  "topics": [
    "The first cookbooks",
    "How recommendation systems choose for us",
    "Should historical films be accurate?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "From Clay Tablets to Kitchen Shelves",
      "subtitle": "How the cookbook developed over nearly four thousand years.",
      "paragraphs": [
        {
          "text": "The oldest known recipes in the world were not written on paper but pressed into clay. Three small tablets from ancient Mesopotamia, dating from around 1750 BC and now kept at Yale University, contain about twenty-five recipes, most of them for stews and broths. For a long time their meaning was uncertain, and it was only in the twentieth century that scholars recognised them as instructions for cooking. They list ingredients such as lamb, leeks, garlic and onions, but they give no quantities and no cooking times. Scholars believe they were not intended for ordinary cooks at all. Instead, they may have recorded dishes prepared for temples or royal palaces, and the writers clearly assumed that anyone using them already knew how to cook."
        },
        {
          "text": "The same assumption can be seen in the most famous recipe collection of the ancient world, a Latin text usually known as Apicius. It takes its name from a Roman gourmet of the first century AD, but the collection we have today was put together several hundred years later, probably in the late fourth or fifth century. Its recipes are short and often little more than lists of ingredients. Many include expensive spices from the East and a fermented fish sauce that Romans added to almost everything. A modern cook trying to follow Apicius would have to guess how much of each ingredient to use, and how long to cook it."
        },
        {
          "text": "In the Middle Ages, recipe collections continued to be produced mainly for wealthy households. In Baghdad in the tenth century, a writer named Ibn Sayyar al-Warraq compiled a large cookbook of dishes eaten at the courts of the caliphs. In England, around 1390, the master cooks of King Richard II produced a collection called The Forme of Cury, written on a long roll of parchment. It contains around two hundred recipes, including several for dishes that were coloured bright yellow with saffron or red with sandalwood, because the appearance of food at a feast mattered as much as its taste. Several copies of the collection have survived, and modern historians have used them to recreate dishes for exhibitions and festivals."
        },
        {
          "text": "The invention of printing changed the cookbook dramatically. The first printed cookbook was produced in Rome in about 1474 by the Italian scholar Bartolomeo Platina. His book, On Honest Pleasure and Good Health, combined recipes with advice about diet and exercise, and it was soon translated into several other languages. Because printed books were cheaper than handwritten ones, recipes began to reach a much wider audience, although for the next two centuries most readers were still from the upper classes. Other printed cookbooks soon followed in Germany, France and England, many of them borrowing freely from earlier collections."
        },
        {
          "text": "By the eighteenth century, a new kind of reader had appeared: the servant who cooked for a middle-class family. In 1747 the English writer Hannah Glasse published The Art of Cookery Made Plain and Easy. In her introduction, she explained that she had written it in simple language so that servants could understand it, and she criticised other authors for using French terms that ordinary cooks did not know. Her book was extremely successful and was reprinted many times over the following century, both in Britain and in America."
        },
        {
          "text": "Even so, eighteenth-century recipes were still vague by modern standards. Instructions such as \"a good piece of butter\" or \"bake it till it is enough\" were common. The writer usually credited with changing this is Eliza Acton, whose Modern Cookery for Private Families appeared in 1845. Acton was the first to list the ingredients of each recipe separately, with exact quantities and cooking times, and she tested every recipe herself before including it. Her approach was copied, sometimes word for word, by Isabella Beeton, whose enormous Book of Household Management was published in 1861. Mrs Beeton moved the list of ingredients to the beginning of each recipe, the position it still occupies today, and her book sold nearly two million copies within a decade."
        },
        {
          "text": "The final step towards the modern recipe came in the United States. In 1896 Fannie Farmer, the head of a cookery school in Boston, published a cookbook that insisted on level measurements. Before this, a \"cup\" of flour might be heaped high or only half full. Farmer argued that cooking should be as exact as science, and her standard measures made it possible for a reader in one city to produce almost exactly the same cake as a reader somewhere else. In a sense, the cookbook had finally caught up with the needs of the ordinary cook. Her book went through many editions, and the habit of measuring ingredients precisely soon spread to cookbooks in other countries."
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
                "text": "The Mesopotamian tablets tell cooks how long to cook each dish.",
                "answer": "FALSE",
                "why": "The tablets list ingredients but give no quantities and no cooking times.",
                "quote": "they give no quantities and no cooking times",
                "para": "\"how long to cook\" = \"cooking times\"; \"tell\" contradicts \"give no\"",
                "trap": "The tablets DO list ingredients, which may make the statement look partly true.",
                "tip": "\"No\" in the passage often directly contradicts a FALSE statement."
              },
              {
                "n": 2,
                "text": "The writers of the Mesopotamian recipes expected readers to know how to cook already.",
                "answer": "TRUE",
                "why": "The writers clearly assumed that anyone using the tablets already knew how to cook.",
                "quote": "the writers clearly assumed that anyone using them already knew how to cook",
                "para": "\"expected readers to know\" = \"assumed that anyone using them already knew\"",
                "trap": "\"Not intended for ordinary cooks\" is about WHO used them, but it supports the same idea.",
                "tip": "\"Assumed\" and \"expected\" express the same kind of belief."
              },
              {
                "n": 3,
                "text": "The Apicius collection was written by the man whose name it carries.",
                "answer": "FALSE",
                "why": "It is named after a first-century gourmet, but the collection was put together several hundred years later.",
                "quote": "the collection we have today was put together several hundred years later",
                "para": "\"written by the man\" contradicts \"put together several hundred years later\"",
                "trap": "The name Apicius suggests he was the author, but the dates show he could not have been.",
                "tip": "Compare dates: a gap of centuries rules out the same person."
              },
              {
                "n": 4,
                "text": "Roman cooks used fish sauce in many different dishes.",
                "answer": "TRUE",
                "why": "Romans added a fermented fish sauce to almost everything.",
                "quote": "a fermented fish sauce that Romans added to almost everything",
                "para": "\"many different dishes\" = \"almost everything\"",
                "trap": "The spices from the East are a separate point in the same sentence.",
                "tip": "Words like \"almost everything\" support statements with \"many\"."
              },
              {
                "n": 5,
                "text": "Ibn Sayyar al-Warraq worked as a cook for the caliphs.",
                "answer": "NOT GIVEN",
                "why": "The passage says he compiled a cookbook of dishes eaten at the caliphs' courts, but not what his job was.",
                "para": "His book is described; his job is not.",
                "trap": "\"Courts of the caliphs\" may make it seem he worked there, but he is only called \"a writer\".",
                "tip": "Don't assume a writer's job from the subject of their book."
              },
              {
                "n": 6,
                "text": "Platina's cookbook was made available in other languages.",
                "answer": "TRUE",
                "why": "Platina's book was soon translated into several other languages.",
                "quote": "it was soon translated into several other languages",
                "para": "\"made available in other languages\" = \"translated into several other languages\"",
                "trap": "\"Rome\" and \"Italian\" may make you think of one language only.",
                "tip": "\"Translated\" is the key verb to scan for."
              },
              {
                "n": 7,
                "text": "Hannah Glasse's book sold more copies in America than in Britain.",
                "answer": "NOT GIVEN",
                "why": "The book was reprinted many times in both Britain and America, but sales in the two countries are not compared.",
                "para": "Both countries are named; no comparison is made.",
                "trap": "\"Both in Britain and in America\" may tempt you to compare them.",
                "tip": "A comparison needs a word like \"more\" or a number; check for one."
              }
            ]
          }
        },
        {
          "instruction": "Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "lines": [
              "_ The Forme of Cury was written on a long roll of {8}.",
              "_ At medieval feasts, the {9} of food was as important as its taste.",
              "_ Printed books spread recipes more widely because they were {10} than handwritten ones.",
              "_ Hannah Glasse criticised other authors for using {11} terms.",
              "_ Eliza Acton {12} every recipe herself before including it.",
              "_ Fannie Farmer believed that cooking should be as exact as {13}."
            ],
            "answers": {
              "8": {
                "a": [
                  "parchment"
                ],
                "why": "The Forme of Cury was written on a long roll of parchment.",
                "quote": "written on a long roll of parchment",
                "para": "\"written on a long roll of\" is the same in the passage",
                "trap": "\"Paper\" is mentioned in the first paragraph about clay tablets, not here.",
                "tip": "Words in the sentence often appear unchanged next to the answer."
              },
              "9": {
                "a": [
                  "appearance"
                ],
                "why": "At a feast, the appearance of food mattered as much as its taste.",
                "quote": "the appearance of food at a feast mattered as much as its taste",
                "para": "\"was as important as\" = \"mattered as much as\"",
                "trap": "\"Saffron\" and \"sandalwood\" are examples of how food was coloured.",
                "tip": "\"As much as\" signals the comparison in the sentence."
              },
              "10": {
                "a": [
                  "cheaper"
                ],
                "why": "Printed books were cheaper than handwritten ones, so recipes reached a wider audience.",
                "quote": "printed books were cheaper than handwritten ones",
                "para": "\"spread recipes more widely\" = \"reach a much wider audience\"",
                "trap": "\"Upper classes\" describes who still read them, not why they spread.",
                "tip": "A comparative adjective fits before \"than\"."
              },
              "11": {
                "a": [
                  "French"
                ],
                "why": "Glasse criticised other authors for using French terms ordinary cooks did not know.",
                "quote": "she criticised other authors for using French terms",
                "para": "\"criticised ... for using\" is the same in the passage",
                "trap": "\"Simple language\" is what Glasse used herself.",
                "tip": "Check which writer the sentence is about: Glasse or the authors she criticised."
              },
              "12": {
                "a": [
                  "tested"
                ],
                "why": "Acton tested every recipe herself before including it.",
                "quote": "she tested every recipe herself before including it",
                "para": "\"before including it\" is the same in the passage",
                "trap": "\"Listed\" describes how she wrote the ingredients, not what she did before publishing.",
                "tip": "A verb in the past tense is needed after the name."
              },
              "13": {
                "a": [
                  "science"
                ],
                "why": "Farmer argued that cooking should be as exact as science.",
                "quote": "Farmer argued that cooking should be as exact as science",
                "para": "\"believed\" = \"argued\"",
                "trap": "\"Level measurements\" are her method, not the comparison.",
                "tip": "\"As exact as\" is copied directly; the answer follows it."
              }
            }
          }
        }
      ]
    },
    {
      "title": "How Recommendation Systems Choose for Us",
      "subtitle": "The software that decides what we see first.",
      "paragraphs": [
        {
          "text": "Every time someone opens a streaming service, an online shop or a music app, a piece of software has already decided what to show them first. These recommendation systems have become so common that most people hardly notice them, yet they shape a remarkable share of what we watch, buy and listen to. They also help to decide which posts and videos appear on social media, often within a fraction of a second. Netflix has stated that around eighty per cent of the hours its members spend watching come from programmes suggested by its system rather than from searches. The company has also estimated that its recommendations save it about one billion dollars a year, mainly by persuading customers who might otherwise cancel their subscriptions to stay."
        },
        {
          "text": "There are two basic approaches to making recommendations. The first, known as content-based filtering, looks at the features of items that a person has already chosen. If a reader buys several detective novels set in Scotland, the system will suggest other books with the same features: the same genre, a similar setting, perhaps the same author. The great advantage of this method is that it needs no information about other users. Its weakness is that it tends to offer more of the same. A person who has only ever bought detective novels is unlikely to be shown a book of poetry, even if they might enjoy it. Some services try to soften this weakness by occasionally including items from neighbouring categories, such as crime films for readers of crime fiction."
        },
        {
          "text": "The second approach, collaborative filtering, ignores the features of the items altogether. Instead, it looks for people whose past behaviour resembles yours and recommends what they liked. If many people who watched the same three films as you also watched a fourth, the system assumes you will probably want to watch it too. It does not need to know anything about what the films are about; patterns of viewing are enough. In 2003 engineers at Amazon described a version of this method that compared items rather than people: it noted which products tended to be bought together and used those links to make suggestions. Because it relies on the behaviour of millions of users, collaborative filtering can produce surprising and useful recommendations. However, it struggles with what is called the cold-start problem. A new product that nobody has bought yet, or a new user who has not bought anything, gives the system nothing to work with."
        },
        {
          "text": "Most large companies now use hybrid systems that combine both approaches, together with information such as the time of day, the type of device being used and how long a person spent looking at each item. The importance of improving these systems was shown dramatically in 2006, when Netflix offered a prize of one million dollars to anyone who could make its predictions of customers' ratings ten per cent more accurate. Thousands of teams around the world took part, and the prize was finally won in 2009 by a group that had combined more than a hundred different techniques. Interestingly, Netflix never put the winning method fully into use. The company explained that the extra accuracy was not worth the engineering effort, partly because by then its business had moved from posting DVDs to streaming, which changed the kind of data it collected."
        },
        {
          "text": "Recommendation systems are not without critics. In 2011 the writer Eli Pariser argued that personalised websites trap users in a \"filter bubble\", showing them only content that matches their existing views and tastes. Researchers have since found that the effect is real but often smaller than feared, and that it depends heavily on how a system is designed. Another concern is popularity bias. Because collaborative systems learn from what many people have already chosen, they can keep recommending the same well-known items, making it harder for new artists or small producers to be discovered. Smaller studios and independent musicians have complained that, without a large audience to begin with, their work may rarely be suggested to anyone."
        },
        {
          "text": "Some companies have tried to address these problems by deliberately adding variety. Spotify's Discover Weekly playlist, launched in 2015, was designed to introduce listeners to songs they had never played, and within a year it had been used by tens of millions of people. Its success suggested that many users welcome suggestions that take them beyond their usual tastes, provided that the choices still feel personal. Designers increasingly speak of balancing \"relevance\" with \"serendipity\", the pleasure of finding something unexpected. How that balance is struck is rarely explained to users, and some researchers argue that people should be allowed to see, and even adjust, the reasons why particular items are being recommended to them."
        }
      ],
      "sections": [
        {
          "instruction": "Choose the correct letter, A, B, C or D.",
          "group": {
            "kind": "mcq",
            "items": [
              {
                "n": 14,
                "text": "According to the passage, Netflix's recommendations save it money mainly by",
                "options": [
                  "reducing the cost of advertising.",
                  "reducing the number of staff needed.",
                  "lowering the cost of making programmes.",
                  "keeping customers who might cancel."
                ],
                "answer": "D",
                "why": "The savings come mainly from persuading customers who might cancel their subscriptions to stay.",
                "quote": "mainly by persuading customers who might otherwise cancel their subscriptions to stay",
                "para": "\"keeping customers\" = \"persuading customers ... to stay\"",
                "trap": "The eighty per cent figure is about viewing, not about saving money.",
                "tip": "\"Mainly by\" in the passage marks the reason the question asks for."
              },
              {
                "n": 15,
                "text": "What is the main advantage of content-based filtering?",
                "options": [
                  "It suggests a wide variety of items.",
                  "It does not need information about other users.",
                  "It works much faster than any of the other methods.",
                  "It uses the ratings of many customers."
                ],
                "answer": "B",
                "why": "The great advantage of content-based filtering is that it needs no information about other users.",
                "quote": "The great advantage of this method is that it needs no information about other users.",
                "para": "\"main advantage\" = \"The great advantage\"",
                "trap": "A is the opposite: it \"tends to offer more of the same\". D describes collaborative filtering.",
                "tip": "Look for evaluation words like \"advantage\" and \"weakness\" in the paragraph."
              },
              {
                "n": 16,
                "text": "What was different about the method described by Amazon in 2003?",
                "options": [
                  "It compared products rather than people.",
                  "It looked at the features of each product.",
                  "It asked customers to rate products.",
                  "It used the time of day to make suggestions."
                ],
                "answer": "A",
                "why": "Amazon's method compared items rather than people, noting which products were bought together.",
                "quote": "a version of this method that compared items rather than people",
                "para": "\"products rather than people\" = \"items rather than people\"",
                "trap": "Features belong to content-based filtering; time of day belongs to hybrid systems.",
                "tip": "Each method in the passage has its own details; don't mix them up."
              },
              {
                "n": 17,
                "text": "Why did Netflix not fully use the method that won its prize?",
                "options": [
                  "The winners refused to share it.",
                  "The improvement was not worth the work involved.",
                  "It did not reach the accuracy that Netflix had required.",
                  "Customers did not like its suggestions."
                ],
                "answer": "B",
                "why": "Netflix said the extra accuracy was not worth the engineering effort.",
                "quote": "the extra accuracy was not worth the engineering effort",
                "para": "\"not worth the work involved\" = \"not worth the engineering effort\"",
                "trap": "C is wrong: the prize was won, so the target was reached.",
                "tip": "\"Interestingly\" often introduces an unexpected fact worth testing."
              },
              {
                "n": 18,
                "text": "What have researchers found about the \"filter bubble\"?",
                "options": [
                  "It does not really exist.",
                  "It is often less serious than people feared.",
                  "It only affects people who use news websites.",
                  "It is worse on music apps."
                ],
                "answer": "B",
                "why": "Researchers found the effect is real but often smaller than feared.",
                "quote": "the effect is real but often smaller than feared",
                "para": "\"less serious than people feared\" = \"smaller than feared\"",
                "trap": "A contradicts \"the effect is real\"; C and D are not mentioned.",
                "tip": "When a text says \"real but\", both parts matter for the answer."
              },
              {
                "n": 19,
                "text": "The writer mentions Spotify's Discover Weekly as an example of",
                "options": [
                  "an attempt to add variety.",
                  "popularity bias.",
                  "the cold-start problem.",
                  "a content-based system."
                ],
                "answer": "A",
                "why": "Discover Weekly was designed to introduce listeners to songs they had never played, as an attempt to add variety.",
                "quote": "Some companies have tried to address these problems by deliberately adding variety.",
                "para": "\"an attempt to add variety\" = \"tried to ... by deliberately adding variety\"",
                "trap": "Popularity bias is the problem it tries to solve, not the example itself.",
                "tip": "An example usually supports the sentence just before it."
              }
            ]
          }
        },
        {
          "instruction": "Complete the table below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "Approaches to recommendation",
            "lines": [
              "| Approach | How it works | Problems |",
              "| content-based filtering | looks at the {20} of items a person has chosen | tends to offer more of the {21} |",
              "| collaborative filtering | finds people whose past {22} is similar; Amazon linked products often bought {23} | struggles when products or users are {24}; {25} bias towards well-known items |",
              "| hybrid systems | add information such as the time of day and the type of {26} | – |"
            ],
            "answers": {
              "20": {
                "a": [
                  "features"
                ],
                "why": "Content-based filtering looks at the features of items a person has already chosen.",
                "quote": "looks at the features of items that a person has already chosen",
                "para": "\"How it works\" = \"looks at\"",
                "trap": "\"Genre\" and \"setting\" are examples of features.",
                "tip": "Choose the general word, not one of its examples."
              },
              "21": {
                "a": [
                  "same"
                ],
                "why": "Its weakness is that it tends to offer more of the same.",
                "quote": "it tends to offer more of the same",
                "para": "\"Problems\" = \"Its weakness\"",
                "trap": "\"Poetry\" is an example of what it fails to show.",
                "tip": "The phrase \"more of the\" is copied exactly from the passage."
              },
              "22": {
                "a": [
                  "behaviour",
                  "behavior"
                ],
                "why": "Collaborative filtering looks for people whose past behaviour resembles yours.",
                "quote": "looks for people whose past behaviour resembles yours",
                "para": "\"is similar\" = \"resembles\"",
                "trap": "\"Items\" are what it ignores.",
                "tip": "Synonyms like \"resembles\" and \"similar\" mark the answer's sentence."
              },
              "23": {
                "a": [
                  "together"
                ],
                "why": "Amazon's method noted which products tended to be bought together.",
                "quote": "which products tended to be bought together",
                "para": "\"often bought\" = \"tended to be bought\"",
                "trap": "\"Rather than people\" is a different part of the same sentence.",
                "tip": "An adverb can complete a phrase like \"bought ___\"."
              },
              "24": {
                "a": [
                  "new"
                ],
                "why": "A new product or a new user gives collaborative filtering nothing to work with: the cold-start problem.",
                "quote": "A new product that nobody has bought yet, or a new user",
                "para": "\"struggles\" = \"struggles with what is called the cold-start problem\"",
                "trap": "\"Cold-start\" is the name of the problem, but the gap needs a word that describes the products and users.",
                "tip": "Read the whole table cell: the grammar after \"are\" needs an adjective."
              },
              "25": {
                "a": [
                  "popularity"
                ],
                "why": "Popularity bias makes collaborative systems keep recommending well-known items.",
                "quote": "Another concern is popularity bias.",
                "para": "\"bias towards well-known items\" = \"keep recommending the same well-known items\"",
                "trap": "\"Filter\" goes with \"bubble\", not \"bias\".",
                "tip": "The noun after the gap (bias) helps you find the right term."
              },
              "26": {
                "a": [
                  "device"
                ],
                "why": "Hybrid systems also use the type of device being used.",
                "quote": "the type of device being used",
                "para": "\"the type of\" is the same in the passage",
                "trap": "\"Time of day\" is already given in the table.",
                "tip": "Skip the information that is already printed and find the next item in the list."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Should Historical Films Be Accurate?",
      "subtitle": "A critic considers which mistakes in films about the past really matter.",
      "paragraphs": [
        {
          "text": "Few films provoke as much argument as those based on real historical events. When a new one is released, historians can usually be relied upon to point out its mistakes, while film-makers reply that they are telling a story, not giving a lecture. Both sides have a point, but I believe the debate is often framed in the wrong way. The real question is not whether a historical film is accurate, since no film can be entirely accurate, but which kinds of inaccuracy matter. Answering that question requires us to think about what audiences take away from a film, rather than simply listing every detail that a historian might notice."
        },
        {
          "text": "Some errors are simply unavoidable. A two-hour film cannot show every person involved in a war or a political crisis, so characters are combined, conversations are invented and events that took years are compressed into weeks. A film about a long war may follow a single invented soldier, through whose eyes the audience experiences events that happened to many different people. Historians who complain about this misunderstand what cinema is. A novel about the past does the same, and few people object to that. Indeed, inventing dialogue is unavoidable for a very simple reason: for most of history, nobody recorded what people actually said to each other in private."
        },
        {
          "text": "Other errors are matters of detail, and here I think critics are sometimes too harsh. It is well known, for example, that the warriors in Braveheart, a film about the thirteenth-century Scottish leader William Wallace, wear a kind of kilt that did not appear until centuries later. Viewers who know this may find it irritating, but it does not change their understanding of who Wallace was or why he fought. Errors of costume, weapons or language are worth correcting, and the best productions now employ historical advisers to avoid them, but they are rarely serious."
        },
        {
          "text": "The inaccuracies that do matter are those that change the meaning of events or the reputation of real people. Not every invented scene falls into this category. Gladiator shows the Roman emperor Commodus being killed in the arena by a fictional general. The real Commodus was strangled in his bath by a wrestler, and the film's version, while exciting, gives viewers no false idea about Roman history as a whole, since the film never claims to be a record of fact. Far more troubling are films that present themselves as true stories while distorting the roles of real people. Amadeus, for instance, portrays the composer Antonio Salieri as a jealous rival who helped to destroy Mozart. There is no evidence for this. Salieri was a respected teacher whose pupils included Beethoven and Schubert, yet for millions of people the film has made his name a symbol of envy. A real person's reputation has been changed, and he is not in a position to defend himself."
        },
        {
          "text": "Film-makers sometimes argue that audiences understand that films are not documentaries. Research suggests otherwise. In studies in which students watched historical films and then read accurate accounts of the same events, many later remembered the film's version as fact, even when they had been warned in advance that the film contained errors. Viewers, it seems, find a dramatic scene far more memorable than a correction in a textbook. This places a responsibility on film-makers, particularly those whose work is shown in schools. It also suggests that teachers who show such films need to plan carefully how they will discuss the differences afterwards."
        },
        {
          "text": "None of this means that historical films should be avoided. On the contrary, they can do something that books often cannot: they make the past feel immediate, and they persuade people who would never open a history book to become curious about it. Visits to historical sites frequently increase after a successful film or television series. Teachers who use films well treat them as a starting point for discussion, asking students to compare the screen version with the evidence and to think about why the film-makers made the choices they did. A good film can also show how ordinary people lived, worked and travelled, details that are easy to overlook in a written account."
        },
        {
          "text": "What I would ask of film-makers is honesty about their methods. A short note at the end of a film explaining which characters were invented and which events were changed would cost very little and would help viewers to separate drama from history. Some productions already do this, and audiences do not seem to enjoy their films any less. Such a note need not interrupt the story; it can appear after the final scene, when the drama is already complete. The past belongs to everyone, and those who retell it to millions of people should at least tell us when they have decided to rewrite it."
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
                "text": "In the first paragraph, the writer suggests that the debate about historical films",
                "options": [
                  "has now been settled.",
                  "often asks the wrong question.",
                  "is mainly about money.",
                  "interests only professional historians."
                ],
                "answer": "B",
                "why": "The writer believes the debate is often framed in the wrong way: the real question is which inaccuracies matter.",
                "quote": "I believe the debate is often framed in the wrong way",
                "para": "\"asks the wrong question\" = \"framed in the wrong way\"",
                "trap": "Historians and film-makers are both mentioned, so D is too narrow.",
                "tip": "The writer's opinion often follows \"I believe\" near the start of a passage."
              },
              {
                "n": 28,
                "text": "Why does the writer accept that dialogue in historical films is invented?",
                "options": [
                  "Audiences prefer modern language.",
                  "Actors need time to develop characters.",
                  "Historians also invent dialogue.",
                  "Private conversations were rarely recorded."
                ],
                "answer": "D",
                "why": "For most of history, nobody recorded what people said to each other in private.",
                "quote": "nobody recorded what people actually said to each other in private",
                "para": "\"rarely recorded\" = \"nobody recorded\"",
                "trap": "Novels are compared, not historians.",
                "tip": "\"For a very simple reason\" tells you the reason comes next."
              },
              {
                "n": 29,
                "text": "What is the writer's view of the costume error in Braveheart?",
                "options": [
                  "It seriously misleads viewers.",
                  "It should have been corrected before the film was released.",
                  "It was a deliberate choice.",
                  "It does not change viewers' understanding."
                ],
                "answer": "D",
                "why": "The writer says the kilt error does not change viewers' understanding of who Wallace was or why he fought.",
                "quote": "it does not change their understanding of who Wallace was",
                "para": "\"does not change viewers' understanding\" is almost the same in the passage",
                "trap": "Advisers can correct errors, but the writer says these are \"rarely serious\".",
                "tip": "\"Too harsh\" shows the writer defends films against some criticism."
              },
              {
                "n": 30,
                "text": "Why does the writer criticise Amadeus?",
                "options": [
                  "It changed the reputation of a real person.",
                  "It gives a false picture of Roman history.",
                  "It uses the wrong kind of music.",
                  "It was not shown to historians first."
                ],
                "answer": "A",
                "why": "The film made Salieri a symbol of envy without evidence, changing a real person's reputation.",
                "quote": "A real person's reputation has been changed",
                "para": "\"changed the reputation\" = \"reputation has been changed\"",
                "trap": "B describes Gladiator, which the writer does not criticise in the same way.",
                "tip": "Match each film to the point the writer makes about it."
              },
              {
                "n": 31,
                "text": "What did research with students show?",
                "options": [
                  "Warnings stopped students believing the films.",
                  "Students remembered the films' versions as true.",
                  "Students preferred textbooks to films.",
                  "Films improved students' exam results."
                ],
                "answer": "B",
                "why": "Many students later remembered the film's version as fact, even after being warned.",
                "quote": "many later remembered the film's version as fact",
                "para": "\"remembered ... as true\" = \"remembered ... as fact\"",
                "trap": "A is the opposite: the warnings did not help.",
                "tip": "\"Even when\" shows a result that is stronger than expected."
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
                "text": "No historical film can be completely accurate.",
                "answer": "YES",
                "why": "The writer says no film can be entirely accurate.",
                "quote": "no film can be entirely accurate",
                "para": "\"completely\" = \"entirely\"",
                "trap": "The writer criticises some errors, but accepts that some are unavoidable.",
                "tip": "A short phrase inside a longer sentence can hold the answer."
              },
              {
                "n": 33,
                "text": "Novels about the past receive more criticism than historical films.",
                "answer": "NO",
                "why": "Novels do the same thing, and few people object to that, so they receive less criticism, not more.",
                "quote": "A novel about the past does the same, and few people object to that.",
                "para": "\"more criticism\" contradicts \"few people object\"",
                "trap": "Both novels and films are compared, which may look like NOT GIVEN.",
                "tip": "\"Few people object\" is a clear statement about criticism."
              },
              {
                "n": 34,
                "text": "Most film-makers now employ historical advisers.",
                "answer": "NOT GIVEN",
                "why": "The writer says the best productions employ advisers, but says nothing about most film-makers.",
                "para": "\"The best productions\" is not the same as \"most film-makers\".",
                "trap": "The idea of advisers appears, so the statement looks partly true.",
                "tip": "Check quantity words: \"most\", \"some\" and \"the best\" are different."
              },
              {
                "n": 35,
                "text": "The death scene in Gladiator gives viewers a false idea of Roman history in general.",
                "answer": "NO",
                "why": "The writer says the film's version gives viewers no false idea about Roman history as a whole.",
                "quote": "gives viewers no false idea about Roman history as a whole",
                "para": "\"in general\" = \"as a whole\"; the writer says \"no false idea\"",
                "trap": "The scene is inaccurate, but the writer says it does not mislead about history as a whole.",
                "tip": "An error in detail and a false general idea are different claims."
              },
              {
                "n": 36,
                "text": "Salieri taught more students than any other composer of his time.",
                "answer": "NOT GIVEN",
                "why": "The writer names two of Salieri's pupils but does not compare him with other teachers.",
                "para": "Pupils are named; no comparison is made.",
                "trap": "\"A respected teacher\" may suggest he was the most important teacher.",
                "tip": "\"More than any other\" needs a comparison in the text."
              },
              {
                "n": 37,
                "text": "A dramatic scene in a film is more memorable than a written correction.",
                "answer": "YES",
                "why": "The writer says viewers find a dramatic scene far more memorable than a correction in a textbook.",
                "quote": "Viewers, it seems, find a dramatic scene far more memorable than a correction in a textbook.",
                "para": "\"written correction\" = \"correction in a textbook\"",
                "trap": "\"It seems\" shows some caution, but it still states the writer's view.",
                "tip": "Hedging words like \"it seems\" do not change YES to NOT GIVEN."
              },
              {
                "n": 38,
                "text": "Historical films should not be shown in schools.",
                "answer": "NO",
                "why": "The writer says films should not be avoided and describes how teachers use them well.",
                "quote": "None of this means that historical films should be avoided.",
                "para": "\"should not be shown\" contradicts \"should not be avoided\" and \"Teachers who use films well\"",
                "trap": "The writer mentions a responsibility for films shown in schools, which may suggest they are a problem.",
                "tip": "\"On the contrary\" introduces the writer's real view."
              },
              {
                "n": 39,
                "text": "Historical films can increase interest in visiting historical places.",
                "answer": "YES",
                "why": "Visits to historical sites often increase after a successful film or series.",
                "quote": "Visits to historical sites frequently increase after a successful film or television series.",
                "para": "\"increase interest in visiting\" = \"visits ... frequently increase\"",
                "trap": "The statement says \"can\", which fits \"frequently\".",
                "tip": "\"Frequently\" supports a statement that says something \"can\" happen."
              },
              {
                "n": 40,
                "text": "A note explaining what was changed would make films less enjoyable.",
                "answer": "NO",
                "why": "Audiences of productions with such notes do not seem to enjoy them any less.",
                "quote": "audiences do not seem to enjoy their films any less",
                "para": "\"less enjoyable\" contradicts \"do not seem to enjoy ... any less\"",
                "trap": "\"Would cost very little\" is about cost, not enjoyment.",
                "tip": "Negative comparisons (not ... any less) need careful reading."
              }
            ]
          }
        }
      ]
    }
  ]
};
