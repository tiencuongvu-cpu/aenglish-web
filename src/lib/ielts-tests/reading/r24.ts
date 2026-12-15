import type { ReadingTest } from "../types";

/** Academic Reading Test 24. Original passages written for A* English. */
export const R24: ReadingTest = {
  id: "reading-24",
  skill: "reading",
  title: "Academic Reading Test 24",
  topics: ["The lift that made skyscrapers possible", "How whales communicate", "Should tourists pay to visit cities?"],
  level: "Band 6–7",
  passages: [
    {
      title: "Going Up",
      subtitle: "Tall buildings would be useless without a safe way to reach the upper floors. The story of the passenger lift is also the story of the modern city.",
      paragraphs: [
        { text: "Machines for lifting goods have existed for thousands of years. The ancient Romans used platforms raised by ropes and pulleys, powered by people or animals, to bring wild animals up into the arena of the Colosseum. Until the nineteenth century, however, such machines were rarely trusted to carry people, because if a rope broke, the platform would fall to the ground." },
        { text: "The problem was solved by an American mechanic, Elisha Otis. In 1852, while working in a bed factory in New York State, he designed a lift with a safety brake: if the rope broke, metal teeth would lock into the sides of the shaft and hold the platform in place. Two years later, at an exhibition in New York, Otis stood on an open platform high above the crowd and ordered the only rope to be cut. The platform dropped a few centimetres and then stopped. The demonstration made his invention famous." },
        { text: "The first passenger lift using Otis's brake was installed in a five-storey shop in New York in 1857. It was powered by steam and moved at about twelve metres per minute, which is slow by today's standards. Electric lifts appeared in the 1880s, and by the early twentieth century they could travel far faster and serve much taller buildings." },
        { text: "The lift changed the value of different floors. Before it, the most desirable rooms in a building were on the lower floors, which were easiest to reach, and the top floors were usually given to servants or rented cheaply. Once people no longer had to climb stairs, upper floors became attractive because they were quieter and had better views and more light. Today, the penthouse at the top of a tower is often the most expensive part of the building." },
        { text: "Lifts also made it possible for cities to grow upwards rather than outwards. Combined with steel frames, which could support much greater weights than brick walls, they led to the first skyscrapers in Chicago and New York at the end of the nineteenth century. Some historians argue that the lift did as much to shape the modern city as the car did, although its influence is far less often noticed." },
        { text: "Engineers continue to look for improvements. In very tall buildings, the heavy steel ropes used to pull lifts become a problem in themselves, because longer ropes weigh so much that a single lift cannot travel more than about five hundred metres. Newer ropes made from carbon fibre are much lighter and may allow lifts to rise a kilometre in one journey. Some companies are also testing lifts that can move sideways as well as up and down, which could change the shape of future buildings." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "The Romans used lifting platforms to carry animals in the Colosseum.", answer: "TRUE", why: "Platforms raised by ropes brought wild animals into the arena.", quote: "to bring wild animals up into the arena of the Colosseum" },
              { n: 2, text: "Before the nineteenth century, people commonly travelled in lifts.", answer: "FALSE", why: "Such machines were rarely trusted to carry people.", quote: "such machines were rarely trusted to carry people" },
              { n: 3, text: "Otis first designed his safety brake while working in a bed factory.", answer: "TRUE", why: "He designed it while working in a bed factory.", quote: "while working in a bed factory in New York State" },
              { n: 4, text: "Otis was injured during his demonstration in New York.", answer: "FALSE", why: "The platform dropped a few centimetres and then stopped.", quote: "The platform dropped a few centimetres and then stopped." },
              { n: 5, text: "The first passenger lift was installed in a hotel.", answer: "FALSE", why: "It was installed in a five-storey shop.", quote: "installed in a five-storey shop in New York in 1857" },
              { n: 6, text: "Otis made a large fortune from his invention.", answer: "NOT GIVEN", why: "Fame is mentioned, but not money." },
              { n: 7, text: "Electric lifts were introduced in the 1880s.", answer: "TRUE", why: "Electric lifts appeared in the 1880s.", quote: "Electric lifts appeared in the 1880s" },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Effects of the lift",
            lines: [
              "_ Before lifts, top floors were often used by {8}.",
              "_ After lifts, upper floors were valued for being quieter, with better views and more {9}.",
              "_ Lifts and {10} frames led to the first skyscrapers.",
              "_ Some historians compare the lift's influence with that of the {11}.",
              "_ A lift on a steel rope cannot travel more than about five {12} metres.",
              "_ New ropes are made from carbon {13}.",
            ],
            answers: {
              8: { a: ["servants"], why: "Top floors were usually given to servants.", quote: "usually given to servants" },
              9: { a: ["light"], why: "Better views and more light.", quote: "better views and more light" },
              10: { a: ["steel"], why: "Combined with steel frames.", quote: "Combined with steel frames" },
              11: { a: ["car"], why: "As much to shape the modern city as the car did.", quote: "as much to shape the modern city as the car did" },
              12: { a: ["hundred"], why: "A single lift cannot travel more than about five hundred metres.", quote: "cannot travel more than about five hundred metres" },
              13: { a: ["fibre", "fiber"], why: "Ropes made from carbon fibre.", quote: "Newer ropes made from carbon fibre" },
            },
          },
        },
      ],
    },
    {
      title: "Songs Beneath the Sea",
      subtitle: "Whales produce some of the loudest and most complex sounds in the animal world. Scientists are only beginning to understand what they mean.",
      paragraphs: [
        { label: "A", text: "Sound travels about four times faster in water than in air, and it can carry over enormous distances. Light, by contrast, fades quickly below the surface, so in the deep ocean it is almost completely dark. For whales, which spend their lives in this environment, sound is therefore the most important way of finding food, keeping in touch with each other and understanding their surroundings." },
        { label: "B", text: "Toothed whales, such as dolphins and sperm whales, use a system called echolocation. They produce rapid clicks and listen for the echoes that bounce back from objects. From these echoes they can work out the size, shape and distance of fish, and even tell the difference between objects made of different materials. Sperm whales produce the loudest clicks of any animal, which may help them find squid in deep water." },
        { label: "C", text: "Baleen whales, which feed by filtering small animals from the water, communicate in a different way. Male humpback whales are famous for their long, complex songs, made up of repeated phrases that can last for up to twenty minutes and be repeated for hours. Blue whales produce very low sounds, many of them too deep for human ears to hear, which may travel hundreds of kilometres." },
        { label: "D", text: "One of the most surprising discoveries is that humpback songs change over time and spread between groups. In the 1990s, researchers in Australia noticed that a few males had begun singing a song that was common among whales off the opposite coast. Within two years, all the males in the eastern group had switched to the new song. Scientists have described this as one of the clearest examples of cultural change in any animal other than humans." },
        { label: "E", text: "Sperm whales also appear to have something like local dialects. They live in family groups, and each group uses its own particular patterns of clicks, known as codas. Groups that share a dialect tend to spend time together, while groups with different dialects usually keep apart, even when they live in the same area of ocean." },
        { label: "F", text: "Human activity is making the ocean much noisier. Ships' engines, oil and gas exploration and military sonar all add sound to the water, and in busy shipping lanes the background noise has roughly doubled every ten years since the 1960s. Studies have shown that some whales call more loudly, or stop calling altogether, when ships pass, and that noise can interfere with their ability to find food." },
        { label: "G", text: "New technology may help. Researchers now use underwater microphones and artificial intelligence to analyse millions of whale sounds, searching for patterns that humans could never detect by listening alone. One project hopes eventually to understand sperm whale codas well enough to identify what they mean. Even if this proves impossible, the recordings are already helping to track whale populations and to guide ships away from areas where whales feed." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "A new tune that catches on" },
              { key: "ii", text: "Seeing with sound" },
              { key: "iii", text: "Why hearing matters more than sight" },
              { key: "iv", text: "Machines that listen" },
              { key: "v", text: "Long songs and deep calls" },
              { key: "vi", text: "A growing disturbance" },
              { key: "vii", text: "Families with their own accents" },
              { key: "viii", text: "How whales sleep underwater" },
              { key: "ix", text: "Laws to protect whales" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "iii", why: "In dark water, sound is the most important sense.", quote: "sound is therefore the most important way of finding food" },
              { n: 15, text: "Paragraph B", answer: "ii", why: "Echolocation: using echoes to find objects.", quote: "use a system called echolocation" },
              { n: 16, text: "Paragraph C", answer: "v", why: "Humpback songs and deep blue whale sounds.", quote: "Blue whales produce very low sounds" },
              { n: 17, text: "Paragraph D", answer: "i", why: "A new song spread through a whole group.", quote: "all the males in the eastern group had switched to the new song" },
              { n: 18, text: "Paragraph E", answer: "vii", why: "Family groups with their own click patterns.", quote: "something like local dialects" },
              { n: 19, text: "Paragraph F", answer: "vi", why: "Human noise in the ocean is increasing.", quote: "Human activity is making the ocean much noisier." },
              { n: 20, text: "Paragraph G", answer: "iv", why: "Microphones and AI analyse whale sounds.", quote: "underwater microphones and artificial intelligence" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 21, text: "What can toothed whales learn from echoes?", options: ["the temperature of the water", "the material an object is made of", "how deep the sea floor is", "where other whales are feeding"], answer: "B", why: "They can tell objects made of different materials apart.", quote: "tell the difference between objects made of different materials" },
              { n: 22, text: "What is said about many blue whale sounds?", options: ["They are too low for people to hear.", "They last for twenty minutes.", "They are made only by males.", "They change every year."], answer: "A", why: "Many are too deep for human ears to hear.", quote: "too deep for human ears to hear" },
              { n: 23, text: "What do sperm whale groups with different dialects usually do?", options: ["compete for food", "share the same songs", "avoid each other", "join together in winter"], answer: "C", why: "Groups with different dialects usually keep apart.", quote: "groups with different dialects usually keep apart" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ Sound moves about {24} times faster in water than in air.",
              "_ The patterns of clicks used by sperm whale families are called {25}.",
              "_ In busy shipping lanes, background noise has doubled every {26} since the 1960s.",
            ],
            answers: {
              24: { a: ["four", "4"], why: "About four times faster in water.", quote: "about four times faster in water than in air" },
              25: { a: ["codas"], why: "Known as codas.", quote: "known as codas" },
              26: { a: ["ten years", "10 years"], why: "Roughly doubled every ten years.", quote: "roughly doubled every ten years" },
            },
          },
        },
      ],
    },
    {
      title: "Should Tourists Pay to Enter Cities?",
      subtitle: "Some of the world's most popular cities now charge visitors a fee. Is this a fair way to manage crowds?",
      paragraphs: [
        { text: "In 2024, Venice became the first city in the world to charge day visitors an entry fee. On the busiest days of the year, tourists who were not staying overnight had to pay five euros to enter the historic centre. The aim, according to the city authorities, was not to raise money but to discourage visitors on peak days and to make the city more liveable for its shrinking population of residents. Other cities facing similar pressures are watching closely." },
        { text: "The problem the fee is meant to address is real. In many popular destinations, the number of visitors has grown far faster than the places themselves can handle. Narrow streets become so crowded that residents struggle to get to work, rents rise as flats are turned into holiday lets, and ordinary shops are replaced by souvenir stalls. In some historic centres, the local population has fallen by half over a few decades, while visitor numbers have kept rising." },
        { text: "Supporters of entry fees argue that tourists, like everyone else, should pay for the services they use. Visitors produce rubbish, use public transport and wear out streets and monuments, but day visitors in particular often spend very little in the places they visit. A fee, they say, simply asks visitors to contribute to the costs they create. I find this argument persuasive, provided the money is clearly spent on the city and its residents rather than disappearing into a general budget." },
        { text: "However, I am less convinced that a small fee will actually reduce crowds. Five euros is a minor expense compared with the cost of travel to a city like Venice, and early figures suggest that visitor numbers on fee days were barely affected. If the aim is genuinely to limit numbers, a fee would need to be much higher, or there would need to be a fixed limit on visitors, with tickets booked in advance, as already happens at many popular museums and archaeological sites." },
        { text: "There is also a question of fairness. A high fee would make it easier for wealthy tourists to visit famous places, while pricing out students, families and people on low incomes. Critics also point out that historic cities belong, in a sense, to the whole world, and that treating them like theme parks with an entrance gate risks turning them into exactly the kind of museum that residents fear. In my view, these concerns are serious, but they do not justify doing nothing." },
        { text: "The best approach is probably a combination of measures. Cities can limit the number of holiday lets, restrict the size of tour groups and cruise ships, and encourage visitors to come outside the peak season or explore less famous neighbourhoods. A modest fee could play a part, especially if the money is visibly spent on housing and services for residents. What matters most is that cities make decisions with their residents in mind, rather than simply trying to attract as many visitors as possible." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "According to the city authorities, what was the main purpose of the Venice fee?", options: ["to raise money for repairs", "to reduce visitors on the busiest days", "to attract wealthier tourists", "to encourage overnight stays"], answer: "B", why: "The aim was to discourage visitors on peak days.", quote: "to discourage visitors on peak days" },
              { n: 28, text: "What problem in historic centres does the writer mention in the second paragraph?", options: ["a lack of hotels", "a falling number of residents", "too few public toilets", "damage caused by cars"], answer: "B", why: "The local population has fallen by half in some places.", quote: "the local population has fallen by half over a few decades" },
              { n: 29, text: "Why do supporters say day visitors in particular should pay?", options: ["They cause more crime.", "They often spend little locally.", "They use more public transport.", "They stay in illegal holiday lets."], answer: "B", why: "Day visitors often spend very little.", quote: "day visitors in particular often spend very little" },
              { n: 30, text: "What did early figures suggest about the Venice fee?", options: ["It greatly reduced crowds.", "It had little effect on visitor numbers.", "It raised more money than expected.", "It caused residents to leave."], answer: "B", why: "Visitor numbers on fee days were barely affected.", quote: "visitor numbers on fee days were barely affected" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "It is reasonable to ask tourists to pay for the costs they create, if the money benefits the city.", answer: "YES", why: "The writer finds the argument persuasive, provided the money is spent on the city.", quote: "I find this argument persuasive, provided the money is clearly spent on the city" },
              { n: 32, text: "A five-euro fee is likely to reduce crowds significantly.", answer: "NO", why: "The writer is not convinced a small fee will reduce crowds.", quote: "I am less convinced that a small fee will actually reduce crowds" },
              { n: 33, text: "Booking systems at museums are unpopular with visitors.", answer: "NOT GIVEN", why: "The writer mentions advance booking at museums but not how visitors feel about it." },
              { n: 34, text: "Concerns about fairness are a good reason for cities to take no action.", answer: "NO", why: "These concerns do not justify doing nothing.", quote: "they do not justify doing nothing" },
              { n: 35, text: "Cities should plan mainly around the needs of their residents.", answer: "YES", why: "What matters most is making decisions with residents in mind.", quote: "make decisions with their residents in mind" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Managing tourist crowds",
            lines: [
              "_ In crowded cities, rents rise as flats become holiday {36}.",
              "_ Ordinary shops are replaced by {37} stalls.",
              "_ Critics warn that a gate could turn cities into theme {38}.",
              "_ Cities could restrict tour groups and cruise {39}.",
              "_ Visitors could be encouraged to explore less famous {40}.",
            ],
            answers: {
              36: { a: ["lets"], why: "Flats are turned into holiday lets.", quote: "flats are turned into holiday lets" },
              37: { a: ["souvenir"], why: "Replaced by souvenir stalls.", quote: "replaced by souvenir stalls" },
              38: { a: ["parks"], why: "Treating them like theme parks.", quote: "treating them like theme parks" },
              39: { a: ["ships"], why: "Restrict the size of tour groups and cruise ships.", quote: "tour groups and cruise ships" },
              40: { a: ["neighbourhoods", "neighborhoods"], why: "Explore less famous neighbourhoods.", quote: "explore less famous neighbourhoods" },
            },
          },
        },
      ],
    },
  ],
};
