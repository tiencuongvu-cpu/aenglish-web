import type { ReadingTest } from "../types";

/** Academic Reading Test 1. Original passages written for A* English. */
export const R01: ReadingTest = {
  id: "reading-01",
  skill: "reading",
  title: "Academic Reading Test 1",
  topics: ["Vertical farming", "What engineers learn from ants", "Too many choices"],
  level: "Band 6–7",
  passages: [
    {
      title: "The Rise of Vertical Farming",
      subtitle: "Can crops grown indoors, in towers of shelves, help feed the cities of the future?",
      paragraphs: [
        { text: "For most of history, farming has meant fields: wide, flat areas of soil exposed to the sun and the rain. Yet in a growing number of cities, lettuce, herbs and strawberries are now being grown in a very different way. In so-called vertical farms, plants grow on shelves stacked one above another inside warehouses, old factories and even shipping containers. Instead of sunlight they receive light from LED lamps, and instead of soil their roots sit in trays of water mixed with nutrients." },
        { text: "The idea is not entirely new. Scientists have grown plants without soil, a method known as hydroponics, since the nineteenth century, and the phrase 'vertical farm' was popularised by an American professor of public health, Dickson Despommier, in the late 1990s. He asked his students to imagine a skyscraper that could feed a whole neighbourhood. At the time, the cost of artificial lighting made such a building impossible in practice. What changed the picture was the falling price of LEDs, which became cheap enough by the 2010s for the first commercial farms to open." },
        { text: "Supporters point to several advantages. Because conditions inside are controlled, crops can be harvested all year round, whatever the weather outside. Growers claim that some farms use up to 95 per cent less water than a traditional field, since the water is collected and reused rather than lost into the ground. Pests are rare in a sealed room, so chemical sprays are seldom needed. And because the farms are built in or near cities, the food travels a much shorter distance to the shops, arriving fresher and with less packaging." },
        { text: "However, the industry faces a serious problem: energy. A field receives its light for free, whereas a vertical farm must pay for every hour of it. Electricity is usually the largest single cost, and in places where power comes mainly from coal or gas, the carbon emissions of an indoor lettuce can be higher than those of one grown outdoors and transported by lorry. Several well-funded companies have closed in recent years after energy prices rose sharply, and critics argue that the business model only works where electricity is both cheap and clean." },
        { text: "There are also limits to what can be grown. Leafy greens are ideal because they grow quickly, are light, and are almost entirely edible. Staple crops such as wheat and rice are another matter. They take months to mature, need enormous amounts of light, and much of the plant, the stalk, is not eaten. One study calculated that growing wheat indoors would cost hundreds of times more than growing it in a field. For the foreseeable future, therefore, vertical farms are likely to complement traditional agriculture rather than replace it." },
        { text: "Even so, the technology is improving. Some farms now use robots to move trays and computer vision to spot sick plants early. Others are experimenting with light 'recipes', changing the colour of the LEDs to make basil more fragrant or lettuce more crunchy. In countries with little farmland, such as Singapore, which imports more than 90 per cent of its food, governments see indoor farming as a way to make the food supply more secure. Whether vertical farms become a common sight may depend less on the plants than on the price of power." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Hydroponics was first developed in the twentieth century.", answer: "FALSE", why: "Plants have been grown without soil since the nineteenth century, not the twentieth.", quote: "Scientists have grown plants without soil, a method known as hydroponics, since the nineteenth century" },
              { n: 2, text: "Dickson Despommier's students designed a building that was later constructed.", answer: "NOT GIVEN", why: "His students were asked to imagine a skyscraper. The passage never says one was built from their design.", quote: "He asked his students to imagine a skyscraper that could feed a whole neighbourhood." },
              { n: 3, text: "Cheaper LED lighting made commercial vertical farms possible.", answer: "TRUE", why: "The falling price of LEDs is what 'changed the picture' and let the first farms open.", quote: "What changed the picture was the falling price of LEDs" },
              { n: 4, text: "Vertical farms save water because it is used again.", answer: "TRUE", why: "Water is collected and reused instead of being lost into the ground.", quote: "the water is collected and reused rather than lost into the ground" },
              { n: 5, text: "Vertical farms never need any chemical sprays.", answer: "FALSE", why: "Sprays are 'seldom' needed, which means rarely, not never.", quote: "so chemical sprays are seldom needed" },
              { n: 6, text: "Food from vertical farms is more expensive in shops than food from fields.", answer: "NOT GIVEN", why: "The passage talks about the farms' costs, but says nothing about shop prices for customers." },
              { n: 7, text: "An indoor lettuce can produce more carbon emissions than an outdoor one.", answer: "TRUE", why: "Where power comes from coal or gas, indoor lettuce can have higher emissions.", quote: "the carbon emissions of an indoor lettuce can be higher than those of one grown outdoors" },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Vertical farming: problems and progress",
            lines: [
              "## Problems",
              "- The biggest cost for most farms is {8}.",
              "- Some companies closed when {9} prices went up.",
              "- Wheat and rice take months to grow, and the {10} of the plant is not eaten.",
              "## Progress",
              "- {11} carry trays around some farms.",
              "- LED colours are changed to make basil smell better or lettuce more {12}.",
              "- Singapore buys most of its food from abroad and wants a more {13} food supply.",
            ],
            answers: {
              8: { a: ["electricity"], why: "Electricity is usually the largest single cost.", quote: "Electricity is usually the largest single cost" },
              9: { a: ["energy"], why: "Companies closed after energy prices rose sharply.", quote: "after energy prices rose sharply" },
              10: { a: ["stalk"], why: "Much of the plant, the stalk, is not eaten.", quote: "much of the plant, the stalk, is not eaten" },
              11: { a: ["robots"], why: "Some farms use robots to move trays.", quote: "Some farms now use robots to move trays" },
              12: { a: ["crunchy"], why: "Light recipes can make lettuce more crunchy.", quote: "make basil more fragrant or lettuce more crunchy" },
              13: { a: ["secure"], why: "Governments see indoor farming as a way to make the food supply more secure.", quote: "a way to make the food supply more secure" },
            },
          },
        },
      ],
    },
    {
      title: "Learning from Ant Colonies",
      subtitle: "Tiny insects with simple brains solve problems that challenge human engineers.",
      paragraphs: [
        { label: "A", text: "A single ant is not a clever creature. Its brain contains around 250,000 nerve cells, compared with roughly 86 billion in a human. It cannot plan ahead, and if it is separated from its colony it soon wanders aimlessly and dies. Yet a colony of ants, sometimes millions strong, can find the shortest route to food, build complex nests with air conditioning, and divide work among its members without any leader telling them what to do. Biologists call this 'collective intelligence': the ability of a group to solve problems that no individual could solve alone." },
        { label: "B", text: "The key to much of this behaviour is a chemical signal called a pheromone. When a foraging ant finds food, it returns to the nest leaving a trail of pheromone behind it. Other ants follow the trail and, if they also find food, add more pheromone on the way back. Because ants on a shorter path complete the journey more quickly, the pheromone on that path builds up faster, attracting still more ants. Meanwhile, the chemical slowly evaporates from longer, less-used routes. Without any ant comparing the options, the colony settles on the best one." },
        { label: "C", text: "In the early 1990s, the Italian computer scientist Marco Dorigo turned this idea into a mathematical method, known as ant colony optimisation. Instead of real insects, his program sent out thousands of 'virtual ants' to explore possible solutions to a problem, such as the shortest route between many cities. Good solutions were rewarded with digital pheromone, so that later ants were more likely to try them. The method is now used to plan delivery routes, to schedule work in factories and to direct data through telephone networks." },
        { label: "D", text: "Ants also offer lessons in robustness. Because no single ant is in charge, the loss of individuals does not stop the colony from working. The American biologist Deborah Gordon, who studied harvester ants in the Arizona desert for more than thirty years, found that colonies adjust the number of ants sent out to look for food according to how quickly foragers return. If food is plentiful, ants come back fast and more are sent out; if it is scarce, fewer leave the nest. Gordon has pointed out that this resembles the way the internet controls the flow of data, although the engineers who designed the internet were not aware of the ants." },
        { label: "E", text: "Some engineers have gone further and built robots that behave like ants. At Harvard University, Radhika Nagpal's team created a group of more than a thousand small, cheap robots called Kilobots. Each robot can only sense its nearest neighbours, but by following a few simple rules, the group can arrange itself into shapes such as a star or a letter. Nagpal's later project took inspiration from termites, whose mounds are built without any plan, to design robots that could construct simple structures by moving bricks." },
        { label: "F", text: "Not everything ants do is a model worth copying, however. Army ants are known for a behaviour called the 'death spiral'. If a group of them loses the pheromone trail, they may begin following each other in a large circle, each ant tracking the one in front, until many die from exhaustion. The same simple rules that usually produce intelligent behaviour can, in unusual conditions, lead the whole group into disaster. Engineers who borrow ideas from ants therefore build in ways to break such loops." },
        { label: "G", text: "What ants show, perhaps, is that intelligence does not have to live inside one brain. It can emerge from many simple parts interacting according to local rules. As we build larger networks of devices, from delivery drones to self-driving cars, this lesson may prove increasingly useful. The challenge will be to design systems that keep the strengths of the ant colony, flexibility and resilience, while avoiding its occasional fatal mistakes." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "When simple rules go wrong" },
              { key: "ii", text: "A computer method based on insect behaviour" },
              { key: "iii", text: "How a chemical helps the group choose a route" },
              { key: "iv", text: "Machines that work together without a plan" },
              { key: "v", text: "Why ants are better than humans at building" },
              { key: "vi", text: "The difference between an individual and a group" },
              { key: "vii", text: "A wider lesson for future technology" },
              { key: "viii", text: "The cost of studying ants in the wild" },
              { key: "ix", text: "A colony that responds to supply" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "vi", why: "A single ant is not clever, but a colony shows collective intelligence.", quote: "the ability of a group to solve problems that no individual could solve alone" },
              { n: 15, text: "Paragraph B", answer: "iii", why: "Pheromone builds up on the shorter path, so the colony settles on the best route.", quote: "Without any ant comparing the options, the colony settles on the best one." },
              { n: 16, text: "Paragraph C", answer: "ii", why: "Dorigo turned the idea into a mathematical method used by computers.", quote: "turned this idea into a mathematical method, known as ant colony optimisation" },
              { n: 17, text: "Paragraph D", answer: "ix", why: "Gordon's harvester ants send out more or fewer foragers depending on how much food there is.", quote: "If food is plentiful, ants come back fast and more are sent out" },
              { n: 18, text: "Paragraph E", answer: "iv", why: "Kilobots and building robots follow simple rules with no central plan.", quote: "by following a few simple rules, the group can arrange itself into shapes" },
              { n: 19, text: "Paragraph F", answer: "i", why: "The death spiral shows simple rules leading to disaster.", quote: "The same simple rules that usually produce intelligent behaviour can, in unusual conditions, lead the whole group into disaster." },
              { n: 20, text: "Paragraph G", answer: "vii", why: "The paragraph applies the lesson to drones and self-driving cars.", quote: "As we build larger networks of devices, from delivery drones to self-driving cars, this lesson may prove increasingly useful." },
            ],
          },
        },
        {
          instruction: "Look at the following statements and the list of people below. Match each statement with the correct person, A, B or C.",
          group: {
            kind: "match",
            prompt: "People",
            options: [
              { key: "A", text: "Marco Dorigo" },
              { key: "B", text: "Deborah Gordon" },
              { key: "C", text: "Radhika Nagpal" },
            ],
            items: [
              { n: 21, text: "noticed a similarity between ant behaviour and a human communication system", answer: "B", why: "Gordon compared foraging to the way the internet controls data.", quote: "Gordon has pointed out that this resembles the way the internet controls the flow of data" },
              { n: 22, text: "used the example of another insect to design machines that build", answer: "C", why: "Nagpal's later project was inspired by termites and moved bricks.", quote: "Nagpal's later project took inspiration from termites" },
              { n: 23, text: "developed a way of finding solutions that rewards successful attempts", answer: "A", why: "In Dorigo's method, good solutions were rewarded with digital pheromone.", quote: "Good solutions were rewarded with digital pheromone" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            title: "The death spiral",
            lines: [
              "If a group of army ants loses the {24}, the ants may start following one another in a circle. Many of them eventually die of {25}. For this reason, engineers who copy ants include methods to break these {26}.",
            ],
            answers: {
              24: { a: ["pheromone trail", "trail"], why: "The spiral starts when they lose the pheromone trail.", quote: "If a group of them loses the pheromone trail" },
              25: { a: ["exhaustion"], why: "They keep circling until many die from exhaustion.", quote: "until many die from exhaustion" },
              26: { a: ["loops"], why: "Engineers build in ways to break such loops.", quote: "Engineers who borrow ideas from ants therefore build in ways to break such loops." },
            },
          },
        },
      ],
    },
    {
      title: "The Psychology of Choice Overload",
      subtitle: "Is more choice always better? Research suggests the answer is more complicated than it seems.",
      paragraphs: [
        { label: "A", text: "Modern consumers face an extraordinary range of options. A large supermarket may stock tens of thousands of products, an online bookshop millions of titles, and a streaming service more films than a person could watch in several lifetimes. The traditional economic view is that this is entirely good news: the more options people have, the more likely they are to find something that matches their preferences exactly. In my view, this assumption deserves closer examination than it usually receives." },
        { label: "B", text: "The modern debate began with a now-famous experiment carried out in a Californian food shop in 1995 by the psychologists Sheena Iyengar and Mark Lepper. On some days, shoppers passing a tasting table were offered six varieties of jam; on others, they were offered twenty-four. The larger display attracted more visitors, but only about three per cent of those who stopped at it went on to buy a jar, compared with around thirty per cent at the smaller display. Too much choice, it seemed, made people less likely to choose at all." },
        { label: "C", text: "The study was widely reported and soon became part of popular business advice. Companies were urged to cut their product ranges, and the phrase 'choice overload' entered everyday language. The psychologist Barry Schwartz argued in an influential book that an abundance of options not only discourages decisions but also makes people less satisfied with the decisions they do make, because they keep imagining the alternatives they gave up." },
        { label: "D", text: "Later research, however, has complicated the story. When other scientists tried to repeat the jam experiment and similar studies, the results were mixed. A review that combined data from fifty studies found that, on average, the effect of the number of options on people's decisions was close to zero. In some experiments more choice reduced buying; in others it made no difference; and in a few it actually increased satisfaction. It would be a mistake, I believe, to conclude from this that choice overload is a myth. A more reasonable conclusion is that it occurs only under certain conditions." },
        { label: "E", text: "Researchers have since tried to identify those conditions. Choice overload appears more likely when the options are difficult to compare, for example when each product differs in several ways at once. It is also more likely when people do not have clear preferences before they start, or when they are under time pressure. By contrast, experts who know exactly what they are looking for tend to welcome a wide selection, and so do people who are shopping simply for enjoyment rather than to complete a task." },
        { label: "F", text: "These findings have practical value. A financial adviser offering a retirement plan with dozens of investment funds might help clients more by grouping the funds into a few clear categories, or by recommending a sensible default option for those who do not wish to choose. Online shops already use filters and 'most popular' labels to reduce the effort of comparison. Such tools do not remove choice; they make it easier to manage. Personally, I find this a more promising approach than simply reducing the number of products on offer." },
        { label: "G", text: "There is, however, a danger in this solution. Whoever designs the categories and defaults has considerable influence over what people end up choosing, and that influence may not always be used in the customer's interest. A default retirement fund with high fees, for instance, could cost savers a great deal over many years. If we accept that some guidance is necessary, we must also insist that it is transparent, so that people can see how and why their options have been arranged." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 27, text: "The idea that more choice is always better should be questioned more carefully.", answer: "YES", why: "The writer says the assumption deserves closer examination.", quote: "In my view, this assumption deserves closer examination than it usually receives." },
              { n: 28, text: "The results of the jam study were exaggerated by the newspapers that reported them.", answer: "NOT GIVEN", why: "The study was widely reported, but the writer gives no view on whether the reports were exaggerated.", quote: "The study was widely reported and soon became part of popular business advice." },
              { n: 29, text: "The mixed results of later studies prove that choice overload does not exist.", answer: "NO", why: "The writer says it would be a mistake to call it a myth.", quote: "It would be a mistake, I believe, to conclude from this that choice overload is a myth." },
              { n: 30, text: "Helping people manage choice is better than simply offering fewer products.", answer: "YES", why: "The writer finds tools that make choice easier more promising than cutting products.", quote: "I find this a more promising approach than simply reducing the number of products on offer." },
              { n: 31, text: "Default options should be made illegal for retirement plans.", answer: "NO", why: "The writer accepts some guidance is necessary and asks for it to be transparent, not banned.", quote: "If we accept that some guidance is necessary, we must also insist that it is transparent" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 32, text: "In the jam experiment, the larger display", options: ["led to more sales than the smaller one.", "attracted more people but led to fewer purchases.", "was only shown at weekends.", "contained cheaper varieties of jam."], answer: "B", why: "More visitors stopped, but only about 3% bought, compared with about 30%.", quote: "The larger display attracted more visitors, but only about three per cent of those who stopped at it went on to buy a jar" },
              { n: 33, text: "According to Barry Schwartz, a large number of options", options: ["makes people more creative.", "is only a problem for expensive products.", "can reduce satisfaction with a decision.", "encourages people to buy more."], answer: "C", why: "People are less satisfied because they keep imagining the alternatives.", quote: "makes people less satisfied with the decisions they do make" },
              { n: 34, text: "What did the review of fifty studies find?", options: ["On average, the number of options had little effect.", "Choice overload happened in every study.", "More choice always increased satisfaction.", "Most of the studies were badly designed."], answer: "A", why: "The average effect was close to zero.", quote: "the effect of the number of options on people's decisions was close to zero" },
              { n: 35, text: "Which people are most likely to welcome a wide selection?", options: ["people who are in a hurry", "people who are unsure what they want", "people who know exactly what they need", "people comparing products that differ in many ways"], answer: "C", why: "Experts who know exactly what they are looking for welcome a wide selection. The other options make overload more likely.", quote: "experts who know exactly what they are looking for tend to welcome a wide selection" },
            ],
          },
        },
        {
          instruction: "Complete each sentence with the correct ending, A–G, below.",
          group: {
            kind: "match",
            prompt: "Endings",
            options: [
              { key: "A", text: "when the options are hard to compare." },
              { key: "B", text: "by giving a sensible choice for people who do not want to decide." },
              { key: "C", text: "because it reduces the effort of comparing products." },
              { key: "D", text: "because those who arrange the options may not act in the customer's interest." },
              { key: "E", text: "because the shop had too few customers." },
              { key: "F", text: "when people are shopping for pleasure." },
              { key: "G", text: "so that people understand how their options were organised." },
            ],
            items: [
              { n: 36, text: "Choice overload is more likely to occur", answer: "A", why: "It is more likely when options are difficult to compare.", quote: "Choice overload appears more likely when the options are difficult to compare" },
              { n: 37, text: "A financial adviser could help clients", answer: "B", why: "By recommending a sensible default option for those who do not wish to choose.", quote: "recommending a sensible default option for those who do not wish to choose" },
              { n: 38, text: "A 'most popular' label is useful", answer: "C", why: "Filters and labels reduce the effort of comparison.", quote: "Online shops already use filters and 'most popular' labels to reduce the effort of comparison." },
              { n: 39, text: "Guiding customers' choices carries a risk", answer: "D", why: "The designers' influence may not be used in the customer's interest.", quote: "that influence may not always be used in the customer's interest" },
              { n: 40, text: "Guidance should be transparent", answer: "G", why: "So that people can see how and why their options were arranged.", quote: "so that people can see how and why their options have been arranged" },
            ],
          },
        },
      ],
    },
  ],
};
