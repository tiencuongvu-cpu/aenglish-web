import type { ReadingTest } from "../types";

/** Academic Reading Test 10. Original passages written for Aenglish. */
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
              { n: 1, text: "Politicians thought about moving parliament away from London.", answer: "TRUE", why: "The passage says there were serious discussions about moving parliament out of London because of the smell.", quote: "there were serious discussions about moving parliament out of London", para: "\"thought about moving parliament away from London\" = \"there were serious discussions about moving parliament out of London\"", trap: "The curtains soaked in chloride of lime show parliament trying to stay, and some readers stop there. The end of the sentence shows that moving was also considered.", tip: "Read to the end of the sentence; a second fact after \"and\" often holds the answer." },
              { n: 2, text: "The use of flushing toilets increased the water flowing into the drains.", answer: "TRUE", why: "The flushing toilet, popular from the 1840s, greatly increased the amount of water entering the old drains.", quote: "had greatly increased the amount of water entering the old system of drains", para: "\"increased the water flowing into the drains\" = \"had greatly increased the amount of water entering the old system of drains\"", trap: "The same sentence gives another cause, the doubling of the population. The statement does not say toilets were the only cause, so it is still TRUE.", tip: "A statement can be TRUE even if the text gives other causes as well, unless the statement says \"only\" or \"main\"." },
              { n: 3, text: "More people died of cholera in 1854 than in 1849.", answer: "NOT GIVEN", why: "The text says cholera killed tens of thousands \"in 1849 and 1854\" together, but never gives a separate death toll for each year.", para: "The text says cholera \"killed tens of thousands of people in 1849 and 1854\"; with no figure for each year, no comparison is possible.", trap: "The 1854 Soho outbreak is described in more detail, which can make 1854 seem the worse year. More detail is not a higher death count.", tip: "For comparison statements (more than, less than), check that the text gives information about both sides." },
              { n: 4, text: "Most doctors in the 1850s agreed with John Snow.", answer: "FALSE", why: "Most doctors believed cholera spread through bad air (\"miasma\"), and Snow's water theory was not widely accepted in his lifetime.", quote: "his theory was not widely accepted during his lifetime", para: "\"Most doctors ... agreed with John Snow\" contradicts \"most doctors believed that cholera was spread by 'miasma'\" and \"his theory was not widely accepted\"", trap: "The local authorities did remove the pump handle on Snow's advice, which can suggest wide agreement. One local decision is not the view of most doctors.", tip: "Separate what one group did (the local authorities) from what another group believed (most doctors)." },
              { n: 5, text: "Bazalgette had prepared his plans before the Great Stink.", answer: "TRUE", why: "Bazalgette \"had drawn up plans several years earlier\", that is, before the Great Stink made parliament act.", quote: "who had drawn up plans several years earlier", para: "\"prepared his plans before the Great Stink\" = \"had drawn up plans several years earlier\"", trap: "The law was passed \"within weeks\" of the Stink, so you might think the plans were made in a rush then. The past perfect \"had drawn up\" shows they already existed.", tip: "Notice tenses: the past perfect (\"had done\") shows that something happened before the main event." },
              { n: 6, text: "The new sewers carried waste to farms outside London.", answer: "FALSE", why: "The waste was carried east and released into the Thames further downstream; the text does not send it to farms.", quote: "to be released into the river further downstream", para: "\"carried waste to farms outside London\" contradicts \"carried east, away from the centre, to be released into the river further downstream\"", trap: "\"Away from the centre\" partly matches \"outside London\", so a quick reader says TRUE. But the text names the destination, and it is the river, not farms.", tip: "Check every part of a statement; if one part (here \"farms\") clashes with what the text says, the answer is FALSE." },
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
              7: { a: ["population"], why: "London's population had more than doubled in the first half of the nineteenth century, putting pressure on the drains.", quote: "London's population had more than doubled", para: "\"more than doubled in the early 1800s\" = \"London's population had more than doubled\" during \"the first half of the nineteenth century\"", trap: "Waste and water also increased in this paragraph, but the phrase \"more than doubled\" is used only for the population.", tip: "Use an unusual phrase from the notes (\"more than doubled\") as your anchor to find the right sentence fast." },
              8: { a: ["pump"], why: "John Snow traced one cholera outbreak to a single public water pump in Soho.", quote: "a single public water pump in Soho", para: "\"linked an outbreak to a water ... in Soho\" = \"traced one outbreak to a single public water pump in Soho\"", trap: "\"Handle\" also appears (the pump's handle was removed), but Snow linked the outbreak to the pump itself.", tip: "Make sure your one-word answer fits both the grammar and the meaning of the words around the gap (\"a water ... in Soho\")." },
              9: { a: ["money"], why: "The new law gave the Metropolitan Board of Works the power and money to build a new sewer system.", quote: "the power and money to build a new sewer system", para: "\"gave the Board of Works power and\" = \"giving the Metropolitan Board of Works the power and money\"", trap: "\"Law\" and \"project\" are nearby nouns, but only \"money\" follows \"power and\" in the text.", tip: "A pair like \"power and ___\" usually appears as the same pair in the text; scan for the first word." },
              10: { a: ["parallel"], why: "Bazalgette's large main sewers ran parallel to the river and caught waste before it reached the Thames.", quote: "running parallel to the river", para: "\"main sewers ran ... to the river\" = \"large sewers running parallel to the river\"", trap: "\"East\" is another direction word in the next sentence, but it tells you where the waste was carried, not how the sewers ran.", tip: "Check the subject of each sentence: here the position of the sewers is different from the direction the waste travelled." },
              11: { a: ["embankments"], why: "Some sewers were built inside new embankments, which also provided roads and space for an underground railway.", quote: "built inside new embankments along the river", para: "\"which also carried roads and a railway\" = \"which also provided new roads and space for an underground railway\"", trap: "\"Roads\" and \"railway\" are in the same sentence, but the notes already print them; the gap needs the structure the sewers were built inside.", tip: "If the notes already contain some words from a sentence, your answer will be a different word from that sentence." },
              12: { a: ["doubled"], why: "After calculating the pipe diameter he thought necessary, Bazalgette doubled it in case the city grew.", quote: "he then doubled it", para: "\"the size of the pipes he had calculated\" = \"Having calculated the diameter he thought necessary\"", trap: "\"Calculated\" is the other verb in the sentence, but it is already printed in the notes. Write \"doubled\" in the past tense to fit the sentence.", tip: "Check the verb form: if the notes are in the past tense, the answer verb must be in the past tense too." },
              13: { a: ["water"], why: "Cholera disappeared because of cleaner water rather than cleaner air, although this was understood only later.", quote: "cleaner water rather than cleaner air", para: "\"because the ... was cleaner\" = \"the reason, cleaner water rather than cleaner air\"", trap: "\"Air\" is in the same phrase, and politicians believed bad air caused cholera. But \"rather than\" rejects air as the reason.", tip: "The word after \"rather than\" is the rejected idea; the answer is usually the word before it." },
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
              { n: 14, text: "Paragraph B", answer: "iii", why: "Paragraph B explains how cross-laminated timber is made by gluing layers of boards at right angles to each other.", quote: "It is made by gluing layers of wooden boards together", para: "\"A material made in layers\" = \"made by gluing layers of wooden boards together\"", trap: "Heading i is about building faster, and B says panels are cut in factories by machines. But speed of building is the point of D, not B.", tip: "Say what the paragraph is mostly about in five words, then compare your summary with the headings." },
              { n: 15, text: "Paragraph C", answer: "vii", why: "Paragraph C explains that cement and steel cause large CO2 emissions, while timber stores carbon and can cut construction emissions.", quote: "Supporters of mass timber point first to its environmental benefits.", para: "\"A smaller impact on the climate\" = \"environmental benefits\" and \"reduce the emissions ... by between a quarter and a half\"", trap: "Heading i includes \"cleaner\", which may suggest the environment, but in D \"cleaner\" means less noise and dust on site.", tip: "A heading may share a word with a paragraph but use it in a different sense; check how the word is used." },
              { n: 16, text: "Paragraph D", answer: "i", why: "Paragraph D lists practical advantages: faster building, less noise and dust, and much lighter material.", quote: "There are also practical advantages.", para: "\"Faster, lighter and cleaner to build\" = \"constructed much more quickly\", \"much lighter than concrete\", \"less noise and dust on site\"", trap: "Heading iv (cheaper than steel) sounds like a practical advantage, but D never mentions price; paragraph E even says insurance can cost more.", tip: "Check every part of a list heading (\"faster, lighter, cleaner\") against the paragraph; all parts should be there." },
              { n: 17, text: "Paragraph E", answer: "vi", why: "Paragraph E explains how thick timber forms charcoal on the surface and keeps its strength in a fire, unlike steel.", quote: "The most common concern is fire.", para: "\"Behaviour in a fire\" = \"large pieces of timber behave very differently in a fire\"", trap: "Heading v (doubts) is tempting because E ends with insurers being \"cautious\", but most of the paragraph explains how timber burns.", tip: "Do not choose a heading from the last sentence alone; the main idea is usually spread across the paragraph." },
              { n: 18, text: "Paragraph F", answer: "v", why: "Paragraph F raises doubts about the environmental claims and about how timber buildings will perform over many decades.", quote: "Other questions remain.", para: "\"Doubts about the long-term picture\" = \"Other questions remain\" and \"limited experience of how mass timber buildings perform over many decades\"", trap: "Heading vii is about the climate, and F also discusses carbon savings, but F questions those savings instead of praising them.", tip: "Notice the writer's attitude: the same topic (carbon) can be positive in one paragraph and doubtful in another." },
              { n: 19, text: "Paragraph G", answer: "ii", why: "Paragraph G says many tall timber buildings are hybrids with concrete cores, and the aim is to use each material where it works best.", quote: "The aim, they say, is to use each material where it works best.", para: "\"Combining materials rather than replacing them\" = \"do not expect it to replace concrete and steel completely\" and \"hybrids\"", trap: "Heading viii (new rules for architects) mentions architects, who appear in G, but G says nothing about rules; building rules appear only in A.", tip: "Cross out headings whose key noun (like \"rules\") is not discussed in the paragraph." },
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
            why: "Paragraph D says timber buildings need fewer workers on site, and because wood is lighter, smaller foundations are needed.",
            quote: "with fewer workers and less noise and dust on site. Wood is also much lighter than concrete, around a fifth of the weight, which means that smaller foundations are needed",
            para: "\"Fewer people are needed on site\" = \"with fewer workers\"; \"Less substantial foundations are required\" = \"smaller foundations are needed\"",
            trap: "Option B (cheaper to buy) and E (less maintenance) are never stated; paragraph F even worries about rot. Option C (cooler in summer) is not mentioned anywhere.",
            tip: "For \"choose TWO\", pick an option only if you can point to the exact words that support it.",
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
              22: { a: ["1990s"], why: "Cross-laminated timber was developed in Austria and Germany in the 1990s.", quote: "developed in Austria and Germany in the 1990s", para: "\"first developed in Austria and Germany in the\" = \"developed in Austria and Germany in the 1990s\"", trap: "The year 2022 also appears, but that is when the Milwaukee tower was finished. Write \"1990s\", not \"1990\".", tip: "For a decade, keep the \"s\" (1990s); a single year means something different." },
              23: { a: ["eight", "8"], why: "The passage says that cement alone accounts for around eight per cent of global carbon dioxide emissions.", quote: "cement alone accounts for around eight per cent", para: "\"Cement production causes around ... per cent\" = \"cement alone accounts for around eight per cent\"", trap: "\"A quarter and a half\" also appear in the paragraph, but they are the savings from using timber, not cement's share. Do not add \"per cent\", which is printed.", tip: "In a paragraph with several figures, match each figure to its subject (cement, timber, buildings) before you write it." },
              24: { a: ["a fifth", "one fifth", "1/5"], why: "Wood is much lighter than concrete, weighing around a fifth as much.", quote: "around a fifth of the weight", para: "\"weighs about ... as much as concrete\" = \"much lighter than concrete, around a fifth of the weight\"", trap: "\"Fifth\" alone gives \"about fifth as much\", which is not correct English. \"A quarter\" earlier in the passage is about emissions, not weight.", tip: "Fractions are words too: \"a fifth\" counts as two words, so check it against the word limit." },
              25: { a: ["charcoal"], why: "When a thick timber panel burns, its surface forms a layer of charcoal that protects the wood inside.", quote: "its surface forms a layer of charcoal", para: "\"a layer of ... forms on the surface\" = \"its surface forms a layer of charcoal\"", trap: "\"Wood\" comes right after in the text, but it is what the charcoal protects, not what forms. \"Steel\" is a different material.", tip: "The same fact can be written in different word orders: \"a layer forms on the surface\" = \"the surface forms a layer\"." },
              26: { a: ["rot"], why: "The passage warns that if water gets into a timber structure, it can lead to rot.", quote: "which can lead to rot", para: "\"If water enters a timber building\" = \"if water gets into the structure\"; \"may cause\" = \"can lead to\"", trap: "Fire is the best-known danger of timber, but the sentence about water names a different problem: rot.", tip: "Cause-and-effect gaps often match \"lead to\", \"result in\" or \"cause\" in the text." },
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
              { n: 27, text: "What did Easterlin find about the United States?", options: ["Richer people were no happier than poorer people.", "Rising incomes did not make the country happier.", "Happiness fell as incomes rose.", "Most people said they were very happy."], answer: "B", why: "US incomes rose a lot after the 1940s, but the share of people who said they were very happy hardly changed.", quote: "the share of people describing themselves as 'very happy' had hardly changed", para: "\"Rising incomes did not make the country happier\" = \"average incomes had risen\" but \"'very happy' had hardly changed\"", trap: "Option A is wrong because within the country richer people tended to be happier. Option C goes too far: happiness hardly changed; it did not fall.", tip: "Watch for options that exaggerate: \"hardly changed\" is not the same as \"fell\"." },
              { n: 28, text: "The 'hedonic treadmill' refers to the way people", options: ["work harder as they earn more.", "compare themselves with their neighbours.", "get used to improvements and expect more.", "spend more money as they earn more."], answer: "C", why: "The hedonic treadmill means a pay rise soon feels normal and expectations rise, so people must keep moving to stay in place.", quote: "it comes to feel normal, and expectations rise accordingly", para: "\"get used to improvements and expect more\" = \"it comes to feel normal, and expectations rise accordingly\"", trap: "Option B (comparing with neighbours) is Easterlin's first explanation in the same paragraph, but the \"treadmill\" name is given to the second idea, adapting.", tip: "When a paragraph gives two ideas, check which one a named term refers to." },
              { n: 29, text: "Why does the writer say the debate is not fully settled?", options: ["The data from many countries is unreliable.", "Happiness can be measured in more than one way.", "Easterlin has changed his mind.", "Economic growth has slowed."], answer: "B", why: "The writer says the debate is still not settled partly because happiness can be measured in different ways.", quote: "partly because 'happiness' can be measured in different ways", para: "\"Happiness can be measured in more than one way\" = \"'happiness' can be measured in different ways\"", trap: "Option C is wrong: Easterlin \"has continued to defend his original finding\", so he has not changed his mind.", tip: "For \"why\" questions, look for \"because\", \"partly because\" or \"since\" right after the matching statement." },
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
              { n: 30, text: "Day-to-day feelings stopped improving above a certain income.", answer: "C", why: "Kahneman and Deaton found that emotional wellbeing stopped improving above an income of about 75,000 dollars a year.", quote: "emotional wellbeing stopped improving above an annual income of around 75,000 dollars", para: "\"Day-to-day feelings\" = \"emotional wellbeing: how often people experience feelings ... in their daily lives\"; \"a certain income\" = \"around 75,000 dollars\"", trap: "The same paragraph mentions \"more recent research\" that disagrees, but that research is not by anyone in the list.", tip: "When the text defines a term like \"emotional wellbeing\", use that definition to match the everyday words in the question." },
              { n: 31, text: "Wealthier nations tend to be happier on average.", answer: "B", why: "Stevenson and Wolfers analysed data from many countries and concluded that richer countries are, on average, happier.", quote: "richer countries are, on average, happier than poorer ones", para: "\"Wealthier nations tend to be happier on average\" = \"richer countries are, on average, happier than poorer ones\"", trap: "Easterlin found that richer people were happier within one country, which sounds similar, but the question is about nations, which is Stevenson and Wolfers' finding.", tip: "Notice the level of comparison: people inside one country, or whole countries." },
              { n: 32, text: "Spending money on others can make people feel better.", answer: "D", why: "Dunn and her colleagues found that people who spent money on someone else felt happier at the end of the day.", quote: "Spending on other people also appears to increase happiness.", para: "\"Spending money on others can make people feel better\" = \"Spending on other people also appears to increase happiness\"", trap: "The New Zealand government (E) is also linked to wellbeing, but it uses wellbeing measures in policy; it did not run spending experiments.", tip: "In people-matching tasks, one name may be followed by several findings; keep reading until a new name appears." },
              { n: 33, text: "The link between growth and happiness disappears over long periods.", answer: "A", why: "Easterlin defends his finding by arguing that over ten years or more the link between growth and happiness disappears.", quote: "over periods of ten years or more the relationship disappears", para: "\"disappears over long periods\" = \"over periods of ten years or more the relationship disappears\"", trap: "Stevenson and Wolfers appear in the same paragraph with the opposite view (growth goes with rising satisfaction), so check who says which.", tip: "When two researchers disagree in one paragraph, mark which view belongs to whom before matching." },
              { n: 34, text: "Policy decisions should consider wellbeing as well as growth.", answer: "E", why: "New Zealand's government has begun to include wellbeing measures alongside economic growth when setting policy.", quote: "include measures of wellbeing alongside economic growth when setting policy", para: "\"Policy decisions should consider wellbeing as well as growth\" = \"include measures of wellbeing alongside economic growth when setting policy\"", trap: "The writer also comments on wellbeing (\"I find this reassuring\"), but the writer is not in the list; the policy action belongs to governments such as New Zealand's.", tip: "\"As well as\" in a question often matches \"alongside\" or \"together with\" in the text." },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 35, text: "Recent research supports the 75,000-dollar limit for emotional wellbeing.", answer: "NO", why: "The writer reports that more recent research finds emotional wellbeing keeps rising with income for most people, which goes against the 75,000-dollar limit.", quote: "for most people emotional wellbeing too continues to rise with income", para: "\"supports the 75,000-dollar limit\" contradicts \"for most people emotional wellbeing too continues to rise with income\"", trap: "The 2010 study is called \"widely reported\", which can make it sound accepted. Then \"however\" introduces newer findings against it.", tip: "\"However\" after a research finding often signals that the next sentence will contradict it." },
              { n: 36, text: "Buying experiences usually brings longer satisfaction than buying things.", answer: "YES", why: "The writer presents studies showing that spending on experiences tends to bring more lasting satisfaction than buying material goods.", quote: "tends to bring more lasting satisfaction than spending on material goods", para: "\"Buying experiences\" = \"spending money on experiences\"; \"longer satisfaction than buying things\" = \"more lasting satisfaction than spending on material goods\"", trap: "\"Usually\" in the statement may seem too strong, but it matches \"tends to\" in the text, so the answer is not NO.", tip: "\"Usually\" and \"tends to\" have similar strength; do not choose NO just because the hedging words are different." },
              { n: 37, text: "Extra money has little effect on people in poverty.", answer: "NO", why: "For people in poverty, extra income makes a clear and substantial difference, reducing stress and meeting basic needs.", quote: "additional income makes a clear and substantial difference to wellbeing", para: "\"little effect\" is the opposite of \"a clear and substantial difference\"", trap: "The paragraph goes on to say other factors matter more \"beyond a certain point\", which might suggest money matters little. That is about people above that point, not people in poverty.", tip: "Check who a claim is about: a point about richer people does not apply to people in poverty." },
              { n: 38, text: "It is encouraging that some important sources of happiness do not depend on wealth.", answer: "YES", why: "The writer says, \"Personally, I find this reassuring\", because some of the things that matter most are available regardless of wealth.", quote: "Personally, I find this reassuring", para: "\"It is encouraging\" = \"I find this reassuring\"; \"do not depend on wealth\" = \"available to people regardless of their wealth\"", trap: "The research findings come just before, so some students think this is only a research result. \"Personally\" shows it is the writer's own view.", tip: "\"Personally\", \"I find\" and \"in my view\" are the clearest signals of the writer's opinion in YES/NO questions." },
              { n: 39, text: "People in New Zealand are happier than people in most other countries.", answer: "NOT GIVEN", why: "New Zealand is mentioned only for using wellbeing measures in policy; the passage says nothing about how happy New Zealanders are.", para: "The text says New Zealand includes \"measures of wellbeing alongside economic growth when setting policy\"; it never compares happiness between countries.", trap: "A country that cares about wellbeing might seem to be a happy country, but that is your own guess, not the writer's claim.", tip: "If a statement adds a comparison (happier than most countries) that the text never makes, choose NOT GIVEN." },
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
              40: { a: ["time"], why: "Paying someone to do tasks people dislike is described as \"buying time\", which is linked to greater wellbeing.", quote: "Buying time, for example by paying someone to do tasks that people dislike", para: "\"Paying someone to do disliked tasks\" = \"paying someone to do tasks that people dislike\"; \"a way of buying\" = \"Buying time\"", trap: "\"Experiences\" and \"goods\" are other things people buy in the same paragraph, but they are not linked to paying someone to do tasks.", tip: "An example in the question often comes after \"for example\" in the text; the answer is the word just before it." },
            },
          },
        },
      ],
    },
  ],
};
