import type { ReadingTest } from "../types";

/** Academic Reading Test 7. Original passages written for A* English. */
export const R07: ReadingTest = {
  id: "reading-07",
  skill: "reading",
  title: "Academic Reading Test 7",
  topics: ["Ice before refrigerators", "Plastic in the sea", "Growing up with two languages"],
  level: "Band 6–7",
  passages: [
    {
      title: "Ice Before Refrigerators",
      subtitle: "For centuries, keeping things cold meant moving frozen water across the world.",
      paragraphs: [
        { text: "Long before electric refrigerators, people in many parts of the world found ways to store ice through the hot months. In ancient Persia, builders constructed tall, dome-shaped structures known as yakhchals. Water was channelled into shallow pools on winter nights, where it froze, and the ice was then cut and stored in a deep pit beneath the dome. The thick walls, made of a special mortar containing sand, clay, ash and goat hair, kept heat out so effectively that ice could last until the end of summer." },
        { text: "In Europe, wealthy landowners built ice houses on their estates from the seventeenth century onwards. These were usually brick-lined chambers partly sunk into the ground, often on a north-facing slope where they received little sun. Ice was collected from nearby lakes and ponds in winter and packed in layers of straw, which acted as insulation. A good ice house could keep ice for well over a year. The ice was used mainly to chill drinks and make desserts rather than to preserve food, and it was a sign of status as much as a practical necessity." },
        { text: "The trade in ice became a global business thanks to a Boston merchant named Frederic Tudor. In 1806, Tudor shipped a cargo of ice cut from a frozen pond in Massachusetts to the Caribbean island of Martinique. Many people thought the idea was ridiculous, and the first voyage lost money, partly because much of the ice melted and partly because the local people had no idea what to do with it. Tudor persisted, building insulated storage houses in tropical ports and teaching customers how to use ice in drinks. By the 1830s, he was sending ice as far as India, a voyage of four months." },
        { text: "Technical improvements helped the trade to grow. In the 1820s, Tudor's supplier Nathaniel Wyeth invented a horse-drawn ice cutter that marked out blocks of identical size. Regular blocks could be packed tightly together, which reduced melting and made it easier to calculate the size of a cargo. Sawdust, a waste product of the timber industry, proved to be an excellent and cheap insulating material for ships' holds." },
        { text: "By the middle of the nineteenth century, ice had become an everyday product in American cities. Households bought blocks from delivery men and kept them in wooden 'iceboxes' lined with tin or zinc. Ice also changed the food industry. Brewers could produce beer throughout the summer, and meat-packing companies in Chicago used ice-cooled railway wagons to send fresh meat to cities in the east." },
        { text: "The natural ice trade declined in the early twentieth century. Ice from rivers and lakes was increasingly polluted by sewage and industrial waste, and there were fears that it could spread disease. Factories that produced artificial ice by machine offered a cleaner and more reliable product, and later the electric refrigerator brought cold storage into the home. By the 1930s, the harvesting of natural ice on a commercial scale had almost disappeared in the United States." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Ice for yakhchals was made during the night.", answer: "TRUE", why: "Water was channelled into pools on winter nights, where it froze.", quote: "Water was channelled into shallow pools on winter nights, where it froze" },
              { n: 2, text: "European ice houses were mainly used to keep meat fresh.", answer: "FALSE", why: "The ice was used mainly to chill drinks and make desserts rather than preserve food.", quote: "The ice was used mainly to chill drinks and make desserts rather than to preserve food" },
              { n: 3, text: "Owning an ice house showed that a person was rich and important.", answer: "TRUE", why: "It was a sign of status as much as a practical necessity.", quote: "it was a sign of status as much as a practical necessity" },
              { n: 4, text: "Tudor's first shipment of ice was profitable.", answer: "FALSE", why: "The first voyage lost money.", quote: "the first voyage lost money" },
              { n: 5, text: "Tudor's ice was more expensive in India than in the Caribbean.", answer: "NOT GIVEN", why: "The passage mentions shipping to India, but gives no prices." },
              { n: 6, text: "Wyeth's machine made it easier to store ice efficiently.", answer: "TRUE", why: "Regular blocks could be packed tightly together, which reduced melting.", quote: "Regular blocks could be packed tightly together, which reduced melting" },
            ],
          },
        },
        {
          instruction: "Complete the table below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            title: "Keeping ice cold",
            lines: [
              "| Place or time | Building or container | Insulation |",
              "| Ancient Persia | yakhchal with ice stored in a {7} | mortar including goat hair |",
              "| Europe, 17th century on | ice house, often on a {8} slope | layers of {9} |",
              "| Ships in the ice trade | ships' holds | {10}, a waste product |",
              "| American homes | wooden iceboxes lined with tin or {11} | — |",
            ],
            answers: {
              7: { a: ["deep pit", "pit"], why: "The ice was stored in a deep pit beneath the dome.", quote: "stored in a deep pit beneath the dome" },
              8: { a: ["north-facing"], why: "Ice houses were often on a north-facing slope.", quote: "often on a north-facing slope" },
              9: { a: ["straw"], why: "Ice was packed in layers of straw, which acted as insulation.", quote: "packed in layers of straw" },
              10: { a: ["sawdust"], why: "Sawdust, a waste product of the timber industry, insulated ships' holds.", quote: "Sawdust, a waste product of the timber industry" },
              11: { a: ["zinc"], why: "Iceboxes were lined with tin or zinc.", quote: "lined with tin or zinc" },
            },
          },
        },
        {
          instruction: "Answer the questions below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "Which industry in Chicago used ice-cooled railway wagons? {12}",
              "What made natural ice dangerous in the early twentieth century? {13}",
            ],
            answers: {
              12: { a: ["meat-packing", "meat packing"], why: "Meat-packing companies in Chicago used ice-cooled railway wagons.", quote: "meat-packing companies in Chicago used ice-cooled railway wagons" },
              13: { a: ["sewage", "industrial waste", "pollution"], why: "Ice was increasingly polluted by sewage and industrial waste and could spread disease.", quote: "increasingly polluted by sewage and industrial waste" },
            },
          },
        },
      ],
    },
    {
      title: "Plastic in the Sea",
      subtitle: "Scientists are still learning where ocean plastic goes and what it does.",
      paragraphs: [
        { label: "A", text: "Every year, somewhere between eight and twelve million tonnes of plastic are thought to enter the oceans. Images of turtles tangled in fishing nets and seabirds with stomachs full of bottle tops have made marine plastic one of the most widely recognised environmental issues of our time. Yet scientists are still surprisingly uncertain about where most of this plastic ends up and how much harm it causes." },
        { label: "B", text: "The best-known concentrations of floating plastic are the ocean 'garbage patches', the largest of which lies between California and Hawaii. The name gives a misleading picture. Rather than a solid island of rubbish, the patch is an area of water where plastic fragments are more common than elsewhere, carried there by circular ocean currents called gyres. Much of the material is invisible from a ship, and a large share of its weight comes not from household waste but from discarded fishing gear." },
        { label: "C", text: "Puzzlingly, when researchers add up the plastic floating on the ocean surface, they find far less than the amount believed to have entered the sea. This 'missing plastic' problem has led to several explanations. Some plastic sinks to the sea floor, where samples from deep-sea trenches have revealed fragments at depths of more than ten kilometres. Some is washed back onto coastlines. And much breaks down into particles so small that ordinary nets cannot catch them." },
        { label: "D", text: "These particles, known as microplastics, are defined as pieces less than five millimetres across. Some are produced deliberately, such as the tiny beads once added to face washes, but most are created when larger items are broken up by waves and sunlight. Synthetic clothing is another major source: a single wash of a fleece jacket can release hundreds of thousands of fibres, many of which pass through water treatment plants and into rivers." },
        { label: "E", text: "The effects of microplastics on marine life are an area of active research. Laboratory studies have shown that small animals such as zooplankton eat microplastic particles, which can reduce how much real food they consume. Plastics can also absorb toxic chemicals from the surrounding water, raising concerns that these chemicals could be passed up the food chain to fish and eventually to humans. However, many laboratory experiments use far higher concentrations of plastic than are found in the open ocean, so their results may overstate the risk." },
        { label: "F", text: "Efforts to clean up the oceans have attracted public attention. One well-known project uses long floating barriers to collect plastic from the Pacific garbage patch. Critics point out that such schemes can remove only large pieces from the surface and do nothing about microplastics or sunken waste. Most scientists agree that the most effective solution is to stop plastic reaching the sea in the first place, and studies suggest that a relatively small number of rivers, mainly in Asia and Africa, carry a large proportion of the plastic that enters the oceans from land." },
        { label: "G", text: "This has shifted attention towards waste management on land. In many fast-growing economies, the use of plastic packaging has risen far more quickly than the systems needed to collect and process it. Improving rubbish collection, recycling and landfill in these regions could, researchers argue, achieve more than any ocean clean-up. Many governments have also introduced bans or charges on single-use plastic bags, which have reduced their use sharply in several countries." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for paragraphs B–F from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Where has the plastic gone?" },
              { key: "ii", text: "Limits of removing waste from the water" },
              { key: "iii", text: "Not an island of rubbish" },
              { key: "iv", text: "The rising cost of recycling" },
              { key: "v", text: "Where the smallest pieces come from" },
              { key: "vi", text: "Possible dangers, uncertain evidence" },
              { key: "vii", text: "New laws against fishing nets" },
            ],
            items: [
              { n: 14, text: "Paragraph B", answer: "iii", why: "Paragraph B explains that the garbage patch is not a solid island of rubbish.", quote: "Rather than a solid island of rubbish" },
              { n: 15, text: "Paragraph C", answer: "i", why: "Paragraph C discusses the 'missing plastic' problem.", quote: "This 'missing plastic' problem has led to several explanations." },
              { n: 16, text: "Paragraph D", answer: "v", why: "Paragraph D explains the sources of microplastics.", quote: "most are created when larger items are broken up by waves and sunlight" },
              { n: 17, text: "Paragraph E", answer: "vi", why: "Paragraph E describes possible harm, but notes that experiments may overstate the risk.", quote: "so their results may overstate the risk" },
              { n: 18, text: "Paragraph F", answer: "ii", why: "Paragraph F says clean-up schemes can remove only large surface pieces.", quote: "such schemes can remove only large pieces from the surface" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 19, text: "According to paragraph B, much of the weight of the Pacific garbage patch comes from", options: ["plastic bottles.", "household waste.", "old fishing equipment.", "plastic bags."], answer: "C", why: "A large share of its weight comes from discarded fishing gear.", quote: "a large share of its weight comes not from household waste but from discarded fishing gear" },
              { n: 20, text: "What is said about deep-sea trenches?", options: ["Plastic has been found in them.", "They contain most of the missing plastic.", "Scientists cannot take samples from them.", "Currents carry plastic away from them."], answer: "A", why: "Samples from deep-sea trenches have revealed fragments at great depths.", quote: "samples from deep-sea trenches have revealed fragments at depths of more than ten kilometres" },
              { n: 21, text: "Why does the writer question some laboratory studies?", options: ["They were carried out on too few animals.", "They used more plastic than exists in the sea.", "They ignored the effect of chemicals.", "They were paid for by plastic manufacturers."], answer: "B", why: "Many experiments use far higher concentrations than are found in the open ocean.", quote: "many laboratory experiments use far higher concentrations of plastic than are found in the open ocean" },
            ],
          },
        },
        {
          instruction: "Complete the summary using the list of words, A–I, below.",
          group: {
            kind: "match",
            prompt: "List of words",
            options: [
              { key: "A", text: "fibres" },
              { key: "B", text: "rivers" },
              { key: "C", text: "packaging" },
              { key: "D", text: "barriers" },
              { key: "E", text: "charges" },
              { key: "F", text: "beaches" },
              { key: "G", text: "beads" },
              { key: "H", text: "collection" },
              { key: "I", text: "ships" },
            ],
            items: [
              { n: 22, text: "Washing synthetic clothes releases large numbers of ______ into the water.", answer: "A", why: "A fleece wash can release hundreds of thousands of fibres.", quote: "a single wash of a fleece jacket can release hundreds of thousands of fibres" },
              { n: 23, text: "One clean-up project uses floating ______ to gather plastic.", answer: "D", why: "The project uses long floating barriers.", quote: "One well-known project uses long floating barriers" },
              { n: 24, text: "A small number of ______ carry much of the plastic that reaches the sea from land.", answer: "B", why: "A relatively small number of rivers carry a large proportion of land-based plastic.", quote: "a relatively small number of rivers" },
              { n: 25, text: "In some growing economies, the use of plastic ______ has grown faster than waste systems.", answer: "C", why: "Plastic packaging use has risen faster than collection systems.", quote: "the use of plastic packaging has risen far more quickly" },
              { n: 26, text: "Bans and ______ have cut the use of plastic bags in several countries.", answer: "E", why: "Bans or charges on single-use bags have reduced their use.", quote: "bans or charges on single-use plastic bags" },
            ],
          },
        },
      ],
    },
    {
      title: "Growing Up With Two Languages",
      subtitle: "Does speaking two languages change the way children think?",
      paragraphs: [
        { label: "A", text: "For much of the twentieth century, parents and teachers were warned that bringing up a child with two languages could cause harm. Early studies, many carried out in the 1920s and 1930s, reported that bilingual children performed worse than monolingual children on intelligence tests, and some researchers claimed that learning two languages confused the young mind. Looking back, these studies had serious weaknesses. They often compared children from poor immigrant families with wealthier native speakers, and they tested bilingual children in a language they had not fully mastered." },
        { label: "B", text: "Opinion changed dramatically after a 1962 study in Montreal by Elizabeth Peal and Wallace Lambert. When they compared children from similar social backgrounds, they found that bilingual children did better on a range of tests, especially those requiring flexible thinking. Over the following decades, a large body of research appeared to support the idea of a 'bilingual advantage'. The psychologist Ellen Bialystok, in particular, reported that bilingual children and adults were better at tasks requiring them to ignore distracting information and switch between rules." },
        { label: "C", text: "The explanation offered was that bilingual people constantly practise a kind of mental control. Because both languages are active in the brain at the same time, speakers must suppress the one they are not using. This daily exercise, it was argued, strengthens the brain's 'executive functions', the set of skills that allow us to plan, focus attention and resist distractions. Some studies even suggested that lifelong bilingualism could delay the symptoms of dementia by several years." },
        { label: "D", text: "In the past fifteen years, however, the bilingual advantage has become one of the most disputed claims in psychology. A number of large studies, involving thousands of children, have failed to find any consistent difference between bilinguals and monolinguals in executive function. Critics such as Kenneth Paap argue that many of the original positive results came from small samples and that studies finding no effect were less likely to be published. When researchers have attempted to repeat earlier experiments with larger groups, the advantage has often disappeared." },
        { label: "E", text: "Supporters of the bilingual advantage respond that 'bilingual' is not a single category. A child who hears two languages at home but uses only one at school has a very different experience from a teenager who switches between languages many times a day. If studies group all these people together, any effect may be hidden. In my opinion, this argument deserves to be taken seriously, but it also makes the original claim much harder to test, since almost any negative result can be explained away." },
        { label: "F", text: "What is not in dispute is that bilingualism does no harm. The fears of the early twentieth century have been firmly disproved: children are perfectly capable of learning two or more languages from birth, and while bilingual children may know fewer words in each language than monolingual children, their total vocabulary across both languages is similar. Speaking another language also brings obvious practical benefits, from wider job opportunities to closer links with family and culture. Whether or not it makes us better at ignoring distractions, there are plenty of good reasons to learn one." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "What does the writer say about studies from the 1920s and 1930s?", options: ["They were carried out in too few countries.", "Their comparisons were unfair.", "They were later found to be invented.", "They were mainly about adults."], answer: "B", why: "They compared poor immigrant children with wealthier native speakers and tested in a weaker language.", quote: "They often compared children from poor immigrant families with wealthier native speakers" },
              { n: 28, text: "Peal and Lambert's study was different from earlier research because it", options: ["used children of similar backgrounds.", "tested children in both languages.", "included many more children.", "was carried out over several years."], answer: "A", why: "They compared children from similar social backgrounds.", quote: "When they compared children from similar social backgrounds" },
              { n: 29, text: "According to paragraph C, bilingual people exercise mental control by", options: ["learning new words every day.", "translating between their languages.", "holding back the language they are not using.", "choosing which language to think in."], answer: "C", why: "Speakers must suppress the language they are not using.", quote: "speakers must suppress the one they are not using" },
            ],
          },
        },
        {
          instruction: "Look at the following statements (Questions 30–33) and the list of people below. Match each statement with the correct person, A–D.",
          group: {
            kind: "match",
            prompt: "List of people",
            options: [
              { key: "A", text: "Peal and Lambert" },
              { key: "B", text: "Ellen Bialystok" },
              { key: "C", text: "Kenneth Paap" },
              { key: "D", text: "supporters of the bilingual advantage" },
            ],
            items: [
              { n: 30, text: "Research that found no effect was less likely to be published.", answer: "C", why: "Paap argues studies finding no effect were less likely to be published.", quote: "studies finding no effect were less likely to be published" },
              { n: 31, text: "Bilingual people can ignore unhelpful information more easily.", answer: "B", why: "Bialystok reported bilinguals were better at ignoring distracting information.", quote: "better at tasks requiring them to ignore distracting information" },
              { n: 32, text: "People's experiences of using two languages vary widely.", answer: "D", why: "Supporters respond that 'bilingual' is not a single category.", quote: "'bilingual' is not a single category" },
              { n: 33, text: "Bilingual children showed more flexible thinking.", answer: "A", why: "Peal and Lambert found bilingual children did better on tests requiring flexible thinking.", quote: "especially those requiring flexible thinking" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 34, text: "The argument made by supporters in paragraph E has a weakness.", answer: "YES", why: "The writer says it makes the original claim much harder to test, since almost any negative result can be explained away.", quote: "it also makes the original claim much harder to test" },
              { n: 35, text: "Learning two languages from birth can slow a child's development.", answer: "NO", why: "The writer says bilingualism does no harm and children are perfectly capable of learning two languages from birth.", quote: "What is not in dispute is that bilingualism does no harm." },
              { n: 36, text: "Bilingual children usually have a smaller total vocabulary than monolingual children.", answer: "NO", why: "Their total vocabulary across both languages is similar.", quote: "their total vocabulary across both languages is similar" },
              { n: 37, text: "Schools should teach all subjects in two languages.", answer: "NOT GIVEN", why: "The writer does not discuss how schools should teach." },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            lines: [
              "Executive functions help us to plan, focus attention and resist {38}.",
              "Some studies claimed that bilingualism could delay the signs of {39}.",
              "When earlier experiments were repeated with bigger groups, the advantage often {40}.",
            ],
            answers: {
              38: { a: ["distractions"], why: "Executive functions allow us to plan, focus attention and resist distractions.", quote: "plan, focus attention and resist distractions" },
              39: { a: ["dementia"], why: "Some studies suggested bilingualism could delay the symptoms of dementia.", quote: "could delay the symptoms of dementia" },
              40: { a: ["disappeared"], why: "With larger groups, the advantage has often disappeared.", quote: "the advantage has often disappeared" },
            },
          },
        },
      ],
    },
  ],
};
