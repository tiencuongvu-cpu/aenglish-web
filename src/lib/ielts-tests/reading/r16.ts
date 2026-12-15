import type { ReadingTest } from "../types";

/** Academic Reading Test 16. Original passages written for A* English. */
export const R16: ReadingTest = {
  id: "reading-16",
  skill: "reading",
  title: "Academic Reading Test 16",
  topics: ["The first public libraries", "How octopuses think", "Should we work a four-day week?"],
  level: "Band 6–7",
  passages: [
    {
      title: "Books for Everyone",
      subtitle: "Free public libraries are now so familiar that it is easy to forget how recent and how controversial they once were.",
      paragraphs: [
        { text: "Collections of books and documents have existed for thousands of years. The kings of ancient Assyria kept clay tablets in palace libraries, and the great library of Alexandria, founded in the third century BCE, is said to have held hundreds of thousands of scrolls. But these collections were not open to ordinary people. For most of history, libraries belonged to rulers, religious institutions, universities or wealthy private owners, and access was limited to scholars and those with the right connections." },
        { text: "In the eighteenth century, a new kind of library appeared in Britain and North America. Subscription libraries allowed members to borrow books in return for an annual fee. One of the first, the Library Company of Philadelphia, was founded in 1731 by Benjamin Franklin and a group of friends who wanted to share the cost of buying books. At around the same time, 'circulating libraries' run by booksellers lent popular novels for a small charge. These libraries widened access considerably, but they were still beyond the means of most working people." },
        { text: "The idea that a town should provide a library free of charge, paid for out of local taxes, met strong resistance at first. When the British Parliament debated the Public Libraries Act in 1850, some members argued that taxpayers should not have to pay for other people's reading, while others feared that libraries would become meeting places for political troublemakers. The act that was eventually passed was cautious: it applied only to towns with more than 10,000 inhabitants, and it required a vote of local ratepayers before a library could be opened. Even then, the money raised could be spent on buildings but not on books, which had to come from donations." },
        { text: "Despite these limits, public libraries spread steadily. Supporters argued that they would improve the education of working people, reduce crime and offer an alternative to the pub. Manchester opened one of the first free lending libraries in 1852, and at its opening ceremony the novelist Charles Dickens spoke in support. Over the following decades, the restrictions in the original act were gradually removed, and by the end of the century most large towns in Britain had a public library." },
        { text: "The greatest single boost came from a private individual. Andrew Carnegie, a Scottish-born businessman who had made an enormous fortune from the steel industry in the United States, paid for the construction of more than 2,500 libraries around the world between 1883 and 1929. Carnegie had been allowed to use a private library as a poor boy and believed that libraries gave people the chance to improve themselves. He did, however, set conditions. The town had to provide the land and promise to pay for the library's running costs from taxes every year, so that the building would not be left empty once it was built." },
        { text: "Public libraries have continued to change. Early libraries usually kept books behind a counter, and readers had to ask a librarian to fetch them. Open shelves, where people could browse freely, became common only in the early twentieth century. Today libraries lend films, music and electronic books, provide free internet access and run activities for children and older people. Some commentators predicted that the internet would make them unnecessary, but in many places they have become even more important as community spaces, especially for people without computers at home." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "The library of Alexandria was open to the general public.", answer: "FALSE", why: "Ancient collections such as Alexandria were not open to ordinary people.", quote: "But these collections were not open to ordinary people" },
              { n: 2, text: "Benjamin Franklin founded the Library Company of Philadelphia to reduce the cost of books for its members.", answer: "TRUE", why: "Franklin and his friends wanted to share the cost of buying books.", quote: "wanted to share the cost of buying books" },
              { n: 3, text: "Circulating libraries mainly lent books on science and history.", answer: "FALSE", why: "Circulating libraries lent popular novels.", quote: "lent popular novels for a small charge" },
              { n: 4, text: "Some members of Parliament worried that libraries might attract people with dangerous political views.", answer: "TRUE", why: "Some feared libraries would become meeting places for political troublemakers.", quote: "meeting places for political troublemakers" },
              { n: 5, text: "The 1850 Act allowed local taxes to be spent on books.", answer: "FALSE", why: "The money could be spent on buildings but not on books.", quote: "the money raised could be spent on buildings but not on books" },
              { n: 6, text: "Charles Dickens gave money to help build the Manchester library.", answer: "NOT GIVEN", why: "Dickens spoke at the opening ceremony, but the passage does not say he gave money." },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Andrew Carnegie and later changes",
            lines: [
              "- made his fortune in the {7} industry",
              "- paid for more than {8} libraries",
              "- towns had to give the {9} and pay running costs",
              "- early libraries kept books behind a {10}",
              "- open shelves allowed readers to {11}",
              "- libraries now offer free {12} access",
              "- important as community {13} for people without computers",
            ],
            answers: {
              7: { a: ["steel"], why: "Carnegie made his fortune from the steel industry.", quote: "from the steel industry" },
              8: { a: ["2,500", "2500"], why: "He paid for more than 2,500 libraries.", quote: "more than 2,500 libraries" },
              9: { a: ["land"], why: "The town had to provide the land.", quote: "The town had to provide the land" },
              10: { a: ["counter"], why: "Early libraries kept books behind a counter.", quote: "kept books behind a counter" },
              11: { a: ["browse"], why: "Open shelves let people browse freely.", quote: "where people could browse freely" },
              12: { a: ["internet"], why: "Libraries provide free internet access.", quote: "provide free internet access" },
              13: { a: ["spaces"], why: "Libraries have become more important as community spaces.", quote: "more important as community spaces" },
            },
          },
        },
      ],
    },
    {
      title: "An Alien Intelligence",
      subtitle: "Octopuses can solve puzzles, use tools and escape from tanks. Their minds work in a way that is very different from ours.",
      paragraphs: [
        { label: "A", text: "Of all the animals without a backbone, the octopus is the one most often described as intelligent. Aquarium keepers tell stories of octopuses that unscrew the lids of jars to reach food, squirt water at particular members of staff they dislike, and climb out of their tanks at night to raid neighbouring ones. Such stories are hard to test scientifically, but controlled experiments have confirmed that octopuses can learn to solve problems, remember what they have learned and adapt their behaviour to new situations." },
        { label: "B", text: "What makes octopus intelligence so interesting to scientists is that it evolved separately from our own. The last common ancestor of humans and octopuses lived more than 500 million years ago and was probably a simple worm-like creature with a very basic nervous system. The large brains of mammals and birds on one side, and of octopuses on the other, therefore developed independently. Studying the octopus is, as one researcher has put it, the closest we may come to meeting an intelligent alien." },
        { label: "C", text: "The octopus nervous system is organised very differently from ours. An octopus has around 500 million nerve cells, roughly the same number as a dog, but only about a third of them are in its brain. The rest are in its eight arms. Each arm can taste and touch, and appears to be able to make some decisions on its own. In one experiment, an arm that had been separated from the body continued to reach for food and pass it towards where the mouth would have been. This suggests that the octopus brain may give general instructions while the arms work out the details." },
        { label: "D", text: "Octopuses have also been observed using objects as tools, which was once thought to be a skill limited to humans and a few other animals. In Indonesia, researchers filmed veined octopuses carrying empty coconut shell halves across the sea floor, sometimes for considerable distances, and then assembling them into a shelter when they needed protection. Because the octopus carries the shells before it needs them, this behaviour suggests a degree of planning." },
        { label: "E", text: "Perhaps the most striking ability of the octopus is its skill at disguise. Its skin contains thousands of special cells that can change colour in a fraction of a second, and it can also change the texture of its skin to look like rock, sand or seaweed. Remarkably, octopuses appear to be colour-blind, having only one type of light-sensitive cell in their eyes. How they match the colours of their surroundings so accurately remains a puzzle, although some scientists believe that the skin itself may be able to detect light." },
        { label: "F", text: "In some ways octopus intelligence seems surprising, because most species live very short lives. Many live for only one or two years, and females usually die soon after their eggs hatch. They also receive no care or teaching from their parents. Scientists have suggested that intelligence may have developed because octopuses, unlike their shelled ancestors, have no hard protection and must rely on their wits to find food and avoid being eaten." },
        { label: "G", text: "The growing recognition of octopus intelligence has had practical consequences. In 2021 a government-commissioned review in the United Kingdom concluded that octopuses, along with crabs and lobsters, are able to feel pain and distress. As a result, they were included in a law that recognises animals as sentient beings. The findings have also fuelled debate about plans to farm octopuses for food, which critics argue would cause suffering to animals that are curious, solitary and easily bored in captivity." },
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
              { n: 14, text: "a change in the law resulting from research", answer: "G", why: "Octopuses were included in a law recognising animals as sentient.", quote: "they were included in a law that recognises animals as sentient beings" },
              { n: 15, text: "an unexplained ability", answer: "E", why: "How colour-blind octopuses match colours remains a puzzle.", quote: "remains a puzzle" },
              { n: 16, text: "examples of behaviour reported by people who look after octopuses", answer: "A", why: "Aquarium keepers tell stories of octopuses unscrewing jars and escaping tanks.", quote: "Aquarium keepers tell stories" },
              { n: 17, text: "evidence that an octopus can prepare for a future need", answer: "D", why: "Carrying shells before it needs them suggests planning.", quote: "this behaviour suggests a degree of planning" },
              { n: 18, text: "a possible reason why octopuses became intelligent", answer: "F", why: "Without hard protection, octopuses rely on their wits.", quote: "must rely on their wits to find food and avoid being eaten" },
              { n: 19, text: "the time since humans and octopuses shared an ancestor", answer: "B", why: "The last common ancestor lived more than 500 million years ago.", quote: "lived more than 500 million years ago" },
            ],
          },
        },
        {
          instruction: "Choose TWO letters, A–E.",
          group: {
            kind: "multi",
            ns: [20, 21],
            text: "Which TWO statements about the octopus nervous system are made in the passage?",
            options: ["Most of its nerve cells are found outside the brain.", "It has more nerve cells than a dog.", "Its arms can sense taste.", "Its brain controls every movement of the arms.", "It is similar to the nervous system of birds."],
            answer: ["A", "C"],
            why: "Only about a third of the nerve cells are in the brain, and each arm can taste and touch. It has roughly the same number as a dog, and the brain gives only general instructions.",
            quote: "only about a third of them are in its brain",
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "_ Veined octopuses in Indonesia were filmed carrying {22} halves.",
              "_ Octopuses can alter both the colour and the {23} of their skin.",
              "_ Octopuses seem to be {24}, with only one type of light-sensitive cell.",
              "_ Many octopuses live for only one or two years and get no care from their {25}.",
              "_ Critics say farmed octopuses would be easily {26} in captivity.",
            ],
            answers: {
              22: { a: ["coconut shell"], why: "They carried empty coconut shell halves.", quote: "carrying empty coconut shell halves" },
              23: { a: ["texture"], why: "It can change the texture of its skin.", quote: "change the texture of its skin" },
              24: { a: ["colour-blind", "color-blind"], why: "Octopuses appear to be colour-blind.", quote: "octopuses appear to be colour-blind" },
              25: { a: ["parents"], why: "They receive no care or teaching from their parents.", quote: "no care or teaching from their parents" },
              26: { a: ["bored"], why: "Critics say octopuses are easily bored in captivity.", quote: "easily bored in captivity" },
            },
          },
        },
      ],
    },
    {
      title: "Four Days a Week",
      subtitle: "Trials of a shorter working week have produced encouraging results. An economist considers whether the idea can work everywhere.",
      paragraphs: [
        { text: "A century ago, a working week of six days was normal in most industrial countries. The move to a five-day week, which spread during the twentieth century, was resisted by many employers, who predicted that productivity would fall. In fact, it generally rose. Today a growing number of campaigners argue that the time has come to take the next step: a four-day week, with no reduction in pay. Several large trials have been carried out in recent years, and their results deserve to be taken seriously, though not, in my view, accepted without question." },
        { text: "The best-known trial took place in the United Kingdom in 2022, when around 60 companies with nearly 3,000 employees reduced working hours by about a fifth for six months while keeping pay the same. At the end, the great majority of the companies chose to continue with the shorter week. Employees reported less stress and better sleep, and the number of staff leaving their jobs fell sharply. Crucially, revenue at the participating companies stayed broadly the same, suggesting that the same amount of work was being done in less time." },
        { text: "How is this possible? Supporters point out that much of the working day is not productive. Long meetings, constant emails and interruptions waste a great deal of time, and tired employees work more slowly and make more mistakes. When people know they have only four days, they tend to cut out unnecessary tasks and concentrate on what matters. Many companies in the trial reduced the length of meetings or introduced periods of the day when staff were not disturbed." },
        { text: "I find these arguments persuasive as far as they go, but I have three reservations. The first concerns the companies that took part. They volunteered to do so, which means they were probably the kind of organisations already open to new ways of working and confident that it would succeed. We cannot assume that the results would be the same if a four-day week were imposed on every business. The second is that the trials were relatively short. It is possible that the enthusiasm of the first few months would fade, and that old habits would return." },
        { text: "My third and most serious concern is that the trials were dominated by office-based work, such as marketing, software and finance. In these jobs, output is flexible, and it is possible to do the same work faster. But in many jobs, the work cannot be compressed. A nurse cannot care for patients in four days instead of five, and a bus cannot run its route faster because the driver is better rested. In such sectors, a four-day week would mean hiring more staff, which would raise costs considerably. Public services, which are often short of money already, would find this particularly difficult." },
        { text: "None of this means the idea should be dismissed. A shorter week may well suit many office-based businesses, and the evidence on well-being is strong. But governments should be cautious about making it a legal requirement. A better approach would be to encourage employers to experiment, to give employees the right to ask for flexible arrangements and to study the long-term results carefully. The five-day week did not arrive overnight, and neither should its successor." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              {
                n: 27,
                text: "What does the writer say about the move to a five-day week?",
                options: ["It was welcomed by most employers.", "It led to a fall in productivity.", "Employers' predictions about it proved wrong.", "It happened at the same time in all countries."],
                answer: "C",
                why: "Employers predicted productivity would fall, but it generally rose.",
                quote: "In fact, it generally rose",
              },
              {
                n: 28,
                text: "What happened at the end of the UK trial?",
                options: ["Most companies returned to a five-day week.", "Most companies kept the shorter week.", "Revenue rose sharply.", "Many employees left their jobs."],
                answer: "B",
                why: "The great majority of companies chose to continue with the shorter week.",
                quote: "the great majority of the companies chose to continue with the shorter week",
              },
              {
                n: 29,
                text: "According to supporters, why can people do the same work in four days?",
                options: ["They work longer hours each day.", "They spend less time on unproductive activities.", "They are paid more.", "They use new computer software."],
                answer: "B",
                why: "People cut out unnecessary tasks and concentrate on what matters.",
                quote: "they tend to cut out unnecessary tasks and concentrate on what matters",
              },
              {
                n: 30,
                text: "Why does the writer mention nurses and bus drivers?",
                options: ["to show that some work cannot be done more quickly", "to show that these workers support a four-day week", "to suggest that they are paid too little", "to give examples of companies in the trial"],
                answer: "A",
                why: "The writer says that in many jobs the work cannot be compressed.",
                quote: "in many jobs, the work cannot be compressed",
              },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "The results of the four-day week trials should be accepted without any doubts.", answer: "NO", why: "The writer says the results should be taken seriously but not accepted without question.", quote: "though not, in my view, accepted without question" },
              { n: 32, text: "The companies in the trials may not have been typical of businesses in general.", answer: "YES", why: "They volunteered and were probably already open to new ways of working.", quote: "We cannot assume that the results would be the same if a four-day week were imposed on every business" },
              { n: 33, text: "A four-day week would be cheaper for public services.", answer: "NO", why: "Public services would find the extra staffing costs particularly difficult.", quote: "Public services, which are often short of money already, would find this particularly difficult" },
              { n: 34, text: "Younger employees benefit more from a four-day week than older employees.", answer: "NOT GIVEN", why: "The writer does not compare employees by age." },
              { n: 35, text: "Governments should not make the four-day week compulsory at present.", answer: "YES", why: "The writer says governments should be cautious about making it a legal requirement.", quote: "governments should be cautious about making it a legal requirement" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "The four-day week: evidence and doubts",
            lines: [
              "In the UK trial, employees reported less {36} and better sleep, while the companies' {37} stayed about the same. However, the trials lasted only six months, and the writer suspects that early {38} might fade.",
              "Most work in the trials was in areas such as marketing, software and {39}, where output is flexible. The writer suggests that employees should have the right to ask for {40} arrangements, and that the long-term results should be studied carefully.",
            ],
            answers: {
              36: { a: ["stress"], why: "Employees reported less stress and better sleep.", quote: "Employees reported less stress and better sleep" },
              37: { a: ["revenue"], why: "Revenue stayed broadly the same.", quote: "revenue at the participating companies stayed broadly the same" },
              38: { a: ["enthusiasm"], why: "The enthusiasm of the first few months might fade.", quote: "the enthusiasm of the first few months would fade" },
              39: { a: ["finance"], why: "The trials were dominated by office-based work, such as marketing, software and finance.", quote: "such as marketing, software and finance" },
              40: { a: ["flexible"], why: "Employees should have the right to ask for flexible arrangements.", quote: "the right to ask for flexible arrangements" },
            },
          },
        },
      ],
    },
  ],
};
