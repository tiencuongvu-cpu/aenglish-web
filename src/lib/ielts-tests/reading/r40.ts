import type { ReadingTest } from "../types";

/** Academic Reading Test 40. Original passages written for Aenglish. */
export const R40: ReadingTest = {
  "id": "reading-40",
  "skill": "reading",
  "title": "Academic Reading Test 40",
  "topics": [
    "The history of spectacles",
    "Why some birds can imitate human speech",
    "Should museums let visitors touch objects?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "The History of Spectacles",
      "subtitle": "How a simple pair of lenses changed the working lives of millions.",
      "paragraphs": [
        {
          "label": "A",
          "text": "For most of human history, people whose eyesight grew weaker simply had to live with the problem. As the eye ages, its lens becomes stiffer and loses the ability to focus on nearby objects, a condition now known as presbyopia. For scholars, scribes and craftsmen, whose work depended on reading or fine detail, this could end a working life by the age of forty or fifty. The Roman writer Seneca is said to have read small letters through a glass globe filled with water, which made them appear larger, but for more than a thousand years after him, no practical aid for weak eyes seems to have existed."
        },
        {
          "label": "B",
          "text": "The scientific understanding that made spectacles possible came largely from the Islamic world. Around 1021, the scholar Ibn al-Haytham, working in Cairo, completed his Book of Optics, a seven-volume study of light and vision which described how a curved piece of glass could make objects seem larger. When the book was translated into Latin around 1200, it became highly influential in medieval Europe. In the thirteenth century, some European readers were using reading stones: polished pieces of glass or rock crystal, shaped like a slice cut from the top of a sphere, which were laid flat on a page to magnify the words beneath. They were a real help, but they had an obvious drawback: a stone had to be pushed slowly along every line, and it was of no use for any task that was not flat, such as sewing or carving."
        },
        {
          "label": "C",
          "text": "The first true spectacles appeared in northern Italy towards the end of the thirteenth century, although nobody knows exactly who made them. In a sermon given in Florence in 1306, a friar named Giordano da Pisa told his listeners that it was not yet twenty years since the art of making eyeglasses had been discovered, and added that he had seen and spoken with the man who first made them. However, he did not record the inventor's name. The glassmakers of Venice quickly became important producers. Rules drawn up by the city's crystal workers' guild around 1300 mention discs for the eyes and warn craftsmen against passing off ordinary glass as more valuable rock crystal, a sign that customers could easily be cheated."
        },
        {
          "label": "D",
          "text": "Early spectacles looked very different from modern glasses. Each pair had two small convex lenses, thicker in the middle than at the edges, set in round frames of bone, wood, horn or metal and joined by a rivet above the nose. The wearer balanced them there or held them in place by hand. A painting completed in 1352 in the Italian town of Treviso shows a churchman reading with such a pair, the earliest known picture of spectacles. Convex lenses help the eye to focus on close objects, so they were useful only for the long-sighted. Short-sighted people, who saw distant objects as a blur, needed concave lenses, which are thinner in the middle. These were harder to grind accurately and did not become available until the fifteenth century. Even then, they remained costly for many years."
        },
        {
          "label": "E",
          "text": "Demand rose sharply after the printing press reached Europe in the mid-fifteenth century. As books became cheaper, far more people learned to read, and many found that they needed help to do so. Spectacle makers opened workshops in cities across Europe, and travelling pedlars sold inexpensive pairs at markets and fairs, letting customers try one pair after another until they found lenses that seemed to suit them. Quality varied enormously. In 1629, the spectacle makers of London received a royal charter to form their own company, which had the right to inspect spectacles sold in the city and to destroy any that they judged to be badly made. Meanwhile, spectacles were carried along trade routes far beyond Europe, and by the sixteenth century they were known in China."
        },
        {
          "label": "F",
          "text": "Another problem took a surprisingly long time to solve: keeping spectacles on the face. For centuries, wearers tried ribbons tied behind the head, cords looped over the ears and even small weights that hung down behind them. Then, in the early eighteenth century, a London optician named Edward Scarlett began to advertise frames with rigid side pieces that rested on the ears. These side pieces, still known as temples today, allowed spectacles to be worn comfortably for hours. In the 1780s, the American statesman and scientist Benjamin Franklin, tired of changing between one pair for reading and another for distance, had the lenses of both pairs cut in half and fitted into a single frame. The upper half of each lens was for distance and the lower half for reading. These 'double spectacles' are regarded as the forerunner of modern bifocals."
        },
        {
          "label": "G",
          "text": "Since then, the design has been refined many times. In 1825, the British astronomer George Airy designed lenses to correct his own astigmatism, a condition in which the eye focuses light unevenly. In the twentieth century, lightweight plastic lenses gradually replaced glass, making spectacles safer, cheaper and more comfortable, while contact lenses offered an alternative to frames. Yet the need they meet is far from satisfied. According to the World Health Organization, at least a billion people around the world have a vision problem that could have been prevented or has not yet been treated, and for many of them the simple solution found by Italian craftsmen seven centuries ago remains out of reach."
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
                "text": "a reference to the oldest surviving image of someone using spectacles",
                "answer": "D",
                "why": "Paragraph D describes a painting from 1352 in Treviso, the earliest known picture of spectacles.",
                "quote": "the earliest known picture of spectacles",
                "para": "\"the oldest surviving image\" = \"the earliest known picture\"",
                "trap": "Paragraph A mentions Seneca reading through a globe of water, but that is a story, not an image.",
                "tip": "Words like \"earliest\", \"first\" and \"oldest\" are often paraphrased; scan for any of them."
              },
              {
                "n": 2,
                "text": "an organisation that was allowed to get rid of poor-quality goods",
                "answer": "E",
                "why": "The London spectacle makers' company had the right to destroy spectacles it judged to be badly made.",
                "quote": "to destroy any that they judged to be badly made",
                "para": "\"get rid of\" = \"destroy\"; \"poor-quality goods\" = spectacles \"badly made\"",
                "trap": "Paragraph C also mentions a guild, but its rules warned craftsmen; they did not destroy products.",
                "tip": "When two paragraphs share a topic (here, guilds), check the exact action the question describes."
              },
              {
                "n": 3,
                "text": "a reason why an early aid to reading could not help with certain kinds of work",
                "answer": "B",
                "why": "Reading stones were no use for tasks that were not flat, such as sewing or carving.",
                "quote": "it was of no use for any task that was not flat, such as sewing or carving",
                "para": "\"could not help with certain kinds of work\" = \"of no use for any task that was not flat\"",
                "trap": "Paragraph D says convex lenses helped only the long-sighted, but that is about people, not kinds of work.",
                "tip": "\"Certain kinds of work\" points to examples in the text, such as \"sewing or carving\"."
              },
              {
                "n": 4,
                "text": "a figure suggesting that many people still lack help with their eyesight",
                "answer": "G",
                "why": "Paragraph G gives the WHO figure of at least a billion people with untreated or preventable vision problems.",
                "quote": "at least a billion people around the world have a vision problem that could have been prevented or has not yet been treated",
                "para": "\"still lack help\" = \"has not yet been treated\" and \"remains out of reach\"",
                "trap": "Paragraph E describes rising demand, but gives no figure for people without spectacles.",
                "tip": "\"A figure\" in a question usually means a number; scan the paragraphs for numbers first."
              },
              {
                "n": 5,
                "text": "evidence that buyers of early lenses could be deceived",
                "answer": "C",
                "why": "The Venetian rules warned against passing off glass as rock crystal, showing customers could be cheated.",
                "quote": "a sign that customers could easily be cheated",
                "para": "\"evidence\" = \"a sign\"; \"buyers ... could be deceived\" = \"customers could easily be cheated\"",
                "trap": "Paragraph E says quality varied, but poor quality is not the same as deliberate deception.",
                "tip": "Learn pairs of synonyms such as deceive / cheat / trick; they often link questions to paragraphs."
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
                "text": "Ibn al-Haytham wrote his Book of Optics in Latin.",
                "answer": "FALSE",
                "why": "The book was later translated into Latin, so it was not originally written in Latin.",
                "quote": "When the book was translated into Latin around 1200",
                "para": "\"wrote ... in Latin\" contradicts \"translated into Latin\"",
                "trap": "The word Latin appears in the passage, so the statement looks familiar at first.",
                "tip": "If the passage says a text was translated into a language, it was first written in another one."
              },
              {
                "n": 7,
                "text": "Giordano da Pisa claimed to have met the inventor of spectacles.",
                "answer": "TRUE",
                "why": "In his sermon, the friar said he had seen and spoken with the man who first made eyeglasses.",
                "quote": "he had seen and spoken with the man who first made them",
                "para": "\"met the inventor\" = \"seen and spoken with the man who first made them\"",
                "trap": "He did not record the inventor's name, but the statement is about meeting him, not naming him.",
                "tip": "Separate two facts in one sentence: not naming someone is different from not meeting them."
              },
              {
                "n": 8,
                "text": "Concave lenses were cheap as soon as they became available.",
                "answer": "FALSE",
                "why": "Even after concave lenses appeared in the fifteenth century, they stayed costly for many years.",
                "quote": "Even then, they remained costly for many years.",
                "para": "\"cheap as soon as\" contradicts \"remained costly for many years\"",
                "trap": "Pedlars sold inexpensive pairs in paragraph E, but those are not said to be concave lenses.",
                "tip": "Time phrases such as \"as soon as\" must match the passage exactly; check what happened at first."
              },
              {
                "n": 9,
                "text": "Some sellers allowed customers to compare several pairs of spectacles before choosing.",
                "answer": "TRUE",
                "why": "Travelling pedlars let customers try pair after pair until they found suitable lenses.",
                "quote": "letting customers try one pair after another until they found lenses that seemed to suit them",
                "para": "\"compare several pairs\" = \"try one pair after another\"",
                "trap": "\"Seemed to suit them\" may make you doubt the result, but the statement is only about trying.",
                "tip": "Do not let a hedge like \"seemed\" distract you from the part of the sentence that is tested."
              },
              {
                "n": 10,
                "text": "The London spectacle makers' company had the right to fix the prices of spectacles sold in the city.",
                "answer": "NOT GIVEN",
                "why": "The passage says the company could inspect spectacles sold in the city and destroy badly made ones, but says nothing about prices.",
                "para": "The rights to \"inspect\" and \"destroy\" are given; a right to fix prices is not mentioned.",
                "trap": "The company clearly had strong powers over spectacles sold in London, which may tempt you to choose TRUE, but price-setting is never mentioned.",
                "tip": "When a passage lists someone's rights or powers, a power that is not on the list is NOT GIVEN, not FALSE."
              }
            ]
          }
        },
        {
          "instruction": "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "Improvements to spectacle frames",
            "lines": [
              "## Keeping spectacles in place",
              "- Early methods: ribbons behind the head, cords over the ears and small {11} hanging behind them",
              "- Edward Scarlett: frames with rigid side pieces, which are now called {12}",
              "## Franklin's double spectacles",
              "- Lenses from two pairs cut in half and put in one frame",
              "- The upper half of each lens was used for {13}"
            ],
            "answers": {
              "11": {
                "a": [
                  "weights"
                ],
                "why": "Some wearers used small weights that hung down behind the ears to keep spectacles on.",
                "quote": "even small weights that hung down behind them",
                "para": "\"hanging behind them\" = \"hung down behind them\"",
                "trap": "\"Ribbons\" and \"cords\" are already in the note, so they cannot fill this gap.",
                "tip": "Words already given in the notes are never the answer; look for the next item in the list."
              },
              "12": {
                "a": [
                  "temples"
                ],
                "why": "Scarlett's rigid side pieces are still known as temples today.",
                "quote": "These side pieces, still known as temples today",
                "para": "\"now called\" = \"still known as ... today\"",
                "trap": "\"Ears\" comes in the same sentence, but it says where the side pieces rested, not their name.",
                "tip": "\"Called\" or \"known as\" in the notes means the answer is a name or term from the passage."
              },
              "13": {
                "a": [
                  "distance"
                ],
                "why": "In Franklin's double spectacles, the upper half of each lens was for distance and the lower half for reading.",
                "quote": "The upper half of each lens was for distance",
                "para": "\"used for\" = \"was for\"",
                "trap": "\"Reading\" is also in the sentence, but it belongs to the lower half.",
                "tip": "With upper / lower or first / second, check which half the note asks about."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Why Some Birds Can Imitate Human Speech",
      "subtitle": "Scientists are discovering what makes a talking bird different from other animals.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Many animals communicate with sounds, but very few can learn new sounds by copying what they hear. A dog may learn to respond to dozens of words, yet its own barks and whines are much the same as those of a dog that has never met a human. The ability to imitate sounds, which scientists call vocal learning, has so far been confirmed in only a handful of animal groups: humans, some whales and dolphins, certain bats, elephants and seals, and three groups of birds. These are the parrots, the songbirds and the hummingbirds. Of the three, only parrots and a few songbirds, such as mynas, starlings and crows, have become famous for copying human speech. Hummingbirds learn their songs from other hummingbirds, but none has ever been heard repeating a human word."
        },
        {
          "label": "B",
          "text": "The first surprise is that birds produce sound with an organ quite unlike our own. Humans speak using the larynx, or voice box, at the top of the windpipe. Birds also have a larynx, but they do not use it to make sounds. Instead, their calls and songs come from the syrinx, a structure found deep in the chest where the windpipe divides into the two tubes leading to the lungs. Because the syrinx sits across this division, it has two sides, and many songbirds can control each side separately, producing two different notes at the same time. Parrots have a simpler syrinx, but they make up for this in other ways. Unlike most birds, they have a thick, muscular tongue, and as they 'speak', they move the tongue and change the shape of the throat and the opening of the beak, much as humans shape vowel sounds with the mouth. Experiments with one small species, the monk parakeet, have shown that even slight changes in the position of the tongue noticeably alter the sounds that come out."
        },
        {
          "label": "C",
          "text": "The brain matters at least as much as the body. Birds capable of vocal learning have a set of connected brain regions devoted to learning and producing sounds, and these regions are absent in birds such as chickens and pigeons, which call by instinct alone. In parrots, these regions appear to be organised in an unusual way. A study published in 2015, which compared the brains of several parrot species, found that each of the familiar sound-learning areas was surrounded by an outer layer, described as a 'shell', that other vocal learners lack. The shell was relatively larger in the species best known for imitation. The researchers suggested that this extra structure might explain why parrots can copy such a wide variety of sounds, although they stressed that more work was needed to prove the connection."
        },
        {
          "label": "D",
          "text": "Why should a bird copy a human at all? The answer seems to lie in the social life of wild parrots. Most species live in flocks, and members of a flock often share a particular contact call, a sound that helps them to stay in touch while feeding or flying. When a bird moves to a new flock, it gradually adjusts its call to match that of its new companions, and young birds learn the call from the adults around them. Researchers believe that a pet parrot, deprived of other parrots, treats the people it lives with as its flock and copies their sounds in the same way. This may explain why birds kept alone, but given a great deal of attention by their owners, often become the most talkative. Wild parrots, by contrast, are rarely heard imitating other species."
        },
        {
          "label": "E",
          "text": "Songbirds learn in a somewhat different way. In many species, a young male listens to an adult male, often his father, during a sensitive period early in life and stores a memory of the song. Some weeks later he begins to practise, producing quiet, rambling sounds known as subsong, which researchers often compare to the way human babies babble before they can speak. Over time, he refines these sounds until they match the remembered model. In zebra finches, the song is fixed for life within a few months, whereas canaries can add new material every year. Some songbirds go further and copy other species: the European marsh warbler, for example, includes the calls of dozens of other birds in its song. One explanation is that a large repertoire impresses females, who in several species have been shown to prefer males with more varied songs."
        },
        {
          "label": "F",
          "text": "Do talking birds understand what they say? In most cases, the answer is probably no: a parrot that says 'hello' when the telephone rings has learned that the two sounds go together, not what the word means. However, a few birds have shown abilities that are harder to explain. An African grey parrot called Alex, studied for about thirty years in the United States, learned to name more than fifty objects, as well as several colours and shapes, and could answer questions about which of two objects was bigger. Critics argued that Alex had simply been trained to give rewarded responses, but many scientists were impressed. Today, songbirds are also helping research into human speech: because young birds learn to sing in ways that resemble how children learn to talk, they are used to study genes linked to speech and language difficulties."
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
                "text": "A rare skill shared by few animals"
              },
              {
                "key": "ii",
                "text": "Why hummingbirds cannot copy people"
              },
              {
                "key": "iii",
                "text": "A sound-making organ in an unexpected place"
              },
              {
                "key": "iv",
                "text": "Clues from the structure of the brain"
              },
              {
                "key": "v",
                "text": "Copying as a way of belonging"
              },
              {
                "key": "vi",
                "text": "The risks of keeping parrots as pets"
              },
              {
                "key": "vii",
                "text": "Practice, improvement and attracting a mate"
              },
              {
                "key": "viii",
                "text": "Teaching birds with rewards"
              },
              {
                "key": "ix",
                "text": "Imitation or real understanding?"
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "Paragraph A",
                "answer": "i",
                "why": "Paragraph A explains that vocal learning has been confirmed in only a handful of animal groups.",
                "quote": "has so far been confirmed in only a handful of animal groups",
                "para": "\"A rare skill\" = \"very few can learn new sounds\"; \"few animals\" = \"only a handful of animal groups\"",
                "trap": "Hummingbirds are mentioned at the end, but heading ii adds a reason that the paragraph never gives.",
                "tip": "Reject a heading that promises an explanation (\"Why ...\") when the paragraph only states a fact."
              },
              {
                "n": 15,
                "text": "Paragraph B",
                "answer": "iii",
                "why": "Paragraph B explains that birds make sound with the syrinx, deep in the chest, not with the larynx.",
                "quote": "their calls and songs come from the syrinx, a structure found deep in the chest",
                "para": "\"an unexpected place\" = \"The first surprise\" and \"deep in the chest\"",
                "trap": "The parrot's tongue is an important detail, but it supports the main point about how birds produce sound.",
                "tip": "Words like \"surprise\" in a topic sentence often match \"unexpected\" or \"unusual\" in a heading."
              },
              {
                "n": 16,
                "text": "Paragraph C",
                "answer": "iv",
                "why": "Paragraph C describes brain regions for vocal learning and the extra 'shell' found in parrot brains.",
                "quote": "The brain matters at least as much as the body.",
                "para": "\"Clues from the structure of the brain\" = brain regions \"organised in an unusual way\"",
                "trap": "A study is described, but the heading must name what the study looked at: the brain.",
                "tip": "The first sentence of a paragraph often names its topic in one or two key words."
              },
              {
                "n": 17,
                "text": "Paragraph D",
                "answer": "v",
                "why": "Paragraph D says parrots copy flock calls, and pet parrots copy their owners as if they were the flock.",
                "quote": "treats the people it lives with as its flock and copies their sounds in the same way",
                "para": "\"Copying as a way of belonging\" = a bird \"adjusts its call to match that of its new companions\"",
                "trap": "Pet parrots kept alone are mentioned, but no risks of keeping them are described, so vi is wrong.",
                "tip": "A heading may sum up a purpose (belonging) that the paragraph shows through examples."
              },
              {
                "n": 18,
                "text": "Paragraph E",
                "answer": "vii",
                "why": "Paragraph E describes young songbirds practising and refining songs, and females preferring varied songs.",
                "quote": "a large repertoire impresses females",
                "para": "\"Practice, improvement\" = \"begins to practise\" and \"refines these sounds\"; \"attracting a mate\" = \"impresses females\"",
                "trap": "Zebra finches and canaries are only examples within the paragraph's main idea.",
                "tip": "Check every part of a three-part heading; each part should match a section of the paragraph."
              },
              {
                "n": 19,
                "text": "Paragraph F",
                "answer": "ix",
                "why": "Paragraph F asks whether talking birds understand what they say and describes the case of Alex.",
                "quote": "Do talking birds understand what they say?",
                "para": "\"Imitation or real understanding?\" = \"understand what they say\" versus learning \"that the two sounds go together\"",
                "trap": "Rewards are mentioned in the critics' view, but only as one side of the question, so viii is too narrow.",
                "tip": "A paragraph that opens with a question often matches a heading in the form of a question."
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
            "text": "Which TWO features help parrots to produce sounds like human speech?",
            "options": [
              "a thick, muscular tongue",
              "a larynx that works like a human's",
              "separate control of the two sides of the syrinx",
              "changes to the shape of the throat and beak opening",
              "an unusually long windpipe"
            ],
            "answer": [
              "A",
              "D"
            ],
            "why": "Parrots make up for a simple syrinx with a muscular tongue and by changing the throat and beak opening.",
            "quote": "they have a thick, muscular tongue",
            "para": "A = \"a thick, muscular tongue\"; D = \"change the shape of the throat and the opening of the beak\"",
            "trap": "C describes songbirds, not parrots; birds do not use the larynx for sound (B); E is not mentioned.",
            "tip": "In choose TWO questions, check whose feature each option is: here parrots or songbirds."
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "How birds learn their sounds",
            "lines": [
              "Wild parrots usually live in groups, and birds in the same group often share a {22} call that keeps them in touch. A pet parrot seems to treat its owners as members of its group, which may be why birds kept alone that receive a lot of {23} often talk the most. In many songbird species, a young male memorises an adult's song during a {24} period early in life. He then practises with quiet sounds called subsong, which are compared to the way human babies {25}. In several species, females prefer males whose songs are more {26}."
            ],
            "answers": {
              "22": {
                "a": [
                  "contact"
                ],
                "why": "Members of a flock often share a contact call that helps them stay in touch.",
                "quote": "members of a flock often share a particular contact call",
                "para": "\"keeps them in touch\" = \"helps them to stay in touch\"",
                "trap": "\"Particular\" comes before \"contact call\" too, but it does not describe what the call does.",
                "tip": "In a summary, the words after the gap (\"call that keeps them in touch\") help you find the exact phrase."
              },
              "23": {
                "a": [
                  "attention"
                ],
                "why": "Birds kept alone but given a great deal of attention by their owners often become the most talkative.",
                "quote": "given a great deal of attention by their owners",
                "para": "\"receive a lot of\" = \"given a great deal of\"; \"talk the most\" = \"the most talkative\"",
                "trap": "\"Owners\" appears next to the answer, but the gap needs what the birds receive.",
                "tip": "\"A lot of\" before a gap usually needs an uncountable noun such as attention or time."
              },
              "24": {
                "a": [
                  "sensitive"
                ],
                "why": "A young male stores the song in memory during a sensitive period early in life.",
                "quote": "during a sensitive period early in life",
                "para": "\"memorises\" = \"stores a memory of\"",
                "trap": "\"Early\" also comes near \"period\", but it is already in the summary after the gap.",
                "tip": "A gap between \"a\" and a noun usually needs an adjective; look just before that noun in the passage."
              },
              "25": {
                "a": [
                  "babble"
                ],
                "why": "Subsong is often compared to the way human babies babble before they can speak.",
                "quote": "compare to the way human babies babble before they can speak",
                "para": "\"are compared to\" = \"researchers often compare to\"",
                "trap": "\"Speak\" follows in the passage, but babies babble before they can speak, so speak is wrong.",
                "tip": "After \"the way babies ...\" you need a verb; check the form fits the summary's grammar."
              },
              "26": {
                "a": [
                  "varied"
                ],
                "why": "In several species, females have been shown to prefer males with more varied songs.",
                "quote": "prefer males with more varied songs",
                "para": "\"whose songs are more\" = \"with more varied songs\"",
                "trap": "\"Large\" describes the repertoire, but \"more large\" is not correct English, so it cannot fit.",
                "tip": "Read the whole sentence with your answer in it; a word that is ungrammatical there is wrong."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Please Touch? Museums and the Hands of Visitors",
      "subtitle": "A writer asks whether the familiar rule against touching museum objects still makes sense.",
      "paragraphs": [
        {
          "text": "Anyone who has visited a large museum will know the signs: 'Please do not touch'. They are so familiar that it is easy to assume museums have always kept their visitors at arm's length. In fact, the opposite is closer to the truth. Accounts written by visitors to the first public museums in seventeenth- and eighteenth-century Europe describe them picking up exhibits, weighing them in their hands, shaking them to hear how they sounded and even raising them to their noses to smell them. Handling was considered a normal, even essential, part of understanding an object. The modern rule against touching is therefore a relatively recent invention, and I believe it deserves to be questioned more often than it is."
        },
        {
          "text": "The change came during the nineteenth century, for several reasons. Collections grew rapidly, and museums began to admit far larger and less carefully selected audiences, whom curators did not trust to handle valuable objects with care. At the same time, the beginnings of a science of conservation revealed how easily objects could be damaged. There was also a cultural shift. Educated people came increasingly to regard sight as the most refined and intelligent of the senses, while touch was associated with children and the uneducated. The glass display case, now a standard feature of almost every museum, became a symbol of this new attitude: objects were there to be looked at, studied and admired, but not handled."
        },
        {
          "text": "The case for keeping hands off is a serious one, and it would be foolish to dismiss it. Human skin carries oils, salts and moisture that can stain paper, corrode metal and weaken textiles, and every touch also removes a tiny amount of material through friction. A single touch may do no visible harm, but the effect of millions is another matter. The right foot of the bronze statue of St Peter in the Vatican has been worn almost smooth by centuries of visitors touching and kissing it. A museum that allowed every visitor to handle its finest pieces would, within a few generations, have very little left to show. Conservators also point out that objects in museums are held in trust for future generations, who have as much right to see them as we do."
        },
        {
          "text": "However, the argument for touch is stronger than the familiar signs suggest. People learn about objects through several senses at once, and touching a thing tells us about its weight, temperature and texture in a way that no label can. For blind and partially sighted visitors, a museum where nothing can be touched is largely closed. There is also growing evidence that handling objects has emotional benefits. In programmes run in hospitals and care homes, patients who were given genuine museum objects to hold and discuss reported feeling happier and less anxious afterwards, and several studies have found that such sessions can improve measures of wellbeing. It is hard to imagine that looking at an object through glass would have quite the same effect."
        },
        {
          "text": "Museums have tried various ways of reconciling these two positions. The most common is the replica. Modern scanning and 3D printing can produce copies that are accurate to a fraction of a millimetre, and many museums now display them beside the originals. Replicas are valuable, particularly for visitors with impaired sight, but I am not convinced that they solve the problem. Much of the excitement of touching an object comes from knowing that it is real: that the hands of a potter four thousand years ago shaped this very clay. A plastic copy, however exact, cannot offer that connection. Some museums have also experimented with technology that imitates the sensation of touch, allowing visitors to 'feel' a virtual object through a special glove or handle. These systems are ingenious, but at present they are expensive and rather crude."
        },
        {
          "text": "A more promising approach, in my view, makes use of the vast collections that most museums keep out of sight. It is often estimated that large museums display only around five per cent of what they own, and many stored objects are duplicates or fragments of types already well represented: the thousandth Roman coin, the hundredth piece of broken pottery. Several museums have already created handling collections from such material, which visitors can examine under the guidance of trained staff. Some damage is inevitable, but when an object is one of many near-identical examples, the loss to knowledge is small compared with the gain in public understanding. I would like to see every major museum offer something of this kind, not just as an occasional activity for school groups but as a permanent part of the visit."
        },
        {
          "text": "One common compromise deserves particular criticism: the use of cotton gloves. Many visitors, and some museum staff, believe that wearing gloves makes handling safe. Yet conservators have shown that cotton gloves reduce sensitivity in the fingers, making it more likely that a fragile object will be dropped, and loose fibres can catch on rough surfaces. For many items, such as old books, clean dry hands are now considered safer. The real question is not whether visitors should touch objects, but which objects, under what conditions and with what guidance. A museum that asks these questions carefully will protect its collection while allowing the public to experience it more fully. A museum that simply forbids all touch is protecting objects from the very people they are meant to serve."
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
                "text": "What does the writer say about visitors to the earliest public museums?",
                "options": [
                  "They were mostly wealthy private collectors.",
                  "They often examined exhibits with their hands.",
                  "They were not allowed to enter without a guide.",
                  "They frequently complained about damaged objects."
                ],
                "answer": "B",
                "why": "Early visitors picked up exhibits, weighed them, shook them and even smelled them.",
                "quote": "describe them picking up exhibits, weighing them in their hands",
                "para": "\"examined exhibits with their hands\" = \"picking up exhibits, weighing them in their hands\"",
                "trap": "Damage is discussed later in the passage, but not as a complaint by early visitors, so D is wrong.",
                "tip": "Locate the time period in the question (\"earliest\") and read only the part of the text about that period."
              },
              {
                "n": 28,
                "text": "According to the second paragraph, one reason touching was discouraged in the nineteenth century was that",
                "options": [
                  "museums employed fewer staff than before.",
                  "glass display cases became cheaper to make.",
                  "sight came to be seen as a superior sense.",
                  "objects were becoming more valuable."
                ],
                "answer": "C",
                "why": "Educated people began to regard sight as the most refined and intelligent sense, while touch was looked down on.",
                "quote": "Educated people came increasingly to regard sight as the most refined and intelligent of the senses",
                "para": "\"a superior sense\" = \"the most refined and intelligent of the senses\"",
                "trap": "Glass cases are mentioned as a symbol of the new attitude; their cost is never discussed.",
                "tip": "When an option uses a word from the paragraph (glass), check it says the same thing, not just the same word."
              },
              {
                "n": 29,
                "text": "The writer mentions the statue of St Peter in order to",
                "options": [
                  "show the harm that repeated touching can do over time.",
                  "suggest that religious objects need special protection.",
                  "prove that bronze is stronger than other materials.",
                  "show that visitors often ignore museum rules."
                ],
                "answer": "A",
                "why": "The statue's foot has been worn smooth by centuries of touching, which shows how millions of touches cause damage.",
                "quote": "has been worn almost smooth by centuries of visitors touching and kissing it",
                "para": "\"repeated touching ... over time\" = \"centuries of visitors touching\"",
                "trap": "The statue is a religious object, but the writer uses it to illustrate the effect of millions of touches.",
                "tip": "For \"in order to\" questions, read the sentence before the example: it states the point being illustrated."
              },
              {
                "n": 30,
                "text": "What is the writer's main doubt about replicas?",
                "options": [
                  "They are not accurate enough.",
                  "They cost too much to produce.",
                  "They cannot give the thrill of touching something genuine.",
                  "Visitors with impaired sight do not find them useful."
                ],
                "answer": "C",
                "why": "The writer says the excitement of touching comes from knowing an object is real, which a copy cannot offer.",
                "quote": "Much of the excitement of touching an object comes from knowing that it is real",
                "para": "\"the thrill of touching something genuine\" = \"the excitement of touching an object ... that it is real\"",
                "trap": "A is wrong because copies are accurate to a fraction of a millimetre; cost is linked to touch technology, not replicas.",
                "tip": "Signals such as \"but I am not convinced\" introduce the writer's doubt; the answer follows them."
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
                "text": "The rule against touching museum objects should be challenged more frequently.",
                "answer": "YES",
                "why": "The writer believes the modern rule deserves to be questioned more often than it is.",
                "quote": "I believe it deserves to be questioned more often than it is",
                "para": "\"challenged more frequently\" = \"questioned more often\"",
                "trap": "The writer later accepts some arguments for protection, but still wants the rule questioned.",
                "tip": "\"I believe\" in an opinion text marks a claim you can test with YES or NO."
              },
              {
                "n": 32,
                "text": "The arguments for protecting objects from visitors' hands are not worth taking seriously.",
                "answer": "NO",
                "why": "The writer says the case for keeping hands off is a serious one and it would be foolish to dismiss it.",
                "quote": "The case for keeping hands off is a serious one, and it would be foolish to dismiss it.",
                "para": "\"not worth taking seriously\" contradicts \"a serious one\" and \"foolish to dismiss it\"",
                "trap": "The writer supports more touching overall, so it is easy to assume they reject the other side completely.",
                "tip": "A writer can argue one side and still respect the other; read concessions carefully."
              },
              {
                "n": 33,
                "text": "Handling sessions in hospitals are more effective than medical treatment for reducing anxiety.",
                "answer": "NOT GIVEN",
                "why": "The writer reports that patients felt happier and less anxious, but makes no comparison with medical treatment.",
                "para": "Benefits of handling are reported; a comparison with medical treatment is not made.",
                "trap": "\"Less anxious\" appears in the passage, which makes the statement seem supported.",
                "tip": "A comparison in the statement (\"more effective than\") needs a comparison in the text."
              },
              {
                "n": 34,
                "text": "Technology that imitates the sense of touch is currently too costly and unsophisticated.",
                "answer": "YES",
                "why": "The writer calls such systems ingenious but says that at present they are expensive and rather crude.",
                "quote": "at present they are expensive and rather crude",
                "para": "\"currently\" = \"at present\"; \"costly\" = \"expensive\"; \"unsophisticated\" = \"crude\"",
                "trap": "\"Ingenious\" is praise, but the writer's criticism after \"but\" is what the statement tests.",
                "tip": "After \"but\", writers often give their real judgement; give it more weight than the praise before."
              },
              {
                "n": 35,
                "text": "Handling collections should mainly be offered to school groups.",
                "answer": "NO",
                "why": "The writer wants handling to be a permanent part of every visit, not just an activity for school groups.",
                "quote": "not just as an occasional activity for school groups but as a permanent part of the visit",
                "para": "\"mainly ... to school groups\" contradicts \"not just ... for school groups but as a permanent part of the visit\"",
                "trap": "School groups are mentioned, so a quick scan may suggest the writer supports this.",
                "tip": "\"Not just A but B\" means the writer wants more than A; a statement limited to A is NO."
              }
            ]
          }
        },
        {
          "instruction": "Complete each sentence with the correct ending, A–I, below.",
          "group": {
            "kind": "match",
            "prompt": "Endings",
            "options": [
              {
                "key": "A",
                "text": "they did not trust the new, larger audiences to be careful."
              },
              {
                "key": "B",
                "text": "people in the future are equally entitled to see them."
              },
              {
                "key": "C",
                "text": "is mostly inaccessible to them."
              },
              {
                "key": "D",
                "text": "little knowledge is lost when many similar examples exist."
              },
              {
                "key": "E",
                "text": "they make it harder to feel what the hands are holding."
              },
              {
                "key": "F",
                "text": "can be fully understood through detailed labels instead."
              },
              {
                "key": "G",
                "text": "stored objects are rarely studied by researchers."
              },
              {
                "key": "H",
                "text": "they collect dirt that is then rubbed onto objects."
              },
              {
                "key": "I",
                "text": "becomes fully accessible once replicas are provided."
              }
            ],
            "items": [
              {
                "n": 36,
                "text": "In the nineteenth century, curators were unwilling to let visitors handle objects because",
                "answer": "A",
                "why": "Museums admitted larger, less carefully selected audiences, and curators did not trust them to handle objects carefully.",
                "quote": "whom curators did not trust to handle valuable objects with care",
                "para": "\"unwilling to let visitors handle objects\" = \"did not trust to handle valuable objects with care\"",
                "trap": "B also gives a reason for protecting objects, but it is what conservators point out today, not the nineteenth-century reason in the second paragraph.",
                "tip": "Find the person named in the stem (curators) and read what the passage says about their attitude."
              },
              {
                "n": 37,
                "text": "Conservators say that museum objects must be protected because",
                "answer": "B",
                "why": "Conservators point out that objects are held in trust for future generations, who have the same right to see them.",
                "quote": "who have as much right to see them as we do",
                "para": "\"equally entitled to see them\" = \"have as much right to see them as we do\"",
                "trap": "A is also a reason for keeping hands off, but it belongs to nineteenth-century curators, not to what conservators \"point out\".",
                "tip": "\"As much ... as\" expresses equality; look for endings with \"equally\" or \"the same\"."
              },
              {
                "n": 38,
                "text": "For blind and partially sighted visitors, a museum where nothing may be touched",
                "answer": "C",
                "why": "The writer says that for these visitors, a museum where nothing can be touched is largely closed.",
                "quote": "a museum where nothing can be touched is largely closed",
                "para": "\"mostly inaccessible\" = \"largely closed\"",
                "trap": "I is tempting because replicas are \"valuable, particularly for visitors with impaired sight\", but the writer is \"not convinced that they solve the problem\". F is wrong because touch tells us things \"in a way that no label can\".",
                "tip": "Three endings fit the grammar of this stem, so decide by meaning: match the sentence that is about these visitors and touch-free museums."
              },
              {
                "n": 39,
                "text": "The writer accepts some damage to objects in handling collections because",
                "answer": "D",
                "why": "When an object is one of many near-identical examples, the loss to knowledge is small compared with the gain.",
                "quote": "when an object is one of many near-identical examples, the loss to knowledge is small",
                "para": "\"many similar examples\" = \"many near-identical examples\"; \"little knowledge is lost\" = \"the loss to knowledge is small\"",
                "trap": "G sounds reasonable because the objects are stored, but the writer never says researchers ignore them.",
                "tip": "Reject an ending that sounds logical but is not stated; the passage must give that reason."
              },
              {
                "n": 40,
                "text": "Cotton gloves can increase the risk of damage because",
                "answer": "E",
                "why": "Cotton gloves reduce sensitivity in the fingers, so a fragile object is more likely to be dropped.",
                "quote": "cotton gloves reduce sensitivity in the fingers",
                "para": "\"harder to feel what the hands are holding\" = \"reduce sensitivity in the fingers\"",
                "trap": "H sounds realistic, but the passage gives reduced sensitivity and loose fibres as the problems with gloves, not dirt.",
                "tip": "Check that the ending describes the right thing: here the gloves, not the skin they cover."
              }
            ]
          }
        }
      ]
    }
  ]
};
