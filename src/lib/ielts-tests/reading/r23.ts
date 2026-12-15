import type { ReadingTest } from "../types";

/** Academic Reading Test 23. Original passages written for A* English. */
export const R23: ReadingTest = {
  id: "reading-23",
  skill: "reading",
  title: "Academic Reading Test 23",
  topics: ["Keeping endangered languages alive", "How desert plants survive", "Should children start school later?"],
  level: "Band 7–8+",
  passages: [
    {
      title: "Keeping Languages Alive",
      subtitle: "Around half of the world's languages may disappear this century. Communities and linguists are working to save them.",
      paragraphs: [
        { text: "There are roughly seven thousand languages spoken in the world today, but they are very unevenly distributed. Fewer than a hundred languages are spoken by most of the world's population, while thousands are spoken by small communities, sometimes of only a few hundred people. Linguists estimate that around forty per cent of all languages are endangered, meaning that children are no longer learning them as their first language." },
        { text: "Languages rarely disappear because their speakers die out. Far more often, a community gradually shifts to a more widely used language, usually because it offers better access to education, jobs and government services. Parents may decide that their children will have a better future if they speak the national language at home, and within two or three generations the older language may be spoken only by the elderly. Once a language has no fluent speakers left, it is described as extinct, although written records may survive." },
        { text: "Why does this matter? Each language contains knowledge that has been built up over centuries, including detailed names for local plants, animals and landscapes. Researchers working with indigenous communities have found that traditional plant names sometimes reflect medical uses that were unknown to scientists. Languages also differ in the ways they organise ideas such as time, direction and family relationships, and studying this variety helps linguists understand what is possible in human language. For speakers themselves, the loss of a language is often felt as a loss of identity." },
        { text: "Efforts to revive languages have had mixed results. The best-known success is Hebrew, which had not been used as an everyday spoken language for many centuries but became the main language of a modern state in the twentieth century. In New Zealand, the Māori language was spoken by very few children by the 1970s; since then, 'language nests', pre-school centres where young children are surrounded by Māori speakers, have helped to create a new generation of speakers. In Wales, Welsh-medium schools and a Welsh-language television channel have stopped the long decline in the number of speakers." },
        { text: "Technology now offers new tools. Linguists record elderly speakers telling stories and explaining traditional skills, and these recordings are stored in digital archives. Some communities have created mobile phone apps and online dictionaries so that young people can practise their language on the devices they already use. However, experts warn that recordings alone cannot save a language. A language survives only if people use it in daily life, at home, at work and with friends, and this depends above all on decisions made by families and communities." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Most of the world's population speaks one of a small number of languages.", answer: "TRUE", why: "Fewer than a hundred languages are spoken by most of the world's population.", quote: "Fewer than a hundred languages are spoken by most of the world's population" },
              { n: 2, text: "A language is called endangered when it has fewer than a thousand speakers.", answer: "FALSE", why: "Endangered means children are no longer learning it as a first language, not a number of speakers.", quote: "meaning that children are no longer learning them as their first language" },
              { n: 3, text: "Languages usually disappear because the people who speak them die.", answer: "FALSE", why: "Languages rarely disappear because their speakers die out.", quote: "Languages rarely disappear because their speakers die out." },
              { n: 4, text: "Some traditional plant names point to medical uses.", answer: "TRUE", why: "Plant names sometimes reflect medical uses unknown to scientists.", quote: "sometimes reflect medical uses that were unknown to scientists" },
              { n: 5, text: "Hebrew was revived more quickly than any other language.", answer: "NOT GIVEN", why: "Hebrew is called the best-known success, but speed is not compared." },
              { n: 6, text: "By the 1970s, few Māori children could speak Māori.", answer: "TRUE", why: "It was spoken by very few children by the 1970s.", quote: "was spoken by very few children by the 1970s" },
              { n: 7, text: "Digital recordings are enough to keep a language alive.", answer: "FALSE", why: "Recordings alone cannot save a language.", quote: "recordings alone cannot save a language" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "How languages are lost and saved",
            lines: [
              "_ A community often changes to another language because it gives better access to education, {8} and government services.",
              "_ After two or three {9}, only older people may still speak the original language.",
              "_ A language with no fluent speakers is called {10}.",
              "_ Losing a language can feel like losing one's {11}.",
              "_ In Wales, schools and a {12} channel have helped Welsh.",
              "_ Some communities have made apps and online {13} for young people.",
            ],
            answers: {
              8: { a: ["jobs"], why: "Better access to education, jobs and government services.", quote: "better access to education, jobs and government services" },
              9: { a: ["generations"], why: "Within two or three generations.", quote: "within two or three generations" },
              10: { a: ["extinct"], why: "It is described as extinct.", quote: "it is described as extinct" },
              11: { a: ["identity"], why: "Felt as a loss of identity.", quote: "felt as a loss of identity" },
              12: { a: ["television"], why: "A Welsh-language television channel.", quote: "a Welsh-language television channel" },
              13: { a: ["dictionaries"], why: "Mobile phone apps and online dictionaries.", quote: "mobile phone apps and online dictionaries" },
            },
          },
        },
      ],
    },
    {
      title: "Life Without Water",
      subtitle: "Desert plants have developed remarkable ways of surviving heat and drought.",
      paragraphs: [
        { label: "A", text: "Deserts cover about a third of the Earth's land surface, and they are defined not by heat but by a lack of rain: most receive less than 250 millimetres a year. Some, such as the Gobi in Central Asia, are bitterly cold in winter. For plants, the main challenge in every desert is the same: to collect enough water, to keep it, and to survive long periods when there is none at all." },
        { label: "B", text: "Many desert plants avoid the problem by living only briefly. After rare heavy rain, the seeds of these short-lived plants germinate, grow, flower and produce new seeds within a few weeks, turning areas of bare ground into carpets of colour. The seeds may then lie in the soil for years until the next good rain. Some seeds contain chemicals that stop them from germinating after a light shower, so that they only grow when there is enough water for the plant to complete its life cycle." },
        { label: "C", text: "Plants that live for many years need other strategies. Some have extremely long roots that reach water deep underground: the roots of the mesquite tree have been found more than fifty metres below the surface. Others, such as many cacti, have wide, shallow root systems just below the surface, which can absorb water quickly from even a short rainstorm before it evaporates." },
        { label: "D", text: "Storing water is another solution. Cacti and other succulent plants keep water in thick stems or leaves, which can expand after rain. A large saguaro cactus in the Sonoran Desert can hold over a thousand litres. The folds on the stems of many cacti work rather like the folds of an accordion, allowing the stem to swell without splitting and to shrink again as the water is used." },
        { label: "E", text: "Desert plants also lose as little water as possible. Most plants lose water through tiny holes in their leaves, called stomata, which they must open to take in carbon dioxide. Many cacti have no leaves at all; their spines are actually leaves that have changed shape over time, and photosynthesis takes place in the green stem instead. Many desert plants also open their stomata only at night, when the air is cooler and less water evaporates, and store carbon dioxide until the sun rises." },
        { label: "F", text: "Some plants use their surroundings for protection. Young cacti often grow in the shade of a 'nurse' plant, such as a small tree, which protects them from the strongest sun until they are large enough to survive on their own. Other plants have pale or hairy surfaces that reflect sunlight and keep them cooler." },
        { label: "G", text: "Scientists are studying these adaptations closely because of climate change. As droughts become more frequent in many farming regions, plant breeders hope to develop crops that use water more efficiently. Researchers are investigating whether the night-time method of taking in carbon dioxide used by cacti could one day be transferred to food crops, although this would be a very complex task." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Reaching down or spreading out" },
              { key: "ii", text: "Lessons for agriculture" },
              { key: "iii", text: "What makes a desert" },
              { key: "iv", text: "Keeping a supply inside" },
              { key: "v", text: "Help from neighbours and surfaces" },
              { key: "vi", text: "A short life, waiting for rain" },
              { key: "vii", text: "Reducing what escapes" },
              { key: "viii", text: "Animals that feed on desert plants" },
              { key: "ix", text: "Why deserts are growing" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "iii", why: "Deserts are defined by a lack of rain.", quote: "they are defined not by heat but by a lack of rain" },
              { n: 15, text: "Paragraph B", answer: "vi", why: "Short-lived plants grow after rain; seeds wait for years.", quote: "Many desert plants avoid the problem by living only briefly." },
              { n: 16, text: "Paragraph C", answer: "i", why: "Long deep roots or wide shallow roots.", quote: "wide, shallow root systems just below the surface" },
              { n: 17, text: "Paragraph D", answer: "iv", why: "Storing water in stems or leaves.", quote: "Storing water is another solution." },
              { n: 18, text: "Paragraph E", answer: "vii", why: "Losing as little water as possible.", quote: "Desert plants also lose as little water as possible." },
              { n: 19, text: "Paragraph F", answer: "v", why: "Nurse plants and reflective surfaces.", quote: "Some plants use their surroundings for protection." },
              { n: 20, text: "Paragraph G", answer: "ii", why: "Breeders hope to develop crops that use water efficiently.", quote: "plant breeders hope to develop crops that use water more efficiently" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 21, text: "Why do some seeds contain chemicals that stop germination?", options: ["to protect them from animals", "so they only grow after enough rain", "to help them survive the cold", "so they can grow in shade"], answer: "B", why: "They only grow when there is enough water to complete the life cycle.", quote: "they only grow when there is enough water for the plant to complete its life cycle" },
              { n: 22, text: "What do the folds on a cactus stem allow it to do?", options: ["reflect sunlight", "change size without breaking", "catch rain from the air", "grow spines more quickly"], answer: "B", why: "The stem can swell without splitting and shrink again.", quote: "allowing the stem to swell without splitting" },
              { n: 23, text: "What are cactus spines, according to the passage?", options: ["a kind of root", "a store of water", "changed leaves", "a type of flower"], answer: "C", why: "Spines are leaves that have changed shape over time.", quote: "their spines are actually leaves that have changed shape over time" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ Most deserts receive less than {24} millimetres of rain a year.",
              "_ Mesquite roots have been found over {25} metres underground.",
              "_ Many desert plants open their stomata only {26}.",
            ],
            answers: {
              24: { a: ["250", "two hundred and fifty"], why: "Less than 250 millimetres a year.", quote: "less than 250 millimetres a year" },
              25: { a: ["fifty", "50"], why: "More than fifty metres below the surface.", quote: "more than fifty metres below the surface" },
              26: { a: ["at night"], why: "They open their stomata only at night.", quote: "open their stomata only at night" },
            },
          },
        },
      ],
    },
    {
      title: "Should Children Start School Later?",
      subtitle: "The age at which children begin formal schooling varies widely. Does an early start give them an advantage?",
      paragraphs: [
        { text: "In England, most children start school in the September after their fourth birthday, and they begin learning to read and write almost immediately. In Finland, by contrast, formal schooling does not begin until the age of seven, and the years before are spent in kindergartens that focus on play, outdoor activity and social skills. Yet Finnish teenagers have for many years performed well in international comparisons of reading. This contrast has led many people to ask whether starting school early really helps children at all." },
        { text: "Supporters of an early start argue that it gives children a head start, particularly those from poorer homes, who may have fewer books and less adult conversation at home. School can provide a rich language environment and identify learning difficulties early. There is good evidence that high-quality early education benefits disadvantaged children. However, I believe this argument is often misunderstood: what the research supports is high-quality early education, not an early start to formal lessons in reading, writing and arithmetic." },
        { text: "Studies comparing children who learned to read at five with those who started at seven have found that the early readers did not read better by the age of eleven. The later starters caught up quickly, and in some studies they showed better understanding of what they read. Researchers suggest that the extra years of play and conversation help to build vocabulary and the ability to concentrate, which make learning to read easier when it begins. In my view, these findings deserve far more attention from policy makers than they have received." },
        { text: "There are also concerns about the effect on the youngest children in a class. In countries where all children born in the same year start school together, those born in the summer may be almost a year younger than their classmates. Research has consistently found that these children are more likely to be placed in lower ability groups and to be identified as having special educational needs. It would be wrong, however, to conclude that the problem is simply age: what seems to harm younger children is being judged against older children by the same standards." },
        { text: "None of this means that young children should simply stay at home. The evidence points to the value of good early years settings in which children learn through play, talk with skilled adults and develop independence. The question is not whether four-year-olds should learn, but how. I would argue that countries with an early start should keep the school entry age but make the first years far more play-based, with formal lessons introduced gradually. Changing the age of entry would be costly for families, many of whom depend on school to allow parents to work." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "Why does the writer mention Finland in the first paragraph?", options: ["to show that Finnish schools are better in every way", "to question whether an early start is necessary", "to describe how reading is taught in kindergartens", "to argue that English schools should copy Finland"], answer: "B", why: "The contrast makes people ask whether starting early helps at all.", quote: "whether starting school early really helps children at all" },
              { n: 28, text: "According to the writer, what does research on disadvantaged children support?", options: ["early formal lessons", "high-quality early education", "longer school days", "reading at home"], answer: "B", why: "Research supports high-quality early education, not early formal lessons.", quote: "what the research supports is high-quality early education" },
              { n: 29, text: "What did studies find about children who started reading at seven?", options: ["They never caught up.", "They read as well by eleven.", "They needed extra lessons.", "They preferred to read alone."], answer: "B", why: "Early readers did not read better by eleven; later starters caught up.", quote: "the early readers did not read better by the age of eleven" },
              { n: 30, text: "What does the writer think harms summer-born children?", options: ["their age alone", "being compared with older children", "starting school in September", "too much play"], answer: "B", why: "Being judged against older children by the same standards.", quote: "being judged against older children by the same standards" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Policy makers have paid enough attention to research on late reading.", answer: "NO", why: "The findings deserve far more attention than they have received.", quote: "these findings deserve far more attention from policy makers than they have received" },
              { n: 32, text: "Young children should stay at home until the age of seven.", answer: "NO", why: "None of this means young children should simply stay at home.", quote: "None of this means that young children should simply stay at home." },
              { n: 33, text: "Finnish kindergarten teachers are better trained than English teachers.", answer: "NOT GIVEN", why: "Teacher training is not compared." },
              { n: 34, text: "Countries with an early start should make the first school years more play-based.", answer: "YES", why: "The writer argues for keeping the entry age but making the first years more play-based.", quote: "make the first years far more play-based" },
              { n: 35, text: "Raising the school entry age would cause problems for working parents.", answer: "YES", why: "Many families depend on school to allow parents to work.", quote: "many of whom depend on school to allow parents to work" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Early schooling",
            lines: [
              "_ Finnish kindergartens focus on play, outdoor activity and {36} skills.",
              "_ School can help identify learning {37} early.",
              "_ Extra years of play build vocabulary and the ability to {38}.",
              "_ Summer-born children are more often put in lower ability {39}.",
              "_ The writer suggests introducing formal lessons {40}.",
            ],
            answers: {
              36: { a: ["social"], why: "Play, outdoor activity and social skills.", quote: "play, outdoor activity and social skills" },
              37: { a: ["difficulties"], why: "Identify learning difficulties early.", quote: "identify learning difficulties early" },
              38: { a: ["concentrate"], why: "Build vocabulary and the ability to concentrate.", quote: "the ability to concentrate" },
              39: { a: ["groups"], why: "Placed in lower ability groups.", quote: "placed in lower ability groups" },
              40: { a: ["gradually"], why: "Formal lessons introduced gradually.", quote: "with formal lessons introduced gradually" },
            },
          },
        },
      ],
    },
  ],
};
