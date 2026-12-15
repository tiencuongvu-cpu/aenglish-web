import type { ReadingTest } from "../types";

/** Academic Reading Test 9. Original passages written for A* English. */
export const R09: ReadingTest = {
  id: "reading-09",
  skill: "reading",
  title: "Academic Reading Test 9",
  topics: ["The story of tea", "Saving the world's seeds", "How memory can mislead"],
  level: "Band 6–7",
  passages: [
    {
      title: "The Story of Tea",
      subtitle: "How a Chinese medicine became the world's most popular drink after water.",
      paragraphs: [
        { text: "Tea comes from the leaves of a single plant, Camellia sinensis, which grows naturally in the hills where China, India and Myanmar meet. Chinese legend says that tea was discovered nearly five thousand years ago, when leaves blew into a pot of water being boiled for the emperor. The story cannot be proved, but there is good evidence that tea was drunk in China more than two thousand years ago, at first mainly as a medicine." },
        { text: "By the time of the Tang dynasty, from the seventh to the tenth century, tea had become a popular everyday drink in China. In the eighth century, a writer named Lu Yu produced The Classic of Tea, the first known book on the subject, which described how to grow, prepare and serve it. At that time, tea leaves were usually steamed and pressed into hard cakes, which were broken up and boiled. Loose-leaf tea, of the kind most people drink today, became common only several centuries later." },
        { text: "Tea spread to Japan with Buddhist monks, who used it to stay awake during long periods of meditation. In Japan, it developed into a formal ceremony, in which powdered green tea is whisked with hot water according to strict rules. The ceremony was less about the drink itself than about calm, respect and attention to detail." },
        { text: "Europeans first tasted tea in the sixteenth century, and Dutch traders brought the first commercial shipments to Europe in the early 1600s. In Britain, tea became fashionable after the Portuguese princess Catherine of Braganza married King Charles II in 1662 and brought her taste for it to the royal court. At first, tea was extremely expensive, partly because of heavy taxes. This led to widespread smuggling, and by the late eighteenth century more tea may have been brought into Britain illegally than legally. When the tax was cut sharply in 1784, smuggling almost disappeared and tea became affordable for ordinary people." },
        { text: "For a long time, China was the only source of tea, and Britain paid for it largely with silver. To reduce this cost, the British East India Company looked for ways to grow tea in its own territories. In 1848, the botanist Robert Fortune travelled in disguise into areas of China closed to foreigners and secretly collected thousands of tea plants and seeds, along with knowledge of how tea was processed. These were taken to India, and within a few decades huge tea estates had been established in Assam and Darjeeling." },
        { text: "Today, around six and a half million tonnes of tea are produced each year. China is again the largest producer, followed by India and Kenya. The many types of tea, including green, black and oolong, all come from the same plant; the differences depend mainly on how the leaves are processed, and in particular on how long they are left to react with the air after picking. Green tea is heated soon after picking to prevent this reaction, while black tea is allowed to react fully, which darkens the leaves and changes the flavour." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "The legend about the discovery of tea has been shown to be true.", answer: "FALSE", why: "The story cannot be proved.", quote: "The story cannot be proved" },
              { n: 2, text: "Tea was first used in China for health reasons.", answer: "TRUE", why: "Tea was drunk at first mainly as a medicine.", quote: "at first mainly as a medicine" },
              { n: 3, text: "Lu Yu grew tea on his own farm.", answer: "NOT GIVEN", why: "The passage says he wrote a book about growing tea, but not that he had a farm." },
              { n: 4, text: "Loose-leaf tea was common during the Tang dynasty.", answer: "FALSE", why: "Leaves were pressed into cakes then; loose-leaf tea became common several centuries later.", quote: "Loose-leaf tea, of the kind most people drink today, became common only several centuries later." },
              { n: 5, text: "The Japanese tea ceremony focuses mainly on the taste of the tea.", answer: "FALSE", why: "The ceremony was less about the drink than about calm, respect and attention to detail.", quote: "less about the drink itself than about calm, respect and attention to detail" },
              { n: 6, text: "Lowering the tax on tea in Britain reduced smuggling.", answer: "TRUE", why: "When the tax was cut in 1784, smuggling almost disappeared.", quote: "smuggling almost disappeared" },
              { n: 7, text: "Robert Fortune was arrested in China.", answer: "NOT GIVEN", why: "He travelled in disguise, but the passage does not say whether he was arrested." },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            lines: [
              "Buddhist monks drank tea to stay awake during {8}.",
              "Dutch {9} brought the first tea to Europe for sale.",
              "Britain mainly used {10} to pay China for tea.",
              "The East India Company set up large tea estates in Assam and {11}.",
              "After China and India, the largest tea producer is {12}.",
              "Green tea is {13} soon after picking.",
            ],
            answers: {
              8: { a: ["meditation"], why: "Monks used tea to stay awake during long periods of meditation.", quote: "to stay awake during long periods of meditation" },
              9: { a: ["traders"], why: "Dutch traders brought the first commercial shipments.", quote: "Dutch traders brought the first commercial shipments to Europe" },
              10: { a: ["silver"], why: "Britain paid for tea largely with silver.", quote: "Britain paid for it largely with silver" },
              11: { a: ["Darjeeling"], why: "Tea estates were established in Assam and Darjeeling.", quote: "in Assam and Darjeeling" },
              12: { a: ["Kenya"], why: "China is the largest producer, followed by India and Kenya.", quote: "followed by India and Kenya" },
              13: { a: ["heated"], why: "Green tea is heated soon after picking.", quote: "Green tea is heated soon after picking" },
            },
          },
        },
      ],
    },
    {
      title: "Saving the World's Seeds",
      subtitle: "Seed banks protect the plants that feed us. But are they enough?",
      paragraphs: [
        { label: "A", text: "Deep inside a mountain on the Norwegian island of Spitsbergen, around 1,300 kilometres from the North Pole, lies a building often called the 'doomsday vault'. The Svalbard Global Seed Vault, opened in 2008, stores more than a million samples of crop seeds from almost every country in the world. Its purpose is to act as a back-up: if seeds held in other collections are lost through war, natural disaster or simple mismanagement, copies will survive here." },
        { label: "B", text: "The location was chosen with care. The permanently frozen ground keeps the vault cold even without electricity, and the site is high enough above sea level to remain dry even if polar ice melts completely. Inside, seeds are kept at minus eighteen degrees Celsius in sealed foil packets. At this temperature, many seeds can remain alive for decades, and some, such as those of certain grains, for hundreds of years." },
        { label: "C", text: "Svalbard is the best-known seed bank, but it is only one of about 1,700 around the world. Most are national or regional collections that are actively used by scientists and plant breeders. Unlike Svalbard, which simply stores deposits on behalf of others, these banks regularly test their seeds and grow new plants to produce fresh supplies, because even frozen seeds slowly lose their ability to grow." },
        { label: "D", text: "The value of these collections became clear in 2015. During the war in Syria, researchers at a major seed bank near the city of Aleppo were forced to leave. Fortunately, they had sent copies of most of their collection to Svalbard. Scientists withdrew some of these samples, the first withdrawal in the vault's history, and grew them in Lebanon and Morocco to rebuild the collection. Among the seeds were varieties of wheat and barley that can survive drought and heat, qualities that may become increasingly important as the climate changes." },
        { label: "E", text: "Why does this diversity matter? Over the past century, farmers around the world have increasingly abandoned traditional local varieties in favour of a small number of high-yielding types. By one estimate, around three quarters of the genetic diversity of crops has been lost since 1900. This makes food supplies more vulnerable: if a new disease appears that attacks the dominant variety of a crop, there may be few alternatives. Old and wild varieties often carry genes for resistance to particular pests and diseases, which breeders can use to develop new varieties." },
        { label: "F", text: "Seed banks are not a complete solution, however. Some important plants, such as bananas, potatoes and cassava, are usually grown from cuttings or tubers rather than seeds, and their seeds either cannot be produced or do not survive freezing. These must be kept as living plants in fields or as tissue samples in laboratories, which is far more expensive. Critics also point out that a seed in a freezer stops evolving. In the field, crops continue to adapt to local conditions as the climate changes, something no frozen collection can do." },
        { label: "G", text: "For this reason, many experts argue that seed banks should be combined with support for farmers who continue to grow traditional varieties. In parts of the Andes, for example, communities maintain hundreds of local potato types, swapping them between villages and observing how they perform in different conditions. Such 'living' collections, they argue, are just as important as the vault in the mountain." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Which paragraph contains the following information? You may use any letter more than once.",
          group: {
            kind: "match",
            prompt: "Paragraphs",
            reuse: true,
            options: [
              { key: "A", text: "Paragraph A" },
              { key: "B", text: "Paragraph B" },
              { key: "C", text: "Paragraph C" },
              { key: "D", text: "Paragraph D" },
              { key: "E", text: "Paragraph E" },
              { key: "F", text: "Paragraph F" },
              { key: "G", text: "Paragraph G" },
            ],
            items: [
              { n: 14, text: "the first time seeds were taken out of the vault", answer: "D", why: "Scientists withdrew samples, the first withdrawal in the vault's history.", quote: "the first withdrawal in the vault's history" },
              { n: 15, text: "a reason why some crops cannot be stored as seeds", answer: "F", why: "Their seeds cannot be produced or do not survive freezing.", quote: "their seeds either cannot be produced or do not survive freezing" },
              { n: 16, text: "how much crop diversity has disappeared", answer: "E", why: "Around three quarters of crop genetic diversity has been lost since 1900.", quote: "around three quarters of the genetic diversity of crops has been lost since 1900" },
              { n: 17, text: "an example of farmers keeping many varieties of one crop", answer: "G", why: "Andean communities maintain hundreds of local potato types.", quote: "communities maintain hundreds of local potato types" },
              { n: 18, text: "why the vault would stay cold during a power cut", answer: "B", why: "The frozen ground keeps the vault cold even without electricity.", quote: "keeps the vault cold even without electricity" },
              { n: 19, text: "a difference between Svalbard and most other seed banks", answer: "C", why: "Svalbard simply stores deposits, while others test seeds and grow new plants.", quote: "Unlike Svalbard, which simply stores deposits on behalf of others" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            title: "The Aleppo collection",
            lines: [
              "When a war began in Syria, researchers at a seed bank near Aleppo had to leave. They had already sent {20} of most of their seeds to Svalbard. These were grown in Lebanon and {21}. They included types of wheat and barley that can survive {22} and heat.",
            ],
            answers: {
              20: { a: ["copies"], why: "They had sent copies of most of their collection to Svalbard.", quote: "they had sent copies of most of their collection to Svalbard" },
              21: { a: ["Morocco"], why: "The samples were grown in Lebanon and Morocco.", quote: "grew them in Lebanon and Morocco" },
              22: { a: ["drought"], why: "The varieties can survive drought and heat.", quote: "can survive drought and heat" },
            },
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 23, text: "Why are old and wild crop varieties useful to breeders?", options: ["They grow faster than modern types.", "They may contain genes that protect against disease.", "They need less water.", "They are cheaper to store."], answer: "B", why: "Old and wild varieties often carry genes for resistance to pests and diseases.", quote: "carry genes for resistance to particular pests and diseases" },
              { n: 24, text: "How must crops like bananas and cassava be kept?", options: ["in sealed foil packets", "at very low temperatures", "as living plants or tissue samples", "in the Svalbard vault"], answer: "C", why: "They must be kept as living plants in fields or as tissue samples in laboratories.", quote: "These must be kept as living plants in fields or as tissue samples in laboratories" },
              { n: 25, text: "What weakness of seed banks do critics mention?", options: ["Seeds in storage cannot adapt to new conditions.", "Too few countries send seeds.", "The vaults are too far from farms.", "Seeds are often stolen."], answer: "A", why: "A seed in a freezer stops evolving, unlike crops in the field.", quote: "a seed in a freezer stops evolving" },
              { n: 26, text: "What is the main idea of paragraph G?", options: ["Seed banks should replace traditional farming.", "Farmers' own collections should also be supported.", "Andean potatoes are the most diverse crop.", "Villages should stop swapping seeds."], answer: "B", why: "Experts argue seed banks should be combined with support for farmers growing traditional varieties.", quote: "seed banks should be combined with support for farmers who continue to grow traditional varieties" },
            ],
          },
        },
      ],
    },
    {
      title: "How Memory Can Mislead",
      subtitle: "Our memories feel like recordings, but they are rebuilt each time we use them.",
      paragraphs: [
        { label: "A", text: "Most of us trust our memories. We assume that when we remember an event, we are replaying a record of what happened, rather like watching a video. Decades of research in psychology suggest that this is wrong. Memory is not a recording but a reconstruction: each time we recall an event, we rebuild it from fragments, filling the gaps with what we expect, what we have heard since and what seems likely. In most everyday situations this works well enough. But it means that memories can change, and that people can sincerely remember things that never happened." },
        { label: "B", text: "Some of the most influential research on this subject was carried out by the psychologist Elizabeth Loftus. In a famous experiment in 1974, she showed people a film of a car accident and then asked them questions about it. Some were asked how fast the cars were going when they 'smashed into' each other; others were asked the same question with the word 'hit'. Those who heard 'smashed' gave higher estimates of speed. A week later, they were also more likely to say that they had seen broken glass at the scene, although there had been none in the film." },
        { label: "C", text: "Loftus later went further, showing that it was possible to create memories of entire events. In one study, participants were given short descriptions of four events from their childhood, supposedly provided by family members. Three were real, but one, about being lost in a shopping centre as a child, was invented. After being interviewed several times, around a quarter of participants came to remember the false event, some in considerable detail. Later studies by other researchers produced false memories of events such as a hot-air balloon ride, using doctored photographs." },
        { label: "D", text: "These findings have important consequences for the legal system. Eyewitness evidence is extremely persuasive to juries, yet mistaken identification by eyewitnesses has been a factor in a large proportion of cases in which people were later proved innocent by DNA evidence. Witnesses are usually honest; the problem is that their memories can be influenced by the way questions are asked, by seeing a suspect's photograph in the media, or by talking to other witnesses." },
        { label: "E", text: "As a result, many police forces have changed their procedures. Line-ups, in which a witness tries to identify a suspect among a group of people, are now often run by an officer who does not know which person is the suspect, so that he or she cannot accidentally give the witness clues. Witnesses are also asked how confident they are immediately after making an identification, because confidence tends to grow over time, especially if witnesses receive positive feedback. A witness who was unsure at first may be completely certain by the time of a trial." },
        { label: "F", text: "It would be wrong to conclude from all this that memory is generally unreliable. The broad outlines of important events are usually remembered accurately; it is the details that are most open to change. Some researchers also argue that the flexibility of memory is not simply a weakness. A memory system that combines and rebuilds information allows us to imagine the future, solve problems and learn from experience. The same processes that sometimes lead us astray may also be what makes human thinking so creative. I would add that knowing how memory works should make us a little more modest about our own certainty, especially when we disagree with someone about what happened." },
      ],
      sections: [
        {
          instruction: "Reading Passage 3 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "How the choice of a word can change a memory" },
              { key: "ii", text: "Building memories of things that never happened" },
              { key: "iii", text: "A rebuilt record, not a recording" },
              { key: "iv", text: "The danger of trusting witnesses" },
              { key: "v", text: "Why children remember more" },
              { key: "vi", text: "New ways of collecting evidence" },
              { key: "vii", text: "A weakness that may also be a strength" },
            ],
            items: [
              { n: 27, text: "Paragraph A", answer: "iii", why: "Paragraph A says memory is a reconstruction, not a recording.", quote: "Memory is not a recording but a reconstruction" },
              { n: 28, text: "Paragraph B", answer: "i", why: "Paragraph B shows that 'smashed' and 'hit' changed people's memories.", quote: "Those who heard 'smashed' gave higher estimates of speed." },
              { n: 29, text: "Paragraph C", answer: "ii", why: "Paragraph C describes creating memories of whole invented events.", quote: "it was possible to create memories of entire events" },
              { n: 30, text: "Paragraph D", answer: "iv", why: "Paragraph D shows how mistaken eyewitnesses contributed to wrongful convictions.", quote: "mistaken identification by eyewitnesses has been a factor" },
              { n: 31, text: "Paragraph E", answer: "vi", why: "Paragraph E describes police changing their procedures.", quote: "many police forces have changed their procedures" },
              { n: 32, text: "Paragraph F", answer: "vii", why: "Paragraph F argues the flexibility of memory is not simply a weakness.", quote: "the flexibility of memory is not simply a weakness" },
            ],
          },
        },
        {
          instruction: "Complete each sentence with the correct ending, A–G, below.",
          group: {
            kind: "match",
            prompt: "Sentence endings",
            options: [
              { key: "A", text: "because their confidence increases over time." },
              { key: "B", text: "after being interviewed several times." },
              { key: "C", text: "so that they cannot give hints by mistake." },
              { key: "D", text: "because they want to help the police." },
              { key: "E", text: "although nothing of the kind appeared in the film." },
              { key: "F", text: "by using pictures that had been changed." },
              { key: "G", text: "because they had been told the event was real." },
            ],
            items: [
              { n: 33, text: "Some people in Loftus's 1974 study said they had seen broken glass", answer: "E", why: "They were more likely to say they had seen broken glass, although there had been none in the film.", quote: "although there had been none in the film" },
              { n: 34, text: "About a quarter of participants remembered being lost as a child", answer: "B", why: "After being interviewed several times, around a quarter came to remember the false event.", quote: "After being interviewed several times, around a quarter of participants came to remember the false event" },
              { n: 35, text: "Researchers created false memories of balloon rides", answer: "F", why: "Later studies produced these memories using doctored photographs.", quote: "using doctored photographs" },
              { n: 36, text: "Line-ups are often run by officers who do not know the suspect", answer: "C", why: "This means they cannot accidentally give the witness clues.", quote: "so that he or she cannot accidentally give the witness clues" },
              { n: 37, text: "Witnesses are asked about their certainty straight away", answer: "A", why: "Confidence tends to grow over time.", quote: "because confidence tends to grow over time" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 38, text: "Most eyewitnesses who make mistakes are lying.", answer: "NO", why: "Witnesses are usually honest; their memories are influenced.", quote: "Witnesses are usually honest" },
              { n: 39, text: "People generally remember the main facts of important events correctly.", answer: "YES", why: "The broad outlines of important events are usually remembered accurately.", quote: "The broad outlines of important events are usually remembered accurately" },
              { n: 40, text: "Understanding memory should make people less sure they are right in arguments about the past.", answer: "YES", why: "The writer says knowing how memory works should make us more modest about our certainty.", quote: "should make us a little more modest about our own certainty" },
            ],
          },
        },
      ],
    },
  ],
};
