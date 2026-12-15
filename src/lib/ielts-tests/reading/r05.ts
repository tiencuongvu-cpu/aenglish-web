import type { ReadingTest } from "../types";

/** Academic Reading Test 5. Original passages written for A* English. */
export const R05: ReadingTest = {
  id: "reading-05",
  skill: "reading",
  title: "Academic Reading Test 5",
  topics: ["The box that changed trade", "Beavers return to Europe's rivers", "Can a machine be creative?"],
  level: "Band 6–7",
  passages: [
    {
      title: "The Box That Changed the World",
      subtitle: "How a plain steel container made global trade cheap.",
      paragraphs: [
        { text: "Until the middle of the twentieth century, loading a ship was slow, expensive and dangerous work. Goods arrived at the port in sacks, barrels, crates and bundles of every shape and size, and teams of dock workers carried them on board piece by piece. A typical cargo ship might spend a week or more in port being loaded and unloaded, and the cost of handling goods at each end of a voyage was often greater than the cost of carrying them across the ocean. Theft was common, and goods were frequently damaged." },
        { text: "The man usually credited with changing this was Malcolm McLean, an American who had built up a large trucking company. Frustrated by the hours his drivers spent waiting at ports, he realised that it would be far more efficient to lift the whole body of a truck onto a ship, rather than unloading its contents. In April 1956 a converted oil tanker, the Ideal X, sailed from Newark to Houston carrying fifty-eight metal containers on its deck. McLean later calculated that loading the ship had cost less than four per cent of the usual price." },
        { text: "McLean was not the first person to put goods into large boxes. Railways in Britain and the United States had experimented with containers since the early 1900s, and the American army used them during the Second World War. What McLean added was a complete system: containers that could be stacked, ships designed to carry them, cranes to lift them and trucks and trains to move them inland without the goods ever being touched. He also understood that the system would only work well if everyone used the same equipment." },
        { text: "For several years, however, different companies built containers in different sizes, which meant that a box from one firm could not easily be carried on another firm's ship. In the late 1960s, after long negotiations, the International Organization for Standardization agreed on common dimensions, including a standard length of twenty feet. Today, cargo capacity is still measured in 'twenty-foot equivalent units', or TEU, and the largest ships can carry more than 24,000 of them." },
        { text: "Not everyone welcomed the change. Container ports needed huge areas of flat land and deep water, so many traditional ports in city centres, such as those in London and New York, declined rapidly, and new ports grew up elsewhere. Tens of thousands of dock workers lost their jobs, and in several countries there were long and bitter strikes. On the other hand, the cost of shipping fell so sharply that it became cheaper to manufacture goods in one country and sell them on the other side of the world. Many economists believe the container did more to encourage global trade than any international trade agreement." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Before containers, it often cost more to handle goods in port than to transport them by sea.", answer: "TRUE", why: "The cost of handling goods at each end was often greater than the cost of carrying them across the ocean.", quote: "the cost of handling goods at each end of a voyage was often greater than the cost of carrying them across the ocean" },
              { n: 2, text: "McLean's interest in containers came from problems in his own business.", answer: "TRUE", why: "He was frustrated by the hours his truck drivers spent waiting at ports.", quote: "Frustrated by the hours his drivers spent waiting at ports" },
              { n: 3, text: "The Ideal X was built especially to carry containers.", answer: "FALSE", why: "It was a converted oil tanker, not a new ship built for containers.", quote: "a converted oil tanker, the Ideal X" },
              { n: 4, text: "The American army stopped using containers after the Second World War.", answer: "NOT GIVEN", why: "The passage says the army used containers during the war, but not whether it stopped afterwards." },
              { n: 5, text: "McLean believed that shared standards were important for his system.", answer: "TRUE", why: "He understood the system would only work well if everyone used the same equipment.", quote: "the system would only work well if everyone used the same equipment" },
              { n: 6, text: "The standard sizes for containers were agreed quickly.", answer: "FALSE", why: "They were agreed after long negotiations.", quote: "after long negotiations" },
              { n: 7, text: "Most of the dock workers who lost their jobs found work in the new ports.", answer: "NOT GIVEN", why: "The passage says tens of thousands lost their jobs, but not what happened to them afterwards." },
            ],
          },
        },
        {
          instruction: "Complete the table below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Containers: key facts",
            lines: [
              "| Topic | Details |",
              "| Before containers | ships could stay in port for a {8} or more; goods were often stolen or damaged |",
              "| First voyage | 1956, from Newark to {9}, with 58 containers |",
              "| McLean's system | stackable boxes, special ships, {10} for lifting, and road and rail links |",
              "| Standard size | a length of {11} feet |",
              "| Effect on ports | old ports declined because new ones needed flat land and deep {12} |",
              "| Effect on workers | many lost jobs; long {13} in some countries |",
            ],
            answers: {
              8: { a: ["week"], why: "A typical cargo ship might spend a week or more in port.", quote: "might spend a week or more in port" },
              9: { a: ["Houston"], why: "The Ideal X sailed from Newark to Houston.", quote: "sailed from Newark to Houston" },
              10: { a: ["cranes"], why: "The system included cranes to lift the containers.", quote: "cranes to lift them" },
              11: { a: ["20", "twenty"], why: "The agreed standard length was twenty feet.", quote: "a standard length of twenty feet" },
              12: { a: ["water"], why: "Container ports needed flat land and deep water.", quote: "huge areas of flat land and deep water" },
              13: { a: ["strikes"], why: "In several countries there were long and bitter strikes.", quote: "there were long and bitter strikes" },
            },
          },
        },
      ],
    },
    {
      title: "The Engineers Come Home",
      subtitle: "After centuries of absence, beavers are back in Europe's rivers, and not everyone is pleased.",
      paragraphs: [
        { label: "A", text: "Few animals change their surroundings as dramatically as the beaver. By cutting down trees and building dams of branches and mud across streams, beavers create ponds where they can build their homes, known as lodges, safe from predators. Over time, a single family can turn a narrow stream into a chain of pools and wetlands. For this reason, ecologists describe beavers as 'ecosystem engineers': species whose activities create habitats for many others." },
        { label: "B", text: "The Eurasian beaver was once common across Europe and northern Asia, but by the early twentieth century it had been hunted almost to extinction. Its fur was valued for hats and coats, and a substance from its glands, called castoreum, was used in perfume and medicine. By 1900, perhaps only 1,200 animals survived, scattered in a few isolated populations in places such as southern Norway, the River Elbe in Germany and the Rhône in France." },
        { label: "C", text: "Legal protection and reintroduction programmes have since brought about a remarkable recovery. Beavers were released in Sweden in the 1920s and in many other countries in the decades that followed. Today there are believed to be more than a million Eurasian beavers. In Britain, where the animal disappeared about four hundred years ago, the first official trial release took place in Scotland in 2009, and in 2022 beavers were given legal protection in England." },
        { label: "D", text: "Supporters of the beaver's return point to a range of benefits. Studies in south-west England led by Professor Richard Brazier found that beaver dams slowed the flow of water during heavy rain, reducing peak floods in towns downstream. The ponds also trap soil and farm chemicals, so the water that leaves them is cleaner than the water that enters. In addition, the wetlands created by beavers support far more insects, frogs and fish than the streams they replace, and they can help the landscape hold water during droughts." },
        { label: "E", text: "Farmers and landowners, however, often see things differently. Beaver dams can flood fields and woodland, and the animals' burrows can weaken riverbanks. In the Tay area of Scotland, where beavers spread after escaping from private collections, some farmers have reported losses of valuable crops. The farmer and campaigner Hamish Ross argues that the benefits are enjoyed by the wider public while the costs fall on a small number of rural businesses, and that compensation schemes have been too slow and too complicated." },
        { label: "F", text: "Managing these conflicts requires practical solutions. One widely used device is the 'flow device', a pipe placed through a dam that keeps the water level in a beaver pond below a certain height without forcing the animals to leave. Where a dam threatens a road or a railway, it may be removed, and in some cases beavers are trapped and moved elsewhere. The ecologist Dr Lena Fischer, who has worked on beaver management in Bavaria, believes that a full-time adviser who can visit landowners quickly is more valuable than any piece of equipment, because trust between people is the real key to living alongside the animals." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has six paragraphs, A–F. Which paragraph contains the following information? You may use any letter more than once.",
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
            ],
            items: [
              { n: 14, text: "reasons why beavers were hunted in the past", answer: "B", why: "Paragraph B mentions fur for hats and coats, and castoreum for perfume and medicine.", quote: "Its fur was valued for hats and coats" },
              { n: 15, text: "a description of how beavers protect themselves from attack", answer: "A", why: "Paragraph A says beavers build homes in ponds safe from predators.", quote: "where they can build their homes, known as lodges, safe from predators" },
              { n: 16, text: "a method of controlling the depth of water behind a dam", answer: "F", why: "Paragraph F describes the flow device, a pipe that keeps the water below a certain height.", quote: "keeps the water level in a beaver pond below a certain height" },
              { n: 17, text: "the date when the beaver was protected by law in one country", answer: "C", why: "Paragraph C says beavers were given legal protection in England in 2022.", quote: "in 2022 beavers were given legal protection in England" },
              { n: 18, text: "an explanation of how beavers improve water quality", answer: "D", why: "Paragraph D says the ponds trap soil and farm chemicals.", quote: "The ponds also trap soil and farm chemicals" },
            ],
          },
        },
        {
          instruction: "Look at the following statements (Questions 19–21) and the list of people below. Match each statement with the correct person, A, B or C.",
          group: {
            kind: "match",
            prompt: "List of people",
            options: [
              { key: "A", text: "Richard Brazier" },
              { key: "B", text: "Hamish Ross" },
              { key: "C", text: "Lena Fischer" },
            ],
            items: [
              { n: 19, text: "Good relationships between people matter more than technical solutions.", answer: "C", why: "Fischer believes trust between people is the real key, more valuable than equipment.", quote: "trust between people is the real key to living alongside the animals" },
              { n: 20, text: "Beaver dams can reduce the risk of flooding in built-up areas.", answer: "A", why: "Brazier's studies found dams reduced peak floods in towns downstream.", quote: "reducing peak floods in towns downstream" },
              { n: 21, text: "The people who pay the price for beavers are not the people who gain.", answer: "B", why: "Ross argues the benefits go to the wider public while costs fall on a few rural businesses.", quote: "the benefits are enjoyed by the wider public while the costs fall on a small number of rural businesses" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "Scientists call beavers {22} because they create habitats for other species.",
              "In 1900, the remaining beavers lived in a few {23}.",
              "Beavers in the Tay area were descended from animals that escaped from {24}.",
              "Ross believes that {25} for landowners has been slow and difficult to get.",
              "Where a dam is a danger to transport, beavers may be {26} and released somewhere else.",
            ],
            answers: {
              22: { a: ["ecosystem engineers"], why: "Ecologists describe beavers as 'ecosystem engineers'.", quote: "ecologists describe beavers as 'ecosystem engineers'" },
              23: { a: ["isolated populations"], why: "About 1,200 survived, scattered in a few isolated populations.", quote: "scattered in a few isolated populations" },
              24: { a: ["private collections"], why: "Beavers spread after escaping from private collections.", quote: "after escaping from private collections" },
              25: { a: ["compensation", "compensation schemes"], why: "Ross says compensation schemes have been too slow and too complicated.", quote: "compensation schemes have been too slow and too complicated" },
              26: { a: ["trapped"], why: "In some cases beavers are trapped and moved elsewhere.", quote: "beavers are trapped and moved elsewhere" },
            },
          },
        },
      ],
    },
    {
      title: "Can a Machine Be Creative?",
      subtitle: "Computers now write poems and paint pictures. Does that make them artists?",
      paragraphs: [
        { label: "A", text: "In 2018, a portrait of an imaginary man in a dark coat sold at auction in New York for $432,500, more than forty times the estimate. The picture had been produced not by a human painter but by a computer program trained on thousands of portraits from the past six centuries. Since then, programs that generate images, music and text from a simple written instruction have become available to anyone with an internet connection. Their output can be striking, and it has reopened an old question: can a machine be creative, or is it merely copying?" },
        { label: "B", text: "Part of the difficulty is that there is no agreed definition of creativity. The cognitive scientist Margaret Boden, whose work has shaped much of the debate, suggests that a creative idea must be new, surprising and valuable. She also distinguishes between different kinds of novelty. An idea may be new only to the person who has it, or it may be new in the whole of human history. Most everyday creativity, Boden points out, is of the first kind, and we do not think it any less creative for that." },
        { label: "C", text: "By Boden's standards, it is hard to deny that some computer output is new and surprising. Programs regularly produce combinations of words and images that no human has made before. Whether that output is valuable is more open to argument, but people clearly value some of it, as the auction price shows. Critics reply that novelty produced by mixing existing material at random is not the same as invention. A program, they argue, cannot know whether what it has made is good; only the humans who choose which results to keep can do that." },
        { label: "D", text: "This objection seems to me weaker than it first appears. Human artists also learn by studying the work of others, and every painter is influenced by thousands of images they have seen. Moreover, many celebrated works of art have depended on chance: the composer John Cage chose notes by throwing coins, and painters have long used accidents of paint and brush to suggest new ideas. If the role of the artist is partly to select, then the person who picks the best of a computer's output is doing something genuinely artistic, even if the machine is not." },
        { label: "E", text: "There is, however, a more serious difference between human and machine creativity, and it concerns intention. When a human writes a poem about grief, the poem usually comes from an experience of loss and from a wish to communicate it to others. A program has no experiences and nothing it wants to say. It produces a poem about grief because grief is a common subject in the texts it has learned from. For many readers, knowing this changes how the poem feels, even if the words are identical to those a person might write." },
        { label: "F", text: "Perhaps, then, the question 'can a machine be creative?' is less useful than asking how machines will change human creativity. Photography did not end painting, as some nineteenth-century critics feared; instead it freed painters from the task of recording exactly what they saw and encouraged new styles. It is too early to say whether generative programs will have a similar effect. What is already clear is that they raise urgent practical questions, about payment for the artists whose work was used to train them and about who owns what they produce, that the law has barely begun to answer." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "The writer mentions the 2018 auction in order to", options: ["show that computer art can be very expensive to produce.", "introduce a question about computer creativity.", "criticise the people who bought the portrait.", "explain how computer programs learn to paint."], answer: "B", why: "After describing the sale and similar programs, the writer says it has reopened the question of whether a machine can be creative.", quote: "it has reopened an old question: can a machine be creative, or is it merely copying?" },
              { n: 28, text: "According to Margaret Boden, most everyday creativity involves ideas that are", options: ["new only to the person who thinks of them.", "new to the whole of humanity.", "more surprising than valuable.", "less important than great inventions."], answer: "A", why: "Boden points out that most everyday creativity is of the first kind: new only to the person who has it.", quote: "Most everyday creativity, Boden points out, is of the first kind" },
              { n: 29, text: "What do critics in paragraph C say about computer programs?", options: ["They cannot produce anything new.", "They are too expensive for most artists.", "They cannot judge the quality of their work.", "They copy the work of a small number of artists."], answer: "C", why: "Critics argue a program cannot know whether what it has made is good.", quote: "A program, they argue, cannot know whether what it has made is good" },
              { n: 30, text: "Why does the writer mention John Cage?", options: ["to show that chance has a place in art", "to give an example of an artist who used computers", "to suggest that music is more creative than painting", "to criticise artists who rely on accidents"], answer: "A", why: "Cage chose notes by throwing coins, an example of celebrated art depending on chance.", quote: "many celebrated works of art have depended on chance" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "The critics' objection in paragraph C is very convincing.", answer: "NO", why: "The writer says this objection seems weaker than it first appears.", quote: "This objection seems to me weaker than it first appears." },
              { n: 32, text: "Choosing the best results from a computer can be a creative act.", answer: "YES", why: "The person who picks the best output is doing something genuinely artistic.", quote: "the person who picks the best of a computer's output is doing something genuinely artistic" },
              { n: 33, text: "The lack of intention is the most important difference between human and machine creativity.", answer: "YES", why: "The writer calls intention the more serious difference between them.", quote: "There is, however, a more serious difference between human and machine creativity, and it concerns intention." },
              { n: 34, text: "Computer-generated poems will soon be more popular than poems written by people.", answer: "NOT GIVEN", why: "The writer discusses how readers feel about such poems but makes no prediction about their popularity." },
            ],
          },
        },
        {
          instruction: "Complete each sentence with the correct ending, A–H, below.",
          group: {
            kind: "match",
            prompt: "Sentence endings",
            options: [
              { key: "A", text: "because it was trained on centuries of earlier paintings." },
              { key: "B", text: "because the subject appears often in its training material." },
              { key: "C", text: "even if they cannot tell who wrote it." },
              { key: "D", text: "by removing the need to show things exactly." },
              { key: "E", text: "about money and ownership." },
              { key: "F", text: "because computers will replace human artists." },
              { key: "G", text: "by making it cheaper to sell paintings." },
              { key: "H", text: "even when the words are the same." },
            ],
            items: [
              { n: 35, text: "The portrait sold in 2018 was produced by a program", answer: "A", why: "The program was trained on thousands of portraits from the past six centuries.", quote: "trained on thousands of portraits from the past six centuries" },
              { n: 36, text: "A program writes a poem about grief", answer: "B", why: "It does so because grief is a common subject in the texts it has learned from.", quote: "because grief is a common subject in the texts it has learned from" },
              { n: 37, text: "Readers may feel differently about a poem written by a machine", answer: "H", why: "Knowing this changes how the poem feels, even if the words are identical.", quote: "even if the words are identical to those a person might write" },
              { n: 38, text: "Photography helped painting to develop", answer: "D", why: "It freed painters from recording exactly what they saw and encouraged new styles.", quote: "it freed painters from the task of recording exactly what they saw" },
              { n: 39, text: "Generative programs have created legal questions", answer: "E", why: "They raise questions about payment for artists and who owns the results.", quote: "about payment for the artists whose work was used to train them and about who owns what they produce" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 40, text: "What is the writer's main purpose in Reading Passage 3?", options: ["to argue that computers will never be truly creative", "to explain how image-generating programs work", "to weigh up arguments about machine creativity", "to persuade artists to use new technology"], answer: "C", why: "The writer sets out Boden's definition, the critics' view and its weaknesses, the point about intention, and ends by reframing the question.", quote: "Perhaps, then, the question 'can a machine be creative?' is less useful than asking how machines will change human creativity." },
            ],
          },
        },
      ],
    },
  ],
};
