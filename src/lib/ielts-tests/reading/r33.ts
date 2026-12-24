import type { ReadingTest } from "../types";

/** Academic Reading Test 33. Original passages written for Aenglish. */
export const R33: ReadingTest = {
  "id": "reading-33",
  "skill": "reading",
  "title": "Academic Reading Test 33",
  "topics": [
    "The accidental sticky note",
    "How crows solve problems",
    "Should every child learn to code?"
  ],
  "level": "Band 6–7",
  "passages": [
    {
      "title": "The Note That Nobody Planned",
      "subtitle": "How a weak glue became one of the world's best-known office products.",
      "paragraphs": [
        {
          "label": "A",
          "text": "Few office products are as familiar as the small square of yellow paper that sticks to almost anything and peels off without leaving a mark. Billions are sold every year, and they appear on computer screens, fridges and textbooks all over the world. Students use them to organise their revision, designers arrange them on walls to plan projects, and families leave them on doors as reminders. Yet the sticky note was never planned. It grew out of a failed experiment, a church choir and several years of patient argument inside a large American company."
        },
        {
          "label": "B",
          "text": "The story begins in 1968 at 3M, a manufacturing company in Minnesota best known at the time for sandpaper and adhesive tape. A chemist called Spencer Silver was trying to develop a very strong glue for use in building aircraft. Instead, he produced something quite different: an adhesive made of tiny round particles that stuck to surfaces only lightly. Because only the tops of the particles touched a surface, the glue held things in place but allowed them to be pulled away easily, and it could be used again and again. At the time, however, the company's researchers were expected to produce adhesives that were stronger than anything already on the market, so Silver's result seemed to be of little value."
        },
        {
          "label": "C",
          "text": "Silver was convinced that his weak glue must be useful for something, but he could not say exactly what. For several years he gave talks about it to colleagues across the company, and he became known as \"Mr Persistent\". His best idea was a notice board coated with the adhesive, to which pieces of paper could be attached without pins. A small number of these boards were made, but they did not sell well, and many people at 3M regarded the glue as an interesting failure."
        },
        {
          "label": "D",
          "text": "The solution came from another 3M scientist, Art Fry, who sang in his church choir. Fry used small pieces of paper to mark the songs in his hymn book, but they kept falling out whenever he opened it. Ordinary bookmarks were no better, since they also slipped out as soon as the pages were turned quickly. In 1974 he remembered one of Silver's talks and realised that the problem was the wrong way round: instead of putting the glue on a board, it should be put on the paper itself. He coated a few bookmarks with the adhesive and found that they stayed in place without damaging the pages. Soon he was using them to write notes to colleagues, attaching questions to reports and receiving answers on the same piece of paper."
        },
        {
          "label": "E",
          "text": "Turning this idea into a product took several more years. The glue had to be applied to just one strip along the back of each note, and Fry had to design and build machines in his own basement to test the process. When 3M first sold the notes in four American cities in 1977, under the name \"Press 'n Peel\", the results were disappointing. Office workers did not understand why they needed them, and few were willing to pay for a product they had never seen. The following year, the company tried a different approach in the city of Boise, Idaho, where it gave away free samples to offices. Once people had tried the notes, the great majority said they would buy them, and in 1980 the product was launched across the United States under a new name. Within a few years, the notes had become one of the company's most successful office products, and they were soon being sold in many other countries."
        },
        {
          "label": "F",
          "text": "Even the famous colour was something of an accident. The laboratory next to Fry's team happened to have a supply of yellow scrap paper, and the first notes were made from it. The colour proved popular, partly because it stood out against white documents, and it remains the best-known shade today, although the notes are now sold in dozens of colours, shapes and sizes. Some companies have since developed digital versions for computer and phone screens, but paper notes continue to sell in very large numbers."
        },
        {
          "label": "G",
          "text": "The sticky note is often used as an example of how new products can come from unexpected places. Silver's glue was not a mistake in the usual sense: it worked perfectly, but for a purpose nobody had yet imagined. What made the product possible was the combination of a scientist who would not give up on his discovery, a colleague who saw a use for it in everyday life, and a company that allowed its staff time to follow their own ideas. Many businesses now try to copy this kind of environment, in the hope that their next success will also arrive by chance."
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
                "text": "an earlier attempt to find a use for the adhesive",
                "answer": "C",
                "why": "Silver's best idea was a notice board coated with the glue, but it did not sell well.",
                "quote": "His best idea was a notice board coated with the adhesive",
                "para": "\"an earlier attempt to find a use\" = \"His best idea was a notice board\"",
                "trap": "Paragraph E also describes poor sales, but of the notes themselves, not an earlier use.",
                "tip": "When two paragraphs mention failure, check WHAT failed in each."
              },
              {
                "n": 2,
                "text": "the reason why the first notes were a particular colour",
                "answer": "F",
                "why": "The lab next door had yellow scrap paper, so the first notes were yellow.",
                "quote": "The laboratory next to Fry's team happened to have a supply of yellow scrap paper",
                "para": "\"a particular colour\" = \"the famous colour\"",
                "trap": "Paragraph A mentions yellow paper, but gives no reason for the colour.",
                "tip": "A word like \"yellow\" can appear in several paragraphs; look for the one that explains WHY."
              },
              {
                "n": 3,
                "text": "a personal problem that led to a new idea",
                "answer": "D",
                "why": "Fry's bookmarks kept falling out of his hymn book, which gave him the idea.",
                "quote": "they kept falling out whenever he opened it",
                "para": "\"a personal problem\" = his bookmarks \"kept falling out\"",
                "trap": "Paragraph C describes Silver's problem finding a use, but that was a work problem.",
                "tip": "\"Personal\" suggests something from the person's own life, not their job."
              },
              {
                "n": 4,
                "text": "an explanation of why the glue could be removed easily",
                "answer": "B",
                "why": "Only the tops of the tiny particles touched the surface, so things could be pulled away easily.",
                "quote": "Because only the tops of the particles touched a surface",
                "para": "\"removed easily\" = \"pulled away easily\"",
                "trap": "Paragraph D says the notes didn't damage pages, but doesn't explain why.",
                "tip": "\"Explanation\" questions need a cause, often after \"because\"."
              },
              {
                "n": 5,
                "text": "a marketing method that persuaded people to buy the product",
                "answer": "E",
                "why": "In Boise the company gave away free samples, and most people who tried them said they would buy them.",
                "quote": "where it gave away free samples to offices",
                "para": "\"persuaded people to buy\" = \"the great majority said they would buy them\"",
                "trap": "The first launch in four cities is also in E, but it was disappointing.",
                "tip": "Look for a result word (\"Once people had tried\") after the method."
              },
              {
                "n": 6,
                "text": "a summary of the conditions that made the invention possible",
                "answer": "G",
                "why": "The writer says the product came from a persistent scientist, a colleague who saw a use, and a company that gave staff time.",
                "quote": "What made the product possible was the combination of",
                "para": "\"conditions that made the invention possible\" = \"What made the product possible\"",
                "trap": "Paragraph C describes Silver's persistence, but G brings all the conditions together.",
                "tip": "Final paragraphs often summarise; a question with \"summary\" or \"conditions\" may point there."
              },
              {
                "n": 7,
                "text": "a reference to electronic versions of the product",
                "answer": "F",
                "why": "Some companies have developed digital versions for computer and phone screens.",
                "quote": "Some companies have since developed digital versions for computer and phone screens",
                "para": "\"electronic versions\" = \"digital versions\"",
                "trap": "Paragraph A mentions computer screens, but as places where paper notes are stuck.",
                "tip": "The same letter can be used twice; F also answers Q2."
              }
            ]
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "The development of the sticky note",
            "lines": [
              "In 1968 Spencer Silver was trying to create a strong glue for building {8}. Instead, he produced an adhesive made of tiny {9}, which held objects only lightly. Several years later, Art Fry realised that the glue could be used on bookmarks for his hymn {10}. To test how the glue could be applied, Fry built {11} in his basement. When the notes were first sold in 1977, the results were {12}, but the next year 3M handed out free {13} to offices in Boise, and the product became a success."
            ],
            "answers": {
              "8": {
                "a": [
                  "aircraft"
                ],
                "why": "Silver was trying to develop a very strong glue for use in building aircraft.",
                "quote": "for use in building aircraft",
                "para": "\"for building\" = \"for use in building\"",
                "trap": "\"Sandpaper\" and \"tape\" were 3M's existing products.",
                "tip": "Read the whole sentence around the gap; the answer must fit after \"building\"."
              },
              "9": {
                "a": [
                  "particles"
                ],
                "why": "The adhesive was made of tiny round particles that stuck only lightly.",
                "quote": "an adhesive made of tiny round particles",
                "para": "\"made of tiny\" is in the passage",
                "trap": "\"Surfaces\" is what the glue stuck to, not what it was made of.",
                "tip": "Words printed in the summary (made of tiny) lead you straight to the answer."
              },
              "10": {
                "a": [
                  "book"
                ],
                "why": "Fry used paper to mark songs in his hymn book.",
                "quote": "to mark the songs in his hymn book",
                "para": "\"hymn\" is printed before the gap",
                "trap": "\"Choir\" is where Fry sang, but it doesn't follow \"hymn\".",
                "tip": "Two-word phrases are often split: one word printed, one word to find."
              },
              "11": {
                "a": [
                  "machines"
                ],
                "why": "Fry designed and built machines in his own basement to test the process.",
                "quote": "Fry had to design and build machines in his own basement to test the process",
                "para": "\"built ... in his basement\" = \"build machines in his own basement\"",
                "trap": "\"Notes\" were the product, not what he built.",
                "tip": "Check that the answer is a plural noun if the summary has no \"a\" before the gap."
              },
              "12": {
                "a": [
                  "disappointing"
                ],
                "why": "When 3M first sold the notes in four cities in 1977, the results were disappointing.",
                "quote": "the results were disappointing",
                "para": "\"the results were\" is the same in the passage",
                "trap": "\"Press 'n Peel\" is the name used then, not a description of the results.",
                "tip": "Copy adjectives exactly; spelling counts."
              },
              "13": {
                "a": [
                  "samples"
                ],
                "why": "In Boise, 3M gave away free samples to offices.",
                "quote": "where it gave away free samples to offices",
                "para": "\"handed out\" = \"gave away\"",
                "trap": "\"Offices\" is printed after the gap; the gap needs what was given.",
                "tip": "Synonyms for verbs (hand out / give away) often surround the answer."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Clever Crows",
      "subtitle": "Research on crows has changed what scientists believe birds can do.",
      "paragraphs": [
        {
          "label": "A",
          "text": "For a long time, scientists believed that complex problem-solving was limited to humans and perhaps a few of our closest relatives, such as chimpanzees. Birds, with their small heads, were thought to act mainly by instinct. Over the past thirty years, however, research on crows and their relatives, a family of birds known as corvids, has forced scientists to change their view. In a number of tests, these birds have performed as well as great apes, and in some cases better. The discoveries have also encouraged researchers to look again at the abilities of other animals once dismissed as unintelligent."
        },
        {
          "label": "B",
          "text": "Much of this research has focused on the New Caledonian crow, which lives on a group of islands in the South Pacific. In the wild, these crows make and use tools to reach insects hidden in holes in dead wood. The larvae they find in this way are an important part of their diet, providing large amounts of fat and protein. Some strip leaves and small branches from twigs to leave a hook at one end; others cut strips from the tough, saw-edged leaves of the pandanus tree. Researchers have found that the shapes of these leaf tools differ from one area of the islands to another, and some scientists believe that young crows learn these local designs by watching older birds, a simple form of culture."
        },
        {
          "label": "C",
          "text": "A famous experiment at the University of Oxford in 2002 showed how flexible this ability can be. A female crow named Betty was given a choice between a straight piece of wire and a hooked one in order to lift a small bucket of food from a tube. When another bird flew off with the hooked wire, Betty took the straight piece, bent it into a hook against the side of the tube and used it to pull up the bucket. She had never been trained to do this, and she repeated the behaviour in later tests. For many researchers, this suggested that the crow understood what the tool needed to do, rather than simply repeating a habit."
        },
        {
          "label": "D",
          "text": "Other experiments have been inspired by one of Aesop's ancient fables, in which a thirsty crow drops stones into a jug until the water rises high enough to drink. In tests carried out with several corvid species, birds were shown a tube of water with a piece of food floating out of reach. Many of them dropped stones into the tube to raise the water level, and they quickly learned to choose heavy objects that sank rather than light ones that floated. They also preferred tubes filled with water to tubes filled with sand. However, the birds did less well on some harder versions of the task, which suggests that their understanding of how water behaves has limits."
        },
        {
          "label": "E",
          "text": "Crows also seem able to plan several steps ahead. In one well-known test, a New Caledonian crow had to complete eight stages in the correct order to reach a piece of meat, using a short stick to get a longer one, collecting stones and dropping them to release other objects. The bird solved the whole puzzle in a few minutes, although it had practised each stage separately beforehand. Using one tool to obtain another, known as metatool use, is rare in the animal world, and it was once thought to require a level of planning found only in primates."
        },
        {
          "label": "F",
          "text": "Corvids are also remarkable for their social intelligence. In a study in the American city of Seattle, researchers wearing a particular rubber mask caught and released a small number of wild crows. For years afterwards, crows in the area called out loudly and gathered to scold anyone wearing that mask, even birds that had never been caught themselves. This suggests that crows can recognise individual human faces, remember them for a long time and pass information about dangerous people to other members of their group. The birds seemed to learn which faces to avoid partly from the reactions of other crows nearby."
        },
        {
          "label": "G",
          "text": "How can a bird with a brain the size of a walnut achieve all this? Part of the answer is that size is not everything. Studies have shown that the brains of corvids and parrots contain a very large number of nerve cells packed closely together, especially in the areas linked to complex thinking. Because these cells are so small and so densely arranged, a bird's brain can hold as many of them as the much larger brains of some mammals. In relation to body size, a crow's brain is about as large as that of a chimpanzee. Scientists still debate how far the birds truly understand cause and effect, but few now doubt that the old view of birds as simple creatures was badly mistaken."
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
                "text": "A change in scientific opinion"
              },
              {
                "key": "ii",
                "text": "Tools that differ from place to place"
              },
              {
                "key": "iii",
                "text": "Solving a new problem without training"
              },
              {
                "key": "iv",
                "text": "An ancient story put to the test"
              },
              {
                "key": "v",
                "text": "Planning a series of actions"
              },
              {
                "key": "vi",
                "text": "Remembering and warning about people"
              },
              {
                "key": "vii",
                "text": "Why a small brain can do so much"
              },
              {
                "key": "viii",
                "text": "How crows build their nests"
              },
              {
                "key": "ix",
                "text": "Birds that copy human speech"
              }
            ],
            "items": [
              {
                "n": 14,
                "text": "Paragraph A",
                "answer": "i",
                "why": "Scientists once thought birds acted mainly by instinct, but research on corvids has forced them to change their view.",
                "quote": "has forced scientists to change their view",
                "para": "\"A change in scientific opinion\" = \"forced scientists to change their view\"",
                "trap": "Great apes are mentioned only as a comparison.",
                "tip": "Introductions often describe an old belief and a new one; the heading is about the change."
              },
              {
                "n": 15,
                "text": "Paragraph B",
                "answer": "ii",
                "why": "The shapes of leaf tools differ from one area of the islands to another.",
                "quote": "the shapes of these leaf tools differ from one area of the islands to another",
                "para": "\"differ from place to place\" = \"differ from one area ... to another\"",
                "trap": "Leaves and twigs are not about nests (viii).",
                "tip": "Read past the first sentence: the key idea may come later in the paragraph."
              },
              {
                "n": 16,
                "text": "Paragraph C",
                "answer": "iii",
                "why": "Betty bent a straight wire into a hook without ever having been trained to do so.",
                "quote": "She had never been trained to do this",
                "para": "\"without training\" = \"never been trained\"",
                "trap": "Paragraph E also has a crow solving a problem, but that crow had practised beforehand.",
                "tip": "Compare similar paragraphs: here the difference is training."
              },
              {
                "n": 17,
                "text": "Paragraph D",
                "answer": "iv",
                "why": "The experiments were based on Aesop's ancient fable of a crow dropping stones into a jug.",
                "quote": "Other experiments have been inspired by one of Aesop's ancient fables",
                "para": "\"An ancient story\" = \"one of Aesop's ancient fables\"",
                "trap": "The birds did less well on harder tasks, but that detail is not the main idea.",
                "tip": "\"Fable\" means a traditional story, often with animals."
              },
              {
                "n": 18,
                "text": "Paragraph E",
                "answer": "v",
                "why": "A crow completed eight stages in the correct order, showing it could plan several steps ahead.",
                "quote": "Crows also seem able to plan several steps ahead.",
                "para": "\"Planning a series of actions\" = \"plan several steps ahead\" and \"eight stages in the correct order\"",
                "trap": "Training is mentioned, which may suggest iii, but this crow HAD practised.",
                "tip": "The topic sentence (first line) often matches the heading directly."
              },
              {
                "n": 19,
                "text": "Paragraph F",
                "answer": "vi",
                "why": "Crows recognised and scolded people wearing the mask, and passed this information to others.",
                "quote": "pass information about dangerous people to other members of their group",
                "para": "\"Remembering and warning about people\" = \"remember them for a long time and pass information about dangerous people\"",
                "trap": "Crows \"called out\", but this is not copying human speech (ix).",
                "tip": "A heading can join two ideas from the paragraph (remember + warn)."
              },
              {
                "n": 20,
                "text": "Paragraph G",
                "answer": "vii",
                "why": "The paragraph explains that corvid brains are small but packed with nerve cells.",
                "quote": "How can a bird with a brain the size of a walnut achieve all this?",
                "para": "\"Why a small brain can do so much\" = the question at the start of G and its answer",
                "trap": "The chimpanzee comparison is a detail inside the explanation.",
                "tip": "A question at the start of a paragraph tells you what the paragraph will explain."
              }
            ]
          }
        },
        {
          "instruction": "Answer the questions below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "NO MORE THAN TWO WORDS",
            "lines": [
              "In what do New Caledonian crows find the holes where insects hide? {21}",
              "From the leaves of which tree do some crows cut strips for tools? {22} tree",
              "What may young crows learn the local tool designs by doing? {23}",
              "In the tests based on Aesop's fable, what kind of objects did the birds learn to choose? {24} objects",
              "What is using one tool to obtain another called? {25}",
              "What did the researchers in Seattle wear when they caught crows? {26}"
            ],
            "answers": {
              "21": {
                "a": [
                  "dead wood"
                ],
                "why": "Crows reach insects hidden in holes in dead wood.",
                "quote": "to reach insects hidden in holes in dead wood",
                "para": "\"the holes where insects hide\" = \"insects hidden in holes in\"",
                "trap": "\"Twigs\" are what the tools are made from.",
                "tip": "Two-word answers are allowed here; \"dead wood\" is two words."
              },
              "22": {
                "a": [
                  "pandanus"
                ],
                "why": "Some crows cut strips from the leaves of the pandanus tree.",
                "quote": "the tough, saw-edged leaves of the pandanus tree",
                "para": "\"cut strips\" is copied; \"tree\" is printed after the answer box",
                "trap": "\"Saw-edged\" describes the leaves, not the tree.",
                "tip": "Unusual names in the passage are often answers; copy the spelling carefully."
              },
              "23": {
                "a": [
                  "watching"
                ],
                "why": "Young crows may learn local designs by watching older birds.",
                "quote": "young crows learn these local designs by watching older birds",
                "para": "\"learn the local tool designs by doing\" = \"learn these local designs by watching\"",
                "trap": "\"Culture\" is the scientists' name for this, not the action.",
                "tip": "\"By doing\" in the question asks for an -ing verb."
              },
              "24": {
                "a": [
                  "heavy"
                ],
                "why": "Birds learned to choose heavy objects that sank rather than light ones.",
                "quote": "they quickly learned to choose heavy objects that sank",
                "para": "\"learn to choose\" = \"learned to choose\"; \"objects\" is printed after the answer box",
                "trap": "\"Light\" objects floated, so they were not chosen.",
                "tip": "When the text gives opposites (heavy, light), check which one the question is about."
              },
              "25": {
                "a": [
                  "metatool use"
                ],
                "why": "Using one tool to obtain another is known as metatool use.",
                "quote": "known as metatool use",
                "para": "\"called\" = \"known as\"; \"using one tool to obtain another\" is copied",
                "trap": "\"Primates\" are mentioned in the same paragraph, but they are animals, not an ability.",
                "tip": "\"Known as\" or \"called\" introduces a technical term that is often an answer."
              },
              "26": {
                "a": [
                  "rubber mask",
                  "mask"
                ],
                "why": "Researchers wore a particular rubber mask, and crows later scolded anyone wearing it.",
                "quote": "researchers wearing a particular rubber mask",
                "para": "\"wear when they caught crows\" = \"wearing a particular rubber mask caught ... wild crows\"",
                "trap": "\"Faces\" are what crows recognise generally, but the question asks what the researchers wore.",
                "tip": "If both one and two words make sense, either answer is accepted within the limit."
              }
            }
          }
        }
      ]
    },
    {
      "title": "Should Every Child Learn to Code?",
      "subtitle": "Many countries now teach programming in school. One writer asks whether this is the right choice.",
      "paragraphs": [
        {
          "text": "In the last fifteen years, many countries have added computer programming to their school curriculum, in some cases for children as young as five. England made coding part of the national curriculum for all primary and secondary pupils in 2014, and governments in Asia, Europe and the Americas have announced similar plans. Coding clubs, online courses and competitions for young programmers have also multiplied. The arguments in favour sound convincing: computers shape almost every part of modern life, and the jobs of the future, we are told, will belong to those who can control them. Yet I am not persuaded that every child needs to learn to write code, and I believe the question deserves more careful thought than it usually receives."
        },
        {
          "text": "The most common argument is economic. Employers in many countries report a shortage of software developers, and salaries in the technology industry are high. Politicians are understandably keen to see their countries compete in an industry that has created some of the largest companies in the world. It seems sensible, therefore, to prepare as many young people as possible for these jobs. The difficulty is that the technology itself changes very quickly. A programming language taught to a ten-year-old today may be little used by the time that child enters work. Moreover, recent advances in artificial intelligence mean that computers can already write simple programs themselves, and it is far from clear how many routine coding jobs will exist in twenty years. Basing a curriculum on predictions about the job market is always risky, and in this case it may be especially so."
        },
        {
          "text": "A second argument is that coding teaches a valuable way of thinking. Breaking a large problem into smaller steps, testing a solution and correcting mistakes are skills that are useful well beyond computing. Supporters often use the term \"computational thinking\" for this group of abilities. I have no doubt that these skills matter. But there is limited evidence that learning to code is the best way to develop them, or that skills learned in a programming lesson transfer easily to other subjects. Mathematics, science and even music already ask students to reason step by step, and they have been doing so for a very long time. Claims that one subject trains the mind in general have been made before, for example about Latin, and they have rarely stood up well to careful testing."
        },
        {
          "text": "There is also the practical question of who will teach the subject. In many schools, coding is taught by teachers who have received only a few days of training. Surveys in several countries have found that a large proportion of these teachers lack confidence in the subject, and some admit that their students know more than they do. Good computing teachers are hard to recruit, because people with these skills can usually earn much more in industry. A subject taught badly may do more harm than good, leaving students with the impression that programming is confusing and dull. Schools also need suitable computers and software, which many cannot afford to replace as often as the subject requires."
        },
        {
          "text": "None of this means that computing should disappear from schools. On the contrary, I believe every young person should understand how digital technology works and how it affects their lives. They should know how search engines decide what to show them, how their personal data is collected and used, and how to judge whether information they find online can be trusted. These forms of digital understanding are arguably more important for most citizens than the ability to write a program, yet they often receive less time in the timetable. Such knowledge is also needed by people who will never work in technology at all, which is to say most of the population."
        },
        {
          "text": "My suggestion, then, is a different balance. All students should learn the basic ideas of computing, including what an algorithm is, through short, practical projects in the early years of secondary school. After that, programming should be offered as a serious option for those who enjoy it and show ability, taught by well-trained specialists with proper equipment. This would allow the most interested students to go much further than they can at present, while freeing time for others to study subjects that suit their own talents."
        },
        {
          "text": "Education systems have a long history of adding new subjects whenever a new technology appears. Typing, for example, was once taught widely in schools, but few people now see it as a separate subject. Coding may prove to be different, and it may become as basic as reading and writing. But we should be honest about how little we know, and design a curriculum that prepares young people to understand technology, rather than one that simply trains them to use the tools of today."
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
                "text": "The arguments for teaching coding seem persuasive at first.",
                "answer": "YES",
                "why": "The writer says the arguments in favour sound convincing, before raising doubts.",
                "quote": "The arguments in favour sound convincing",
                "para": "\"seem persuasive\" = \"sound convincing\"",
                "trap": "The writer later disagrees, but still admits the arguments sound good.",
                "tip": "\"Sound\" or \"seem\" shows a first impression, which the writer can accept."
              },
              {
                "n": 28,
                "text": "Every child should learn to write computer code.",
                "answer": "NO",
                "why": "The writer is not persuaded that every child needs to learn to write code.",
                "quote": "I am not persuaded that every child needs to learn to write code",
                "para": "\"should learn\" contradicts \"not persuaded that every child needs to\"",
                "trap": "Many governments believe this, but the question asks about the writer.",
                "tip": "\"I am not persuaded\" is a polite way of saying the writer disagrees."
              },
              {
                "n": 29,
                "text": "A programming language learned at school may be out of date by the time students start work.",
                "answer": "YES",
                "why": "The writer says a language taught now may be little used when the child enters work.",
                "quote": "may be little used by the time that child enters work",
                "para": "\"out of date\" = \"little used\"",
                "trap": "The sentence is about the job market, but it supports the statement directly.",
                "tip": "\"By the time\" in both texts confirms you have the right sentence."
              },
              {
                "n": 30,
                "text": "Artificial intelligence will soon replace all software developers.",
                "answer": "NOT GIVEN",
                "why": "The writer says it is unclear how many routine coding jobs will remain, but makes no claim about all developers.",
                "para": "Only uncertainty about routine coding jobs is expressed.",
                "trap": "AI writing simple programs might suggest YES, but \"all\" developers is never claimed.",
                "tip": "Strong words like \"all\" and \"soon\" need equally strong support in the text."
              },
              {
                "n": 31,
                "text": "The skills known as computational thinking are valuable.",
                "answer": "YES",
                "why": "The writer has no doubt that these skills matter.",
                "quote": "I have no doubt that these skills matter.",
                "para": "\"valuable\" = \"matter\"",
                "trap": "The writer doubts coding is the best way to learn them, but not their value.",
                "tip": "Separate the writer's view of a skill from their view of how to teach it."
              },
              {
                "n": 32,
                "text": "Computing teachers are paid more than teachers of other subjects.",
                "answer": "NOT GIVEN",
                "why": "The writer compares teacher pay with industry pay, not with other teachers.",
                "para": "Pay in industry is mentioned; pay of other teachers is not.",
                "trap": "\"Earn much more in industry\" sounds like a pay comparison, but with a different group.",
                "tip": "Check who is being compared with whom."
              },
              {
                "n": 33,
                "text": "Knowing how personal data is used is less important than being able to program.",
                "answer": "NO",
                "why": "The writer says such digital understanding is arguably more important than writing a program.",
                "quote": "arguably more important for most citizens than the ability to write a program",
                "para": "\"less important\" contradicts \"more important\"",
                "trap": "\"Arguably\" may sound uncertain, but the writer still takes this view.",
                "tip": "Comparatives are easy to reverse; read \"more\" and \"less\" carefully."
              }
            ]
          }
        },
        {
          "instruction": "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          "group": {
            "kind": "gap",
            "limit": "ONE WORD ONLY",
            "title": "The writer's proposal",
            "lines": [
              "The writer suggests that all students should learn the basic ideas of computing through short, practical {34} in the early years of {35} school. After that, programming should be offered as a serious {36} for students who enjoy it and show {37}, and it should be taught by well-trained {38}. The writer points out that {39} was once widely taught in schools but is no longer a separate subject, and argues that schools should help young people {40} technology rather than simply train them to use today's tools."
            ],
            "answers": {
              "34": {
                "a": [
                  "projects"
                ],
                "why": "All students should learn the basics through short, practical projects.",
                "quote": "through short, practical projects",
                "para": "\"short, practical\" is printed before the gap",
                "trap": "\"Algorithm\" is one of the ideas learned, not how they are learned.",
                "tip": "Adjectives printed before a gap must be followed by the same noun as in the passage."
              },
              "35": {
                "a": [
                  "secondary"
                ],
                "why": "The projects should be in the early years of secondary school.",
                "quote": "in the early years of secondary school",
                "para": "\"early years of\" is the same in the passage",
                "trap": "Primary school is mentioned earlier, about England's curriculum.",
                "tip": "Make sure the answer comes from the paragraph with the writer's proposal."
              },
              "36": {
                "a": [
                  "option"
                ],
                "why": "Programming should be offered as a serious option for those who enjoy it.",
                "quote": "programming should be offered as a serious option",
                "para": "\"offered as a serious\" is the same in the passage",
                "trap": "\"Subject\" fits the grammar, but the passage uses \"option\".",
                "tip": "Use the word from the passage, even if another word would make sense."
              },
              "37": {
                "a": [
                  "ability"
                ],
                "why": "It is for students who enjoy it and show ability.",
                "quote": "for those who enjoy it and show ability",
                "para": "\"students who enjoy it\" = \"those who enjoy it\"",
                "trap": "\"Talents\" comes later and refers to other students.",
                "tip": "After \"show\", the passage gives a noun: ability."
              },
              "38": {
                "a": [
                  "specialists"
                ],
                "why": "It should be taught by well-trained specialists with proper equipment.",
                "quote": "taught by well-trained specialists",
                "para": "\"well-trained\" is printed before the gap",
                "trap": "\"Teachers\" is the general word, but the passage uses \"specialists\" here.",
                "tip": "Check the exact noun after a compound adjective like \"well-trained\"."
              },
              "39": {
                "a": [
                  "typing"
                ],
                "why": "Typing was once taught widely, but is no longer seen as a separate subject.",
                "quote": "Typing, for example, was once taught widely in schools",
                "para": "\"widely taught\" = \"taught widely\"",
                "trap": "\"Reading\" and \"writing\" are basic skills, not subjects that disappeared.",
                "tip": "Examples introduced by \"for example\" often answer summary gaps."
              },
              "40": {
                "a": [
                  "understand"
                ],
                "why": "The curriculum should prepare young people to understand technology, not only use today's tools.",
                "quote": "prepares young people to understand technology",
                "para": "\"rather than simply train them to use\" = \"rather than one that simply trains them to use\"",
                "trap": "\"Use\" is the opposite idea in the same sentence.",
                "tip": "\"Rather than\" separates the answer from the distractor."
              }
            }
          }
        }
      ]
    }
  ]
};
