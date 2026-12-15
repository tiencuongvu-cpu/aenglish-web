import type { ReadingTest } from "../types";

/** Academic Reading Test 12. Original passages written for A* English. */
export const R12: ReadingTest = {
  id: "reading-12",
  skill: "reading",
  title: "Academic Reading Test 12",
  topics: ["The story of the barcode", "Foxes in the city", "Should city centres be car-free?"],
  level: "Band 7–8+",
  passages: [
    {
      title: "Lines That Changed Shopping",
      subtitle: "The barcode took decades to catch on, but it now appears on almost everything we buy.",
      paragraphs: [
        { text: "In 1948 a supermarket executive in Philadelphia visited the Drexel Institute of Technology and asked whether there was some way to record product information automatically at the checkout. A graduate student named Bernard Silver overheard the conversation and mentioned it to his friend Norman Joseph Woodland. Woodland became so interested in the problem that he left his studies and moved to his grandfather's flat in Florida to work on it. One day on the beach, he pushed his fingers into the sand and pulled them towards him, and realised that a pattern of thick and thin lines could carry information in the same way that the dots and dashes of Morse code did." },
        { text: "Woodland and Silver received a patent for their idea in 1952, but the design they described was circular, like a target, so that it could be read from any direction. The technology of the time made it almost impossible to use. Their reading machine needed a 500-watt bulb, which produced so much heat that it was a fire risk, and the electronics required to make sense of the signal filled a large cabinet. The pair eventually sold their patent for 15,000 dollars, and it expired in 1969, several years before anyone made money from barcodes." },
        { text: "Two inventions changed the situation. The first was the laser, which could produce a narrow, intense beam of light from a device small enough to fit under a checkout counter. The second was the microchip, which made it possible to process the reflected signal quickly and cheaply. By the early 1970s, American food manufacturers and grocers had begun to worry that rising labour costs were making their stores unprofitable, and they formed a committee to choose a single standard code for the whole industry." },
        { text: "The committee considered several designs, including a version of Woodland's circular pattern. The proposal it finally accepted in 1973 came from IBM, where Woodland himself was by then employed, and it used a rectangle of vertical bars instead of a circle. This design, known as the Universal Product Code, could be printed clearly on packaging and was less likely to smudge, a common problem with the circular codes when printing presses ran fast." },
        { text: "The first product ever scanned in a shop was a ten-pack of chewing gum, bought at a supermarket in Troy, Ohio, at 8:01 am on 26 June 1974. The packet is now kept in a museum in Washington. Yet the early years were disappointing. Scanners were expensive, and few stores wanted to buy them until most products carried codes, while few manufacturers wanted to print codes until most stores had scanners. By 1977 only a few hundred shops in the United States were using the system, and some business writers predicted that it would fail." },
        { text: "What finally made the barcode succeed was not the checkout at all but what happened behind it. Managers discovered that the data collected by scanners told them exactly which products were selling, in which stores and at what times, so that they could order stock more accurately and reduce waste. Once large retailers began to demand barcodes from their suppliers, the system spread rapidly. Today the barcode, along with its square two-dimensional cousin the QR code, is used to track everything from hospital patients' wristbands to luggage at airports, and it is estimated that barcodes are scanned billions of times every day." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Woodland first heard about the problem directly from the supermarket executive.", answer: "FALSE", why: "Silver overheard the executive and told Woodland about it.", quote: "A graduate student named Bernard Silver overheard the conversation and mentioned it to his friend Norman Joseph Woodland" },
              { n: 2, text: "Woodland's idea for the barcode was partly inspired by Morse code.", answer: "TRUE", why: "He realised thick and thin lines could carry information in the same way as Morse code's dots and dashes.", quote: "in the same way that the dots and dashes of Morse code did" },
              { n: 3, text: "Woodland and Silver's first reading machine could be dangerous.", answer: "TRUE", why: "Its bulb produced so much heat that it was a fire risk.", quote: "it was a fire risk" },
              { n: 4, text: "Woodland and Silver became rich from their patent.", answer: "FALSE", why: "They sold it for 15,000 dollars and it expired before anyone made money from barcodes.", quote: "it expired in 1969, several years before anyone made money from barcodes" },
              { n: 5, text: "The industry committee was set up partly because of concerns about the cost of staff.", answer: "TRUE", why: "Manufacturers and grocers worried that rising labour costs were making stores unprofitable.", quote: "rising labour costs were making their stores unprofitable" },
              { n: 6, text: "IBM's engineers tested their design in several countries before 1973.", answer: "NOT GIVEN", why: "The passage says the committee accepted IBM's proposal in 1973 but gives no information about where it was tested." },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ The original barcode design was round so that it could be read from {7}.",
              "_ The laser allowed a light source to be placed under a {8}.",
              "_ Circular codes often became unreadable because they tended to {9} during fast printing.",
              "_ The first item scanned in a shop was a pack of {10}.",
              "_ In 1977 the barcode system was in use in only a few {11} shops in the United States.",
              "_ Scanner data helped managers to order stock more accurately and cut {12}.",
              "_ Barcodes are now used to identify patients' {13} in hospitals.",
            ],
            answers: {
              7: { a: ["any direction"], why: "The design was circular so that it could be read from any direction.", quote: "so that it could be read from any direction" },
              8: { a: ["checkout counter"], why: "A laser device was small enough to fit under a checkout counter.", quote: "small enough to fit under a checkout counter" },
              9: { a: ["smudge"], why: "Smudging was a common problem with the circular codes when presses ran fast.", quote: "less likely to smudge, a common problem with the circular codes" },
              10: { a: ["chewing gum"], why: "The first product scanned was a ten-pack of chewing gum.", quote: "a ten-pack of chewing gum" },
              11: { a: ["hundred"], why: "By 1977 only a few hundred shops were using the system.", quote: "only a few hundred shops" },
              12: { a: ["waste"], why: "Managers could order stock more accurately and reduce waste.", quote: "order stock more accurately and reduce waste" },
              13: { a: ["wristbands"], why: "Barcodes track hospital patients' wristbands.", quote: "hospital patients' wristbands" },
            },
          },
        },
      ],
    },
    {
      title: "The Urban Fox",
      subtitle: "Red foxes have made themselves at home in cities around the world. Researchers are asking what this tells us about how wild animals adapt.",
      paragraphs: [
        { label: "A", text: "Red foxes first appeared in large numbers in British cities in the 1930s, when new suburbs with large gardens spread across the edges of London, Bristol and other towns. These low-density neighbourhoods offered everything a fox needs: shelter under garden sheds, plenty of food, and relatively little danger from people, who did not hunt them in towns. Today red foxes live in cities across Europe, North America, Australia and Japan, and in some British cities there may be more than ten foxes per square kilometre, a far higher density than in most of the countryside." },
        { label: "B", text: "One popular belief is that urban foxes survive mainly by raiding rubbish bins. Studies of what foxes actually eat suggest a more varied picture. In one long-term study in Bristol, researchers found that about a third of the foxes' food came from deliberate feeding by householders, who left out meat, bread and pet food. The rest was made up of scavenged waste, earthworms, insects, fruit and small animals such as rats, mice and birds. Earthworms, which come to the surface of lawns on damp nights, were found to be a particularly important source of food in spring." },
        { label: "C", text: "Life in the city has changed the way foxes behave. Urban foxes generally have smaller home ranges than rural ones, because food is concentrated in a smaller area, and they tend to be most active in the hours after midnight, when there are fewest people and cars about. Some researchers have also reported that city foxes are bolder than their country relatives, more willing to approach unfamiliar objects and less likely to run when people come near. Whether this boldness is learned during the animal's lifetime or has been passed down through generations is not yet clear." },
        { label: "D", text: "There is growing evidence that urban living may even be changing foxes' bodies. A team that measured hundreds of fox skulls held in museum collections found that urban foxes in London had shorter, wider snouts and smaller brain cases than foxes from the surrounding countryside. The researchers suggested that the shorter snout might suit an animal that picks up food from the ground rather than chasing fast-moving prey. They were careful to point out, however, that their findings showed a connection, not proof of a cause, and that other explanations could not be ruled out." },
        { label: "E", text: "The relationship between foxes and city residents is mixed. Surveys in Britain have repeatedly found that most people like having foxes nearby and enjoy seeing them in their gardens. A minority, however, complain about noise during the breeding season, holes dug in lawns, and waste scattered from bins. Occasional reports of foxes entering houses receive a great deal of attention in the media, although such events are extremely rare. Pest control companies report that requests to remove foxes rise each year in late winter, when young foxes are being born." },
        { label: "F", text: "Removing foxes rarely solves the problem for long. Studies in several cities have shown that when the foxes in one territory are killed or taken away, new animals usually move into the empty space within weeks. For this reason, most wildlife organisations advise residents to make their properties less attractive to foxes instead, for example by securing bins, clearing away fallen fruit and blocking gaps under sheds. Some councils have stopped offering fox control services altogether." },
        { label: "G", text: "Scientists believe that urban foxes have much to teach us. Because cities are relatively new environments, animals living in them face pressures that their ancestors never experienced, and studying how they respond can reveal how quickly wild species are able to adapt. The fox, with its mix of caution, curiosity and flexible diet, may be one of the best examples of an animal that has turned human surroundings to its own advantage." },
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
              { n: 14, text: "a reason why killing foxes is not an effective solution", answer: "F", why: "New foxes usually move into an empty territory within weeks.", quote: "new animals usually move into the empty space within weeks" },
              { n: 15, text: "a time of year when one type of food becomes especially important", answer: "B", why: "Earthworms were a particularly important source of food in spring.", quote: "a particularly important source of food in spring" },
              { n: 16, text: "the type of housing that first attracted foxes into cities", answer: "A", why: "New suburbs with large gardens offered foxes shelter and food.", quote: "new suburbs with large gardens" },
              { n: 17, text: "a warning from researchers not to draw firm conclusions from their results", answer: "D", why: "The researchers said their findings showed a connection, not proof of a cause.", quote: "their findings showed a connection, not proof of a cause" },
              { n: 18, text: "an unanswered question about where certain behaviour comes from", answer: "C", why: "It is not yet clear whether boldness is learned or passed down through generations.", quote: "Whether this boldness is learned during the animal's lifetime or has been passed down through generations is not yet clear" },
              { n: 19, text: "a comparison between how many foxes live in towns and in rural areas", answer: "A", why: "Some British cities have a far higher density of foxes than most of the countryside.", quote: "a far higher density than in most of the countryside" },
            ],
          },
        },
        {
          instruction: "Choose TWO letters, A–E.",
          group: {
            kind: "multi",
            ns: [20, 21],
            text: "Which TWO of the following are mentioned as differences between urban and rural foxes?",
            options: ["Urban foxes live longer.", "Urban foxes use smaller areas.", "Urban foxes have larger families.", "Urban foxes are more active late at night.", "Urban foxes have longer snouts."],
            answer: ["B", "D"],
            why: "Urban foxes have smaller home ranges and are most active in the hours after midnight. Their snouts are shorter, not longer, and lifespan and family size are not mentioned.",
            quote: "Urban foxes generally have smaller home ranges than rural ones",
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Living with urban foxes",
            lines: [
              "Most people in Britain are happy to see foxes in their gardens, but some object to the {22} the animals make when they are breeding and to the holes they dig in lawns. Stories of foxes coming into homes are widely reported, even though they are very {23}. Calls to pest control companies increase in late {24}, when cubs are born.",
              "Experts recommend making gardens less attractive to foxes, for example by securing bins and blocking gaps under {25}. Some local {26} no longer provide a service to control foxes.",
            ],
            answers: {
              22: { a: ["noise"], why: "Some people complain about noise during the breeding season.", quote: "complain about noise during the breeding season" },
              23: { a: ["rare"], why: "Such events are extremely rare.", quote: "such events are extremely rare" },
              24: { a: ["winter"], why: "Requests to remove foxes rise in late winter, when young foxes are born.", quote: "rise each year in late winter" },
              25: { a: ["sheds"], why: "Residents are advised to block gaps under sheds.", quote: "blocking gaps under sheds" },
              26: { a: ["councils"], why: "Some councils have stopped offering fox control services.", quote: "Some councils have stopped offering fox control services altogether" },
            },
          },
        },
      ],
    },
    {
      title: "Taking Back the Streets",
      subtitle: "More and more cities are closing their centres to private cars. A transport researcher weighs up the evidence.",
      paragraphs: [
        { text: "When a city announces that it will close its centre to private cars, the reaction is usually predictable. Shopkeepers warn that customers will disappear, drivers complain about longer journeys, and newspapers publish photographs of empty streets. A few years later, in many cases, the same streets are crowded with people and the shopkeepers who opposed the scheme are among its strongest supporters. This pattern has been repeated so often, from Copenhagen to Pontevedra in Spain, that it is tempting to conclude that car-free centres always succeed. I think that conclusion is too simple, but the evidence in their favour is certainly stronger than most critics admit." },
        { text: "Consider first the fear that trade will suffer. Shopkeepers consistently overestimate the share of their customers who arrive by car. In one survey of a busy shopping street, traders believed that more than half of their customers drove there; in fact, fewer than a fifth did. Pedestrians and cyclists may spend less on each visit than drivers, but they tend to visit more often, and over a month they often spend more in total. Studies of streets that have been pedestrianised have generally found that the number of people visiting rises and that empty shops are filled more quickly, although the effects vary a great deal from place to place." },
        { text: "The health benefits are easier to demonstrate. Removing traffic reduces air pollution in the area where people spend most time walking, and it makes streets safer: in Pontevedra, which closed most of its centre to cars at the end of the 1990s, no one has been killed in a traffic accident in the car-free zone since the scheme began. People who live in or travel to car-free areas also tend to walk and cycle more, which brings its own advantages for health. It would be wrong, though, to imagine that pollution simply disappears. Some of it moves to the roads around the edge of the zone, where traffic often increases, at least at first, and the people who live along those roads are not always the ones who benefit from the change." },
        { text: "This is where I part company with some of the most enthusiastic supporters of car-free schemes. They often speak as if the only people who need cars in city centres are those too lazy to walk. But for an elderly resident with limited mobility, a parent with young children and heavy shopping, or a tradesperson carrying tools, a car may be the only practical way to reach the centre. Well-designed schemes recognise this by allowing access for disabled drivers and deliveries at certain hours, and by improving public transport before, not after, the cars are removed. Schemes that ignore these groups risk turning the centre into a place for the young, fit and wealthy." },
        { text: "Timing and consultation matter as much as design. Cities that have introduced car-free zones successfully have usually done so step by step, starting with a single street or a trial period of a few weeks, so that residents can see the results for themselves before the change becomes permanent. Ghent in Belgium divided its centre into sections that cars could not drive between, rather than banning them outright, which reduced through-traffic without preventing residents from reaching their homes. By contrast, schemes imposed suddenly and with little discussion have sometimes been reversed after a change of local government, wasting both money and public goodwill." },
        { text: "Car-free centres, then, are neither a magic solution nor a threat to city life. They are a tool, and like any tool their value depends on how carefully they are used. In my view, every large city should be asking not whether to reduce cars in its centre, but how to do so fairly. The answer will look different in a small medieval town with narrow streets than in a sprawling modern city built around the motorway, and planners who copy another city's scheme without adapting it to local conditions are likely to be disappointed." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              {
                n: 27,
                text: "What point does the writer make in the first paragraph?",
                options: ["Car-free schemes always fail in their first few years.", "Opposition to car-free schemes often changes to support.", "Newspapers usually support car-free schemes.", "Copenhagen's scheme was the first of its kind."],
                answer: "B",
                why: "Shopkeepers who opposed a scheme are often among its strongest supporters a few years later.",
                quote: "the shopkeepers who opposed the scheme are among its strongest supporters",
              },
              {
                n: 28,
                text: "What did the survey of a shopping street show?",
                options: ["Most customers arrived by car.", "Drivers spent less than pedestrians on each visit.", "Shopkeepers had a mistaken idea of how customers travelled.", "Cyclists visited the street less often than drivers."],
                answer: "C",
                why: "Traders believed more than half of customers drove; in fact fewer than a fifth did.",
                quote: "traders believed that more than half of their customers drove there; in fact, fewer than a fifth did",
              },
              {
                n: 29,
                text: "What problem with car-free zones does the writer mention in the third paragraph?",
                options: ["Some pollution is moved to roads at the edge of the zone.", "Accidents increase inside the zone.", "Residents stop walking and cycling.", "Air quality improves only for a short time."],
                answer: "A",
                why: "Some pollution moves to the roads around the edge of the zone, where traffic often increases.",
                quote: "Some of it moves to the roads around the edge of the zone",
              },
              {
                n: 30,
                text: "What was special about the scheme in Ghent?",
                options: ["It was introduced suddenly without consultation.", "It banned all cars from the city centre.", "It stopped cars driving across the centre while letting residents reach home.", "It was reversed after a change of local government."],
                answer: "C",
                why: "Ghent divided its centre into sections that cars could not drive between, reducing through-traffic while letting residents reach their homes.",
                quote: "reduced through-traffic without preventing residents from reaching their homes",
              },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Car-free city centres are certain to succeed wherever they are introduced.", answer: "NO", why: "The writer says the conclusion that car-free centres always succeed is too simple.", quote: "I think that conclusion is too simple" },
              { n: 32, text: "The economic effects of pedestrianisation are the same in every city.", answer: "NO", why: "The writer says the effects vary a great deal from place to place.", quote: "the effects vary a great deal from place to place" },
              { n: 33, text: "People who need cars in city centres are mostly unwilling to walk.", answer: "NO", why: "The writer disagrees with supporters who speak as if only lazy people need cars, and gives examples of people for whom a car is the only practical option.", quote: "They often speak as if the only people who need cars in city centres are those too lazy to walk" },
              { n: 34, text: "Public transport should be improved before cars are removed.", answer: "YES", why: "Well-designed schemes improve public transport before, not after, the cars are removed.", quote: "improving public transport before, not after, the cars are removed" },
              { n: 35, text: "Car-free schemes cost more to introduce in medieval towns than in modern cities.", answer: "NOT GIVEN", why: "The writer says the answer will look different in a medieval town and a modern city, but says nothing about cost." },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            title: "Making car-free schemes work",
            lines: [
              "Good schemes allow access for {36} and deliveries at certain times. Successful cities often begin with one street or a {37} lasting a few weeks, so that people can judge the results. Schemes introduced suddenly have sometimes been cancelled, wasting money and public {38}.",
              "The writer believes the real question for large cities is how to reduce cars {39}. Planners who simply copy another city's scheme without considering {40} are likely to be disappointed.",
            ],
            answers: {
              36: { a: ["disabled drivers"], why: "Well-designed schemes allow access for disabled drivers and deliveries at certain hours.", quote: "allowing access for disabled drivers and deliveries at certain hours" },
              37: { a: ["trial period"], why: "Cities often start with a single street or a trial period of a few weeks.", quote: "a trial period of a few weeks" },
              38: { a: ["goodwill"], why: "Schemes imposed suddenly have wasted both money and public goodwill.", quote: "wasting both money and public goodwill" },
              39: { a: ["fairly"], why: "Cities should be asking how to reduce cars in the centre fairly.", quote: "but how to do so fairly" },
              40: { a: ["local conditions"], why: "Planners who copy another city's scheme without adapting it to local conditions are likely to be disappointed.", quote: "without adapting it to local conditions" },
            },
          },
        },
      ],
    },
  ],
};
