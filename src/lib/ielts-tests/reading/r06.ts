import type { ReadingTest } from "../types";

/** Academic Reading Test 6. Original passages written for A* English. */
export const R06: ReadingTest = {
  id: "reading-06",
  skill: "reading",
  title: "Academic Reading Test 6",
  topics: ["The humble pencil", "Farming upwards", "Why we put things off"],
  level: "Band 6–7",
  passages: [
    {
      title: "The Humble Pencil",
      subtitle: "A tool so ordinary that few people ask how it came to be.",
      paragraphs: [
        { text: "The story of the modern pencil begins with a discovery in the north of England. Some time in the sixteenth century, people living near Borrowdale, in the Lake District, found a large deposit of a soft, black mineral. It left a dark mark on whatever it touched, and local farmers soon used it to mark their sheep. Because it looked like lead, it was called 'black lead', and even today we talk about the 'lead' of a pencil, although pencils have never contained any lead at all. The mineral was in fact graphite, a form of carbon." },
        { text: "The Borrowdale graphite was unusually pure and solid, which meant it could be sawn into thin sticks. At first, these sticks were simply wrapped in string or sheepskin so that they could be held without dirtying the fingers. Later, craftsmen began placing them in hollow wooden holders. As the value of the mineral became clear, the mine was guarded and flooded when it was not being worked to prevent theft, and in 1752 the British parliament made stealing graphite a serious crime." },
        { text: "Graphite also had military uses. It could be used to line the moulds in which cannonballs were made, producing smoother and rounder shot. This gave England an advantage, and the export of graphite was strictly controlled. Other countries, unable to obtain high-quality graphite, were forced to find alternatives. In Germany, makers mixed powdered graphite with sulphur and other substances, but the resulting pencils were of poor quality and tended to break." },
        { text: "The decisive breakthrough came from France. In 1795, during a war with Britain that had cut off supplies, the French government asked Nicolas-Jacques Conté, an engineer and painter, to produce a pencil without English graphite. Conté mixed powdered graphite of ordinary quality with clay and water, shaped the mixture into rods and baked them in a kiln. His method had a second great advantage: by changing the proportion of clay, he could make the pencil harder or softer. More clay produced a harder pencil that made a lighter line." },
        { text: "Conté's process is essentially the one still used today, and it is the origin of the grading systems printed on pencils. In Europe, the letter H stands for hardness and B for blackness, while in the United States pencils are more often numbered, with a number 2 roughly equal to the European HB. In the nineteenth century, pencil making grew into a major industry in Germany, especially around the city of Nuremberg, and in the United States, where the writer Henry David Thoreau worked for a time in his family's pencil business and helped to improve its products." },
        { text: "One familiar feature of the pencil came later. Rubbers, or erasers, were first attached to the end of pencils in the United States in the 1850s. The idea was patented in 1858, but the patent was later overturned by a court, which decided that combining two existing objects was not a true invention. Today, around fourteen billion pencils are produced worldwide each year, most of them in China, and a typical pencil can draw a line around fifty kilometres long." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "The first users of the Borrowdale mineral were farmers.", answer: "TRUE", why: "Local farmers soon used it to mark their sheep.", quote: "local farmers soon used it to mark their sheep" },
              { n: 2, text: "Pencils once contained small amounts of lead.", answer: "FALSE", why: "Pencils have never contained any lead at all.", quote: "pencils have never contained any lead at all" },
              { n: 3, text: "The Borrowdale mine was the largest graphite mine in Europe.", answer: "NOT GIVEN", why: "The passage says the deposit was large and pure, but does not compare it with other mines in Europe." },
              { n: 4, text: "The mine was filled with water to stop people stealing graphite.", answer: "TRUE", why: "The mine was flooded when not being worked to prevent theft.", quote: "flooded when it was not being worked to prevent theft" },
              { n: 5, text: "Early German pencils were stronger than English ones.", answer: "FALSE", why: "The German pencils were of poor quality and tended to break.", quote: "the resulting pencils were of poor quality and tended to break" },
              { n: 6, text: "Conté was paid a large sum for his invention.", answer: "NOT GIVEN", why: "The passage says the government asked him to make a pencil, but nothing about payment." },
              { n: 7, text: "Adding more clay to Conté's mixture made a pencil darker.", answer: "FALSE", why: "More clay produced a harder pencil that made a lighter line.", quote: "More clay produced a harder pencil that made a lighter line." },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "From mineral to everyday tool",
            lines: [
              "The first graphite sticks were held in string or {8}. England also used graphite to line the moulds for {9}, so its export was controlled. Conté's method of baking graphite and clay in a {10} is still used today. In Europe, H on a pencil means hardness and B means {11}. In the nineteenth century, Nuremberg became a centre of pencil production, and the writer Thoreau worked in his family's {12}. A patent for pencils with erasers was overturned by a {13}.",
            ],
            answers: {
              8: { a: ["sheepskin"], why: "The sticks were wrapped in string or sheepskin.", quote: "wrapped in string or sheepskin" },
              9: { a: ["cannonballs"], why: "Graphite lined the moulds in which cannonballs were made.", quote: "line the moulds in which cannonballs were made" },
              10: { a: ["kiln"], why: "Conté baked the rods in a kiln.", quote: "baked them in a kiln" },
              11: { a: ["blackness"], why: "H stands for hardness and B for blackness.", quote: "B for blackness" },
              12: { a: ["business"], why: "Thoreau worked in his family's pencil business.", quote: "worked for a time in his family's pencil business" },
              13: { a: ["court"], why: "The patent was later overturned by a court.", quote: "the patent was later overturned by a court" },
            },
          },
        },
      ],
    },
    {
      title: "Farming Upwards",
      subtitle: "Can growing food in towers help to feed the cities of the future?",
      paragraphs: [
        { label: "A", text: "In a former steel factory in Newark, New Jersey, lettuce and herbs grow on shelves stacked twelve levels high under pink LED lights. There is no soil and no sunlight; the plants' roots hang in the air and are sprayed with a fine mist of water and nutrients. The company running the farm claims it can produce up to 390 times more food per square metre than a conventional field. Such 'vertical farms' have attracted billions of dollars of investment over the past decade, and their supporters believe they could transform the way cities are fed." },
        { label: "B", text: "The arguments in favour are considerable. Because the crops are grown indoors, they are protected from storms, droughts and pests, so harvests are reliable throughout the year and few or no pesticides are needed. Water is recycled within the building, and vertical farms typically use around 95 per cent less water than field agriculture. Farms can also be built in or near cities, so vegetables can reach shops within hours of being harvested, reducing transport and food waste." },
        { label: "C", text: "However, the industry has faced serious difficulties. Several well-funded companies in Europe and the United States have closed or been forced to cut back since 2022. The main problem is energy. In a field, sunlight is free; in a vertical farm, every unit of light must be supplied by electricity, and the buildings also need constant heating, cooling and air circulation. When energy prices rose sharply in 2022, many farms found that their costs had suddenly risen far above what customers were willing to pay." },
        { label: "D", text: "The range of crops is another limitation. Leafy greens such as lettuce, spinach and basil grow quickly, are light and sell for relatively high prices, which makes them well suited to indoor production. Staple crops such as wheat, rice and potatoes are a different matter. They take much longer to grow and are sold cheaply, and one study calculated that the electricity needed to grow wheat indoors would make a loaf of bread cost several times its normal price. For the foreseeable future, therefore, vertical farms are unlikely to replace fields for the foods that provide most of the world's calories." },
        { label: "E", text: "The environmental case is also more complicated than it first appears. A vertical farm powered by electricity from coal or gas may produce more greenhouse gases per kilogram of lettuce than a field, even taking transport into account. The picture changes where farms can use renewable energy. In Iceland, for example, greenhouses and indoor farms are powered by cheap geothermal energy, and in the Middle East, where water is scarce and summer temperatures make outdoor farming almost impossible, the savings in water may outweigh the energy costs." },
        { label: "F", text: "Researchers are working to improve the economics. LED lights have become much more efficient and cheaper over the past decade, and scientists are experimenting with 'light recipes', adjusting the colour and timing of light to make plants grow faster or taste better. Others are using robots to plant and harvest crops, reducing labour costs. Plant breeders are also developing varieties designed specifically for indoor conditions, such as dwarf fruit trees and compact tomato plants." },
        { label: "G", text: "Most experts now see vertical farming not as a replacement for traditional agriculture but as one part of a wider food system. In places where land and water are scarce, or where fresh vegetables must be flown in at great expense, it can offer real benefits. Singapore, which imports more than 90 per cent of its food, has made indoor farming part of its plan to produce 30 per cent of its nutritional needs locally. Elsewhere, the industry's future may depend less on technology than on the price of electricity." },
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
              { n: 14, text: "an example of a country that buys most of its food from abroad", answer: "G", why: "Singapore imports more than 90 per cent of its food.", quote: "Singapore, which imports more than 90 per cent of its food" },
              { n: 15, text: "a description of plants growing without soil", answer: "A", why: "In the Newark farm there is no soil; roots hang in the air.", quote: "There is no soil and no sunlight" },
              { n: 16, text: "the reason why some vertical farming companies failed", answer: "C", why: "Rising energy costs pushed many farms' costs above what customers would pay.", quote: "The main problem is energy." },
              { n: 17, text: "a reference to new types of plants bred for indoor farms", answer: "F", why: "Breeders are developing varieties designed for indoor conditions.", quote: "developing varieties designed specifically for indoor conditions" },
              { n: 18, text: "a comparison of the cost of bread made from indoor wheat", answer: "D", why: "Indoor wheat would make a loaf cost several times its normal price.", quote: "would make a loaf of bread cost several times its normal price" },
            ],
          },
        },
        {
          instruction: "Choose TWO letters, A–E.",
          group: {
            kind: "multi",
            ns: [19, 20],
            text: "Which TWO benefits of vertical farms are mentioned in paragraph B?",
            options: ["They create jobs in cities.", "They need far less water than ordinary farms.", "They produce food with more vitamins.", "They allow food to reach shops very quickly.", "They are cheaper to build than greenhouses."],
            answer: ["B", "D"],
            why: "Paragraph B says vertical farms use around 95 per cent less water and that vegetables can reach shops within hours of harvest.",
            quote: "vegetables can reach shops within hours of being harvested",
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "Crops such as lettuce and basil suit indoor farms because they grow fast and sell for {21}.",
              "Vertical farms that use electricity from coal or gas may release more {22} than fields.",
              "Indoor farms in Iceland run on inexpensive {23}.",
              "Scientists use {24} to change how plants grow and taste.",
              "Labour costs can be reduced by using {25}.",
              "In many places, the success of vertical farming may depend on the price of {26}.",
            ],
            answers: {
              21: { a: ["high prices"], why: "Leafy greens sell for relatively high prices.", quote: "sell for relatively high prices" },
              22: { a: ["greenhouse gases"], why: "Such a farm may produce more greenhouse gases per kilogram of lettuce than a field.", quote: "may produce more greenhouse gases per kilogram of lettuce than a field" },
              23: { a: ["geothermal energy"], why: "Iceland's indoor farms are powered by cheap geothermal energy.", quote: "powered by cheap geothermal energy" },
              24: { a: ["light recipes"], why: "Scientists experiment with 'light recipes' to make plants grow faster or taste better.", quote: "scientists are experimenting with 'light recipes'" },
              25: { a: ["robots"], why: "Others use robots to plant and harvest, reducing labour costs.", quote: "Others are using robots to plant and harvest crops, reducing labour costs." },
              26: { a: ["electricity"], why: "The industry's future may depend less on technology than on the price of electricity.", quote: "may depend less on technology than on the price of electricity" },
            },
          },
        },
      ],
    },
    {
      title: "Why We Put Things Off",
      subtitle: "Procrastination is less about laziness than about feelings, researchers say.",
      paragraphs: [
        { label: "A", text: "Almost everyone puts things off from time to time, but for some people delay is a constant feature of life. Surveys suggest that around one adult in five considers themselves a chronic procrastinator, and among university students the figure is considerably higher. Procrastination is often treated as a problem of time management or simple laziness. Over the past two decades, however, psychologists have come to see it in a rather different light." },
        { label: "B", text: "The key insight is that procrastination is mainly a problem of emotion, not of planning. According to the psychologist Timothy Pychyl, people do not delay tasks because they cannot organise their time; they delay them because the tasks make them feel bad. A task may be boring, confusing or frightening, or it may raise doubts about our abilities. Putting it off brings immediate relief from these feelings. The relief is short-lived, of course, and the task usually becomes even more stressful as the deadline approaches, but in the moment, avoiding it feels better." },
        { label: "C", text: "This explains why procrastinators often know exactly what they should be doing and still fail to do it. It also explains why giving them a better diary or a more detailed timetable rarely helps on its own. Fuschia Sirois, who has studied procrastination and health, found that chronic procrastinators had higher levels of stress and were more likely to delay visiting a doctor when they felt unwell. In her view, the habit is best understood as a way of coping with unpleasant feelings, though a poor one." },
        { label: "D", text: "Our relationship with our future selves seems to play a part too. In brain-scanning studies by Hal Hershfield, people thinking about themselves ten years from now showed patterns of activity more similar to those seen when they thought about strangers than when they thought about themselves in the present. If our future self feels like someone else, it becomes easier to leave the difficult work to them. Hershfield found that people who were shown realistic, digitally aged images of their own faces were later willing to save more money for retirement." },
        { label: "E", text: "If procrastination is driven by emotion, then the most effective remedies should address emotion. One surprising finding concerns self-forgiveness. In a study of students preparing for exams, those who forgave themselves for putting off revision before the first exam procrastinated less before the second. Criticising ourselves harshly, it seems, simply adds to the negative feelings that caused the delay in the first place. I find this one of the most useful results in the whole field, since most of us assume that being hard on ourselves is what keeps us working." },
        { label: "F", text: "Other strategies aim to make starting easier. Breaking a large task into very small steps reduces the feeling of being overwhelmed, and committing to work on something for just a few minutes often leads people to continue for much longer once the initial discomfort has passed. Removing temptations helps as well: people who leave their phones in another room tend to work longer. None of these methods is new, but research now explains why they work. Rather than fighting our feelings, they make the first step small enough that the feelings no longer stand in the way." },
      ],
      sections: [
        {
          instruction: "Reading Passage 3 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Treating ourselves kindly" },
              { key: "ii", text: "A widespread habit and a new way of seeing it" },
              { key: "iii", text: "Why better planning is not the answer" },
              { key: "iv", text: "Feelings, not timetables" },
              { key: "v", text: "Making the first move less difficult" },
              { key: "vi", text: "The cost of delay for employers" },
              { key: "vii", text: "Seeing the person we will become as a stranger" },
            ],
            items: [
              { n: 27, text: "Paragraph A", answer: "ii", why: "Paragraph A says procrastination is common and that psychologists now see it differently.", quote: "psychologists have come to see it in a rather different light" },
              { n: 28, text: "Paragraph B", answer: "iv", why: "Paragraph B says procrastination is a problem of emotion, not planning.", quote: "procrastination is mainly a problem of emotion, not of planning" },
              { n: 29, text: "Paragraph C", answer: "iii", why: "Paragraph C explains why a better diary or timetable rarely helps.", quote: "giving them a better diary or a more detailed timetable rarely helps on its own" },
              { n: 30, text: "Paragraph D", answer: "vii", why: "Paragraph D says thinking about our future selves looks like thinking about strangers.", quote: "more similar to those seen when they thought about strangers" },
              { n: 31, text: "Paragraph E", answer: "i", why: "Paragraph E is about self-forgiveness reducing procrastination.", quote: "One surprising finding concerns self-forgiveness." },
              { n: 32, text: "Paragraph F", answer: "v", why: "Paragraph F gives strategies to make starting easier.", quote: "Other strategies aim to make starting easier." },
            ],
          },
        },
        {
          instruction: "Look at the following findings (Questions 33–36) and the list of researchers below. Match each finding with the correct researcher, A, B or C. You may use any letter more than once.",
          group: {
            kind: "match",
            prompt: "List of researchers",
            reuse: true,
            options: [
              { key: "A", text: "Timothy Pychyl" },
              { key: "B", text: "Fuschia Sirois" },
              { key: "C", text: "Hal Hershfield" },
            ],
            items: [
              { n: 33, text: "People who procrastinate a lot may put off getting medical help.", answer: "B", why: "Sirois found chronic procrastinators were more likely to delay visiting a doctor.", quote: "were more likely to delay visiting a doctor when they felt unwell" },
              { n: 34, text: "Seeing an older version of one's own face can change financial behaviour.", answer: "C", why: "Hershfield found that people shown aged images of themselves saved more for retirement.", quote: "were later willing to save more money for retirement" },
              { n: 35, text: "Avoiding a task gives a person a quick feeling of relief.", answer: "A", why: "According to Pychyl, putting a task off brings immediate relief from bad feelings.", quote: "Putting it off brings immediate relief from these feelings." },
              { n: 36, text: "Procrastination is an ineffective method of dealing with negative emotions.", answer: "B", why: "Sirois sees the habit as a way of coping with unpleasant feelings, though a poor one.", quote: "the habit is best understood as a way of coping with unpleasant feelings, though a poor one" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 37, text: "The finding about self-forgiveness is particularly valuable.", answer: "YES", why: "The writer calls it one of the most useful results in the whole field.", quote: "I find this one of the most useful results in the whole field" },
              { n: 38, text: "Being strict with ourselves is the best way to avoid delay.", answer: "NO", why: "Harsh self-criticism adds to the negative feelings that caused the delay; the writer challenges the common assumption.", quote: "Criticising ourselves harshly, it seems, simply adds to the negative feelings" },
              { n: 39, text: "The methods in paragraph F were discovered only recently.", answer: "NO", why: "The writer says none of these methods is new; research now explains why they work.", quote: "None of these methods is new" },
              { n: 40, text: "Students procrastinate more now than they did twenty years ago.", answer: "NOT GIVEN", why: "The writer says the figure is higher among students, but makes no comparison with the past." },
            ],
          },
        },
      ],
    },
  ],
};
