import type { ReadingTest } from "../types";

/** Academic Reading Test 2. Original passages written for A* English. */
export const R02: ReadingTest = {
  id: "reading-02",
  skill: "reading",
  title: "Academic Reading Test 2",
  topics: ["The story of the bicycle", "Sleep in the city", "Should museums return objects?"],
  level: "Band 6–7",
  passages: [
    {
      title: "Two Wheels: A Short History of the Bicycle",
      subtitle: "How a wooden toy for the rich became the most popular vehicle on Earth.",
      paragraphs: [
        { text: "The first machine that we would recognise as an ancestor of the bicycle appeared in Germany in 1817. Its inventor, Karl Drais, was a civil servant who was looking for a way to travel without horses, which had become expensive to feed after a series of poor harvests. His 'running machine' was made almost entirely of wood and had no pedals: the rider sat on it and pushed along the ground with his feet. It could reach around 15 kilometres an hour on a good road, and for a few years it was a fashionable toy among wealthy young men in Europe." },
        { text: "Pedals arrived in France in the 1860s, attached directly to the front wheel. Because one turn of the pedals produced only one turn of the wheel, makers soon realised that a larger front wheel meant a faster ride. The result was the famous 'high wheeler', often called the penny-farthing in Britain, whose front wheel could be more than 1.5 metres across. It was fast but dangerous. A rider who hit a stone could be thrown forward over the handlebars, and the machine was almost impossible for women to ride in the long skirts of the time." },
        { text: "The solution came in 1885, when the English inventor John Kemp Starley produced the 'safety bicycle'. It had two wheels of similar size and a chain that connected the pedals to the back wheel. Because the chain allowed the back wheel to turn several times for each turn of the pedals, a small wheel could now go as fast as a giant one. Three years later, a Scottish vet, John Dunlop, developed an air-filled rubber tyre, originally for his son's tricycle. Together, the chain and the pneumatic tyre gave the bicycle the basic shape it still has today." },
        { text: "The 1890s became the decade of the 'bicycle craze'. Mass production in factories brought prices down, and for the first time ordinary workers could afford a machine that multiplied the distance they could travel. Historians have argued that the bicycle widened the choice of marriage partners in rural areas, since young people could now meet others from villages further away. It also played a part in the campaign for women's rights. The American campaigner Susan B. Anthony remarked in 1896 that the bicycle had done more to free women than anything else in the world." },
        { text: "In the twentieth century, the car pushed the bicycle to the side of the road in many rich countries. In the United States, cycling became largely a children's activity, and in many European cities cycle paths were removed to make room for traffic. However, the story was different elsewhere. In China, the bicycle became the main form of transport for hundreds of millions of people, and by the 1980s the country was often described as 'the kingdom of bicycles'." },
        { text: "Today the bicycle is enjoying a revival. Concerns about pollution, traffic and health have led many cities to build protected cycle lanes, and electric bicycles have made longer journeys and hills easier for older riders. Copenhagen and Amsterdam are often held up as examples: in both cities, more people now cycle to work or school than drive. More than two centuries after Drais pushed his wooden machine along a German road, the bicycle remains one of the most efficient ways ever invented of turning human energy into movement." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Karl Drais wanted an alternative to horses because they had become costly.", answer: "TRUE", why: "Horses were expensive to feed after poor harvests.", quote: "which had become expensive to feed after a series of poor harvests" },
              { n: 2, text: "Drais's machine was sold in large numbers to ordinary workers.", answer: "FALSE", why: "It was a fashionable toy among wealthy young men, not ordinary workers.", quote: "it was a fashionable toy among wealthy young men in Europe" },
              { n: 3, text: "The first pedals were fixed to the back wheel.", answer: "FALSE", why: "The first pedals were attached directly to the front wheel.", quote: "attached directly to the front wheel" },
              { n: 4, text: "The high wheeler was given different names in different countries.", answer: "TRUE", why: "It was called the high wheeler, and the penny-farthing in Britain.", quote: "often called the penny-farthing in Britain" },
              { n: 5, text: "Starley sold more safety bicycles than any other maker of his time.", answer: "NOT GIVEN", why: "The passage says what Starley invented, but nothing about his sales." },
              { n: 6, text: "Dunlop first designed his tyre for a child's vehicle.", answer: "TRUE", why: "He developed it for his son's tricycle.", quote: "originally for his son's tricycle" },
            ],
          },
        },
        {
          instruction: "Complete the table below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Key moments in the history of the bicycle",
            lines: [
              "| Date | Event | Detail |",
              "| 1817 | Drais's running machine | made mostly of {7}; no pedals |",
              "| 1860s | pedals added in France | a bigger front {8} meant more speed |",
              "| 1885 | Starley's safety bicycle | a {9} linked the pedals to the back wheel |",
              "| 1890s | the bicycle craze | {10} production made bicycles cheaper |",
              "| 1896 | Susan B. Anthony's remark | the bicycle helped to free {11} |",
              "| 1980s | China | called 'the {12} of bicycles' |",
              "| today | a revival | {13} bicycles help older riders with hills |",
            ],
            answers: {
              7: { a: ["wood"], why: "The running machine was made almost entirely of wood.", quote: "was made almost entirely of wood" },
              8: { a: ["wheel"], why: "A larger front wheel meant a faster ride.", quote: "a larger front wheel meant a faster ride" },
              9: { a: ["chain"], why: "A chain connected the pedals to the back wheel.", quote: "a chain that connected the pedals to the back wheel" },
              10: { a: ["mass"], why: "Mass production brought prices down.", quote: "Mass production in factories brought prices down" },
              11: { a: ["women"], why: "She said the bicycle had done more to free women than anything else.", quote: "the bicycle had done more to free women than anything else in the world" },
              12: { a: ["kingdom"], why: "China was called 'the kingdom of bicycles'.", quote: "the kingdom of bicycles" },
              13: { a: ["electric"], why: "Electric bicycles made hills easier for older riders.", quote: "electric bicycles have made longer journeys and hills easier for older riders" },
            },
          },
        },
      ],
    },
    {
      title: "The Sleepless City",
      subtitle: "Why people in cities sleep less, and what can be done about it.",
      paragraphs: [
        { label: "A", text: "Surveys in many countries suggest that people living in large cities sleep, on average, between twenty and forty minutes less each night than people in the countryside. The difference may sound small, but over a year it adds up to more than a week of lost sleep. Since poor sleep is linked to a wide range of health problems, from weight gain to depression, researchers have become increasingly interested in what it is about city life that keeps people awake." },
        { label: "B", text: "The most obvious suspect is noise. Traffic, construction, nightlife and aircraft produce sound throughout the night, and even when it does not fully wake us, it can pull the brain out of deep sleep into a lighter stage. A Swiss study led by Dr Anna Keller recorded the sleep of volunteers living near busy roads and found that sudden noises, such as a passing motorbike, were far more disruptive than a constant background hum, even when the hum was louder overall." },
        { label: "C", text: "Light may matter even more. Our internal body clock is set mainly by light entering the eyes, and bright light in the evening delays the release of melatonin, the hormone that makes us feel sleepy. Cities are full of artificial light: street lamps, advertising screens and lit windows. Using satellite images of the Earth at night, the American researcher Dr Marcus Bell compared light levels with health records and found that people in the brightest neighbourhoods went to bed later and were more likely to report feeling tired during the day." },
        { label: "D", text: "Heat is a third factor. Concrete and asphalt absorb the sun's energy during the day and release it slowly at night, so cities can be several degrees warmer than the surrounding countryside after dark. This is known as the urban heat island effect. Since the body needs to cool down slightly in order to fall asleep, warm nights make it harder to sleep well, a problem that is expected to grow as global temperatures rise. Researchers in Japan led by Dr Kenji Mori found that each one-degree rise in night-time temperature was linked to a measurable drop in sleep quality, especially among older people." },
        { label: "E", text: "Not every cause is physical. City dwellers often have longer journeys to work, start earlier, and fill their evenings with social activities and entertainment. Dr Keller has argued that these lifestyle factors are harder to study than noise or light, but may in fact explain a large part of the gap. She points out that people who move from the countryside to the city do not usually lose sleep immediately; the change tends to happen gradually as their routines adapt to urban life." },
        { label: "F", text: "Some cities have begun to act. Paris and Barcelona have introduced lower speed limits at night to reduce traffic noise, and several cities in Europe now design street lighting that is dimmer, warmer in colour and pointed downwards rather than into bedroom windows. Planting trees and creating green roofs can also lower night-time temperatures. Individuals can help themselves too, with heavy curtains, earplugs and fans, although researchers stress that personal solutions are no substitute for better planning. As more of the world's population moves into cities, the quality of urban sleep is likely to become an important public health issue." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has six paragraphs, A–F. Which paragraph contains the following information? You may use any letter more than once.",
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
            ],
            items: [
              { n: 14, text: "an explanation of why cities stay warm at night", answer: "D", why: "Concrete and asphalt release the day's heat slowly at night.", quote: "Concrete and asphalt absorb the sun's energy during the day and release it slowly at night" },
              { n: 15, text: "a calculation of the total sleep lost over a long period", answer: "A", why: "Over a year the lost minutes add up to more than a week.", quote: "over a year it adds up to more than a week of lost sleep" },
              { n: 16, text: "examples of changes to street lighting", answer: "F", why: "Cities design dimmer, warmer, downward-pointing lights.", quote: "design street lighting that is dimmer, warmer in colour and pointed downwards" },
              { n: 17, text: "a description of how a hormone is affected", answer: "C", why: "Evening light delays the release of melatonin.", quote: "bright light in the evening delays the release of melatonin" },
              { n: 18, text: "a reference to the way sleep changes slowly after a move", answer: "E", why: "People who move to the city lose sleep gradually.", quote: "the change tends to happen gradually as their routines adapt to urban life" },
              { n: 19, text: "a comparison between two kinds of sound", answer: "B", why: "Sudden noises were more disruptive than a constant hum.", quote: "sudden noises, such as a passing motorbike, were far more disruptive than a constant background hum" },
            ],
          },
        },
        {
          instruction: "Look at the following findings and the list of researchers below. Match each finding with the correct researcher, A, B or C. You may use any letter more than once.",
          group: {
            kind: "match",
            prompt: "Researchers",
            reuse: true,
            options: [
              { key: "A", text: "Dr Anna Keller" },
              { key: "B", text: "Dr Marcus Bell" },
              { key: "C", text: "Dr Kenji Mori" },
            ],
            items: [
              { n: 20, text: "Older people are especially affected by warm nights.", answer: "C", why: "Mori's team found the effect was strongest among older people.", quote: "especially among older people" },
              { n: 21, text: "Daily routines may explain much of the difference in sleep.", answer: "A", why: "Keller argues lifestyle factors may explain a large part of the gap.", quote: "may in fact explain a large part of the gap" },
              { n: 22, text: "Information from space can be linked to people's health.", answer: "B", why: "Bell compared satellite images with health records.", quote: "Using satellite images of the Earth at night" },
              { n: 23, text: "Irregular noises are worse than steady ones.", answer: "A", why: "Keller's study found sudden noises more disruptive than a constant hum.", quote: "A Swiss study led by Dr Anna Keller" },
            ],
          },
        },
        {
          instruction: "Choose TWO letters, A–E. Which TWO things does the writer say individuals can use to sleep better in cities?",
          group: {
            kind: "multi",
            ns: [24, 25],
            text: "Which TWO personal solutions are mentioned?",
            options: ["sleeping pills", "earplugs", "moving to a higher floor", "fans", "eating earlier in the evening"],
            answer: ["B", "D"],
            why: "The passage lists heavy curtains, earplugs and fans. Pills, higher floors and eating earlier are not mentioned.",
            quote: "with heavy curtains, earplugs and fans",
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 26, text: "What is the writer's main point in the last paragraph?", options: ["Individuals are responsible for their own sleep.", "City planning has a key role in improving sleep.", "Lower speed limits have failed to reduce noise.", "People should move out of cities to sleep better."], answer: "B", why: "Personal solutions are no substitute for better planning, and urban sleep is a public health issue.", quote: "personal solutions are no substitute for better planning" },
            ],
          },
        },
      ],
    },
    {
      title: "Whose Treasure? Museums and the Return of Cultural Objects",
      subtitle: "A growing number of museums are sending objects back to the countries they came from. Is this the right approach?",
      paragraphs: [
        { label: "A", text: "Walk through any of the great museums of Europe or North America and you will see objects that were taken from other parts of the world: carved figures from West Africa, marble sculptures from Greece, manuscripts from Asia. Some were bought legally; others were taken during wars or under colonial rule, when the people who made or owned them had little power to refuse. For decades, requests from those countries to have such objects returned were usually rejected. In recent years, however, the mood has changed, and the question of restitution has moved from the margins of museum policy to its centre." },
        { label: "B", text: "The case for returning objects is, in my view, strongest where they were taken by force. When a museum displays a sacred object removed from a palace that was looted by an army, it is difficult to argue that the museum is simply a neutral guardian of world heritage. Supporters of restitution also point out that many of the countries asking for their objects back now have modern museums of their own, which weakens the old claim that the objects would not be properly cared for. Nigeria, for example, has built new facilities to receive and display items returned from Germany and elsewhere." },
        { label: "C", text: "Museums that resist restitution usually make three arguments. The first is legal: many national museums are forbidden by law from removing items from their collections. The second is practical: if every object were returned to its place of origin, the great 'universal' museums, which allow visitors to compare cultures side by side, would cease to exist. The third concerns history itself: objects have often passed through many hands over centuries, and it can be genuinely difficult to decide who their rightful owner is today. These arguments deserve to be taken seriously, but I do not believe that the second should be given much weight. A museum's wish to tell a global story cannot justify keeping something that was stolen." },
        { label: "D", text: "Between the two positions lie a number of compromises. Some museums have agreed to long-term loans, in which the object is legally returned but remains on display abroad for a period, or travels back and forth. Others have shared ownership, or have invested in training and exhibitions in the country of origin. Digital technology offers another possibility: detailed 3D scans allow accurate copies to be made, although copies cannot replace the cultural and spiritual meaning that an original object may carry for a community." },
        { label: "E", text: "Restitution is also changing the way museums think about their own role. Curators are increasingly expected to research the 'provenance', or history of ownership, of the objects in their care, and to display this information openly, even when it is uncomfortable. Some museums now include labels that describe how an object was acquired, alongside information about what it is. This kind of honesty is long overdue. Visitors are capable of understanding that the history of a collection is part of the history of the world it represents." },
        { label: "F", text: "It would be wrong, however, to see restitution as a simple matter of sending everything home. Each case involves real questions about ownership, conservation and access, and the communities concerned do not always agree among themselves about what should happen. What matters most is that decisions are made through genuine dialogue, rather than by museums alone. If that happens, restitution need not be a loss for museums at all. It may instead be the beginning of new partnerships that benefit everyone who cares about the past." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "What does the writer say in paragraph A about requests to return objects?", options: ["They are a completely new development.", "They used to be refused in most cases.", "They are mostly made by European countries.", "They concern only objects taken in wars."], answer: "B", why: "For decades, requests were usually rejected.", quote: "requests from those countries to have such objects returned were usually rejected" },
              { n: 28, text: "Why is Nigeria mentioned in paragraph B?", options: ["to show that returned objects can be well looked after", "to give an example of a country that refused an offer", "to explain how objects were taken during wars", "to compare African and European museums"], answer: "A", why: "Nigeria has built new facilities, which weakens the claim that objects would not be cared for.", quote: "Nigeria, for example, has built new facilities to receive and display items" },
              { n: 29, text: "What problem with copies does the writer mention?", options: ["They are too expensive to produce.", "They are not accurate enough.", "They lack the meaning of the original.", "They are not allowed by law."], answer: "C", why: "Copies cannot replace the cultural and spiritual meaning of the original.", quote: "copies cannot replace the cultural and spiritual meaning that an original object may carry" },
              { n: 30, text: "What does 'provenance' refer to?", options: ["the value of an object", "the age of an object", "the history of who owned an object", "the material an object is made from"], answer: "C", why: "Provenance is defined as the history of ownership.", quote: "the 'provenance', or history of ownership" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Objects taken by force present the strongest case for return.", answer: "YES", why: "The writer says the case is strongest where objects were taken by force.", quote: "The case for returning objects is, in my view, strongest where they were taken by force." },
              { n: 32, text: "The idea of a universal museum is a good reason to keep stolen objects.", answer: "NO", why: "The writer says a museum's wish to tell a global story cannot justify keeping stolen objects.", quote: "A museum's wish to tell a global story cannot justify keeping something that was stolen." },
              { n: 33, text: "Long-term loans are the best of the available compromises.", answer: "NOT GIVEN", why: "Loans are listed as one compromise, but the writer does not say which compromise is best." },
              { n: 34, text: "Museums should tell visitors how objects came into their collections.", answer: "YES", why: "The writer calls this honesty long overdue.", quote: "This kind of honesty is long overdue." },
              { n: 35, text: "Returning objects will inevitably harm museums.", answer: "NO", why: "The writer says restitution need not be a loss for museums.", quote: "restitution need not be a loss for museums at all" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            title: "Arguments against restitution",
            lines: [
              "Museums opposed to restitution argue first that national museums may be prevented by {36} from giving objects away. Secondly, they say that 'universal' museums let visitors compare {37} side by side. Thirdly, because objects have passed through many {38}, finding their rightful owner can be difficult. The writer believes that the final decision should come from genuine {39}, which could lead to new {40}.",
            ],
            answers: {
              36: { a: ["law"], why: "Many national museums are forbidden by law from removing items.", quote: "many national museums are forbidden by law from removing items" },
              37: { a: ["cultures"], why: "Universal museums allow visitors to compare cultures side by side.", quote: "which allow visitors to compare cultures side by side" },
              38: { a: ["hands"], why: "Objects have often passed through many hands over centuries.", quote: "objects have often passed through many hands over centuries" },
              39: { a: ["dialogue"], why: "Decisions should be made through genuine dialogue.", quote: "decisions are made through genuine dialogue" },
              40: { a: ["partnerships"], why: "It may be the beginning of new partnerships.", quote: "the beginning of new partnerships" },
            },
          },
        },
      ],
    },
  ],
};
