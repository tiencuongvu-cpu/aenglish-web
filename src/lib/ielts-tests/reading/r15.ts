import type { ReadingTest } from "../types";

/** Academic Reading Test 15. Original passages written for Aenglish. */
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
        { text: "The potato was first grown in the Andes mountains of South America, probably in the region around Lake Titicaca on what is now the border between Peru and Bolivia. Farmers there began cultivating it at least 7,000 years ago and developed hundreds of varieties suited to different heights and soils. Some grew best in warm valleys, while others could be grown at altitudes of around 4,000 metres, where few other crops would grow. Because potatoes rot easily, Andean communities also invented a method of preserving them. They left the potatoes outside to freeze during cold nights, trampled them to squeeze out the water and dried them in the sun. The result, called chuño, could be stored for years and provided food during poor harvests. The same method is still used in some high villages in the region today." },
        { text: "Spanish soldiers encountered the potato in the 1530s and brought it back to Europe later in the century. It was not an immediate success. Because the plant belongs to the same family as several poisonous species, many Europeans were suspicious of it, and the fact that it grew underground led some to associate it with disease. In parts of Europe it was used at first mainly as food for animals or as a curiosity in botanical gardens. Its flowers were admired, and a few wealthy collectors grew the plant for its appearance rather than for its roots. Clergymen in some areas even objected to it on the grounds that it was not mentioned in the Bible. Over time, however, botanists described the plant in their books, and gardeners began to grow it more widely." },
        { text: "Attitudes changed slowly, often as a result of hunger. During the wars of the eighteenth century, soldiers and farmers noticed that potatoes hidden in the ground were less likely to be stolen or destroyed by passing armies than grain stored in barns. In Prussia, King Frederick the Great ordered his subjects to plant potatoes after a series of famines. Officials were sent to the villages to explain how the plant should be grown. In France, the chemist Antoine-Augustin Parmentier, who had eaten potatoes while held as a prisoner of war, campaigned to make them popular. According to a well-known story, he planted a field of potatoes near Paris and placed guards around it during the day, so that local people would assume the crop was valuable and steal it at night. Historians are not certain that the story is true. By the end of the century, potatoes were being grown in fields across much of the continent." },
        { text: "By the nineteenth century, potatoes had become an essential part of the diet in much of northern Europe. They produced more food per hectare than wheat or rye, grew well in cool, wet conditions and could be cooked simply by boiling. Some historians argue that the potato contributed to the rapid growth of Europe's population at this time, because it allowed poor families to feed themselves from a small piece of land. A study published in 2011 estimated that the introduction of the potato explained roughly a quarter of the increase in population in the Old World between 1700 and 1900. Factory workers in the growing industrial towns also came to rely on them as a cheap and filling food. Potatoes also contain a useful amount of vitamin C, which helped to protect people from scurvy during the winter months." },
        { text: "Dependence on a single crop carried serious risks. In Ireland, a large part of the population relied almost entirely on potatoes, and most farmers grew only one or two varieties. Many families ate little else for much of the year, and some labourers are thought to have eaten several kilograms of potatoes a day. When a disease called potato blight arrived in 1845, it destroyed the crop across the country for several years in succession. About one million people died, and a further million or more emigrated, many to North America. The disaster showed how dangerous it could be to rely on plants that were all genetically very similar, since a disease that attacked one could attack them all." },
        { text: "Today the potato is the world's third most important food crop for human consumption, after rice and wheat, and China and India are now the largest producers. The crop is grown in well over a hundred countries, from tropical highlands to the far north of Europe. Scientists at the International Potato Centre in Lima, Peru, keep samples of thousands of varieties, including many traditional Andean types, so that plant breeders can use them to develop potatoes that resist disease and cope with drought. In this way, the knowledge of the farmers who first grew the plant thousands of years ago is still helping to feed the world. New varieties are also being developed for warmer regions, where potatoes have traditionally been difficult to grow." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Andean farmers grew only a small number of potato varieties.", answer: "FALSE", why: "Andean farmers developed hundreds of potato varieties suited to different heights and soils, not a small number.", quote: "developed hundreds of varieties", para: "\"only a small number of potato varieties\" contradicts \"developed hundreds of varieties\"", trap: "Paragraph 5 says Irish farmers grew \"only one or two varieties\". That is about Ireland, not the Andes.", tip: "Check that a detail belongs to the same people or place as the statement; passages often repeat a topic for another group." },
              { n: 2, text: "Chuño was made by both freezing and drying potatoes.", answer: "TRUE", why: "To make chuño, people froze potatoes on cold nights, squeezed out the water, and then dried them in the sun.", quote: "They left the potatoes outside to freeze during cold nights, trampled them to squeeze out the water and dried them in the sun", para: "\"both freezing and drying\" = \"left the potatoes outside to freeze\" and \"dried them in the sun\"", trap: "A third step, trampling the potatoes, is also described. Extra steps do not make the statement false; it only claims that freezing and drying were both used.", tip: "A statement need not mention every step in the text to be TRUE; check only what it claims." },
              { n: 3, text: "Spanish soldiers immediately began growing potatoes on their farms in Spain.", answer: "NOT GIVEN", why: "The passage says soldiers met the potato and brought it to Europe, but not whether they planted it on their own farms.", para: "The text says Spanish soldiers \"brought it back to Europe later in the century\"; nothing is said about them farming it in Spain.", trap: "\"It was not an immediate success\" may push you to FALSE, but that describes Europeans' attitude in general, not what these soldiers did.", tip: "A general sentence near the topic may not answer a specific claim about one group; look for words about that group." },
              { n: 4, text: "Some religious leaders opposed eating potatoes.", answer: "TRUE", why: "Clergymen in some areas objected to the potato because it was not mentioned in the Bible.", quote: "Clergymen in some areas even objected to it", para: "\"Some religious leaders\" = \"Clergymen in some areas\"; \"opposed\" = \"objected to\"", trap: "The word \"religious\" is not in the text, so NOT GIVEN may tempt you, but \"clergymen\" and \"the Bible\" make the meaning clear.", tip: "Know the meaning of job words (clergymen = religious leaders); questions often replace them with a general phrase." },
              { n: 5, text: "Potatoes were less likely than stored grain to be taken by soldiers.", answer: "TRUE", why: "Potatoes hidden in the ground were less likely to be stolen or destroyed by passing armies than grain stored in barns.", quote: "less likely to be stolen or destroyed by passing armies than grain stored in barns", para: "\"taken by soldiers\" = \"stolen ... by passing armies\"; \"stored grain\" = \"grain stored in barns\"", trap: "The text says \"stolen or destroyed\" and the statement only says \"taken\". Leaving out one of the two verbs does not change the answer.", tip: "\"Soldiers\" and \"armies\" are a typical synonym pair; learn word groups for topics like war, crime and money." },
              { n: 6, text: "Historians have proved that Parmentier's guarded field really existed.", answer: "FALSE", why: "The passage says historians are not certain that the story of the guarded field is true, so nothing has been proved.", quote: "Historians are not certain that the story is true", para: "\"Historians have proved\" contradicts \"Historians are not certain that the story is true\"", trap: "The story is told in detail, which makes it sound like fact. The last sentence of the paragraph says it may not be true.", tip: "Strong words like \"proved\" need equally strong support; if the text says \"not certain\", the answer is FALSE." },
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
              7: { a: ["boiling"], why: "Potatoes gave more food per hectare than wheat or rye and could be cooked simply by boiling.", quote: "could be cooked simply by boiling", para: "\"could be prepared by\" = \"could be cooked simply by boiling\"", trap: "After \"by\", the gap needs an -ing form; \"boil\" or \"boiled\" would not fit the grammar of the summary.", tip: "After a preposition such as \"by\", the gap usually needs an -ing word." },
              8: { a: ["population"], why: "Some historians argue that the potato contributed to the rapid growth of Europe's population.", quote: "the rapid growth of Europe's population", para: "\"helped Europe's ... to grow quickly\" = \"contributed to the rapid growth of Europe's population\"", trap: "In the text \"population\" comes after \"growth\", but the summary turns \"growth\" into the verb \"grow\", so the word order changes and the match is harder to see.", tip: "When a noun in the text (\"growth\") becomes a verb in the summary (\"grow\"), expect the word order to change too." },
              9: { a: ["blight"], why: "In 1845 a disease called potato blight arrived in Ireland and destroyed the crop for several years in a row.", quote: "a disease called potato blight arrived in 1845", para: "\"when ... arrived in 1845, it ruined harvests for years\" = \"When a disease called potato blight arrived in 1845, it destroyed the crop ... for several years\"", trap: "\"Disease\" is too general and is the answer to a later gap; \"potato blight\" breaks the ONE WORD limit, so write only \"blight\".", tip: "With a ONE WORD limit, choose the most specific single word that names the thing." },
              10: { a: ["emigrated"], why: "About one million people died, and a further million or more emigrated, many of them to North America.", quote: "a further million or more emigrated", para: "\"Many people died, and many others ...\" = \"About one million people died, and a further million or more emigrated\"", trap: "Do not write \"North America\": the gap needs a verb after \"many others\", in the past tense like \"died\", so \"emigrated\" fits.", tip: "Check the tense of nearby verbs: \"died\" shows that the gap needs a past-tense verb as well." },
              11: { a: ["wheat"], why: "Today the potato is the third most important food crop for people, after rice and wheat.", quote: "after rice and wheat", para: "\"after rice and ..., the potato is the most important food crop\" = \"the world's third most important food crop ... after rice and wheat\"", trap: "Paragraph 4 compares potatoes with \"wheat or rye\", so \"rye\" may come to mind, but the world ranking in the last paragraph names wheat.", tip: "Use the summary's order to find the paragraph: this gap comes after Ireland, so look in the last paragraph." },
              12: { a: ["disease"], why: "Scientists keep thousands of varieties so that breeders can develop potatoes that resist disease.", quote: "develop potatoes that resist disease", para: "\"help breeders produce potatoes that resist ...\" = \"so that plant breeders can use them to develop potatoes that resist disease\"", trap: "\"Blight\" is a disease and was an earlier answer, but this sentence uses the general word \"disease\", and that is the word to copy.", tip: "Do not reuse an earlier answer just because it fits; find the sentence that matches this gap." },
              13: { a: ["drought"], why: "The stored varieties also help breeders develop potatoes that can cope with drought.", quote: "cope with drought", para: "\"survive ...\" = \"cope with drought\"", trap: "Paragraph 4 says potatoes grow well in \"cool, wet conditions\"; here the opposite problem, a lack of water, is the answer.", tip: "Learn verbs that mean \"deal with\": \"cope with\", \"survive\", \"withstand\" and \"resist\"." },
            },
          },
        },
      ],
    },
    {
      title: "Gardens in the Sky",
      subtitle: "Roofs covered with plants are appearing on buildings in cities around the world. How much difference do they really make?",
      paragraphs: [
        { label: "A", text: "Covering a roof with soil and plants is not a new idea. In Scandinavia, houses with turf roofs were common for centuries, because the thick layer of earth kept heat in during long winters. Similar roofs were built in Iceland and on the grasslands of North America, where timber for building was scarce. What is new is the scale on which modern cities are adopting green roofs, and the reasons for doing so. Toronto became the first city in North America to require green roofs on many large new buildings in 2010, and cities including Copenhagen, Basel and Singapore have introduced similar rules or offered financial support to building owners." },
        { label: "B", text: "Modern green roofs fall into two main types. Extensive roofs have a thin layer of growing material, often less than 15 centimetres deep, and are planted with low, hardy plants such as sedums that need little water or care. They are relatively light and cheap, and can often be added to existing buildings. Intensive roofs, by contrast, have deep soil that can support grass, shrubs and even small trees, and may be used as parks or gardens. Some include paths, seating and play areas for the people who live or work in the building. They are much heavier, require a stronger structure beneath them and need regular maintenance in the same way as a garden at ground level." },
        { label: "C", text: "One of the main arguments for green roofs is that they help manage rainwater. In a city, most surfaces are hard and waterproof, so heavy rain runs quickly into drains, which can overflow and cause flooding. In older cities, where rainwater and waste water often share the same pipes, such overflows can carry untreated sewage into rivers. A green roof soaks up part of the rain and releases it slowly, some of it returning to the air through the leaves of the plants. Studies suggest that an extensive green roof can hold back between half and three-quarters of the rain that falls on it over a year, although the figure is much lower during long periods of heavy rain, when the soil is already full of water." },
        { label: "D", text: "Green roofs can also cool buildings and the air around them. A dark roof in summer can reach temperatures of more than 60 degrees Celsius, heating the rooms below and adding to the 'urban heat island' effect, which makes cities noticeably warmer than the surrounding countryside. Plants shade the roof and lose water through their leaves, which cools them. Measurements have shown that the surface of a green roof may be 30 or 40 degrees cooler than a conventional roof on a hot day. However, researchers point out that the cooling effect on the streets below is modest unless a large proportion of roofs in an area are covered. For this reason, some planners argue that green roofs work best when combined with parks and lighter-coloured paving." },
        { label: "E", text: "Supporters also claim that green roofs provide homes for wildlife. Surveys have found insects, spiders and birds using them, and some roofs in Switzerland have been designed specifically to provide habitat for rare species of ground-nesting birds. Ecologists warn, though, that a roof planted with a single type of sedum offers far less to wildlife than one with a mix of native plants and varied depths of soil, and that many commercial green roofs are designed mainly to look attractive from above. Some cities now ask designers to include a variety of native plants for this reason. Roofs that include patches of bare gravel, dead wood or small pools of water tend to attract a wider range of insects." },
        { label: "F", text: "The main obstacle is cost. A green roof is more expensive to build than a conventional roof, and an intensive roof can cost several times as much. Some of this is recovered over time, because the layer of soil protects the waterproof material underneath from sunlight and temperature changes, so it may last twice as long. Replacing a roof is expensive and disruptive, so a longer life can represent a considerable saving. Lower energy bills for heating and cooling also help. Even so, the savings often go to tenants rather than to the owners who pay for the roof, which is one reason why many cities have chosen to make green roofs compulsory or to offer grants rather than relying on owners to choose them freely." },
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
              { n: 14, text: "Paragraph A", answer: "iii", why: "Paragraph A says turf roofs are centuries old, but modern cities are now adopting green roofs on a new scale.", quote: "What is new is the scale on which modern cities are adopting green roofs", para: "\"An old practice\" = \"not a new idea\" and turf roofs \"common for centuries\"; \"taken up by modern cities\" = \"modern cities are adopting green roofs\"", trap: "A says cities made rules, so ix (\"Rules for planting trees in streets\") may tempt you, but those rules are about roofs, not street trees.", tip: "Check that every word of a heading fits: a heading about rules is still wrong if the rules are about something else." },
              { n: 15, text: "Paragraph B", answer: "vii", why: "Paragraph B describes the two main types of modern green roof, extensive and intensive, and how they differ.", quote: "Modern green roofs fall into two main types", para: "\"Two different designs\" = \"two main types\"", trap: "B mentions cost (\"relatively light and cheap\"), which may suggest heading ii, but cost is only one detail; the paragraph is built around two types.", tip: "Contrast signals such as \"by contrast\" show a paragraph that compares two things." },
              { n: 16, text: "Paragraph C", answer: "i", why: "Paragraph C explains that green roofs soak up rain and release it slowly, so drains are less likely to overflow and flood.", quote: "A green roof soaks up part of the rain and releases it slowly", para: "\"Holding back water to prevent floods\" = \"hold back between half and three-quarters of the rain\" and drains that \"cause flooding\"", trap: "C ends by saying the figure is much lower in long heavy rain, which seems to argue against the heading, but it is only a limit on the main idea.", tip: "A limitation at the end of a paragraph does not change its main topic." },
              { n: 17, text: "Paragraph D", answer: "v", why: "Paragraph D explains how green roofs cool the buildings under them and, to a lesser degree, the air around them.", quote: "Green roofs can also cool buildings and the air around them", para: "\"Lowering temperatures on and around buildings\" = \"cool buildings and the air around them\"", trap: "D ends with researchers' doubts about cooling the streets, which may make you look for a heading about problems. The doubt is only a detail of the cooling topic.", tip: "The first sentence often states the topic plainly (\"can also cool buildings\"); test each heading against it." },
              { n: 18, text: "Paragraph E", answer: "viii", why: "Paragraph E reports the claim that green roofs help wildlife and then the ecologists' warning that many help very little.", quote: "offers far less to wildlife than one with a mix of native plants", para: "\"How much they really help animals and insects\" = \"Supporters also claim that green roofs provide homes for wildlife\" and \"Ecologists warn, though\"", trap: "Heading iv (\"Why residents dislike green roofs\") sounds critical like E, but E's criticism is about wildlife, and residents are never mentioned.", tip: "When a paragraph gives a claim and then a warning, choose a heading that questions the claim (\"how much they really ...\")." },
              { n: 19, text: "Paragraph F", answer: "ii", why: "Paragraph F explains that owners pay for green roofs, but the savings often go to the tenants instead.", quote: "the savings often go to tenants rather than to the owners who pay for the roof", para: "\"Who pays\" = \"the owners who pay for the roof\"; \"who benefits\" = \"the savings often go to tenants\"", trap: "F begins with cost, so you may look for a heading about expense only. The correct heading covers both the paying and the saving.", tip: "A heading with two parts (\"who pays and who benefits\") needs both parts to be in the paragraph." },
              { n: 20, text: "Paragraph G", answer: "vi", why: "Paragraph G describes green roofs combined with solar panels and with systems that collect water from the roof.", quote: "Green roofs are now often combined with other technologies", para: "\"Working alongside other systems\" = \"combined with other technologies\", such as solar panels and water collection", trap: "Heading v may tempt you because G mentions \"cooler air\", but here cooling only explains why the solar panels work better.", tip: "When an idea from an earlier paragraph appears again, ask what new point it supports in this paragraph." },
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
            why: "Extensive roofs use hardy plants that need little water and can often be added to existing buildings. Small trees, regular maintenance and use as parks all describe intensive roofs.",
            quote: "planted with low, hardy plants such as sedums that need little water or care. They are relatively light and cheap, and can often be added to existing buildings",
            para: "A: \"fitted to buildings that already exist\" = \"added to existing buildings\"; D: \"plants that need little water\" = \"plants such as sedums that need little water\"",
            trap: "B, C and E are all in the same paragraph, but they come after \"by contrast\" and describe intensive roofs, not extensive ones.",
            tip: "When a question asks about one of two types, mark where the text switches to the other type and ignore options from that part.",
          },
        },
        {
          instruction: "Answer the questions below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "Which city required green roofs on many large new buildings in 2010? {23}",
              "In what condition is the soil when a green roof holds back much less rain? {24} of water",
              "What temperature can a dark roof exceed in summer? {25} degrees Celsius",
              "What kind of rare birds were some Swiss green roofs designed for? {26}",
            ],
            answers: {
              23: { a: ["Toronto"], why: "In 2010 Toronto became the first city in North America to require green roofs on many large new buildings.", quote: "Toronto became the first city in North America to require green roofs", para: "\"Which city required green roofs ... in 2010?\" = \"Toronto became the first city ... to require green roofs on many large new buildings in 2010\"", trap: "Copenhagen, Basel and Singapore are named in the next part of the sentence, but no year is given for them; 2010 belongs to Toronto.", tip: "Use a date in the question as a scanning target; it is easy to spot and usually sits next to the answer." },
              24: { a: ["full"], why: "Green roofs hold back much less rain in long periods of heavy rain, when the soil is already full of water.", quote: "when the soil is already full of water", para: "\"holds back much less rain\" = \"the figure is much lower during long periods of heavy rain, when the soil is already full of water\"", trap: "\"of water\" is printed after the gap, so write only \"full\". \"Wet\" has a similar meaning but is not the passage's word.", tip: "If words are printed after the gap, do not repeat them; write only the missing word." },
              25: { a: ["60", "sixty"], why: "In summer a dark roof can reach temperatures of more than 60 degrees Celsius, heating the rooms below.", quote: "can reach temperatures of more than 60 degrees Celsius", para: "\"What temperature can a dark roof exceed?\" = \"can reach temperatures of more than 60 degrees Celsius\"", trap: "The same paragraph has \"30 or 40 degrees\", but that is how much cooler a green roof is, not the temperature of a dark roof.", tip: "When a paragraph has several numbers, read what each one measures before you choose." },
              26: { a: ["ground-nesting"], why: "Some roofs in Switzerland were designed specifically to give habitat to rare species of ground-nesting birds.", quote: "rare species of ground-nesting birds", para: "\"Some Swiss green roofs were designed for\" = \"some roofs in Switzerland have been designed specifically to provide habitat for\"", trap: "\"Rare\" is already in the question, so do not repeat it. \"Ground-nesting\" has a hyphen and counts as one word, so it fits the limit.", tip: "A hyphenated word counts as one word; copy the hyphen exactly as the passage writes it." },
            },
          },
        },
      ],
    },
    {
      title: "In Praise of Boredom",
      subtitle: "Parents often feel they must keep children busy every minute. A child psychologist questions whether this is wise.",
      paragraphs: [
        { text: "'I'm bored' must be among the phrases parents least like to hear. It seems to suggest that they have failed to provide enough entertainment, and many respond by suggesting an activity, offering a screen or signing the child up for another club. Children in many wealthy countries now spend much of their free time in organised activities, from music lessons to sports training, and much of the rest with phones and tablets. Moments with nothing to do have become rare. Even car journeys and waiting rooms, once times when children had to amuse themselves, are now often filled with films and games. I want to suggest that this is a loss, and that a certain amount of boredom is not only harmless but useful." },
        { text: "Boredom is an uncomfortable feeling, and that is precisely why it matters. Psychologists generally describe it as a signal that our current situation is not meeting our need for interest or meaning, in the same way that hunger signals a need for food. A child who is bored is being pushed to look for something to do. The discomfort is what drives the search, and the search is where the value lies. If an adult always steps in with a solution, the child never learns to respond to that signal independently. Over time, they may come to depend on others, or on devices, to fill every empty moment. Adults, too, often reach for their phones the moment they have nothing to do." },
        { text: "There is some evidence that boredom can encourage creativity. In one frequently cited study, adults who first completed a deliberately dull task, copying numbers from a telephone directory, then produced more ideas in a creative test than those who had not been bored. The researchers suggested that boredom leads the mind to wander, and that daydreaming allows unusual connections to form. This idea fits with other research suggesting that the wandering mind is far from idle, and that it often returns to unsolved problems. I should be honest about the limits of this research. The studies have mostly involved adults rather than children, the effects are often small, and not every attempt to repeat the results has succeeded. It would be wrong to claim that boredom reliably makes people more creative. Some researchers also distinguish between different kinds of boredom, only some of which seem to lead to new ideas." },
        { text: "Even so, the experience of parents and teachers points in a similar direction. Children left without planned activities often invent games, build things from whatever is lying around or simply explore their surroundings. Some write stories, put on plays for their families or start collections of stones, leaves or insects. These activities may look aimless to an adult, but they involve planning, problem-solving and, when other children are involved, negotiation. A child who spends an afternoon turning cardboard boxes into a castle is learning skills that a structured lesson cannot easily teach. Such play often continues over several days, with the game becoming more detailed and more ambitious each time. Adults who remember their own childhoods often recall such afternoons more fondly than many of the organised activities they took part in." },
        { text: "I am not arguing that children should be left with nothing to do for long periods, or that organised activities are harmful. Clubs and lessons can build skills and friendships, and some children have little opportunity for them. For many families, too, organised activities provide safe and reliable care while parents are at work. Nor should boredom be confused with neglect. A child who is persistently bored at school may be finding the work too easy or too difficult, and that deserves attention. Chronic boredom in teenagers has also been linked to risky behaviour. The kind of boredom I am defending is the ordinary, short-lived kind that arises during an unplanned afternoon at home. Children with additional needs may also find unstructured time difficult and may need more support to use it well." },
        { text: "What, then, should parents do when they hear 'I'm bored'? My advice is to resist the urge to solve the problem immediately. A calm response, such as 'I'm sure you'll think of something', gives the child the message that they are capable of finding their own occupation. It helps to have simple materials available, such as paper, building blocks or old clothes for dressing up, but the choice of what to do should be the child's. Screens deserve particular care, not because they are always harmful, but because they remove boredom so quickly and completely that the child never has to work through it. A little discomfort, in this case, may be the beginning of something worthwhile. Above all, parents can remind themselves that a few minutes of complaint is not a sign that they have failed." },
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
                options: ["children today have too few organised activities.", "screens are mainly used for schoolwork.", "parents rarely hear children say they are bored.", "free time with nothing to do has become uncommon."],
                answer: "D",
                why: "The writer says moments with nothing to do have become rare, which means such free time is now uncommon.",
                quote: "Moments with nothing to do have become rare",
                para: "\"free time with nothing to do has become uncommon\" = \"Moments with nothing to do have become rare\"",
                trap: "A says the opposite: children spend \"much of their free time in organised activities\", so they have many activities, not too few.",
                tip: "\"Rare\" = \"uncommon\" and \"widespread\" = \"common\": frequency synonyms are often tested in options.",
              },
              {
                n: 28,
                text: "Why does the writer compare boredom to hunger?",
                options: ["Both are caused by a lack of food.", "Both are signals of an unmet need.", "Both are more common in wealthy countries.", "Both disappear when children sleep."],
                answer: "B",
                why: "The writer says boredom signals an unmet need for interest, just as hunger signals a need for food.",
                quote: "a signal that our current situation is not meeting our need for interest or meaning, in the same way that hunger signals a need for food",
                para: "\"signals of an unmet need\" = \"a signal that our current situation is not meeting our need\"",
                trap: "A uses the word \"food\" from the text, but boredom is not caused by a lack of food; the comparison is about how both act as signals.",
                tip: "For \"Why does the writer compare ...?\" questions, find what the two things have in common, not what each one is.",
              },
              {
                n: 29,
                text: "What does the writer say about the research on boredom and creativity?",
                options: ["It shows that boredom always makes people more creative.", "It was mainly carried out with children.", "Its results have not always been repeated successfully.", "It used a test involving drawing pictures."],
                answer: "C",
                why: "The writer admits that not every attempt to repeat the results of the boredom studies has succeeded.",
                quote: "not every attempt to repeat the results has succeeded",
                para: "\"have not always been repeated successfully\" = \"not every attempt to repeat the results has succeeded\"",
                trap: "B is wrong because the studies \"mostly involved adults rather than children\". D is wrong because the dull task was copying numbers; drawing is never mentioned.",
                tip: "When the writer lists the limits of research, match the option to one exact limit and reject options that reverse a detail.",
              },
              {
                n: 30,
                text: "What point is made about the cardboard castle?",
                options: ["It is an example of wasted time.", "It is more suitable for older children.", "It should be supervised by an adult who can offer some help.", "It teaches skills that are hard to teach in a structured lesson."],
                answer: "D",
                why: "The writer says a child making a cardboard castle is learning skills that a structured lesson cannot easily teach.",
                quote: "learning skills that a structured lesson cannot easily teach",
                para: "\"skills that are hard to teach in a structured lesson\" = \"skills that a structured lesson cannot easily teach\"",
                trap: "A may tempt you because such play \"may look aimless to an adult\", but the writer argues the opposite: the child is learning.",
                tip: "Watch for ideas the writer mentions only to reject; \"may look\" often introduces an appearance that is not true.",
              },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Children who are always given solutions may come to rely on others to keep them busy.", answer: "YES", why: "If adults always step in with a solution, children may come to depend on others, or on devices, to fill empty moments.", quote: "they may come to depend on others, or on devices, to fill every empty moment", para: "\"always given solutions\" = \"an adult always steps in with a solution\"; \"rely on others to keep them busy\" = \"depend on others ... to fill every empty moment\"", trap: "The text adds \"or on devices\", which the statement leaves out. Leaving out part of the text does not make the statement wrong.", tip: "\"Rely on\" = \"depend on\"; a statement can still match when it leaves out part of the text's list." },
              { n: 32, text: "Organised activities are bad for children.", answer: "NO", why: "The writer says plainly that they are not arguing that organised activities are harmful, and adds that clubs build skills and friendships.", quote: "I am not arguing that children should be left with nothing to do for long periods, or that organised activities are harmful", para: "\"Organised activities are bad for children\" contradicts \"I am not arguing ... that organised activities are harmful\"", trap: "The first paragraph sounds critical of busy schedules, so YES may seem likely. Paragraph 5 rejects this idea directly.", tip: "Look for sentences where writers correct a possible misreading (\"I am not arguing that...\"); they often decide YES/NO answers." },
              { n: 33, text: "Boredom at school should always be ignored by teachers.", answer: "NO", why: "The writer says persistent boredom at school may mean the work is too easy or too difficult, and that it deserves attention.", quote: "A child who is persistently bored at school may be finding the work too easy or too difficult, and that deserves attention", para: "\"should always be ignored\" contradicts \"that deserves attention\"", trap: "The writer defends boredom in general, so you might think school boredom should be left alone too. The writer treats it as a separate case.", tip: "When a writer makes an exception to the main argument, statements about that exception often get the opposite answer." },
              { n: 34, text: "Children in rural areas experience more boredom than those in cities.", answer: "NOT GIVEN", why: "The writer never compares children in the countryside with children in cities, so their view on this is unknown.", para: "The text talks about children \"in many wealthy countries\", at home and at school, but never compares rural and city children.", trap: "\"Wealthy countries\" may suggest a comparison of places, but countries are not rural and urban areas, and no comparison is made.", tip: "If a statement names a group the text never mentions (here rural or city children), the answer is usually NOT GIVEN." },
              { n: 35, text: "Screens are always harmful to children.", answer: "NO", why: "The writer says screens need care not because they are always harmful, but because they remove boredom too quickly.", quote: "not because they are always harmful", para: "\"Screens are always harmful\" contradicts \"not because they are always harmful\"", trap: "\"Screens deserve particular care\" sounds negative, so YES is tempting. The very next words say they are not always harmful.", tip: "Read past the first clause: \"not because ... but because\" changes the meaning of the whole sentence." },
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
              36: { a: ["neglect"], why: "The writer says boredom should not be confused with neglect, and defends only ordinary, short-lived boredom.", quote: "Nor should boredom be confused with neglect", para: "\"not boredom linked to ...\" = \"Nor should boredom be confused with neglect\"", trap: "\"Linked to risky behaviour\" uses the same word \"linked\", but it is about chronic boredom in teenagers and is two words. The contrast with ordinary boredom is neglect.", tip: "Do not choose a word just because the word next to it matches the summary; check the meaning of the whole sentence." },
              37: { a: ["immediately"], why: "The writer advises parents to resist the urge to solve the problem immediately when a child says they are bored.", quote: "resist the urge to solve the problem immediately", para: "\"should not try to solve the problem ...\" = \"resist the urge to solve the problem immediately\"", trap: "\"Calm\" comes in the next sentence, but this gap needs a word that says when, an adverb, so \"immediately\" fits.", tip: "Identify the part of speech: a gap at the end of a verb phrase often needs an adverb." },
              38: { a: ["capable"], why: "A calm reply gives the child the message that they are capable of finding their own occupation.", quote: "they are capable of finding their own occupation", para: "\"tells the child they are ... of finding something to do\" = \"gives the child the message that they are capable of finding their own occupation\"", trap: "\"Able\" has a similar meaning, but \"able of\" is wrong grammar and \"able\" is not the passage's word; only \"capable\" goes with \"of\".", tip: "Let the word after the gap guide you: \"___ of finding\" needs an adjective that goes with \"of\"." },
              39: { a: ["materials"], why: "The writer says it helps to have simple materials such as paper, building blocks or old clothes available.", quote: "It helps to have simple materials available", para: "\"keep simple ... at home\" = \"have simple materials available\"", trap: "The examples (paper, blocks, clothes) are tempting, but the gap needs the general word that covers them all, \"materials\".", tip: "If the text gives a general word followed by examples, the summary usually wants the general word." },
              40: { a: ["through"], why: "Screens remove boredom so quickly and completely that the child never has to work through it.", quote: "the child never has to work through it", para: "\"never has to work ... it\" = \"never has to work through it\"", trap: "The answer is a small word, so it is easy to miss or to write \"out\", but the phrasal verb in the passage is \"work through\".", tip: "Some answers are the small word in a phrasal verb; copy it exactly from the text." },
            },
          },
        },
      ],
    },
  ],
};
