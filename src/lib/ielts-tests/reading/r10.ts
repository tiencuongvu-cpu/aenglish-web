import type { ReadingTest } from "../types";

/** Academic Reading Test 10. Original passages written for A* English. */
export const R10: ReadingTest = {
  id: "reading-10",
  skill: "reading",
  title: "Academic Reading Test 10",
  topics: ["The Great Stink of London", "Building with wood again", "Can money buy happiness?"],
  level: "Band 7–8+",
  passages: [
    {
      title: "The Great Stink of London",
      subtitle: "How a hot summer forced a city to rebuild what lay beneath its streets.",
      paragraphs: [
        { text: "In the summer of 1858, London experienced a period of unusually hot weather. The River Thames, which ran through the centre of the city, had for decades received the waste of more than two million people. As temperatures rose, the smell from the river became so overwhelming that the period became known as 'the Great Stink'. In the Houses of Parliament, which stand beside the river, the curtains were soaked in a chemical called chloride of lime in an attempt to block the smell, and there were serious discussions about moving parliament out of London." },
        { text: "The problem had grown worse during the first half of the nineteenth century. London's population had more than doubled, and the introduction of the flushing toilet, which became popular from the 1840s, had greatly increased the amount of water entering the old system of drains. Many of these drains emptied directly into the Thames. At the same time, much of the city's drinking water was taken from the same river." },
        { text: "London had suffered several outbreaks of cholera, a disease that killed tens of thousands of people in 1849 and 1854. At the time, most doctors believed that cholera was spread by 'miasma', or bad air. The doctor John Snow had argued that the disease was carried by contaminated water, and in 1854 he traced one outbreak to a single public water pump in Soho. He persuaded the local authorities to remove the pump's handle, and the outbreak declined. However, his theory was not widely accepted during his lifetime." },
        { text: "Ironically, it was the belief in miasma that finally led to action. Because politicians thought that the smell itself was dangerous, the Great Stink convinced them that something had to be done. Within weeks, parliament passed a law giving the Metropolitan Board of Works the power and money to build a new sewer system. The project was led by the board's chief engineer, Joseph Bazalgette, who had drawn up plans several years earlier." },
        { text: "Bazalgette's design was based on a network of large sewers running parallel to the river, which collected waste from the smaller drains before it could reach the Thames. The waste was then carried east, away from the centre, to be released into the river further downstream. Some of the sewers were built inside new embankments along the river, which also provided new roads and space for an underground railway. In total, the system included around 130 kilometres of main sewers and more than 1,700 kilometres of smaller street sewers." },
        { text: "One of Bazalgette's most important decisions concerned the size of the pipes. Having calculated the diameter he thought necessary, he then doubled it, arguing that the work would only be done once and that the city might grow. This decision meant that the system was able to cope with London's growth for more than a century. Cholera largely disappeared from the city after the main system was completed, although the reason, cleaner water rather than cleaner air, was only fully understood later." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Politicians thought about moving parliament away from London.", answer: "TRUE", why: "There were serious discussions about moving parliament out of London.", quote: "there were serious discussions about moving parliament out of London" },
              { n: 2, text: "The use of flushing toilets increased the water flowing into the drains.", answer: "TRUE", why: "The flushing toilet greatly increased the amount of water entering the drains.", quote: "had greatly increased the amount of water entering the old system of drains" },
              { n: 3, text: "More people died of cholera in 1854 than in 1849.", answer: "NOT GIVEN", why: "The passage gives a combined figure but does not compare the two outbreaks." },
              { n: 4, text: "Most doctors in the 1850s agreed with John Snow.", answer: "FALSE", why: "Most doctors believed in miasma, and Snow's theory was not widely accepted.", quote: "his theory was not widely accepted during his lifetime" },
              { n: 5, text: "Bazalgette had prepared his plans before the Great Stink.", answer: "TRUE", why: "He had drawn up plans several years earlier.", quote: "who had drawn up plans several years earlier" },
              { n: 6, text: "The new sewers carried waste to farms outside London.", answer: "FALSE", why: "The waste was released into the river further downstream.", quote: "to be released into the river further downstream" },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "London's sewers",
            lines: [
              "## The problem",
              "- London's {7} more than doubled in the early 1800s",
              "- people's drinking water came from the Thames",
              "- Snow linked an outbreak to a water {8} in Soho",
              "## The solution",
              "- a new law gave the Board of Works power and {9}",
              "- main sewers ran {10} to the river",
              "- some sewers were built inside {11}, which also carried roads and a railway",
              "- Bazalgette {12} the size of the pipes he had calculated",
              "- cholera disappeared because the {13} was cleaner",
            ],
            answers: {
              7: { a: ["population"], why: "London's population had more than doubled.", quote: "London's population had more than doubled" },
              8: { a: ["pump"], why: "Snow traced an outbreak to a single public water pump in Soho.", quote: "a single public water pump in Soho" },
              9: { a: ["money"], why: "The law gave the board the power and money to build a sewer system.", quote: "the power and money to build a new sewer system" },
              10: { a: ["parallel"], why: "Large sewers ran parallel to the river.", quote: "running parallel to the river" },
              11: { a: ["embankments"], why: "Some sewers were built inside new embankments along the river.", quote: "built inside new embankments along the river" },
              12: { a: ["doubled"], why: "Having calculated the diameter, he doubled it.", quote: "he then doubled it" },
              13: { a: ["water"], why: "The reason was cleaner water rather than cleaner air.", quote: "cleaner water rather than cleaner air" },
            },
          },
        },
      ],
    },
    {
      title: "Building With Wood Again",
      subtitle: "Engineered timber is allowing architects to build tall buildings from trees.",
      paragraphs: [
        { label: "A", text: "For most of the twentieth century, tall buildings meant steel and concrete. Wood was associated with houses and small structures, and many countries' building rules strictly limited the height of timber buildings because of the risk of fire. In the past two decades, however, a new generation of wooden buildings has begun to rise in cities around the world. In 2022, an 86-metre tower in the American city of Milwaukee became the tallest timber building in the world, and taller projects are already being planned." },
        { label: "B", text: "What has made this possible is a group of materials known as 'mass timber'. The most important is cross-laminated timber, or CLT, which was developed in Austria and Germany in the 1990s. It is made by gluing layers of wooden boards together, with each layer placed at right angles to the one below. This arrangement makes the panels strong in both directions and much less likely to bend or split than ordinary wood. Panels can be as large as eighteen metres long and are cut to precise shapes in factories using computer-controlled machines." },
        { label: "C", text: "Supporters of mass timber point first to its environmental benefits. The production of cement and steel is responsible for a significant share of global carbon dioxide emissions; cement alone accounts for around eight per cent. Trees, by contrast, absorb carbon dioxide as they grow, and much of this carbon remains stored in the wood for as long as the building stands. Studies suggest that using timber instead of concrete for the structure of a mid-rise building can reduce the emissions linked to its construction by between a quarter and a half." },
        { label: "D", text: "There are also practical advantages. Because the panels are made in factories and arrive ready to assemble, timber buildings can be constructed much more quickly than concrete ones, with fewer workers and less noise and dust on site. Wood is also much lighter than concrete, around a fifth of the weight, which means that smaller foundations are needed. This makes it possible to add extra floors on top of existing buildings, a technique increasingly used in crowded European cities." },
        { label: "E", text: "The most common concern is fire. Yet large pieces of timber behave very differently in a fire from the thin wooden beams of an ordinary house. When a thick panel burns, its surface forms a layer of charcoal that protects the wood inside and slows the burning. Engineers can calculate how fast this will happen and make panels thick enough to keep their strength for a set period, typically two hours, which allows people to escape and firefighters to arrive. Steel, in contrast, loses much of its strength at high temperatures. Even so, insurers remain cautious, and in some countries the cost of insuring timber buildings is higher." },
        { label: "F", text: "Other questions remain. Some scientists have challenged the environmental claims, pointing out that the benefits depend on how forests are managed. If trees are cut down faster than they grow back, or if natural forests are replaced by plantations, the carbon savings may be much smaller than claimed. There is also limited experience of how mass timber buildings perform over many decades, particularly if water gets into the structure, which can lead to rot." },
        { label: "G", text: "Most architects working with timber do not expect it to replace concrete and steel completely. Many of the tallest timber buildings are in fact 'hybrids', with concrete cores containing lifts and stairs and concrete foundations. The aim, they say, is to use each material where it works best. Given that the world will need to construct the equivalent of a new city the size of Paris every week for the next forty years to house its growing urban population, even a partial shift towards timber could make a considerable difference." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for paragraphs B–G from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Faster, lighter and cleaner to build" },
              { key: "ii", text: "Combining materials rather than replacing them" },
              { key: "iii", text: "A material made in layers" },
              { key: "iv", text: "Why wood is cheaper than steel" },
              { key: "v", text: "Doubts about the long-term picture" },
              { key: "vi", text: "Behaviour in a fire" },
              { key: "vii", text: "A smaller impact on the climate" },
              { key: "viii", text: "New rules for architects" },
            ],
            items: [
              { n: 14, text: "Paragraph B", answer: "iii", why: "Paragraph B explains how CLT is made from glued layers of boards.", quote: "It is made by gluing layers of wooden boards together" },
              { n: 15, text: "Paragraph C", answer: "vii", why: "Paragraph C describes lower emissions and carbon stored in wood.", quote: "Supporters of mass timber point first to its environmental benefits." },
              { n: 16, text: "Paragraph D", answer: "i", why: "Paragraph D covers quicker construction, less dust and lighter weight.", quote: "There are also practical advantages." },
              { n: 17, text: "Paragraph E", answer: "vi", why: "Paragraph E explains how thick timber behaves when it burns.", quote: "The most common concern is fire." },
              { n: 18, text: "Paragraph F", answer: "v", why: "Paragraph F raises questions about forestry and long-term performance.", quote: "Other questions remain." },
              { n: 19, text: "Paragraph G", answer: "ii", why: "Paragraph G describes hybrid buildings using each material where it works best.", quote: "The aim, they say, is to use each material where it works best." },
            ],
          },
        },
        {
          instruction: "Choose TWO letters, A–E.",
          group: {
            kind: "multi",
            ns: [20, 21],
            text: "Which TWO advantages of timber construction are mentioned in paragraph D?",
            options: ["Fewer people are needed on site.", "Timber is cheaper to buy than concrete.", "Buildings stay cooler in summer.", "Less substantial foundations are required.", "Timber buildings need less maintenance."],
            answer: ["A", "D"],
            why: "Timber buildings need fewer workers on site, and wood's lightness means smaller foundations.",
            quote: "smaller foundations are needed",
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "CLT was first developed in Austria and Germany in the {22}.",
              "Cement production causes around {23} per cent of global carbon dioxide emissions.",
              "Wood weighs about {24} as much as concrete.",
              "When a thick timber panel burns, a layer of {25} forms on the surface.",
              "If water enters a timber building, it may cause {26}.",
            ],
            answers: {
              22: { a: ["1990s"], why: "CLT was developed in Austria and Germany in the 1990s.", quote: "developed in Austria and Germany in the 1990s" },
              23: { a: ["eight", "8"], why: "Cement alone accounts for around eight per cent.", quote: "cement alone accounts for around eight per cent" },
              24: { a: ["a fifth", "one fifth", "1/5"], why: "Wood is around a fifth of the weight of concrete.", quote: "around a fifth of the weight" },
              25: { a: ["charcoal"], why: "Its surface forms a layer of charcoal that protects the wood inside.", quote: "its surface forms a layer of charcoal" },
              26: { a: ["rot"], why: "Water getting into the structure can lead to rot.", quote: "which can lead to rot" },
            },
          },
        },
      ],
    },
    {
      title: "Can Money Buy Happiness?",
      subtitle: "Economists and psychologists have spent decades trying to answer an old question.",
      paragraphs: [
        { label: "A", text: "In 1974, the economist Richard Easterlin published a paper that challenged a basic assumption of economics. Looking at data from the United States, he found that although average incomes had risen considerably since the 1940s, the share of people describing themselves as 'very happy' had hardly changed. Within a country at any one time, richer people tended to be happier than poorer people, but as a whole nation grew richer, it did not seem to become happier. This apparent contradiction became known as the 'Easterlin paradox'." },
        { label: "B", text: "Easterlin's explanation was that happiness depends less on absolute income than on income compared with other people. If everyone's income rises together, nobody feels better off relative to their neighbours. People also adapt quickly to improvements in their situation: a pay rise brings pleasure at first, but within a year or two it comes to feel normal, and expectations rise accordingly. Psychologists sometimes call this the 'hedonic treadmill', the idea that we must keep moving simply to stay in the same place." },
        { label: "C", text: "Later research has questioned the paradox. In 2008, the economists Betsey Stevenson and Justin Wolfers analysed data from far more countries over longer periods and concluded that richer countries are, on average, happier than poorer ones, and that economic growth is generally associated with rising life satisfaction. Easterlin has continued to defend his original finding, arguing that over periods of ten years or more the relationship disappears. The debate is still not fully settled, partly because 'happiness' can be measured in different ways." },
        { label: "D", text: "An important distinction is between two kinds of wellbeing. One is life evaluation: how satisfied people are when they think about their life as a whole. The other is emotional wellbeing: how often people experience feelings such as joy, stress or sadness in their daily lives. A widely reported 2010 study by Daniel Kahneman and Angus Deaton found that life evaluation continued to rise with income, but emotional wellbeing stopped improving above an annual income of around 75,000 dollars. More recent research using different methods, however, has found that for most people emotional wellbeing too continues to rise with income, though more slowly at higher levels." },
        { label: "E", text: "How money is spent may matter as much as how much people have. Studies by the psychologist Elizabeth Dunn and her colleagues suggest that spending money on experiences, such as holidays or concerts, tends to bring more lasting satisfaction than spending on material goods. Spending on other people also appears to increase happiness. In one experiment, participants who were given a small sum and told to spend it on someone else reported feeling happier at the end of the day than those told to spend it on themselves. Buying time, for example by paying someone to do tasks that people dislike, is another form of spending linked to greater wellbeing." },
        { label: "F", text: "None of this means that money is unimportant. For people living in poverty, additional income makes a clear and substantial difference to wellbeing, reducing stress and making it possible to meet basic needs. What the research suggests is that beyond a certain point, other factors become relatively more important: health, relationships, meaningful work and a sense of control over one's life. Personally, I find this reassuring, as it suggests that some of the things that matter most are available to people regardless of their wealth. Governments in several countries, including New Zealand, have begun to include measures of wellbeing alongside economic growth when setting policy." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "What did Easterlin find about the United States?", options: ["Richer people were no happier than poorer people.", "Rising incomes did not make the country happier.", "Happiness fell as incomes rose.", "Most people said they were very happy."], answer: "B", why: "Average incomes rose but the share of very happy people hardly changed.", quote: "the share of people describing themselves as 'very happy' had hardly changed" },
              { n: 28, text: "The 'hedonic treadmill' refers to the way people", options: ["work harder as they earn more.", "compare themselves with their neighbours.", "get used to improvements and expect more.", "spend more money as they earn more."], answer: "C", why: "A pay rise comes to feel normal and expectations rise accordingly.", quote: "it comes to feel normal, and expectations rise accordingly" },
              { n: 29, text: "Why does the writer say the debate is not fully settled?", options: ["The data from many countries is unreliable.", "Happiness can be measured in more than one way.", "Easterlin has changed his mind.", "Economic growth has slowed."], answer: "B", why: "Partly because happiness can be measured in different ways.", quote: "partly because 'happiness' can be measured in different ways" },
            ],
          },
        },
        {
          instruction: "Look at the following findings (Questions 30–34) and the list of researchers below. Match each finding with the correct researcher or researchers, A–E.",
          group: {
            kind: "match",
            prompt: "List of researchers",
            options: [
              { key: "A", text: "Richard Easterlin" },
              { key: "B", text: "Betsey Stevenson and Justin Wolfers" },
              { key: "C", text: "Daniel Kahneman and Angus Deaton" },
              { key: "D", text: "Elizabeth Dunn and colleagues" },
              { key: "E", text: "the New Zealand government" },
            ],
            items: [
              { n: 30, text: "Day-to-day feelings stopped improving above a certain income.", answer: "C", why: "Kahneman and Deaton found emotional wellbeing stopped improving above about 75,000 dollars.", quote: "emotional wellbeing stopped improving above an annual income of around 75,000 dollars" },
              { n: 31, text: "Wealthier nations tend to be happier on average.", answer: "B", why: "Stevenson and Wolfers concluded richer countries are, on average, happier.", quote: "richer countries are, on average, happier than poorer ones" },
              { n: 32, text: "Spending money on others can make people feel better.", answer: "D", why: "Dunn's experiment found spending on someone else increased happiness.", quote: "Spending on other people also appears to increase happiness." },
              { n: 33, text: "The link between growth and happiness disappears over long periods.", answer: "A", why: "Easterlin argues that over ten years or more the relationship disappears.", quote: "over periods of ten years or more the relationship disappears" },
              { n: 34, text: "Policy decisions should consider wellbeing as well as growth.", answer: "E", why: "New Zealand includes measures of wellbeing alongside economic growth when setting policy.", quote: "include measures of wellbeing alongside economic growth when setting policy" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 35, text: "Recent research supports the 75,000-dollar limit for emotional wellbeing.", answer: "NO", why: "More recent research found emotional wellbeing continues to rise with income for most people.", quote: "for most people emotional wellbeing too continues to rise with income" },
              { n: 36, text: "Buying experiences usually brings longer satisfaction than buying things.", answer: "YES", why: "Spending on experiences tends to bring more lasting satisfaction than material goods.", quote: "tends to bring more lasting satisfaction than spending on material goods" },
              { n: 37, text: "Extra money has little effect on people in poverty.", answer: "NO", why: "For people in poverty, extra income makes a clear and substantial difference.", quote: "additional income makes a clear and substantial difference to wellbeing" },
              { n: 38, text: "It is encouraging that some important sources of happiness do not depend on wealth.", answer: "YES", why: "The writer finds it reassuring that some things that matter most are available regardless of wealth.", quote: "Personally, I find this reassuring" },
              { n: 39, text: "People in New Zealand are happier than people in most other countries.", answer: "NOT GIVEN", why: "New Zealand is mentioned only for its policy, not its happiness levels." },
            ],
          },
        },
        {
          instruction: "Complete the sentence below. Choose ONE WORD ONLY from the passage.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            lines: [
              "Paying someone to do disliked tasks is a way of buying {40}, which is linked to greater wellbeing.",
            ],
            answers: {
              40: { a: ["time"], why: "Buying time, for example by paying someone to do disliked tasks, is linked to greater wellbeing.", quote: "Buying time, for example by paying someone to do tasks that people dislike" },
            },
          },
        },
      ],
    },
  ],
};
