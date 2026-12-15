import type { ReadingTest } from "../types";

/** Academic Reading Test 20. Original passages written for A* English. */
export const R20: ReadingTest = {
  id: "reading-20",
  skill: "reading",
  title: "Academic Reading Test 20",
  topics: ["The journey of chocolate", "Turning seawater into drinking water", "What are zoos for?"],
  level: "Band 6–7",
  passages: [
    {
      title: "From Bitter Drink to Sweet Bar",
      subtitle: "Chocolate was once a drink for rulers and priests. Its transformation into an everyday treat took more than three thousand years.",
      paragraphs: [
        { text: "The cacao tree grows naturally in the rainforests of Central and South America, and its seeds, known as cacao beans, are the raw material for all chocolate. Traces of cacao found in pottery suggest that people in what is now Ecuador were using it more than five thousand years ago. Later, the Olmec, Maya and Aztec peoples of Mexico and Central America all valued cacao highly, and the Maya even had a god of cacao." },
        { text: "For these early peoples, chocolate was not eaten but drunk. The beans were fermented, dried, roasted and ground into a paste, which was then mixed with water, chilli and sometimes maize. The drink was poured from one container to another from a height to create a foam, which was considered the best part. It was bitter rather than sweet, and it was mainly consumed by rulers, warriors and priests, often during religious ceremonies." },
        { text: "Cacao beans were so valuable that the Aztecs used them as money. Historical records show that a turkey could be bought for around one hundred beans, and a tomato for a single bean. Because they had real value, people sometimes made fake beans by filling empty shells with mud or wax." },
        { text: "Spanish explorers brought cacao to Europe in the sixteenth century. At first, Europeans found the drink too bitter, but they soon began adding sugar, cinnamon and vanilla. In this sweetened form, hot chocolate became fashionable among the wealthy in Spain, and later in France, Italy and Britain. In seventeenth-century London, 'chocolate houses' opened where wealthy men met to drink chocolate, play cards and discuss politics." },
        { text: "Chocolate remained expensive until the nineteenth century, when a series of inventions changed it completely. In 1828, the Dutch chemist Coenraad van Houten developed a machine that pressed much of the fat, known as cocoa butter, out of roasted beans, leaving a dry cake that could be crushed into cocoa powder. This made chocolate drinks smoother and cheaper to produce. In 1847, the British company Fry's combined cocoa powder, sugar and melted cocoa butter to create the first solid chocolate bar. Then, in 1875, the Swiss maker Daniel Peter added condensed milk, produced by his neighbour Henri Nestlé, to create milk chocolate." },
        { text: "Today, chocolate is a global industry worth more than one hundred billion US dollars a year. Ironically, most cacao is no longer grown in the Americas but in West Africa, with Côte d'Ivoire and Ghana together producing around sixty per cent of the world's supply. Most of it is grown on small family farms, and many farmers earn very little from the crop. Concerns about low incomes and child labour have led some companies to introduce certification schemes, although critics argue that these have so far made only limited difference." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "The earliest evidence of cacao use comes from Mexico.", answer: "FALSE", why: "The earliest traces suggest people in Ecuador used it more than 5,000 years ago.", quote: "people in what is now Ecuador were using it more than five thousand years ago" },
              { n: 2, text: "The foam on top of early chocolate drinks was highly valued.", answer: "TRUE", why: "The foam was considered the best part.", quote: "which was considered the best part" },
              { n: 3, text: "Ordinary farmers often drank chocolate at home.", answer: "FALSE", why: "It was mainly consumed by rulers, warriors and priests.", quote: "mainly consumed by rulers, warriors and priests" },
              { n: 4, text: "Some people produced fake cacao beans.", answer: "TRUE", why: "People sometimes made fake beans with mud or wax.", quote: "people sometimes made fake beans" },
              { n: 5, text: "Women were not allowed into London's chocolate houses.", answer: "NOT GIVEN", why: "The passage says wealthy men met there, but nothing about rules for women." },
              { n: 6, text: "Van Houten's invention made chocolate drinks less expensive to produce.", answer: "TRUE", why: "It made chocolate drinks smoother and cheaper to produce.", quote: "smoother and cheaper to produce" },
              { n: 7, text: "Certification schemes have solved the problem of low incomes for cacao farmers.", answer: "FALSE", why: "Critics say they have made only limited difference.", quote: "have so far made only limited difference" },
            ],
          },
        },
        {
          instruction: "Complete the table below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Key steps in the history of chocolate",
            lines: [
              "| Date | Event |",
              "| Aztec period | a turkey cost about {8} cacao beans |",
              "| 16th century | Europeans added sugar, cinnamon and {9} |",
              "| {10} | van Houten's machine removed cocoa butter |",
              "| 1847 | Fry's produced the first solid {11} |",
              "| 1875 | Daniel Peter used condensed milk to make milk chocolate |",
              "| today | about {12} per cent of cacao comes from Côte d'Ivoire and {13} |",
            ],
            answers: {
              8: { a: ["100", "hundred"], why: "A turkey could be bought for around one hundred beans.", quote: "a turkey could be bought for around one hundred beans" },
              9: { a: ["vanilla"], why: "They added sugar, cinnamon and vanilla.", quote: "adding sugar, cinnamon and vanilla" },
              10: { a: ["1828"], why: "In 1828 van Houten developed the machine.", quote: "In 1828, the Dutch chemist Coenraad van Houten developed a machine" },
              11: { a: ["bar"], why: "Fry's created the first solid chocolate bar.", quote: "the first solid chocolate bar" },
              12: { a: ["60", "sixty"], why: "Côte d'Ivoire and Ghana produce around sixty per cent.", quote: "around sixty per cent of the world's supply" },
              13: { a: ["Ghana"], why: "Côte d'Ivoire and Ghana together.", quote: "Côte d'Ivoire and Ghana together" },
            },
          },
        },
      ],
    },
    {
      title: "Water from the Sea",
      subtitle: "As fresh water becomes scarcer, more countries are turning to desalination. But the technology has costs as well as benefits.",
      paragraphs: [
        { label: "A", text: "Almost all of the water on Earth, around ninety-seven per cent, is salt water in the oceans. Of the small amount of fresh water, most is frozen in ice sheets or stored deep underground. As populations grow and climate change makes rainfall less reliable in many regions, removing salt from seawater, a process known as desalination, has become increasingly attractive. There are now more than sixteen thousand desalination plants operating worldwide." },
        { label: "B", text: "The idea is ancient. Greek sailors are said to have boiled seawater and collected the steam, which condenses into fresh water. Large-scale desalination, however, only began in the twentieth century, mainly in the Middle East, where fresh water is scarce but energy from oil and gas was cheap. Countries such as Saudi Arabia, Kuwait and the United Arab Emirates still rely heavily on desalinated water for drinking." },
        { label: "C", text: "Early plants used heat to evaporate seawater, but most modern plants use a method called reverse osmosis. In this process, seawater is forced at high pressure through special membranes with extremely small holes. Water molecules can pass through, but salt and other substances cannot. Reverse osmosis uses far less energy than heating, and improvements in membrane technology have reduced costs considerably since the 1990s." },
        { label: "D", text: "Even so, energy remains the biggest expense. Desalinated water still typically costs two to three times as much as water taken from rivers or underground sources. Where the energy comes from fossil fuels, desalination also adds to greenhouse gas emissions, which in turn contribute to the climate change that makes water scarcer. Some newer plants, for example in Australia and Morocco, are now powered by solar or wind energy to reduce this problem." },
        { label: "E", text: "A further concern is what happens to the salt. For every litre of fresh water produced, a typical plant creates about one and a half litres of brine, a very salty liquid that also contains chemicals used to clean the membranes. Most brine is pumped back into the sea, where it can sink to the seabed and harm marine life if it is not spread out properly. Researchers are investigating ways to extract useful minerals from brine, such as magnesium and lithium, which could turn a waste product into a source of income." },
        { label: "F", text: "Critics argue that desalination should be a last resort rather than a first choice. They point out that many cities lose large amounts of water through leaking pipes, and that fixing leaks, recycling waste water and encouraging people to use less water are usually cheaper. Supporters respond that these measures are important but may not be enough for fast-growing cities in dry regions, and that desalination has the great advantage of not depending on rainfall." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Cheaper alternatives to consider first" },
              { key: "ii", text: "A waste product that may become valuable" },
              { key: "iii", text: "How the main modern technique works" },
              { key: "iv", text: "Why demand for desalination is growing" },
              { key: "v", text: "The high price of power" },
              { key: "vi", text: "Desalination in space travel" },
              { key: "vii", text: "From old idea to modern industry" },
              { key: "viii", text: "Public opposition to new plants" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "iv", why: "Growing populations and unreliable rainfall make desalination attractive.", quote: "has become increasingly attractive" },
              { n: 15, text: "Paragraph B", answer: "vii", why: "The idea is ancient; large-scale desalination began in the twentieth century.", quote: "The idea is ancient." },
              { n: 16, text: "Paragraph C", answer: "iii", why: "It explains how reverse osmosis works.", quote: "most modern plants use a method called reverse osmosis" },
              { n: 17, text: "Paragraph D", answer: "v", why: "Energy remains the biggest expense.", quote: "energy remains the biggest expense" },
              { n: 18, text: "Paragraph E", answer: "ii", why: "Brine may become a source of minerals and income.", quote: "could turn a waste product into a source of income" },
              { n: 19, text: "Paragraph F", answer: "i", why: "Fixing leaks and recycling water are usually cheaper.", quote: "are usually cheaper" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 20, text: "Why did large-scale desalination begin in the Middle East?", options: ["Rainfall there was increasing.", "Energy was cheap and fresh water scarce.", "The technology was invented there.", "Sea water there is less salty."], answer: "B", why: "Fresh water is scarce but energy from oil and gas was cheap.", quote: "where fresh water is scarce but energy from oil and gas was cheap" },
              { n: 21, text: "What is the main advantage of reverse osmosis over heating?", options: ["It removes more salt.", "It produces less brine.", "It uses much less energy.", "It needs no membranes."], answer: "C", why: "Reverse osmosis uses far less energy than heating.", quote: "Reverse osmosis uses far less energy than heating" },
              { n: 22, text: "How much brine does a typical plant produce for each litre of fresh water?", options: ["half a litre", "one litre", "one and a half litres", "three litres"], answer: "C", why: "About one and a half litres of brine per litre of fresh water.", quote: "about one and a half litres of brine" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "_ Most of the Earth's fresh water is frozen in {23} or stored underground.",
              "_ Some plants in Australia and Morocco use {24} or wind energy.",
              "_ Brine can harm marine life if it sinks to the {25}.",
              "_ Critics say cities waste water through {26}.",
            ],
            answers: {
              23: { a: ["ice sheets"], why: "Most fresh water is frozen in ice sheets.", quote: "most is frozen in ice sheets" },
              24: { a: ["solar"], why: "Some plants are powered by solar or wind energy.", quote: "powered by solar or wind energy" },
              25: { a: ["seabed", "the seabed"], why: "Brine can sink to the seabed and harm marine life.", quote: "it can sink to the seabed and harm marine life" },
              26: { a: ["leaking pipes"], why: "Many cities lose water through leaking pipes.", quote: "lose large amounts of water through leaking pipes" },
            },
          },
        },
      ],
    },
    {
      title: "What Are Zoos For?",
      subtitle: "Zoos attract hundreds of millions of visitors each year, yet their purpose is increasingly debated. A conservation biologist considers their role.",
      paragraphs: [
        { text: "When the first modern zoos opened in European cities in the nineteenth century, their purpose was largely to entertain and to display the reach of empire. Animals were kept in small, bare cages, and little thought was given to their welfare. Today, most large zoos describe themselves very differently: as centres for conservation, education and scientific research. The question is whether this new image reflects reality, or whether it is mainly a way of justifying a business that still depends on ticket sales." },
        { text: "The strongest argument for zoos is their role in saving species from extinction. Several animals, including the Arabian oryx, the California condor and Przewalski's horse, survived only because individuals were bred in captivity and later returned to the wild. Zoos also maintain breeding programmes for many threatened species, carefully managing which animals breed to keep populations genetically healthy. I do not want to underestimate these achievements, but it is worth noting that only a small proportion of the animals kept in zoos belong to species that are seriously threatened." },
        { text: "Education is the second major justification. Zoos argue that seeing real animals inspires people, especially children, to care about wildlife and to support conservation. There is some evidence for this. A large international study found that visitors' understanding of biodiversity improved slightly after a zoo visit. However, the effect was modest, and it is unclear how long it lasts. Many visitors spend only a minute or two at each enclosure, and few read the information signs. In my view, zoos could do far more to turn a pleasant day out into a genuine learning experience." },
        { text: "Animal welfare remains the most difficult issue. Modern enclosures are generally much larger and more natural than the cages of the past, and good zoos provide 'enrichment', such as hiding food, so that animals have to search for it as they would in the wild. Nevertheless, some species seem poorly suited to captivity. Elephants, for example, walk long distances each day in the wild and live in large family groups, and studies have found that elephants in zoos often live shorter lives than those in protected areas in their natural habitat. Polar bears, which have enormous ranges, frequently show repetitive behaviours, such as pacing, which are widely regarded as a sign of stress." },
        { text: "Some critics conclude that zoos should be closed altogether. I do not share this view. Closing zoos would not help the species that depend on captive breeding, and it would remove an important source of funding: zoos collectively spend hundreds of millions of dollars each year on conservation projects in the wild. Instead, I believe zoos should keep fewer species, focusing on those that can be kept well and those that genuinely benefit from captive breeding. Species that consistently suffer in captivity should gradually be phased out." },
        { text: "Finally, the role of zoos may change as technology develops. Virtual reality and high-quality wildlife documentaries can show animals in their natural habitats in ways no zoo can match. These will not replace the experience of seeing a living animal, but they may reduce the pressure on zoos to display large, popular animals simply to attract visitors. If that happens, zoos could become more like conservation centres in fact, and not just in name." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "According to the writer, the first modern zoos were mainly intended to", options: ["protect rare animals.", "entertain the public.", "support scientific research.", "educate children."], answer: "B", why: "Their purpose was largely to entertain and display empire.", quote: "their purpose was largely to entertain" },
              { n: 28, text: "What point does the writer make about animals in zoos?", options: ["Most of them are from threatened species.", "Only a few belong to seriously threatened species.", "They are usually returned to the wild.", "They are genetically unhealthy."], answer: "B", why: "Only a small proportion belong to seriously threatened species.", quote: "only a small proportion of the animals kept in zoos belong to species that are seriously threatened" },
              { n: 29, text: "What did the international study find?", options: ["Visitors learned a great deal.", "Visitors' understanding improved a little.", "Children learned more than adults.", "Visitors read most of the signs."], answer: "B", why: "Understanding improved slightly; the effect was modest.", quote: "visitors' understanding of biodiversity improved slightly" },
              { n: 30, text: "What does the writer say about elephants?", options: ["They are well suited to zoos.", "They often live shorter lives in zoos.", "They need less space than polar bears.", "They prefer to live alone."], answer: "B", why: "Elephants in zoos often live shorter lives.", quote: "elephants in zoos often live shorter lives" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Zoos could make their educational role much more effective.", answer: "YES", why: "Zoos could do far more to turn a day out into a learning experience.", quote: "zoos could do far more to turn a pleasant day out into a genuine learning experience" },
              { n: 32, text: "All zoos should be closed.", answer: "NO", why: "The writer does not share this view.", quote: "I do not share this view." },
              { n: 33, text: "Zoos should keep a wider range of species.", answer: "NO", why: "The writer says zoos should keep fewer species.", quote: "zoos should keep fewer species" },
              { n: 34, text: "Ticket prices at zoos are too high.", answer: "NOT GIVEN", why: "The writer mentions ticket sales but gives no view on prices." },
              { n: 35, text: "Virtual reality will completely replace visits to see live animals.", answer: "NO", why: "These will not replace the experience of seeing a living animal.", quote: "These will not replace the experience of seeing a living animal" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Welfare and the future of zoos",
            lines: [
              "_ Good zoos provide {36}, such as hiding food so animals must search for it.",
              "_ Polar bears often show behaviours such as {37}, a sign of stress.",
              "_ Zoos are an important source of {38} for conservation in the wild.",
              "_ Species that always suffer in captivity should be {39} out over time.",
              "_ Documentaries may reduce the pressure to display popular animals to attract {40}.",
            ],
            answers: {
              36: { a: ["enrichment"], why: "Good zoos provide enrichment, such as hiding food.", quote: "good zoos provide 'enrichment'" },
              37: { a: ["pacing"], why: "Polar bears show repetitive behaviours such as pacing.", quote: "such as pacing" },
              38: { a: ["funding"], why: "Closing zoos would remove an important source of funding.", quote: "an important source of funding" },
              39: { a: ["phased"], why: "Such species should gradually be phased out.", quote: "should gradually be phased out" },
              40: { a: ["visitors"], why: "Zoos display large animals simply to attract visitors.", quote: "simply to attract visitors" },
            },
          },
        },
      ],
    },
  ],
};
