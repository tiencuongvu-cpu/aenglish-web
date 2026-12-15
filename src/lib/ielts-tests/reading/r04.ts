import type { ReadingTest } from "../types";

/** Academic Reading Test 4. Original passages written for A* English. */
export const R04: ReadingTest = {
  id: "reading-04",
  skill: "reading",
  title: "Academic Reading Test 4",
  topics: ["How the bicycle took shape", "Cooling the urban heat island", "Too much choice?"],
  level: "Band 6–7",
  passages: [
    {
      title: "Two Wheels: How the Bicycle Took Shape",
      subtitle: "The machine we now take for granted went through a century of strange experiments.",
      paragraphs: [
        { text: "The bicycle seems such a simple machine that it is surprising how long it took to invent. The first recognisable ancestor appeared in 1817, when Karl Drais, a forestry official in the German city of Mannheim, built what he called a 'running machine'. It had two wooden wheels in a line, a seat and a bar for steering, but no pedals. The rider sat astride the frame and pushed along the ground with both feet. Some historians link the invention to a failed harvest the year before, which had made horses expensive to feed, although Drais himself never said this was his reason." },
        { text: "The running machine was briefly fashionable in Germany, France and Britain, where it was nicknamed the 'dandy horse'. Young men raced each other on the smooth paths of city parks. However, the craze ended within a few years. Riders often used the pavement rather than the badly maintained roads, knocking into pedestrians, and several cities, including Milan and London, introduced rules to keep the machines off footpaths. For the next forty years, two-wheeled transport was largely forgotten." },
        { text: "The next great step was the addition of pedals. In the 1860s, French makers began attaching cranks and pedals directly to the front wheel. The result, the velocipede, could be ridden without touching the ground, but its iron-covered wooden wheels made every bump painful, and it soon earned the English nickname 'boneshaker'. Because the pedals turned the front wheel once for every turn of the rider's feet, the only way to go faster was to make that wheel bigger." },
        { text: "This logic produced the most famous design of the nineteenth century: the high-wheeler, later known in Britain as the 'penny-farthing' because its wheels looked like a large and a small coin side by side. Front wheels grew to a diameter of up to 1.5 metres. Solid rubber tyres and a lighter frame of steel tubes made the ride smoother and quicker, and the high-wheeler became the machine of choice for sporting young men with money to spend. It was, however, dangerous. Sitting almost directly above the front wheel, a rider who hit a stone could be thrown forwards over the handlebars, an accident so common that it had its own name: 'taking a header'." },
        { text: "The solution came in 1885, when the English inventor John Kemp Starley produced the Rover. It had two wheels of similar size and a chain that drove the back wheel. Because the chain connected a large gear at the pedals to a small gear at the wheel, the rear wheel turned several times for each turn of the pedals, so there was no longer any need for a giant front wheel. The rider sat lower, between the wheels, and could put a foot down when stopping. The design was called the 'safety bicycle', and its basic shape has hardly changed since." },
        { text: "Three years later, a Scottish vet working in Belfast, John Boyd Dunlop, developed a practical air-filled tyre, reportedly to make his son's tricycle more comfortable. Combined with the safety bicycle, the air-filled tyre led to a boom in the 1890s. Prices fell as factories adopted mass-production methods, and cycling spread far beyond the wealthy. For many women in particular, the bicycle offered a new kind of independence. The American campaigner Susan B. Anthony remarked in 1896 that the bicycle had 'done more to emancipate women than anything else in the world', and the demand for clothing that allowed women to ride helped to change ideas about what they could wear." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Drais's running machine was moved by the rider's feet on the ground.", answer: "TRUE", why: "The machine had no pedals; the rider pushed along the ground with both feet.", quote: "pushed along the ground with both feet" },
              { n: 2, text: "Drais explained that he built the machine because horses had become too costly.", answer: "FALSE", why: "Some historians make this link, but Drais himself never said it was his reason.", quote: "although Drais himself never said this was his reason" },
              { n: 3, text: "The running machine was more popular in Britain than in Germany.", answer: "NOT GIVEN", why: "It was fashionable in Germany, France and Britain, but the passage does not compare how popular it was in each country." },
              { n: 4, text: "Some cities made rules to stop running machines being used on footpaths.", answer: "TRUE", why: "Several cities, including Milan and London, introduced rules to keep the machines off footpaths.", quote: "introduced rules to keep the machines off footpaths" },
              { n: 5, text: "The velocipede was comfortable to ride on rough surfaces.", answer: "FALSE", why: "Its iron-covered wooden wheels made every bump painful.", quote: "its iron-covered wooden wheels made every bump painful" },
              { n: 6, text: "Starley sold more Rover bicycles than any other maker of his time.", answer: "NOT GIVEN", why: "The passage describes the Rover's design, not how many were sold or how it compared with other makers." },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "The development of the bicycle",
            lines: [
              "## The velocipede (1860s)",
              "- pedals were fixed to the front wheel",
              "- the only way to increase speed was a larger front wheel",
              "## The high-wheeler",
              "- frame made of steel {7}",
              "- popular with young men who were interested in {8}",
              "- riders were often thrown over the {9}",
              "## The safety bicycle (1885)",
              "- a {10} turned the back wheel",
              "- the rider could put a {11} on the ground when stopping",
              "## The 1890s",
              "- {12} went down as factories changed their methods",
              "- the bicycle gave many women greater {13}",
            ],
            answers: {
              7: { a: ["tubes"], why: "The high-wheeler had a lighter frame of steel tubes.", quote: "a lighter frame of steel tubes" },
              8: { a: ["sporting", "sport"], why: "It became the machine of choice for sporting young men with money to spend.", quote: "the machine of choice for sporting young men with money to spend" },
              9: { a: ["handlebars"], why: "A rider who hit a stone could be thrown forwards over the handlebars.", quote: "thrown forwards over the handlebars" },
              10: { a: ["chain"], why: "The Rover had a chain that drove the back wheel.", quote: "a chain that drove the back wheel" },
              11: { a: ["foot"], why: "The rider sat lower and could put a foot down when stopping.", quote: "could put a foot down when stopping" },
              12: { a: ["prices"], why: "Prices fell as factories adopted mass-production methods.", quote: "Prices fell as factories adopted mass-production methods" },
              13: { a: ["independence"], why: "For many women the bicycle offered a new kind of independence.", quote: "the bicycle offered a new kind of independence" },
            },
          },
        },
      ],
    },
    {
      title: "Cooling the City",
      subtitle: "Why towns are hotter than the countryside, and what planners are doing about it.",
      paragraphs: [
        { label: "A", text: "On a still summer evening, the centre of a large city can be as much as 7°C warmer than the farmland a few kilometres away. This effect, known as the urban heat island, was first described in the 1810s by Luke Howard, an amateur scientist who recorded temperatures in and around London and noticed that the city was consistently warmer, especially at night. Two centuries later, the effect matters more than ever: more than half of the world's population now lives in towns and cities, and heatwaves are becoming longer and more frequent." },
        { label: "B", text: "Several causes combine to produce the heat island. Dark surfaces such as asphalt roads and roofs absorb most of the sunlight that falls on them and release the stored heat slowly after sunset. Tall buildings trap this heat and block the cooling winds that would otherwise carry it away. Cities also have far fewer trees and open areas of soil, so less water evaporates, and evaporation is one of nature's most effective ways of removing heat. Finally, cars, air-conditioning units and factories all release waste heat directly into the streets." },
        { label: "C", text: "The consequences go beyond discomfort. During the European heatwave of 2003, deaths in Paris rose most sharply in the densest central districts, where night-time temperatures stayed high and residents' bodies had no chance to recover. Higher temperatures also increase the demand for air-conditioning, which in turn uses more electricity and releases more waste heat, creating a cycle that is hard to break. Hot surfaces can even affect water quality: rain that runs off a heated car park can raise the temperature of nearby streams, harming fish." },
        { label: "D", text: "One of the cheapest responses is to change the colour of the city. A white or light-coloured roof can reflect up to 80 per cent of incoming sunlight, compared with around 5 per cent for a traditional black roof. New York has painted more than ten million square feet of rooftops white since 2009 through a programme that relies largely on volunteers, and Los Angeles has experimented with a light grey coating for roads. The benefits are clear on sunny days, although critics point out that pale surfaces can create glare and, in cold climates, may slightly increase heating costs in winter." },
        { label: "E", text: "A second approach is to bring nature back into the streets. Trees cool the air both by providing shade and through evaporation from their leaves, and studies in several cities have found that streets lined with mature trees can be several degrees cooler than similar streets without them. Medellín in Colombia created a network of thirty 'green corridors' along roads and waterways, and the city reported a fall of around 2°C in the areas affected. Green roofs, covered with low plants, offer similar benefits and also hold rainwater, but they are more expensive to build and need regular care." },
        { label: "F", text: "Planners are also paying more attention to the shape of cities themselves. Narrow streets that run in the direction of the prevailing wind can act as channels for cooler air, while large blocks of buildings set close together tend to hold heat. Some cities now use computer models to test how a new development will affect air movement before it is approved. In Stuttgart, Germany, building has long been restricted on the hillsides that send cool night air down into the valley where the city centre lies." },
        { label: "G", text: "No single measure is enough on its own, and researchers stress that the best results come from combining several. They also warn that cooling projects must be fairly shared. In many cities the hottest districts are the poorest, with fewest trees and the oldest housing, while wealthier areas already enjoy parks and shaded avenues. If new trees and reflective roofs are concentrated where residents have the most influence, the heat island could become not only a scientific problem but a growing source of inequality." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for paragraphs B–G from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Using the design of streets and buildings" },
              { key: "ii", text: "A risk of making some groups worse off" },
              { key: "iii", text: "Reasons why cities hold more heat" },
              { key: "iv", text: "The high cost of air-conditioning" },
              { key: "v", text: "Effects on health and the environment" },
              { key: "vi", text: "Reflecting the sun's energy" },
              { key: "vii", text: "An early scientific observation" },
              { key: "viii", text: "Planting as a cooling method" },
            ],
            items: [
              { n: 14, text: "Paragraph B", answer: "iii", why: "Paragraph B lists the causes: dark surfaces, tall buildings, few trees and waste heat.", quote: "Several causes combine to produce the heat island." },
              { n: 15, text: "Paragraph C", answer: "v", why: "Paragraph C describes deaths in the 2003 heatwave, extra electricity use and harm to fish in streams.", quote: "The consequences go beyond discomfort." },
              { n: 16, text: "Paragraph D", answer: "vi", why: "Paragraph D is about white roofs and light road coatings that reflect sunlight.", quote: "A white or light-coloured roof can reflect up to 80 per cent of incoming sunlight" },
              { n: 17, text: "Paragraph E", answer: "viii", why: "Paragraph E is about trees, green corridors and green roofs.", quote: "A second approach is to bring nature back into the streets." },
              { n: 18, text: "Paragraph F", answer: "i", why: "Paragraph F explains how the direction of streets and the layout of buildings affect air movement.", quote: "Planners are also paying more attention to the shape of cities themselves." },
              { n: 19, text: "Paragraph G", answer: "ii", why: "Paragraph G warns that poorer districts may miss out on cooling projects.", quote: "the heat island could become not only a scientific problem but a growing source of inequality" },
            ],
          },
        },
        {
          instruction: "Look at the following places (Questions 20–23) and the list of statements below. Match each place with the correct statement, A–F.",
          group: {
            kind: "match",
            prompt: "List of statements",
            options: [
              { key: "A", text: "limits construction to protect a natural flow of cool air" },
              { key: "B", text: "saw the greatest loss of life where buildings were most crowded" },
              { key: "C", text: "has relied mostly on unpaid helpers to cool roofs" },
              { key: "D", text: "reported a drop in temperature after adding green routes" },
              { key: "E", text: "banned air-conditioning in new buildings" },
              { key: "F", text: "has tested a paler surface for its roads" },
            ],
            items: [
              { n: 20, text: "Paris", answer: "B", why: "Deaths rose most sharply in the densest central districts.", quote: "deaths in Paris rose most sharply in the densest central districts" },
              { n: 21, text: "New York", answer: "C", why: "Its roof-painting programme relies largely on volunteers.", quote: "through a programme that relies largely on volunteers" },
              { n: 22, text: "Medellín", answer: "D", why: "After creating green corridors it reported a fall of around 2°C.", quote: "the city reported a fall of around 2°C in the areas affected" },
              { n: 23, text: "Stuttgart", answer: "A", why: "Building has been restricted on hillsides that send cool air into the valley.", quote: "building has long been restricted on the hillsides that send cool night air down into the valley" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "Luke Howard found that London was warmer than its surroundings, particularly {24}.",
              "Cities lose less heat through {25} because they have fewer trees and less open soil.",
              "Critics say that pale surfaces may produce {26} and raise winter heating bills in cold places.",
              "Green roofs are costly to build and require {27}.",
            ],
            answers: {
              24: { a: ["at night"], why: "Howard noticed that the city was consistently warmer, especially at night.", quote: "the city was consistently warmer, especially at night" },
              25: { a: ["evaporation"], why: "With fewer trees and less soil, less water evaporates, and evaporation removes heat.", quote: "evaporation is one of nature's most effective ways of removing heat" },
              26: { a: ["glare"], why: "Critics point out that pale surfaces can create glare.", quote: "pale surfaces can create glare" },
              27: { a: ["regular care"], why: "Green roofs are more expensive to build and need regular care.", quote: "they are more expensive to build and need regular care" },
            },
          },
        },
      ],
    },
    {
      title: "The Trouble with Choice",
      subtitle: "Is having more options always better? Psychologists are not so sure.",
      paragraphs: [
        { label: "A", text: "Most of us assume that more choice is a good thing. If one shop offers ten kinds of breakfast cereal and another offers fifty, the second seems more likely to have something we like. Economists have traditionally agreed: a rational person, they argue, can simply ignore the options they do not want, so extra choice can never make anyone worse off. Over the past twenty-five years, however, a series of experiments has challenged this comfortable assumption." },
        { label: "B", text: "The best-known study was carried out in 2000 by the psychologists Sheena Iyengar and Mark Lepper. They set up a tasting stand for jams in a supermarket in California. On some days the stand displayed twenty-four flavours; on others, only six. The larger display attracted more shoppers to stop and taste, but when it came to buying, the result was reversed: about 30 per cent of the people who saw the small display bought a jar, compared with only 3 per cent of those who saw the large one. Too many options, the researchers suggested, made people afraid of choosing wrongly, so many chose nothing at all." },
        { label: "C", text: "The study became famous and was quoted in countless business books, and the psychologist Barry Schwartz built on it in a popular book called The Paradox of Choice. Schwartz argued that an abundance of options not only makes decisions harder but also makes people less satisfied with the decisions they do make. When we choose from many alternatives, we can always imagine that one of the others would have been better, and the regret that follows reduces our pleasure in what we have chosen. In my view, this part of his argument deserves more attention than the jam study itself, because it describes something most people recognise from their own experience." },
        { label: "D", text: "Later research, though, has produced a more complicated picture. When the psychologist Benjamin Scheibehenne and his colleagues combined the results of fifty experiments on choice in 2010, they found that the average effect of having more options was close to zero. In some studies, large choice sets discouraged people; in others, they made people happier and more likely to buy. Some attempts to repeat the jam experiment failed to find the same dramatic difference. This does not mean that the 'choice overload' effect is imaginary, but it does suggest that it appears only under particular conditions." },
        { label: "E", text: "Researchers have since tried to identify those conditions. Choice overload seems most likely when the options are hard to compare, when people do not already know what they prefer, and when they are under pressure of time. Someone who knows exactly which coffee they like is not troubled by a long menu; someone buying their first laptop, faced with dozens of models described in technical terms, may well give up. The way options are presented matters too. Grouping a long list into a few clear categories, or highlighting one recommended choice, can remove most of the negative effect without reducing the number of options available." },
        { label: "F", text: "These findings have practical consequences. Governments that want people to save for retirement, for instance, have learned that offering hundreds of investment funds can actually reduce the number of people who join a pension scheme, while a sensible default option, which people can change if they wish, greatly increases participation. Rather than asking whether choice is good or bad, it seems more useful to ask how it is designed. I suspect that the real lesson of two decades of research is not that we should have fewer options, but that we deserve better help in finding our way through them." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 28, text: "Schwartz's point about regret is more important than the findings of the jam study.", answer: "YES", why: "The writer says this part of Schwartz's argument deserves more attention than the jam study itself.", quote: "this part of his argument deserves more attention than the jam study itself" },
              { n: 29, text: "Business books should not have quoted the jam study.", answer: "NOT GIVEN", why: "The writer says the study was quoted in countless business books but gives no opinion on whether they should have quoted it." },
              { n: 30, text: "The later research shows that choice overload does not exist.", answer: "NO", why: "The writer says this does not mean the effect is imaginary, only that it appears under particular conditions.", quote: "This does not mean that the 'choice overload' effect is imaginary" },
              { n: 31, text: "People need better guidance rather than a smaller number of options.", answer: "YES", why: "The writer suspects the real lesson is that we deserve better help, not fewer options.", quote: "not that we should have fewer options, but that we deserve better help in finding our way through them" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 32, text: "According to paragraph A, economists traditionally believed that extra choice", options: ["helps shops to sell more products.", "cannot harm a sensible person.", "makes decisions take longer.", "is more useful for some products than others."], answer: "B", why: "A rational person can ignore unwanted options, so extra choice can never make anyone worse off.", quote: "extra choice can never make anyone worse off" },
              { n: 33, text: "In the jam experiment, the large display", options: ["led to more sales than the small display.", "attracted fewer shoppers than the small display.", "made more people stop but fewer people buy.", "was only shown on busy days."], answer: "C", why: "The larger display attracted more people to taste, but only 3 per cent bought, compared with 30 per cent for the small display.", quote: "The larger display attracted more shoppers to stop and taste, but when it came to buying, the result was reversed" },
              { n: 34, text: "What did Scheibehenne's 2010 study find?", options: ["On average, more options made little difference.", "The jam study had been carried out incorrectly.", "Large choice sets always reduced sales.", "Shoppers preferred about six options."], answer: "A", why: "Combining fifty experiments, they found the average effect of having more options was close to zero.", quote: "the average effect of having more options was close to zero" },
              { n: 35, text: "The example of the laptop buyer in paragraph E shows that choice overload is more likely when people", options: ["have a limited amount of money.", "are buying something for another person.", "already know what they want.", "find the options difficult to understand."], answer: "D", why: "A first-time buyer faced with dozens of models in technical terms may give up; overload is likely when options are hard to compare.", quote: "faced with dozens of models described in technical terms, may well give up" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Making choice easier",
            lines: [
              "Choice overload is less of a problem when a long list is organised into a small number of {36}, or when one option is {37}. In the case of pensions, offering a very large number of funds can lower participation, while a sensible {38} option raises it. People remain free to {39} this option. The writer concludes that the key question is not whether choice is good but how it is {40}.",
            ],
            answers: {
              36: { a: ["categories"], why: "Grouping a long list into a few clear categories helps.", quote: "Grouping a long list into a few clear categories" },
              37: { a: ["recommended", "highlighted"], why: "Highlighting one recommended choice can remove most of the negative effect.", quote: "highlighting one recommended choice" },
              38: { a: ["default"], why: "A sensible default option greatly increases participation.", quote: "a sensible default option, which people can change if they wish, greatly increases participation" },
              39: { a: ["change"], why: "The default is one which people can change if they wish.", quote: "which people can change if they wish" },
              40: { a: ["designed"], why: "It is more useful to ask how choice is designed.", quote: "it seems more useful to ask how it is designed" },
            },
          },
        },
      ],
    },
  ],
};
