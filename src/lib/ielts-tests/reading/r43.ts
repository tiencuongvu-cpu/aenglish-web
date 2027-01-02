import type { ReadingTest } from "../types";

/** Academic Reading Test 43. Original passages written for Aenglish. */
export const R43: ReadingTest = {
  "id": "reading-43",
  "skill": "reading",
  "title": "Academic Reading Test 43",
  "topics": [
    "The building of the Suez Canal",
    "How whales communicate",
    "Should people be paid to recycle?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "The Building of the Suez Canal",
      "subtitle": "How a narrow strip of desert was cut to join two seas.",
      "paragraphs": [
        {
          "label": "A",
          "text": "The idea of linking the Mediterranean Sea and the Red Sea is far older than the modern canal. Around 600 BCE, Egyptian rulers began a waterway that connected the Red Sea to the River Nile, and from the Nile boats could continue to the Mediterranean. This indirect route was repaired and extended by later rulers, including the Romans, but it filled with sand whenever it was neglected. It was finally abandoned in the eighth century CE, and for more than a thousand years afterwards, goods travelling between Europe and Asia either crossed the desert by camel or went by sea all the way around Africa."
        },
        {
          "label": "B",
          "text": "Interest in a direct canal returned when Napoleon Bonaparte invaded Egypt in 1798. His engineers surveyed the isthmus of Suez, the narrow strip of land between the two seas, and reported that the Red Sea was almost ten metres higher than the Mediterranean. If this were true, a canal without locks would flood the land to the north, and the plan was put aside. The calculation was wrong. When a new survey was carried out in the 1840s, it showed that the two seas lie at almost the same level, which meant that a channel could be cut straight through without any need to raise or lower ships."
        },
        {
          "label": "C",
          "text": "The man who turned the idea into reality was Ferdinand de Lesseps, a former French diplomat with no training as an engineer. In 1854 he persuaded Said Pasha, the ruler of Egypt and a friend from his years in Cairo, to grant him the right to build and operate a canal. Under the agreement, a company would run the canal for 99 years after its opening, after which it would pass to the Egyptian government. Raising the money was harder. When shares in the Suez Canal Company went on sale in 1858, they were bought eagerly by thousands of small investors in France. Britain, however, feared that the canal would strengthen French influence on the route to India, and very few shares were sold there. In the end, Said Pasha took the unsold shares himself, leaving Egypt with around 44 per cent of the company."
        },
        {
          "label": "D",
          "text": "Work began in April 1859 at the northern end, on the site of what would become the city of Port Said. In the early years almost all of the digging was done by hand. The Egyptian government supplied tens of thousands of peasants under the old system of forced labour, in which villagers were required to work on public projects for part of each year. They dug with picks and carried the earth away in baskets, often in great heat. Fresh water was one of the project's greatest difficulties, and until a channel was dug to bring water from the Nile, much of it had to be carried to the work sites by camel. Conditions were harsh and many workers died, although estimates of the number vary enormously."
        },
        {
          "label": "E",
          "text": "In 1863 a new ruler, Ismail Pasha, came to power. Criticism of forced labour had been growing, particularly in Britain, and in 1864 the system was ended on the canal after a ruling by the French emperor, Napoleon III, who had been asked to settle the dispute. Egypt was ordered to pay the company a large sum in compensation for the loss of its workers. To replace them, the contractors introduced machines on a scale never seen before. Huge steam-powered dredgers scooped sand from the bottom of the channel, while long chutes carried the waste material away to the banks. By the end of the project, machines had moved most of the earth that was removed. Progress was slowed again in 1865, when an outbreak of cholera killed many workers and drove others away from the sites."
        },
        {
          "label": "F",
          "text": "The canal was finally opened on 17 November 1869, ten years after work had begun. The French empress, Eugénie, led a procession of ships along it in the imperial yacht, and the celebrations were lavish: a new opera house was even built in Cairo for the occasion. The new waterway was about 164 kilometres long and only eight metres deep, and it passed through several shallow lakes along the way. Its total cost was roughly twice the original estimate. At first, traffic was disappointing. Sailing ships found the narrow channel and unreliable winds difficult, and for several years the company struggled to make a profit. Steamships, however, were ideally suited to the route, and as they gradually replaced sailing ships, traffic grew rapidly."
        },
        {
          "label": "G",
          "text": "The canal cut the length of the sea voyage between Britain and India by around 40 per cent and transformed trade between Europe and Asia. For Egypt, however, the results were less happy. Ismail's spending on the canal and on other modernisation projects left the country deeply in debt, and in 1875 he was forced to sell Egypt's shares to the British government for about four million pounds. Britain, which had once opposed the canal, now became its largest single shareholder, and the waterway remained under foreign control until Egypt nationalised it in 1956."
        }
      ],
      "sections": [
        {
          "instruction": "Complete the flow-chart below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            "title": "From plan to construction: the Suez Canal",
            "lines": [
              "> 1798: French engineers report that the Red Sea is much higher, so a canal without {1} would cause flooding",
              "> 1840s: a new {2} shows that the two seas are at almost the same level",
              "> 1854: Said Pasha gives de Lesseps the right to build and run a canal",
              "> 1858: shares go on sale; Said Pasha buys the unsold ones, giving Egypt about {3} per cent of the company",
              "> 1859: digging begins by hand; workers use picks and carry earth away in {4}",
              "> drinking water is taken to the work sites by {5} until a channel from the Nile is dug",
              "> 1864: forced labour ends, and Egypt has to pay the company {6}",
              "> steam-powered {7} remove sand from the bottom of the channel"
            ],
            "answers": {
              "1": {
                "a": [
                  "locks"
                ],
                "why": "Napoleon's engineers thought the Red Sea was almost ten metres higher, so a canal without locks would flood the land to the north.",
                "quote": "a canal without locks would flood the land to the north",
                "para": "\"would cause flooding\" = \"would flood the land to the north\"",
                "trap": "\"Survey\" and \"isthmus\" are nearby, but neither fits \"a canal without ___\"; the thing that stops the water rushing through is locks.",
                "tip": "Read the words after the gap too: \"would cause flooding\" tells you what kind of thing is missing."
              },
              "2": {
                "a": [
                  "survey"
                ],
                "why": "A new survey in the 1840s showed that the two seas lie at almost the same level.",
                "quote": "When a new survey was carried out in the 1840s",
                "para": "\"shows that the two seas are at almost the same level\" = \"showed that the two seas lie at almost the same level\"",
                "trap": "\"Calculation\" is in the same paragraph, but it was the old, wrong one from 1798, not the new study of the 1840s.",
                "tip": "Dates in a flow-chart are signposts: scan the passage for 1840s and read only that sentence closely."
              },
              "3": {
                "a": [
                  "44",
                  "forty-four",
                  "forty four"
                ],
                "why": "Said Pasha took the unsold shares himself, which left Egypt with around 44 per cent of the company.",
                "quote": "leaving Egypt with around 44 per cent of the company",
                "para": "\"giving Egypt about ___ per cent\" = \"leaving Egypt with around 44 per cent\"",
                "trap": "Other numbers nearby (99 years, 1858) are not percentages; \"per cent\" after the gap tells you which number you need.",
                "tip": "When a gap needs a number, check the unit after it (per cent, years, kilometres) to choose between several numbers."
              },
              "4": {
                "a": [
                  "baskets"
                ],
                "why": "The peasant workers dug with picks and carried the earth away in baskets.",
                "quote": "They dug with picks and carried the earth away in baskets",
                "para": "\"carry earth away in ___\" = \"carried the earth away in baskets\"",
                "trap": "\"Picks\" is already given in the flow-chart, so it cannot be the answer. Keep the plural -s of \"baskets\".",
                "tip": "If a word from the passage is already printed in the question, the answer is usually the word next to it."
              },
              "5": {
                "a": [
                  "camel",
                  "camels"
                ],
                "why": "Until a channel brought water from the Nile, much of the fresh water had to be carried to the work sites by camel.",
                "quote": "much of it had to be carried to the work sites by camel",
                "para": "\"drinking water is taken\" = \"Fresh water ... had to be carried\"",
                "trap": "Camels also appear in paragraph A, but there they carry goods across the desert in earlier centuries, not water for the workers.",
                "tip": "A word can appear twice in a passage; make sure you take it from the part about the same time and topic."
              },
              "6": {
                "a": [
                  "compensation"
                ],
                "why": "When forced labour ended, Egypt was ordered to pay the company a large sum in compensation for losing its workers.",
                "quote": "Egypt was ordered to pay the company a large sum in compensation",
                "para": "\"has to pay\" = \"was ordered to pay\"",
                "trap": "\"A large sum\" is three words and does not say what the payment was for; the single noun that fits is \"compensation\".",
                "tip": "Choose the word that names the thing exactly; vague phrases like \"a large sum\" rarely fit a gap well."
              },
              "7": {
                "a": [
                  "dredgers"
                ],
                "why": "After forced labour ended, huge steam-powered dredgers scooped sand from the bottom of the channel.",
                "quote": "Huge steam-powered dredgers scooped sand from the bottom of the channel",
                "para": "\"remove sand from the bottom\" = \"scooped sand from the bottom\"",
                "trap": "\"Chutes\" are in the same sentence, but they carried waste away to the banks; they did not take sand from the channel bed.",
                "tip": "When two machines or tools appear in one sentence, match each one to the job the question describes."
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
                "text": "The ancient waterway allowed boats to sail directly between the Red Sea and the Mediterranean.",
                "answer": "FALSE",
                "why": "The ancient canal joined the Red Sea to the Nile, and boats went on along the river; the passage calls it an indirect route.",
                "quote": "This indirect route",
                "para": "\"directly\" contradicts \"indirect\"; the canal \"connected the Red Sea to the River Nile\"",
                "trap": "Boats could reach the Mediterranean in the end, which makes the statement sound right, but only by going through the Nile.",
                "tip": "Check adverbs like \"directly\" carefully; one word can turn a nearly true statement into a FALSE one."
              },
              {
                "n": 9,
                "text": "De Lesseps had not been trained as an engineer.",
                "answer": "TRUE",
                "why": "De Lesseps was a former diplomat with no training as an engineer.",
                "quote": "a former French diplomat with no training as an engineer",
                "para": "\"had not been trained as an engineer\" = \"with no training as an engineer\"",
                "trap": "He built a huge engineering project, so you may expect him to be an engineer, but the passage clearly says he was not.",
                "tip": "A negative statement can still be TRUE: compare the meaning, not whether both sentences contain \"not\"."
              },
              {
                "n": 10,
                "text": "Shares in the canal company sold well in Britain.",
                "answer": "FALSE",
                "why": "Britain feared French influence on the route to India, and very few shares were sold there.",
                "quote": "very few shares were sold there",
                "para": "\"sold well\" contradicts \"very few shares were sold\"",
                "trap": "Shares were \"bought eagerly\", but by small investors in France, not in Britain.",
                "tip": "When a passage contrasts two countries with \"however\", check which country each fact belongs to."
              },
              {
                "n": 11,
                "text": "The cholera outbreak of 1865 started among the canal workers.",
                "answer": "NOT GIVEN",
                "why": "The passage says the outbreak killed many workers and drove others away, but it does not say where or among whom it started.",
                "para": "The effect on workers is given; the origin of the outbreak is not.",
                "trap": "Because the passage links cholera with the workers, it is easy to assume it began at the work sites.",
                "tip": "Separate what happened to people from where something began; the passage may give one without the other."
              },
              {
                "n": 12,
                "text": "Steamships were better suited to the canal than sailing ships.",
                "answer": "TRUE",
                "why": "Sailing ships found the narrow channel and unreliable winds difficult, while steamships were ideally suited to the route.",
                "quote": "Steamships, however, were ideally suited to the route",
                "para": "\"better suited\" = steamships \"ideally suited\" while sailing ships \"found ... difficult\"",
                "trap": "Traffic was disappointing at first, but that was because of sailing ships; it does not change the comparison.",
                "tip": "A comparison in a statement can be TRUE even if the passage never uses \"better\": look for a contrast with \"however\"."
              },
              {
                "n": 13,
                "text": "Ismail sold Egypt's shares for less than they were really worth.",
                "answer": "NOT GIVEN",
                "why": "The passage gives the price, about four million pounds, but says nothing about whether this was more or less than their real value.",
                "para": "A price is given (\"about four million pounds\"); the shares' true value is not.",
                "trap": "Ismail was \"forced to sell\" because of debt, so a low price seems likely, but the passage never says so.",
                "tip": "Do not let the tone of a story (debt, being forced) fill in a fact the writer never states."
              }
            ]
          }
        }
      ]
    },
    {
      "title": "Calls, Whispers and Songs: How Whales Communicate",
      "subtitle": "Scientists are beginning to understand how whales make their sounds, and why.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Whales are mammals that breathe air, yet they spend their lives in water, where they cannot simply open their mouths and shout. How, then, do they produce such a variety of sounds? For toothed whales, such as dolphins and sperm whales, the answer has been known for some time: they make clicks and whistles by forcing air through structures in their nasal passages, rather than in the throat. For the large baleen whales, which include blue and humpback whales, the mechanism remained a mystery until a study published in 2024. Working with the voice boxes of whales that had died after becoming stranded, researchers found that air is pushed past a large cushion of fat inside the larynx, making it vibrate. Instead of escaping into the sea, the air collects in a sac in the throat and is then pushed back into the lungs, so the same air can be used again and again. The study also suggested a limitation: because water pressure squeezes the air inside the body, the system probably works only in the upper hundred metres or so of the ocean."
        },
        {
          "label": "B",
          "text": "Finding out what these sounds are for is a different challenge. Underwater microphones, known as hydrophones, have been used to listen to whales since the middle of the twentieth century, when navies began to monitor the oceans for submarines. But a hydrophone hanging from a boat records every animal within range, and in a group of whales it is often impossible to tell which one is calling. Today many researchers rely instead on small recording tags, which are attached to a whale's back with suction cups and fall off after a few hours or days. Because each tag records the sounds made by the animal carrying it, together with its depth and movements, scientists can link a particular call to what that whale was doing at the time."
        },
        {
          "label": "C",
          "text": "Some of the most revealing work of this kind has been carried out on mothers and calves. In the warm, shallow waters where humpback whales give birth, tagged calves and their mothers were found to communicate mainly with soft grunts and squeaks, so quiet that they could be heard only over a short distance. One explanation is that loud calls might attract killer whales, which are known to hunt young humpbacks. Another is that quiet calls avoid the attention of adult males, which sometimes follow females and may separate a calf from its mother. Many of the calls were recorded while the pair were swimming rather than resting, which suggests that they help the two animals to stay together."
        },
        {
          "label": "D",
          "text": "Among toothed whales, sounds can also carry information about identity. Each bottlenose dolphin develops its own distinctive whistle in the first months of life, and other dolphins use this signature whistle in much the same way as people use names. When a dolphin hears its own whistle copied by another animal, it often replies, which suggests that copying is a way of calling a particular individual. In one study, captive dolphins responded strongly to recordings of former companions they had not lived with for twenty years, indicating that these sounds may be remembered for a very long time."
        },
        {
          "label": "E",
          "text": "For some species, understanding calls has become a practical tool for conservation. The North Atlantic right whale, one of the most endangered large whales, makes a characteristic upcall, a short sound that rises in pitch and lasts about a second, which individuals use to make contact with each other. Because this call is so recognisable, it can be picked out automatically by computers. Floating buoys fitted with hydrophones now listen for it near busy shipping lanes and send alerts when it is heard, so that ships in the area can be told to slow down. Since collisions with ships are one of the main causes of death for this species, even a few hours' warning may save lives."
        },
        {
          "label": "F",
          "text": "Whale sounds can also change in ways that are hard to explain. Recordings show that blue whale songs have become steadily lower in pitch since the 1960s, in every population that has been studied. One explanation links the change to the end of large-scale commercial whaling. When blue whales were rare, males may have needed higher calls that carried over great distances. As numbers have slowly recovered and the animals live closer together, they may be able to use deeper calls, which are thought to suggest a larger body and so may be more attractive to females. Other researchers have proposed different explanations, and the question has not been settled."
        },
        {
          "label": "G",
          "text": "Not all whale sounds are songs or contact calls. In parts of Alaska, groups of humpback whales feed together by swimming in circles beneath shoals of fish and releasing streams of bubbles that form a kind of net. During this cooperative hunting, one or more whales produce a long, loud trumpeting sound known as a feeding call. Researchers are not sure whether this call helps to coordinate the group, frightens the fish into a tighter ball, or does both. Like much of what is known about whale communication, it shows that scientists can now describe when and where a sound is made with great precision, while what it actually means to the whales remains largely a matter of informed guesswork."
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
              { "key": "A", "text": "Paragraph A" },
              { "key": "B", "text": "Paragraph B" },
              { "key": "C", "text": "Paragraph C" },
              { "key": "D", "text": "Paragraph D" },
              { "key": "E", "text": "Paragraph E" },
              { "key": "F", "text": "Paragraph F" },
              { "key": "G", "text": "Paragraph G" }
            ],
            "items": [
              {
                "n": 14,
                "text": "a reason why one group of whales may be unable to make sounds in deep water",
                "answer": "A",
                "why": "Paragraph A says water pressure squeezes the air in a baleen whale's body, so its sound system probably works only near the surface.",
                "quote": "the system probably works only in the upper hundred metres or so of the ocean",
                "para": "\"unable to make sounds in deep water\" = works \"only in the upper hundred metres\"; \"a reason\" = \"because water pressure squeezes the air\"",
                "trap": "Paragraph B mentions depth too, but only as something the tags record, not as a limit on making sounds.",
                "tip": "In paragraph-matching, the key words are often near the end of a paragraph, after a word like \"limitation\"."
              },
              {
                "n": 15,
                "text": "a way of warning ships that members of a particular species are nearby",
                "answer": "E",
                "why": "Paragraph E describes buoys that listen for the right whale's upcall and send alerts so that ships can slow down.",
                "quote": "send alerts when it is heard, so that ships in the area can be told to slow down",
                "para": "\"warning ships\" = \"send alerts ... ships ... can be told to slow down\"",
                "trap": "Paragraph B mentions navies and submarines, but that is about the history of hydrophones, not about warning ships of whales.",
                "tip": "Paraphrase each statement in your own words first (\"ships get a warning\"), then scan for that idea, not the same words."
              },
              {
                "n": 16,
                "text": "a sound made by whales while they hunt together",
                "answer": "G",
                "why": "Paragraph G describes the loud feeding call that humpbacks make during cooperative bubble-net hunting.",
                "quote": "During this cooperative hunting, one or more whales produce a long, loud trumpeting sound",
                "para": "\"hunt together\" = \"feed together\" and \"cooperative hunting\"",
                "trap": "Paragraph C mentions killer whales hunting young humpbacks, but that is one species hunting another, and no sound made during the hunt is described.",
                "tip": "\"Together\" in a statement often matches words such as \"cooperative\", \"groups\" or \"jointly\" in the passage."
              },
              {
                "n": 17,
                "text": "a comparison between an animal's sound and the way humans identify each other",
                "answer": "D",
                "why": "Paragraph D says dolphins use signature whistles in much the same way as people use names.",
                "quote": "in much the same way as people use names",
                "para": "\"the way humans identify each other\" = \"people use names\"; \"comparison\" = \"in much the same way as\"",
                "trap": "Paragraph F compares deep calls with body size, but that is not a comparison with humans.",
                "tip": "For a \"comparison\", look for phrases like \"in the same way as\", \"like\" or \"similar to\"."
              },
              {
                "n": 18,
                "text": "a problem with an older method of recording whale sounds",
                "answer": "B",
                "why": "Paragraph B explains that a hydrophone hanging from a boat records every animal, so it is often impossible to tell which whale is calling.",
                "quote": "it is often impossible to tell which one is calling",
                "para": "\"a problem\" = \"impossible to tell which one is calling\"; \"older method\" = hydrophones used \"since the middle of the twentieth century\", later replaced by tags",
                "trap": "Paragraph A also describes a limitation, but it is a limit of the whales' own bodies, not of a recording method.",
                "tip": "Words such as \"But\" and \"instead\" often mark a problem with one method and the move to another."
              }
            ]
          }
        },
        {
          "instruction": "Look at the following statements and the list of animals below. Match each statement with the correct animal, A–F.",
          "group": {
            "kind": "match",
            "prompt": "Animals",
            "options": [
              { "key": "A", "text": "humpback whales" },
              { "key": "B", "text": "blue whales" },
              { "key": "C", "text": "North Atlantic right whales" },
              { "key": "D", "text": "bottlenose dolphins" },
              { "key": "E", "text": "killer whales" },
              { "key": "F", "text": "sperm whales" }
            ],
            "items": [
              {
                "n": 19,
                "text": "Their songs have become deeper over several decades.",
                "answer": "B",
                "why": "Blue whale songs have become steadily lower in pitch since the 1960s in every population studied.",
                "quote": "blue whale songs have become steadily lower in pitch since the 1960s",
                "para": "\"deeper\" = \"lower in pitch\"; \"over several decades\" = \"since the 1960s\"",
                "trap": "Humpbacks are also famous for songs, but the passage describes a change in pitch only for blue whales.",
                "tip": "\"Deep\", \"low\" and \"low-pitched\" describe the same quality of sound; expect such synonyms in matching tasks."
              },
              {
                "n": 20,
                "text": "Their calves use very quiet calls to keep in contact with their mothers.",
                "answer": "A",
                "why": "Humpback calves and their mothers communicate mainly with soft grunts and squeaks that can be heard only over a short distance.",
                "quote": "communicate mainly with soft grunts and squeaks",
                "para": "\"very quiet calls\" = \"soft grunts and squeaks, so quiet\"; \"keep in contact\" = \"help the two animals to stay together\"",
                "trap": "Killer whales are in the same paragraph, but they are the possible danger, not the animals making the quiet calls.",
                "tip": "When two animals appear in one paragraph, ask which one does the action in the statement."
              },
              {
                "n": 21,
                "text": "One of their calls can be identified by computers without human help.",
                "answer": "C",
                "why": "The right whale's upcall is so recognisable that computers can pick it out automatically.",
                "quote": "it can be picked out automatically by computers",
                "para": "\"identified by computers without human help\" = \"picked out automatically by computers\"",
                "trap": "Paragraph B mentions recording tags, which are machines too, but they record sounds rather than recognise a call.",
                "tip": "\"Automatically\" is often paraphrased as \"without human help\" or \"by itself\"; learn these pairs."
              },
              {
                "n": 22,
                "text": "They may recognise the sound of a companion after a long separation.",
                "answer": "D",
                "why": "Captive dolphins responded strongly to recordings of former companions they had not lived with for twenty years.",
                "quote": "responded strongly to recordings of former companions they had not lived with for twenty years",
                "para": "\"a long separation\" = \"had not lived with for twenty years\"; \"recognise\" = \"responded strongly\" and \"remembered\"",
                "trap": "Sperm whales are also toothed whales and are named in paragraph A, but nothing is said about their memory for sounds.",
                "tip": "A number such as \"twenty years\" in the passage is often turned into a general phrase like \"a long time\"."
              },
              {
                "n": 23,
                "text": "They are known to attack the young of another species.",
                "answer": "E",
                "why": "Killer whales are known to hunt young humpbacks, which may be why humpback mothers and calves call quietly.",
                "quote": "killer whales, which are known to hunt young humpbacks",
                "para": "\"attack the young of another species\" = \"hunt young humpbacks\"",
                "trap": "Adult male humpbacks may separate a calf from its mother, but they belong to the same species and are not said to attack.",
                "tip": "Watch small words like \"another\": they can rule out an option that otherwise looks right."
              }
            ]
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "How baleen whales make sounds",
            "lines": [
              "Unlike toothed whales, baleen whales make their sounds in the larynx. Air is forced past a large {24} of fat, which makes it vibrate. The air does not escape into the water but gathers in a {25} in the throat. It is then pushed back into the {26}, so the whale can use the same air many times."
            ],
            "answers": {
              "24": {
                "a": [
                  "cushion"
                ],
                "why": "Researchers found that air is pushed past a large cushion of fat inside the larynx, making it vibrate.",
                "quote": "air is pushed past a large cushion of fat inside the larynx",
                "para": "\"forced past a large ___ of fat\" = \"pushed past a large cushion of fat\"",
                "trap": "\"Larynx\" is in the same sentence, but the summary already names it; the gap needs the part made of fat.",
                "tip": "Copy the pattern around the gap (\"a large ___ of fat\") and find the same pattern in the passage."
              },
              "25": {
                "a": [
                  "sac"
                ],
                "why": "Instead of escaping into the sea, the air collects in a sac in the throat.",
                "quote": "the air collects in a sac in the throat",
                "para": "\"gathers in a ___ in the throat\" = \"collects in a sac in the throat\"",
                "trap": "\"Throat\" comes straight after the gap and is already given, so it cannot be the answer.",
                "tip": "Short, unusual nouns are easy to miss; check that your spelling matches the passage exactly."
              },
              "26": {
                "a": [
                  "lungs"
                ],
                "why": "After collecting in the sac, the air is pushed back into the lungs so that it can be used again.",
                "quote": "is then pushed back into the lungs",
                "para": "\"pushed back into the ___\" = \"pushed back into the lungs\"; \"use the same air many times\" = \"used again and again\"",
                "trap": "\"Sea\" is mentioned in the same sentence, but the air does not go there. Keep the plural -s of \"lungs\".",
                "tip": "Summaries follow the order of the passage, so the last gap is usually near the end of the same section."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Should People Be Paid to Recycle?",
      "subtitle": "A writer asks whether cash rewards are the best way to keep waste out of landfill.",
      "paragraphs": [
        {
          "label": "A",
          "text": "In many countries, recycling is presented as a civic duty: something good citizens do because it is right, not because they are rewarded for it. Yet recycling rates in much of the world have stalled. In England, for example, the share of household waste sent for recycling has stayed at roughly 45 per cent for about a decade, well below the targets set by government. Faced with such figures, a growing number of policymakers have begun to ask whether people should simply be paid to recycle. The proposal has an obvious appeal, but I believe it rests on a misunderstanding of what makes recycling schemes succeed, and of what recycling is actually for."
        },
        {
          "label": "B",
          "text": "Supporters of payment usually point to deposit-return schemes for drinks containers. Under these schemes, a small deposit is added to the price of a bottle or can and refunded when the empty container is brought back, often to a machine in a supermarket. The results can be striking. In Germany, where a deposit of 25 euro cents applies to most single-use plastic bottles and cans, well over 90 per cent of these containers are returned, and similar figures are reported in Norway and several other countries. Places without such schemes typically collect a far smaller share. It is hard to imagine clearer evidence, supporters say, that money changes behaviour."
        },
        {
          "label": "C",
          "text": "I would argue, however, that deposit schemes are not really a case of paying people to recycle at all. The consumer is not given anything new; they are simply getting back money that they paid themselves a few days or weeks earlier. Psychologically, this matters a great deal. People strongly dislike losing money they regard as their own, and a deposit turns every empty bottle into a small loss waiting to be recovered. Just as importantly, the schemes are extremely easy to use, since the return point is usually a shop the customer visits anyway. When I look at the most successful systems, what impresses me is less the size of the refund than how little effort it takes to claim it."
        },
        {
          "label": "D",
          "text": "Schemes that offer genuine rewards for household recycling have a much more mixed record. In some cities, residents have been given points, vouchers or discounts in local shops according to the weight of the recycling they put out. A few such programmes reported encouraging early results, but others attracted few participants or were quietly closed when their costs became clear. Weighing every household's recycling and keeping track of rewards is expensive, and the money spent on administration could often have been used to improve collections instead. There is also the problem of what gets rewarded. A payment linked to weight favours heavy materials such as glass, while doing nothing to encourage people to clean their containers or sort them correctly, so a scheme may increase the quantity collected while reducing its quality."
        },
        {
          "label": "E",
          "text": "A deeper concern is what economists call motivation crowding: the possibility that paying people for something they once did out of a sense of duty can weaken that sense of duty. The best-known illustration comes not from recycling but from a group of nurseries in Israel. When the nurseries introduced a small fine for parents who collected their children late, late arrivals did not fall; they increased, apparently because parents now saw lateness as a service they could pay for rather than as a failure to respect the staff. Whether the same effect occurs with recycling is still debated, and the evidence so far is limited. Nevertheless, I think the risk is real enough to take seriously. If recycling becomes a transaction, people may stop doing it as soon as the payments end."
        },
        {
          "label": "F",
          "text": "Finally, payment risks rewarding the wrong thing. Recycling is certainly better than throwing materials away, but it is the least valuable of the familiar trio 'reduce, reuse, recycle'. Making and then recycling a plastic bottle still uses energy and resources, whereas a bottle that is never bought uses none. There is even some evidence that the availability of recycling encourages waste: in one experiment, people who were given the chance to recycle used noticeably more paper than people who were not. Paying for each item returned could strengthen this effect by making consumption feel harmless, or even profitable."
        },
        {
          "label": "G",
          "text": "None of this means that money has no role. Deposit schemes for drinks containers clearly work, and I would support extending them, since they recover materials that would otherwise litter streets and beaches. For household waste in general, however, I believe the better approach is the reverse of payment: charging households for the rubbish they throw away, while collecting recycling free of charge and making it as convenient as possible. Some regions that use such 'pay-as-you-throw' systems, including parts of Belgium, report recycling rates among the highest in Europe. Above all, governments should remember that the aim is not to recycle as much as possible, but to waste as little as possible, and no amount of payment for recycling will achieve that on its own."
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
                "text": "What does the writer say about recycling in England?",
                "options": [
                  "It has risen steadily over the past ten years.",
                  "It has stayed at about the same level for several years.",
                  "It has reached the targets set by the government.",
                  "It is higher than in most other European countries."
                ],
                "answer": "B",
                "why": "The share of household waste sent for recycling in England has stayed at roughly 45 per cent for about a decade.",
                "quote": "has stayed at roughly 45 per cent for about a decade",
                "para": "\"stayed at about the same level for several years\" = \"stayed at roughly 45 per cent for about a decade\"",
                "trap": "C is the opposite: the rate is \"well below the targets set by government\". A is wrong because the rate has \"stalled\", not risen.",
                "tip": "Words like \"stalled\" and \"stayed at\" mean no change; options about rising or falling are then wrong."
              },
              {
                "n": 28,
                "text": "What impresses the writer most about successful deposit schemes?",
                "options": [
                  "the total amount of money that is refunded each year",
                  "the number of countries that use them",
                  "how easy it is for people to get their money back",
                  "how well supermarkets advertise them"
                ],
                "answer": "C",
                "why": "The writer says that what impresses them is less the size of the refund than how little effort it takes to claim it.",
                "quote": "what impresses me is less the size of the refund than how little effort it takes to claim it",
                "para": "\"how easy it is ... to get their money back\" = \"how little effort it takes to claim it\"",
                "trap": "A uses \"the size of the refund\" from the same sentence, but \"less ... than\" means the writer is impressed by it less.",
                "tip": "In \"less X than Y\", the writer's main point is Y; do not choose the option that matches X."
              },
              {
                "n": 29,
                "text": "What problem with rewards based on weight does the writer mention?",
                "options": [
                  "They may lower the quality of the materials collected.",
                  "They are unpopular with local shops.",
                  "They give smaller rewards for glass than for plastic.",
                  "They encourage people to put rubbish in recycling bins."
                ],
                "answer": "A",
                "why": "A payment linked to weight does nothing to encourage cleaning or sorting, so it may increase quantity but reduce quality.",
                "quote": "may increase the quantity collected while reducing its quality",
                "para": "\"lower the quality\" = \"reducing its quality\"",
                "trap": "C reverses the text: weight-based payments favour heavy materials such as glass. Local shops are mentioned only as places offering discounts.",
                "tip": "If an option uses words from the passage, check whether it reverses the relationship (more/less, favours/punishes)."
              },
              {
                "n": 30,
                "text": "Why does the writer mention the nurseries in Israel?",
                "options": [
                  "to show that fines work better than rewards",
                  "to illustrate how payment can change the way people see an action",
                  "to prove that paying for recycling makes people recycle less",
                  "to compare the behaviour of parents with that of recyclers"
                ],
                "answer": "B",
                "why": "After a fine was introduced, parents saw lateness as a service they could pay for, which illustrates motivation crowding.",
                "quote": "parents now saw lateness as a service they could pay for",
                "para": "\"illustrate\" = \"The best-known illustration\"; \"change the way people see an action\" = parents \"now saw lateness as a service\"",
                "trap": "C goes too far: the writer says the effect on recycling \"is still debated, and the evidence so far is limited\", so nothing is proved.",
                "tip": "For \"Why does the writer mention ...?\", look for the general idea that the example supports, not a stronger claim."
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
                "text": "Deposit-return schemes are a clear example of people being paid to recycle.",
                "answer": "NO",
                "why": "The writer argues that deposit schemes are not really a case of paying people to recycle, because people only get their own money back.",
                "quote": "deposit schemes are not really a case of paying people to recycle at all",
                "para": "\"a clear example of people being paid\" contradicts \"not really a case of paying people\"",
                "trap": "Supporters of payment use deposit schemes as their example, but the writer disagrees with them.",
                "tip": "Separate other people's views (\"supporters say\") from the writer's own (\"I would argue\")."
              },
              {
                "n": 32,
                "text": "The cost of running reward schemes might be better spent on improving collections.",
                "answer": "YES",
                "why": "The writer says the money spent on administration could often have been used to improve collections instead.",
                "quote": "the money spent on administration could often have been used to improve collections instead",
                "para": "\"might be better spent on improving collections\" = \"could often have been used to improve collections instead\"",
                "trap": "The writer does not say every scheme failed (a few had \"encouraging early results\"), but this does not change the point about cost.",
                "tip": "Hedged words like \"might\" in a statement match hedged words like \"could often\" in the passage."
              },
              {
                "n": 33,
                "text": "The study of the nurseries in Israel lasted too short a time to be reliable.",
                "answer": "NOT GIVEN",
                "why": "The writer describes what happened in the nurseries but gives no opinion on how long the study lasted or how reliable it was.",
                "para": "The result of the study is described; its length and reliability are not discussed.",
                "trap": "The writer says evidence about recycling is limited, but that comment is about recycling, not about the nursery study.",
                "tip": "A criticism near the statement's topic may be about something else; check exactly what the writer is judging."
              },
              {
                "n": 34,
                "text": "There is strong evidence that payment weakens people's sense of duty to recycle.",
                "answer": "NO",
                "why": "The writer says it is still debated whether this effect occurs with recycling, and the evidence so far is limited.",
                "quote": "the evidence so far is limited",
                "para": "\"strong evidence\" contradicts \"the evidence so far is limited\"",
                "trap": "The writer thinks the risk is \"real enough to take seriously\", but a risk worth taking seriously is not the same as strong evidence.",
                "tip": "Compare how certain the statement is with how certain the writer is; \"strong evidence\" against \"limited\" is a NO."
              },
              {
                "n": 35,
                "text": "Buying fewer products is better for the environment than recycling them.",
                "answer": "YES",
                "why": "The writer says recycling is the least valuable of \"reduce, reuse, recycle\" and that a bottle never bought uses no resources.",
                "quote": "a bottle that is never bought uses none",
                "para": "\"Buying fewer products\" = \"a bottle that is never bought\"; \"better than recycling\" = recycling is \"the least valuable\"",
                "trap": "The writer also says recycling is \"better than throwing materials away\", but that compares recycling with landfill, not with buying less.",
                "tip": "When a writer ranks options, work out where each option in the statement sits in that ranking."
              },
              {
                "n": 36,
                "text": "Pay-as-you-throw systems are popular with the people who use them.",
                "answer": "NOT GIVEN",
                "why": "The writer reports high recycling rates in places with pay-as-you-throw systems but says nothing about whether residents like them.",
                "para": "Results are given (\"recycling rates among the highest in Europe\"); public opinion is not.",
                "trap": "The writer supports these systems, so you may assume users like them too, but the writer's support is not the users' view.",
                "tip": "Success and popularity are different ideas; a system can work well without anyone saying people like it."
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
              { "key": "A", "text": "give it up once the payments stop." },
              { "key": "B", "text": "make people feel that consuming more does no harm." },
              { "key": "C", "text": "help to keep materials off streets and beaches." },
              { "key": "D", "text": "encourage people to sort materials more carefully." },
              { "key": "E", "text": "work better for household waste than paying people to recycle." },
              { "key": "F", "text": "lower the price of drinks in shops." }
            ],
            "items": [
              {
                "n": 37,
                "text": "The writer warns that if recycling becomes a transaction, people may",
                "answer": "A",
                "why": "The writer says that if recycling becomes a transaction, people may stop doing it as soon as the payments end.",
                "quote": "people may stop doing it as soon as the payments end",
                "para": "\"give it up once the payments stop\" = \"stop doing it as soon as the payments end\"",
                "trap": "D sounds like a positive effect of payment, but the writer never says payment improves sorting; paragraph D says the opposite.",
                "tip": "Find the stem's key phrase (\"becomes a transaction\") in the passage, then read the rest of that sentence."
              },
              {
                "n": 38,
                "text": "According to the writer, paying for each item returned could",
                "answer": "B",
                "why": "Paying for each item returned could make consumption feel harmless, or even profitable, and so encourage waste.",
                "quote": "making consumption feel harmless, or even profitable",
                "para": "\"make people feel that consuming more does no harm\" = \"making consumption feel harmless\"",
                "trap": "F connects payment with prices in shops, but the passage never says that deposits or payments change the price of drinks.",
                "tip": "Endings often paraphrase an adjective with a clause, as \"harmless\" becomes \"does no harm\"."
              },
              {
                "n": 39,
                "text": "The writer believes that extending deposit schemes for drinks containers would",
                "answer": "C",
                "why": "The writer supports extending deposit schemes because they recover materials that would otherwise litter streets and beaches.",
                "quote": "they recover materials that would otherwise litter streets and beaches",
                "para": "\"keep materials off streets and beaches\" = \"recover materials that would otherwise litter streets and beaches\"",
                "trap": "E is also in paragraph G, but it describes charging for rubbish, the writer's approach for household waste, not deposit schemes.",
                "tip": "When two ideas share one paragraph, link each sentence ending to the scheme or person it really describes."
              },
              {
                "n": 40,
                "text": "In the writer's opinion, charging households for their rubbish while collecting recycling free would",
                "answer": "E",
                "why": "The writer believes that charging for rubbish, with free recycling collections, is the better approach for household waste than payment.",
                "quote": "I believe the better approach is the reverse of payment",
                "para": "\"work better for household waste than paying people to recycle\" = \"For household waste in general ... the better approach is the reverse of payment\"",
                "trap": "C is about deposit schemes for drinks containers, which come earlier in the same paragraph, not about charging households.",
                "tip": "\"In the writer's opinion\" points to phrases like \"I believe\"; the answer is the view stated there."
              }
            ]
          }
        }
      ]
    }
  ]
};
