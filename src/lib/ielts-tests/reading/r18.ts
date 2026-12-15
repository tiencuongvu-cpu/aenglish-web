import type { ReadingTest } from "../types";

/** Academic Reading Test 18. Original passages written for A* English. */
export const R18: ReadingTest = {
  id: "reading-18",
  skill: "reading",
  title: "Academic Reading Test 18",
  topics: ["The history of the umbrella", "How plants send signals", "Can cities become quieter?"],
  level: "Band 5–6",
  passages: [
    {
      title: "Under Cover",
      subtitle: "The umbrella is one of the simplest objects we own, but it has a long and surprising history.",
      paragraphs: [
        { text: "The first umbrellas were not used against rain at all. In ancient Egypt, Assyria and China, more than three thousand years ago, servants held large shades over kings and nobles to protect them from the sun. These shades were often decorated with feathers or silk, and only important people were allowed to stand under one. For this reason, the umbrella was a symbol of power and high rank for many centuries." },
        { text: "The Chinese are usually given credit for the first waterproof umbrella. By the fourth century CE, they had learned to cover paper shades with wax and lacquer so that they would keep out the rain. Chinese umbrellas could also be folded, which made them easier to carry. The idea spread to Korea and Japan, where umbrellas made of oiled paper and bamboo are still produced by hand today." },
        { text: "In Europe, sunshades were used in ancient Greece and Rome, mainly by women. However, after the fall of the Roman Empire, umbrellas almost disappeared from European life for several hundred years. They returned in the sixteenth century, first in Italy and France, where fashionable women carried small parasols on sunny days. These parasols were light and decorative, and they were not strong enough to be used in bad weather." },
        { text: "In Britain, the umbrella was slow to become popular. In the eighteenth century, men who carried one were often laughed at, because umbrellas were seen as a sign of weakness or as something only women used. The traveller Jonas Hanway is said to have been the first man in London to carry an umbrella regularly, from around 1750. People shouted at him in the street, and coach drivers, who earned money from people trying to stay dry, were particularly unfriendly. By the time Hanway died in 1786, however, umbrellas had become a common sight in the city." },
        { text: "Early European rain umbrellas were heavy and difficult to use. Their frames were made of wood or whalebone, and the cover was oiled cloth, so a large umbrella could weigh as much as four kilograms. An important change came in 1852, when an Englishman named Samuel Fox designed a frame with ribs made of steel. Steel was stronger and much lighter than earlier materials, and Fox's design became the model for most umbrellas that followed." },
        { text: "In the twentieth century, umbrellas became cheaper and smaller. Folding umbrellas that could fit in a bag were developed in Germany in the 1920s, and nylon covers replaced cotton and silk after the Second World War. Today, around one billion umbrellas are sold around the world every year. Unfortunately, many cheap umbrellas break easily and are thrown away, and because they combine metal and plastic, they are difficult to recycle." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "The earliest umbrellas were designed to protect people from the sun.", answer: "TRUE", why: "Early shades protected kings and nobles from the sun.", quote: "to protect them from the sun" },
              { n: 2, text: "In ancient times, anyone could use an umbrella.", answer: "FALSE", why: "Only important people were allowed to stand under one.", quote: "only important people were allowed to stand under one" },
              { n: 3, text: "Japanese umbrellas made of oiled paper are now made only by machines.", answer: "FALSE", why: "They are still produced by hand today.", quote: "are still produced by hand today" },
              { n: 4, text: "In ancient Greece and Rome, sunshades were used mostly by men.", answer: "FALSE", why: "Sunshades in Greece and Rome were used mainly by women.", quote: "mainly by women" },
              { n: 5, text: "Italian parasols in the sixteenth century were too weak for use in the rain.", answer: "TRUE", why: "They were not strong enough to be used in bad weather.", quote: "they were not strong enough to be used in bad weather" },
              { n: 6, text: "Jonas Hanway sold umbrellas in his shop in London.", answer: "NOT GIVEN", why: "The passage says he carried one, but nothing about selling them." },
              { n: 7, text: "Umbrellas were widely used in London by 1786.", answer: "TRUE", why: "By the time Hanway died in 1786, umbrellas were a common sight in the city.", quote: "umbrellas had become a common sight in the city" },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Changes in umbrella design",
            lines: [
              "- Chinese umbrellas: paper covered with wax and {8}",
              "- early European frames: wood or {9}",
              "- a large umbrella could weigh up to {10} kilograms",
              "- Samuel Fox: ribs made of {11}",
              "- folding umbrellas first made in {12} in the 1920s",
              "- after the Second World War, {13} covers became common",
            ],
            answers: {
              8: { a: ["lacquer"], why: "Paper shades were covered with wax and lacquer.", quote: "cover paper shades with wax and lacquer" },
              9: { a: ["whalebone"], why: "Frames were made of wood or whalebone.", quote: "Their frames were made of wood or whalebone" },
              10: { a: ["four", "4"], why: "A large umbrella could weigh as much as four kilograms.", quote: "could weigh as much as four kilograms" },
              11: { a: ["steel"], why: "Fox designed a frame with ribs made of steel.", quote: "a frame with ribs made of steel" },
              12: { a: ["Germany"], why: "Folding umbrellas were developed in Germany in the 1920s.", quote: "were developed in Germany in the 1920s" },
              13: { a: ["nylon"], why: "Nylon covers replaced cotton and silk after the war.", quote: "nylon covers replaced cotton and silk" },
            },
          },
        },
      ],
    },
    {
      title: "The Quiet Conversations of Plants",
      subtitle: "Plants cannot move or make sounds, but scientists are discovering that they can send warnings to one another.",
      paragraphs: [
        { label: "A", text: "For most of history, plants were thought of as passive living things that simply grow towards the light and wait to be eaten. Over the past forty years, however, scientists have found that plants respond to their surroundings in complex ways. They can detect when they are being attacked, they can defend themselves, and in some cases they appear to pass information to nearby plants." },
        { label: "B", text: "One of the first studies to suggest this was carried out in 1983 by two American researchers, David Rhoades and Ian Baldwin, working separately. Rhoades noticed that willow trees attacked by caterpillars produced chemicals that made their leaves harder to digest. Surprisingly, healthy willows growing nearby also began producing these chemicals, even though they had not been attacked. Many scientists were doubtful at first, and the idea of 'talking trees' was often laughed at in newspapers." },
        { label: "C", text: "Later research has shown that the main way plants send these warnings is through the air. When a leaf is damaged, the plant releases chemicals known as volatile compounds. The smell of freshly cut grass is a familiar example. Neighbouring plants that detect these compounds can prepare their own defences before insects reach them. In experiments with sagebrush, a plant that grows in dry parts of North America, plants that were close to a damaged neighbour suffered less insect damage over the following season." },
        { label: "D", text: "Some plants use airborne chemicals in an even more clever way. When maize plants are attacked by caterpillars, they release a mixture of compounds that attracts small wasps. These wasps lay their eggs inside the caterpillars, which eventually kills them. In effect, the plant calls for help from the enemies of its enemies. Farmers in parts of East Africa now use this knowledge by planting crops that attract useful insects next to their maize fields." },
        { label: "E", text: "Plants may also communicate below the ground. The roots of most plants are connected to fungi, which form long threads in the soil. These fungal networks help plants take in water and nutrients, and in return the fungi receive sugars from the plant. Some scientists believe the networks can also carry warning signals from one plant to another. In one experiment, tomato plants connected by fungi increased their defences after a neighbouring plant was infected with a disease." },
        { label: "F", text: "Not everyone agrees about what these findings mean. Some researchers argue that words like 'talking' and 'warning' are misleading, because they suggest that plants are trying to help each other. A plant that releases chemicals when it is damaged may simply be sending signals to its own leaves and branches, with neighbours just 'listening in'. Others point out that many experiments have been carried out in laboratories, and that it is much harder to show the same effects in forests and fields." },
        { label: "G", text: "Even so, the research has practical value. If farmers could encourage crops to switch on their natural defences, they might need fewer chemical pesticides, which are expensive and can harm the environment. Scientists are now testing sprays that copy the chemicals released by damaged plants, so that healthy crops prepare for attack before it happens." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Asking other creatures for protection" },
              { key: "ii", text: "Messages carried through the soil" },
              { key: "iii", text: "A possible benefit for agriculture" },
              { key: "iv", text: "Plants that move towards danger" },
              { key: "v", text: "A changing view of plant life" },
              { key: "vi", text: "Doubts about how to describe the results" },
              { key: "vii", text: "An early discovery that was not taken seriously" },
              { key: "viii", text: "Signals sent through the air" },
              { key: "ix", text: "Why some plants are poisonous to humans" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "v", why: "Plants were thought of as passive, but scientists now see them differently.", quote: "plants were thought of as passive living things" },
              { n: 15, text: "Paragraph B", answer: "vii", why: "The 1983 studies were doubted and laughed at.", quote: "Many scientists were doubtful at first" },
              { n: 16, text: "Paragraph C", answer: "viii", why: "The main way plants send warnings is through the air.", quote: "the main way plants send these warnings is through the air" },
              { n: 17, text: "Paragraph D", answer: "i", why: "Maize attracts wasps that kill caterpillars.", quote: "the plant calls for help from the enemies of its enemies" },
              { n: 18, text: "Paragraph E", answer: "ii", why: "Plants may communicate below the ground through fungal networks.", quote: "Plants may also communicate below the ground." },
              { n: 19, text: "Paragraph F", answer: "vi", why: "Some researchers say words like 'talking' are misleading.", quote: "words like 'talking' and 'warning' are misleading" },
              { n: 20, text: "Paragraph G", answer: "iii", why: "Farmers might need fewer pesticides.", quote: "they might need fewer chemical pesticides" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 21, text: "What did Rhoades notice about healthy willow trees?", options: ["They were attacked by more caterpillars.", "They produced the same chemicals as attacked trees.", "They grew faster than attacked trees.", "They lost their leaves earlier."], answer: "B", why: "Healthy willows nearby also began producing these chemicals.", quote: "healthy willows growing nearby also began producing these chemicals" },
              { n: 22, text: "What happened in the sagebrush experiments?", options: ["Damaged plants grew more slowly.", "Plants near a damaged neighbour had less insect damage.", "Insects avoided the damaged plants.", "Plants stopped producing volatile compounds."], answer: "B", why: "Plants close to a damaged neighbour suffered less insect damage.", quote: "suffered less insect damage over the following season" },
              { n: 23, text: "What do the fungi receive from plants?", options: ["water", "nutrients", "sugars", "warning signals"], answer: "C", why: "The fungi receive sugars from the plant.", quote: "the fungi receive sugars from the plant" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "_ The smell of freshly cut grass is caused by chemicals called {24}.",
              "_ Small wasps lay their eggs inside {25}.",
              "_ Scientists are testing {26} that copy the chemicals from damaged plants.",
            ],
            answers: {
              24: { a: ["volatile compounds"], why: "Damaged leaves release volatile compounds, such as the smell of cut grass.", quote: "chemicals known as volatile compounds" },
              25: { a: ["caterpillars", "the caterpillars"], why: "The wasps lay their eggs inside the caterpillars.", quote: "These wasps lay their eggs inside the caterpillars" },
              26: { a: ["sprays"], why: "Scientists are testing sprays that copy the chemicals.", quote: "Scientists are now testing sprays that copy the chemicals" },
            },
          },
        },
      ],
    },
    {
      title: "Turning Down the Volume",
      subtitle: "Noise is one of the most common complaints of city life. A transport planner asks whether our cities can become quieter.",
      paragraphs: [
        { text: "Ask people what they dislike about living in a city, and noise is likely to be near the top of the list. Traffic, building work, aircraft and late-night bars all add to a level of background sound that many residents find exhausting. It is easy to dismiss this as a matter of comfort, but I believe noise deserves to be treated as a serious public health problem, in the same way that we now treat air pollution." },
        { text: "The evidence for this is growing. The World Health Organization has estimated that, in western Europe alone, more than one million healthy years of life are lost every year because of traffic noise. Long-term exposure to loud traffic has been linked to poor sleep, high blood pressure and heart disease. Children who attend schools near airports or busy roads have been found to perform less well in reading tests than similar children in quieter schools. These effects are not limited to people who say they are annoyed by noise; they can affect people who believe they have got used to it." },
        { text: "Road traffic is the largest single source of noise in most cities, and the good news is that it can be reduced. The noise a car makes comes from two main sources: the engine and the contact between the tyres and the road. At low speeds, engine noise is the more important of the two, which is why electric vehicles are much quieter in slow-moving city traffic. Above about fifty kilometres per hour, however, tyre noise takes over, and an electric car is not much quieter than a petrol one. For this reason, I am sceptical of claims that switching to electric vehicles will solve the noise problem on its own." },
        { text: "Lower speed limits are one of the cheapest and most effective solutions. Reducing the limit from fifty to thirty kilometres per hour can cut noise levels noticeably, and it has the additional benefit of reducing serious accidents. Quieter road surfaces, made from materials that absorb sound, can also help, although they tend to wear out faster than ordinary surfaces and need to be replaced more often. Noise barriers beside motorways are effective for the buildings directly behind them, but they are expensive and are rarely suitable for city streets." },
        { text: "Planning decisions matter too. Buildings can be designed so that bedrooms face away from busy roads, and green spaces can provide places where people can escape from noise for a while. Some cities have begun to identify and protect 'quiet areas', such as parks and squares where sound levels are kept low. I welcome this, but I would add a note of caution: a quiet park is of little value to people who cannot reach it easily, and it is often the poorest neighbourhoods that are closest to motorways, railways and airports." },
        { text: "Finally, we should remember that not all city sound is unwanted. The voices of people in a market, birdsong in a park or the sound of a fountain can make a place feel lively and pleasant. The aim should not be silence, which most people would find strange and even uncomfortable, but a better balance between the sounds we choose and the noise we are forced to accept. Achieving this will require cities to measure noise more carefully and to take residents' complaints seriously, rather than treating them as a minor inconvenience." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "In the first paragraph, the writer says that noise should be considered", options: ["a minor matter of comfort.", "a more serious problem than air pollution.", "a serious public health problem.", "mainly a problem for night workers."], answer: "C", why: "Noise deserves to be treated as a serious public health problem.", quote: "noise deserves to be treated as a serious public health problem" },
              { n: 28, text: "What does the writer say about people who believe they have got used to noise?", options: ["They do not suffer any harm.", "They may still be affected by it.", "They complain more than other people.", "They usually live near airports."], answer: "B", why: "The effects can affect people who believe they have got used to it.", quote: "they can affect people who believe they have got used to it" },
              { n: 29, text: "Why is the writer doubtful about electric vehicles?", options: ["They are too expensive for most people.", "They make more engine noise than petrol cars.", "At higher speeds, tyre noise is the main source.", "They are dangerous for pedestrians."], answer: "C", why: "Above about 50 km/h tyre noise takes over, so electric cars are not much quieter.", quote: "tyre noise takes over" },
              { n: 30, text: "What point does the writer make about 'quiet areas'?", options: ["They should be closed at night.", "They are not useful if people cannot reach them.", "They are found mainly in poor neighbourhoods.", "They are too expensive to protect."], answer: "B", why: "A quiet park is of little value to people who cannot reach it easily.", quote: "a quiet park is of little value to people who cannot reach it easily" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Road traffic is the main cause of noise in most cities.", answer: "YES", why: "Road traffic is the largest single source of noise in most cities.", quote: "Road traffic is the largest single source of noise in most cities" },
              { n: 32, text: "Lower speed limits are an expensive way to reduce noise.", answer: "NO", why: "They are one of the cheapest and most effective solutions.", quote: "Lower speed limits are one of the cheapest and most effective solutions." },
              { n: 33, text: "Noise barriers are a good solution for most city streets.", answer: "NO", why: "They are rarely suitable for city streets.", quote: "are rarely suitable for city streets" },
              { n: 34, text: "Aircraft noise is more harmful than traffic noise.", answer: "NOT GIVEN", why: "The writer does not compare the harm of aircraft and traffic noise." },
              { n: 35, text: "Cities should aim for complete silence.", answer: "NO", why: "The aim should not be silence.", quote: "The aim should not be silence" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Ways to reduce city noise",
            lines: [
              "_ Cutting the speed limit to 30 km/h lowers noise and also reduces serious {36}.",
              "_ Quieter road surfaces absorb sound, but they wear out more quickly and must be {37} more often.",
              "_ Buildings can be planned so that {38} face away from busy roads.",
              "_ Pleasant sounds, such as birdsong or a {39}, can make a place feel lively.",
              "_ Cities need to {40} noise more carefully and listen to residents.",
            ],
            answers: {
              36: { a: ["accidents"], why: "Lower limits also reduce serious accidents.", quote: "reducing serious accidents" },
              37: { a: ["replaced"], why: "They need to be replaced more often.", quote: "need to be replaced more often" },
              38: { a: ["bedrooms"], why: "Bedrooms can face away from busy roads.", quote: "so that bedrooms face away from busy roads" },
              39: { a: ["fountain"], why: "The sound of a fountain can make a place feel lively.", quote: "the sound of a fountain" },
              40: { a: ["measure"], why: "Cities need to measure noise more carefully.", quote: "to measure noise more carefully" },
            },
          },
        },
      ],
    },
  ],
};
