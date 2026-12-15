import type { ReadingTest } from "../types";

/** Academic Reading Test 15. Original passages written for A* English. */
export const R15: ReadingTest = {
  id: "reading-15",
  skill: "reading",
  title: "Academic Reading Test 15",
  topics: ["The journey of the potato", "Green roofs in cities", "Is boredom good for children?"],
  level: "Band 7–8+",
  passages: [
    {
      title: "The Humble Potato",
      subtitle: "Once regarded with suspicion in Europe, the potato became one of the world's most important foods.",
      paragraphs: [
        { text: "The potato was first grown in the Andes mountains of South America, probably in the region around Lake Titicaca on what is now the border between Peru and Bolivia. Farmers there began cultivating it at least 7,000 years ago and developed hundreds of varieties suited to different heights and soils. Because potatoes rot easily, Andean communities also invented a method of preserving them. They left the potatoes outside to freeze during cold nights, trampled them to squeeze out the water and dried them in the sun. The result, called chuño, could be stored for years and provided food during poor harvests." },
        { text: "Spanish soldiers encountered the potato in the 1530s and brought it back to Europe later in the century. It was not an immediate success. Because the plant belongs to the same family as several poisonous species, many Europeans were suspicious of it, and the fact that it grew underground led some to associate it with disease. In parts of Europe it was used at first mainly as food for animals or as a curiosity in botanical gardens. Clergymen in some areas even objected to it on the grounds that it was not mentioned in the Bible." },
        { text: "Attitudes changed slowly, often as a result of hunger. During the wars of the eighteenth century, soldiers and farmers noticed that potatoes hidden in the ground were less likely to be stolen or destroyed by passing armies than grain stored in barns. In Prussia, King Frederick the Great ordered his subjects to plant potatoes after a series of famines. In France, the chemist Antoine-Augustin Parmentier, who had eaten potatoes while held as a prisoner of war, campaigned to make them popular. According to a well-known story, he planted a field of potatoes near Paris and placed guards around it during the day, so that local people would assume the crop was valuable and steal it at night. Historians are not certain that the story is true." },
        { text: "By the nineteenth century, potatoes had become an essential part of the diet in much of northern Europe. They produced more food per hectare than wheat or rye, grew well in cool, wet conditions and could be cooked simply by boiling. Some historians argue that the potato contributed to the rapid growth of Europe's population at this time, because it allowed poor families to feed themselves from a small piece of land. A study published in 2011 estimated that the introduction of the potato explained roughly a quarter of the increase in population in the Old World between 1700 and 1900." },
        { text: "Dependence on a single crop carried serious risks. In Ireland, a large part of the population relied almost entirely on potatoes, and most farmers grew only one or two varieties. When a disease called potato blight arrived in 1845, it destroyed the crop across the country for several years in succession. About one million people died, and a further million or more emigrated, many to North America. The disaster showed how dangerous it could be to rely on plants that were all genetically very similar, since a disease that attacked one could attack them all." },
        { text: "Today the potato is the world's third most important food crop for human consumption, after rice and wheat, and China and India are now the largest producers. Scientists at the International Potato Centre in Lima, Peru, keep samples of thousands of varieties, including many traditional Andean types, so that plant breeders can use them to develop potatoes that resist disease and cope with drought. In this way, the knowledge of the farmers who first grew the plant thousands of years ago is still helping to feed the world." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Andean farmers grew only a small number of potato varieties.", answer: "FALSE", why: "They developed hundreds of varieties.", quote: "developed hundreds of varieties" },
              { n: 2, text: "Chuño was made by both freezing and drying potatoes.", answer: "TRUE", why: "Potatoes were frozen at night and dried in the sun.", quote: "They left the potatoes outside to freeze during cold nights, trampled them to squeeze out the water and dried them in the sun" },
              { n: 3, text: "Spanish soldiers immediately began growing potatoes on their farms in Spain.", answer: "NOT GIVEN", why: "The passage says the soldiers brought the potato back but not whether they grew it themselves." },
              { n: 4, text: "Some religious leaders opposed eating potatoes.", answer: "TRUE", why: "Clergymen objected because the potato was not mentioned in the Bible.", quote: "Clergymen in some areas even objected to it" },
              { n: 5, text: "Potatoes were less likely than stored grain to be taken by soldiers.", answer: "TRUE", why: "Potatoes in the ground were less likely to be stolen or destroyed than grain in barns.", quote: "less likely to be stolen or destroyed by passing armies than grain stored in barns" },
              { n: 6, text: "Historians have proved that Parmentier's guarded field really existed.", answer: "FALSE", why: "Historians are not certain the story is true.", quote: "Historians are not certain that the story is true" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "The potato in Europe and beyond",
            lines: [
              "Potatoes gave more food per hectare than wheat and could be prepared by {7}. They may have helped Europe's {8} to grow quickly. In Ireland, farmers depended on very few varieties, and when {9} arrived in 1845, it ruined harvests for years. Many people died, and many others {10}.",
              "Today, after rice and {11}, the potato is the most important food crop for people. A research centre in Peru stores thousands of varieties to help breeders produce potatoes that resist {12} and survive {13}.",
            ],
            answers: {
              7: { a: ["boiling"], why: "Potatoes could be cooked simply by boiling.", quote: "could be cooked simply by boiling" },
              8: { a: ["population"], why: "The potato contributed to the rapid growth of Europe's population.", quote: "the rapid growth of Europe's population" },
              9: { a: ["blight"], why: "Potato blight arrived in 1845.", quote: "a disease called potato blight arrived in 1845" },
              10: { a: ["emigrated"], why: "A further million or more emigrated.", quote: "a further million or more emigrated" },
              11: { a: ["wheat"], why: "It is the third most important food crop after rice and wheat.", quote: "after rice and wheat" },
              12: { a: ["disease"], why: "Breeders develop potatoes that resist disease.", quote: "develop potatoes that resist disease" },
              13: { a: ["drought"], why: "Breeders develop potatoes that cope with drought.", quote: "cope with drought" },
            },
          },
        },
      ],
    },
    {
      title: "Gardens in the Sky",
      subtitle: "Roofs covered with plants are appearing on buildings in cities around the world. How much difference do they really make?",
      paragraphs: [
        { label: "A", text: "Covering a roof with soil and plants is not a new idea. In Scandinavia, houses with turf roofs were common for centuries, because the thick layer of earth kept heat in during long winters. What is new is the scale on which modern cities are adopting green roofs, and the reasons for doing so. Toronto became the first city in North America to require green roofs on many large new buildings in 2010, and cities including Copenhagen, Basel and Singapore have introduced similar rules or offered financial support to building owners." },
        { label: "B", text: "Modern green roofs fall into two main types. Extensive roofs have a thin layer of growing material, often less than 15 centimetres deep, and are planted with low, hardy plants such as sedums that need little water or care. They are relatively light and cheap, and can often be added to existing buildings. Intensive roofs, by contrast, have deep soil that can support grass, shrubs and even small trees, and may be used as parks or gardens. They are much heavier, require a stronger structure beneath them and need regular maintenance in the same way as a garden at ground level." },
        { label: "C", text: "One of the main arguments for green roofs is that they help manage rainwater. In a city, most surfaces are hard and waterproof, so heavy rain runs quickly into drains, which can overflow and cause flooding. A green roof soaks up part of the rain and releases it slowly, some of it returning to the air through the leaves of the plants. Studies suggest that an extensive green roof can hold back between half and three-quarters of the rain that falls on it over a year, although the figure is much lower during long periods of heavy rain, when the soil is already full of water." },
        { label: "D", text: "Green roofs can also cool buildings and the air around them. A dark roof in summer can reach temperatures of more than 60 degrees Celsius, heating the rooms below and adding to the 'urban heat island' effect, which makes cities noticeably warmer than the surrounding countryside. Plants shade the roof and lose water through their leaves, which cools them. Measurements have shown that the surface of a green roof may be 30 or 40 degrees cooler than a conventional roof on a hot day. However, researchers point out that the cooling effect on the streets below is modest unless a large proportion of roofs in an area are covered." },
        { label: "E", text: "Supporters also claim that green roofs provide homes for wildlife. Surveys have found insects, spiders and birds using them, and some roofs in Switzerland have been designed specifically to provide habitat for rare species of ground-nesting birds. Ecologists warn, though, that a roof planted with a single type of sedum offers far less to wildlife than one with a mix of native plants and varied depths of soil, and that many commercial green roofs are designed mainly to look attractive from above." },
        { label: "F", text: "The main obstacle is cost. A green roof is more expensive to build than a conventional roof, and an intensive roof can cost several times as much. Some of this is recovered over time, because the layer of soil protects the waterproof material underneath from sunlight and temperature changes, so it may last twice as long. Lower energy bills for heating and cooling also help. Even so, the savings often go to tenants rather than to the owners who pay for the roof, which is one reason why many cities have chosen to make green roofs compulsory or to offer grants rather than relying on owners to choose them freely." },
        { label: "G", text: "Green roofs are now often combined with other technologies. Some buildings place solar panels above the plants, and there is evidence that the cooler air around a green roof can make the panels work slightly more efficiently, since solar panels produce less electricity when they become very hot. Others collect the water that drains from the roof to flush toilets or water street trees. Planners increasingly see the roof not as a single feature but as one part of a wider approach to making cities cooler, greener and better able to cope with extreme weather." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Holding back water to prevent floods" },
              { key: "ii", text: "Who pays and who benefits" },
              { key: "iii", text: "An old practice taken up by modern cities" },
              { key: "iv", text: "Why residents dislike green roofs" },
              { key: "v", text: "Lowering temperatures on and around buildings" },
              { key: "vi", text: "Working alongside other systems" },
              { key: "vii", text: "Two different designs" },
              { key: "viii", text: "How much they really help animals and insects" },
              { key: "ix", text: "Rules for planting trees in streets" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "iii", why: "Turf roofs were common for centuries; modern cities now adopt green roofs on a large scale.", quote: "What is new is the scale on which modern cities are adopting green roofs" },
              { n: 15, text: "Paragraph B", answer: "vii", why: "The paragraph describes extensive and intensive roofs.", quote: "Modern green roofs fall into two main types" },
              { n: 16, text: "Paragraph C", answer: "i", why: "Green roofs soak up rain and release it slowly, reducing flooding.", quote: "A green roof soaks up part of the rain and releases it slowly" },
              { n: 17, text: "Paragraph D", answer: "v", why: "Green roofs cool buildings and the air around them.", quote: "Green roofs can also cool buildings and the air around them" },
              { n: 18, text: "Paragraph E", answer: "viii", why: "The paragraph discusses whether green roofs really provide habitat for wildlife.", quote: "offers far less to wildlife than one with a mix of native plants" },
              { n: 19, text: "Paragraph F", answer: "ii", why: "Owners pay for the roof, but savings often go to tenants.", quote: "the savings often go to tenants rather than to the owners who pay for the roof" },
              { n: 20, text: "Paragraph G", answer: "vi", why: "Green roofs are combined with solar panels and water collection.", quote: "Green roofs are now often combined with other technologies" },
            ],
          },
        },
        {
          instruction: "Choose TWO letters, A–E.",
          group: {
            kind: "multi",
            ns: [21, 22],
            text: "Which TWO statements about extensive green roofs are made in the passage?",
            options: ["They can often be fitted to buildings that already exist.", "They are suitable for small trees.", "They need regular maintenance like a garden.", "They use plants that need little water.", "They are usually open to the public as parks."],
            answer: ["A", "D"],
            why: "Extensive roofs use hardy plants that need little water and can often be added to existing buildings. Trees, regular maintenance and parks belong to intensive roofs.",
            quote: "can often be added to existing buildings",
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ In 2010, {23} required green roofs on many large new buildings.",
              "_ Green roofs hold back much less rain during long periods of heavy rain, when the soil is already {24}.",
              "_ A dark roof in summer can reach more than {25} degrees Celsius.",
              "_ Some Swiss green roofs were built for rare {26} birds.",
            ],
            answers: {
              23: { a: ["Toronto"], why: "Toronto required green roofs on many large new buildings in 2010.", quote: "Toronto became the first city in North America to require green roofs" },
              24: { a: ["full", "full of water"], why: "The figure is much lower when the soil is already full of water.", quote: "when the soil is already full of water" },
              25: { a: ["60", "sixty"], why: "A dark roof in summer can reach temperatures of more than 60 degrees Celsius.", quote: "can reach temperatures of more than 60 degrees Celsius" },
              26: { a: ["ground-nesting"], why: "Some Swiss roofs provide habitat for rare species of ground-nesting birds.", quote: "rare species of ground-nesting birds" },
            },
          },
        },
      ],
    },
    {
      title: "In Praise of Boredom",
      subtitle: "Parents often feel they must keep children busy every minute. A child psychologist questions whether this is wise.",
      paragraphs: [
        { text: "'I'm bored' must be among the phrases parents least like to hear. It seems to suggest that they have failed to provide enough entertainment, and many respond by suggesting an activity, offering a screen or signing the child up for another club. Children in many wealthy countries now spend much of their free time in organised activities, from music lessons to sports training, and much of the rest with phones and tablets. Moments with nothing to do have become rare. I want to suggest that this is a loss, and that a certain amount of boredom is not only harmless but useful." },
        { text: "Boredom is an uncomfortable feeling, and that is precisely why it matters. Psychologists generally describe it as a signal that our current situation is not meeting our need for interest or meaning, in the same way that hunger signals a need for food. A child who is bored is being pushed to look for something to do. If an adult always steps in with a solution, the child never learns to respond to that signal independently. Over time, they may come to depend on others, or on devices, to fill every empty moment." },
        { text: "There is some evidence that boredom can encourage creativity. In one frequently cited study, adults who first completed a deliberately dull task, copying numbers from a telephone directory, then produced more ideas in a creative test than those who had not been bored. The researchers suggested that boredom leads the mind to wander, and that daydreaming allows unusual connections to form. I should be honest about the limits of this research. The studies have mostly involved adults rather than children, the effects are often small, and not every attempt to repeat the results has succeeded. It would be wrong to claim that boredom reliably makes people more creative." },
        { text: "Even so, the experience of parents and teachers points in a similar direction. Children left without planned activities often invent games, build things from whatever is lying around or simply explore their surroundings. These activities may look aimless to an adult, but they involve planning, problem-solving and, when other children are involved, negotiation. A child who spends an afternoon turning cardboard boxes into a castle is learning skills that a structured lesson cannot easily teach." },
        { text: "I am not arguing that children should be left with nothing to do for long periods, or that organised activities are harmful. Clubs and lessons can build skills and friendships, and some children have little opportunity for them. Nor should boredom be confused with neglect. A child who is persistently bored at school may be finding the work too easy or too difficult, and that deserves attention. Chronic boredom in teenagers has also been linked to risky behaviour. The kind of boredom I am defending is the ordinary, short-lived kind that arises during an unplanned afternoon at home." },
        { text: "What, then, should parents do when they hear 'I'm bored'? My advice is to resist the urge to solve the problem immediately. A calm response, such as 'I'm sure you'll think of something', gives the child the message that they are capable of finding their own occupation. It helps to have simple materials available, such as paper, building blocks or old clothes for dressing up, but the choice of what to do should be the child's. Screens deserve particular care, not because they are always harmful, but because they remove boredom so quickly and completely that the child never has to work through it. A little discomfort, in this case, may be the beginning of something worthwhile." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              {
                n: 27,
                text: "In the first paragraph, the writer suggests that",
                options: ["children today have too few organised activities.", "free time with nothing to do has become uncommon.", "parents rarely hear children say they are bored.", "screens are mainly used for schoolwork."],
                answer: "B",
                why: "Moments with nothing to do have become rare.",
                quote: "Moments with nothing to do have become rare",
              },
              {
                n: 28,
                text: "Why does the writer compare boredom to hunger?",
                options: ["Both are caused by a lack of food.", "Both are signals of an unmet need.", "Both are more common in wealthy countries.", "Both disappear when children sleep."],
                answer: "B",
                why: "Boredom signals that our need for interest is not being met, in the same way that hunger signals a need for food.",
                quote: "in the same way that hunger signals a need for food",
              },
              {
                n: 29,
                text: "What does the writer say about the research on boredom and creativity?",
                options: ["It shows that boredom always makes people more creative.", "It was mainly carried out with children.", "Its results have not always been repeated successfully.", "It used a test involving drawing pictures."],
                answer: "C",
                why: "Not every attempt to repeat the results has succeeded.",
                quote: "not every attempt to repeat the results has succeeded",
              },
              {
                n: 30,
                text: "What point is made about the cardboard castle?",
                options: ["It is an example of wasted time.", "It teaches skills that are hard to teach in a structured lesson.", "It should be supervised by an adult.", "It is more suitable for older children."],
                answer: "B",
                why: "The child is learning skills that a structured lesson cannot easily teach.",
                quote: "learning skills that a structured lesson cannot easily teach",
              },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Children who are always given solutions may come to rely on others to keep them busy.", answer: "YES", why: "The writer says they may come to depend on others, or on devices, to fill every empty moment.", quote: "they may come to depend on others, or on devices, to fill every empty moment" },
              { n: 32, text: "Organised activities are bad for children.", answer: "NO", why: "The writer says they are not arguing that organised activities are harmful.", quote: "or that organised activities are harmful" },
              { n: 33, text: "Boredom at school should always be ignored by teachers.", answer: "NO", why: "Persistent boredom at school may mean the work is too easy or too difficult, which deserves attention.", quote: "that deserves attention" },
              { n: 34, text: "Children in rural areas experience more boredom than those in cities.", answer: "NOT GIVEN", why: "The writer does not compare children in rural and urban areas." },
              { n: 35, text: "Screens are always harmful to children.", answer: "NO", why: "The writer says screens deserve care, not because they are always harmful.", quote: "not because they are always harmful" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Responding to a bored child",
            lines: [
              "The writer defends ordinary boredom that is short-lived, not boredom linked to {36}. When a child says they are bored, parents should not try to solve the problem {37}. A calm reply tells the child they are {38} of finding something to do.",
              "Parents can keep simple {39} at home, but the child should make the choice. Screens need special care because they end boredom so quickly that the child never has to work {40} it.",
            ],
            answers: {
              36: { a: ["neglect"], why: "Boredom should not be confused with neglect.", quote: "Nor should boredom be confused with neglect" },
              37: { a: ["immediately"], why: "Parents should resist the urge to solve the problem immediately.", quote: "resist the urge to solve the problem immediately" },
              38: { a: ["capable"], why: "A calm response tells the child they are capable of finding their own occupation.", quote: "they are capable of finding their own occupation" },
              39: { a: ["materials"], why: "It helps to have simple materials available.", quote: "It helps to have simple materials available" },
              40: { a: ["through"], why: "Screens remove boredom so quickly that the child never has to work through it.", quote: "the child never has to work through it" },
            },
          },
        },
      ],
    },
  ],
};
