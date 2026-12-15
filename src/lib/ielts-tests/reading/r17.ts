import type { ReadingTest } from "../types";

/** Academic Reading Test 17. Original passages written for A* English. */
export const R17: ReadingTest = {
  id: "reading-17",
  skill: "reading",
  title: "Academic Reading Test 17",
  topics: ["The story of tea", "Why we yawn", "Should exams be replaced by coursework?"],
  level: "Band 7–8+",
  passages: [
    {
      title: "A Leaf That Crossed the World",
      subtitle: "Tea began as a medicine in China and became the most widely drunk beverage on Earth after water.",
      paragraphs: [
        { text: "According to a Chinese legend, tea was discovered in 2737 BCE by the emperor Shennong, when leaves from a nearby bush blew into a pot of water he was boiling. Historians treat this story with caution, but there is good evidence that people in south-west China were using the tea plant by around 2,000 years ago. Archaeologists have found tea leaves in the tomb of a Han dynasty emperor who died in 141 BCE, buried with other goods intended for the afterlife. At first, tea seems to have been valued mainly as a medicine, believed to improve concentration and digestion." },
        { text: "By the time of the Tang dynasty, which lasted from 618 to 907 CE, tea had become a popular drink across China. In about 760, a writer named Lu Yu completed the first known book devoted entirely to tea, describing how it should be grown, prepared and served. In this period tea leaves were usually steamed, pressed into hard cakes and then broken up and boiled. Later, under the Song dynasty, it became fashionable to grind the leaves into a fine powder and whisk them with hot water, a method that Buddhist monks carried to Japan, where it developed into the formal tea ceremony." },
        { text: "Tea reached Europe in the early seventeenth century, brought by Dutch traders who bought it in Asian ports. At first it was extremely expensive and was sold in shops that specialised in medicines and foreign goods. In Britain, its popularity is often linked to Catherine of Braganza, a Portuguese princess who married King Charles II in 1662 and who was already accustomed to drinking tea at home. Her habit made the drink fashionable among the wealthy at court." },
        { text: "During the eighteenth century, tea in Britain changed from a luxury into an everyday drink. Part of the reason was price. The British government placed a high tax on tea, which encouraged widespread smuggling; by some estimates, more tea entered the country illegally than legally. When the tax was cut sharply in 1784, smuggling became unprofitable almost overnight, and tea became affordable for ordinary families. By the nineteenth century, it was being drunk by people of all social classes, often several times a day." },
        { text: "For a long time almost all the tea sold in Europe came from China, which tightly controlled the trade. The British East India Company paid for its purchases largely in silver, and this drain of money worried the government. One response was to begin growing tea in British-ruled India. In the 1830s a native variety of the tea plant was identified in Assam, in the north-east of the country, and large plantations were established there and later in Ceylon, now Sri Lanka. The work on these plantations was hard, and many workers were brought from other regions under contracts that gave them very few rights." },
        { text: "The twentieth century brought further changes in how tea was consumed. The tea bag was invented in the United States in the early 1900s, reportedly by accident, when customers who received samples in small silk bags put the bags straight into hot water. Tea bags did not become common in Britain until the 1970s, but today they account for the great majority of tea sold there. Meanwhile, new styles of tea drinking continue to spread, from Taiwanese bubble tea to the green tea drinks now popular across Europe and North America." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Historians accept the story of Shennong as a reliable account.", answer: "FALSE", why: "Historians treat the story with caution.", quote: "Historians treat this story with caution" },
              { n: 2, text: "Tea was originally used mainly for medical purposes.", answer: "TRUE", why: "At first tea seems to have been valued mainly as a medicine.", quote: "valued mainly as a medicine" },
              { n: 3, text: "Lu Yu's book was translated into several languages during his lifetime.", answer: "NOT GIVEN", why: "The passage describes the book's content but says nothing about translations." },
              { n: 4, text: "Powdered tea was introduced to Japan by Buddhist monks.", answer: "TRUE", why: "Buddhist monks carried the method of whisking powdered tea to Japan.", quote: "a method that Buddhist monks carried to Japan" },
              { n: 5, text: "When tea first arrived in Europe, it was cheap enough for most people to buy.", answer: "FALSE", why: "At first it was extremely expensive.", quote: "At first it was extremely expensive" },
              { n: 6, text: "Catherine of Braganza first tasted tea after arriving in England.", answer: "FALSE", why: "She was already accustomed to drinking tea at home before her marriage.", quote: "who was already accustomed to drinking tea at home" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Tea in Britain and its empire",
            lines: [
              "A high tax on tea led to large-scale {7}. After the tax was reduced in {8}, tea became cheap enough for ordinary families. Because Britain paid China for tea mainly in {9}, the government looked for another source.",
              "A local variety of the plant was found in {10}, and plantations were also set up in Ceylon. Workers often had contracts that gave them few {11}. In the twentieth century, tea bags were invented in the early {12}, but they were not widely used in Britain until the {13}.",
            ],
            answers: {
              7: { a: ["smuggling"], why: "The high tax encouraged widespread smuggling.", quote: "which encouraged widespread smuggling" },
              8: { a: ["1784"], why: "The tax was cut sharply in 1784.", quote: "When the tax was cut sharply in 1784" },
              9: { a: ["silver"], why: "The East India Company paid largely in silver.", quote: "paid for its purchases largely in silver" },
              10: { a: ["Assam"], why: "A native variety was identified in Assam.", quote: "a native variety of the tea plant was identified in Assam" },
              11: { a: ["rights"], why: "Workers had contracts that gave them very few rights.", quote: "contracts that gave them very few rights" },
              12: { a: ["1900s"], why: "The tea bag was invented in the United States in the early 1900s.", quote: "in the early 1900s" },
              13: { a: ["1970s"], why: "Tea bags did not become common in Britain until the 1970s.", quote: "did not become common in Britain until the 1970s" },
            },
          },
        },
      ],
    },
    {
      title: "The Puzzle of the Yawn",
      subtitle: "Almost every animal with a backbone yawns, yet scientists still disagree about why.",
      paragraphs: [
        { label: "A", text: "Yawning is one of the most familiar of all human behaviours. We begin to yawn before we are even born: ultrasound scans have shown babies yawning in the womb from around eleven weeks after conception. Fish, reptiles, birds and mammals all yawn, which suggests that the behaviour is very ancient. A typical yawn lasts about six seconds and follows the same pattern: a long, deep breath in with the mouth wide open, a brief pause and then a shorter breath out. Despite this, the purpose of yawning remains surprisingly uncertain." },
        { label: "B", text: "The oldest explanation is that we yawn to take in more oxygen when levels in the blood are low. This idea seems logical, and it is still widely repeated, but it has not survived testing. In a series of experiments in the 1980s, the psychologist Robert Provine asked volunteers to breathe air containing extra oxygen or extra carbon dioxide. Neither made any difference to how often they yawned. Exercise, which increases the body's need for oxygen, also failed to produce more yawning." },
        { label: "C", text: "A more recent theory is that yawning helps to cool the brain. The brain works best within a narrow range of temperatures, and the deep breath of a yawn, along with the stretching of the jaw, increases blood flow to the head and brings in cooler air. Supporting this, studies have found that people yawn less when they hold a cold pack to their forehead, and that yawning is more frequent when the outside temperature is moderate than when it is very hot or very cold. If the air is hotter than the body, a yawn would not cool the brain at all." },
        { label: "D", text: "Yawning is also closely linked to changes in alertness. People yawn most often shortly before sleeping and soon after waking, but they also yawn when they are bored, or just before a demanding activity. Athletes often yawn before a race, and parachutists before a jump. Some researchers believe that yawning helps us move from one state to another, for example from drowsiness to readiness, although exactly how it might do this is not clear." },
        { label: "E", text: "The most intriguing feature of yawning is that it is contagious. Seeing, hearing, reading about or even thinking about yawning can make us yawn; it is quite possible that you have yawned while reading this passage. Contagious yawning has also been observed in chimpanzees, dogs and some other social animals. Notably, it does not appear in human children until around the age of four or five, the age at which they begin to understand that other people have thoughts and feelings different from their own." },
        { label: "F", text: "This has led to the suggestion that contagious yawning is connected with empathy, the ability to share and understand the feelings of others. Some studies have reported that people are more likely to catch a yawn from close family members and friends than from strangers. However, the evidence is mixed. A large study in 2014 found that age was the most reliable predictor of contagious yawning, with older people catching yawns less often, while scores on tests of empathy made little difference. The question remains open." },
        { label: "G", text: "Whatever its purpose, yawning has long been considered impolite in many cultures, and people often cover their mouths or try to suppress the urge. Interestingly, attempts to stifle a yawn by clenching the teeth tend to make it less satisfying, and some researchers suggest that this is because the full stretch of the jaw is an important part of the process. Yawning that is unusually frequent can occasionally be a sign of a medical condition, so doctors sometimes ask about it when making a diagnosis." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Catching a yawn from others" },
              { key: "ii", text: "Social rules and a possible warning sign" },
              { key: "iii", text: "A popular explanation that has been disproved" },
              { key: "iv", text: "An early and universal behaviour" },
              { key: "v", text: "Yawning as a way of reducing temperature" },
              { key: "vi", text: "Why animals yawn more than humans" },
              { key: "vii", text: "A link with understanding feelings questioned" },
              { key: "viii", text: "Moments of transition" },
              { key: "ix", text: "The effect of diet on yawning" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "iv", why: "Yawning begins in the womb and is found in many animals.", quote: "Fish, reptiles, birds and mammals all yawn" },
              { n: 15, text: "Paragraph B", answer: "iii", why: "The oxygen theory has not survived testing.", quote: "it has not survived testing" },
              { n: 16, text: "Paragraph C", answer: "v", why: "Yawning may help to cool the brain.", quote: "yawning helps to cool the brain" },
              { n: 17, text: "Paragraph D", answer: "viii", why: "Yawning may help us move from one state to another.", quote: "yawning helps us move from one state to another" },
              { n: 18, text: "Paragraph E", answer: "i", why: "Yawning is contagious.", quote: "it is contagious" },
              { n: 19, text: "Paragraph F", answer: "vii", why: "The link between contagious yawning and empathy is uncertain.", quote: "However, the evidence is mixed." },
              { n: 20, text: "Paragraph G", answer: "ii", why: "Yawning is considered impolite and may sometimes be a sign of a medical condition.", quote: "can occasionally be a sign of a medical condition" },
            ],
          },
        },
        {
          instruction: "Look at the following findings (Questions 21–24) and the list of studies below. Match each finding with the correct study, A, B or C.",
          group: {
            kind: "match",
            prompt: "Studies",
            reuse: true,
            options: [
              { key: "A", text: "Robert Provine's experiments" },
              { key: "B", text: "studies supporting the brain-cooling theory" },
              { key: "C", text: "the 2014 study" },
            ],
            items: [
              { n: 21, text: "People yawned less when their foreheads were kept cool.", answer: "B", why: "People yawn less when they hold a cold pack to their forehead.", quote: "people yawn less when they hold a cold pack to their forehead" },
              { n: 22, text: "Changing the air people breathed did not affect how often they yawned.", answer: "A", why: "Extra oxygen or carbon dioxide made no difference.", quote: "Neither made any difference to how often they yawned" },
              { n: 23, text: "Older people were less likely to catch yawns.", answer: "C", why: "Older people caught yawns less often.", quote: "with older people catching yawns less often" },
              { n: 24, text: "Yawning was more common in moderate temperatures.", answer: "B", why: "Yawning is more frequent when the outside temperature is moderate.", quote: "yawning is more frequent when the outside temperature is moderate" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ A typical yawn lasts roughly {25} seconds.",
              "_ Children usually start to catch yawns at the age of about four or {26}.",
            ],
            answers: {
              25: { a: ["six", "6"], why: "A typical yawn lasts about six seconds.", quote: "A typical yawn lasts about six seconds" },
              26: { a: ["five", "5"], why: "Contagious yawning appears around the age of four or five.", quote: "around the age of four or five" },
            },
          },
        },
      ],
    },
    {
      title: "Beyond the Exam Hall",
      subtitle: "Some educators want to replace final exams with continuous assessment. An education researcher examines the arguments.",
      paragraphs: [
        { text: "Few experiences in school life produce as much anxiety as final examinations. Months or even years of study are judged in a few hours, under timed conditions, in a silent hall. Critics argue that this system rewards a narrow set of skills, above all the ability to recall information quickly under pressure, and that it says little about how well students can apply their knowledge in the real world. They propose that exams should be replaced, wholly or partly, by coursework: essays, projects and practical tasks completed over a longer period and assessed by teachers." },
        { text: "There is much to be said for this view. Coursework allows students to research a topic in depth, to revise their work in response to feedback and to demonstrate skills that a timed exam cannot easily measure, such as planning an extended project or working with others. It may also be fairer to students who perform badly under pressure. Research has consistently found that a minority of students suffer from severe test anxiety, which can lower their results well below what their knowledge would justify. For these students, a single exam can be a very poor measure of ability." },
        { text: "However, I believe that the case against exams is often overstated, and that coursework brings problems of its own. The most obvious is authenticity: how can we be sure that the work a student submits is really their own? Parents, tutors and older siblings may help, sometimes considerably, and students from wealthier families are more likely to have access to such support. This concern has become much more serious with the arrival of artificial intelligence tools that can produce fluent essays in seconds. Exams, whatever their faults, guarantee that the work is the student's own." },
        { text: "A second problem is consistency. When thousands of teachers mark coursework from their own students, it is very difficult to ensure that they all apply the same standards. Moderation systems, in which a sample of work is checked by an external examiner, help to some extent, but they are expensive and can never review more than a small fraction of what is produced. There is also evidence that teachers, perhaps without realising it, tend to give higher marks to students they know and like." },
        { text: "Coursework can also create a different kind of pressure. Instead of one intense period of revision, students may find themselves facing a series of deadlines across several subjects at once, with little time to recover between them. In England, when coursework formed a large part of school qualifications in the early 2000s, many teachers reported that it dominated the school year, leaving less time for teaching new material. These concerns were among the reasons why its role was later reduced." },
        { text: "The answer, in my view, is not to choose one method over the other but to use each for what it does best. Exams are well suited to testing knowledge and the ability to think quickly; coursework is better for assessing research, creativity and extended writing. A combination, with some coursework completed under supervised conditions in school, can reduce the weaknesses of both. We should also pay more attention to the way exams are designed. Questions that ask students to analyse and apply information, rather than simply recall it, can address many of the criticisms levelled at traditional exams without abandoning them altogether." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              {
                n: 27,
                text: "According to critics, what do final exams mainly test?",
                options: ["the ability to work with others", "the ability to recall information quickly", "the ability to apply knowledge in real life", "the ability to plan long projects"],
                answer: "B",
                why: "Critics say exams reward the ability to recall information quickly under pressure.",
                quote: "the ability to recall information quickly under pressure",
              },
              {
                n: 28,
                text: "What does the writer say about students with severe test anxiety?",
                options: ["They are the majority of students.", "Their exam results may not reflect what they know.", "They usually do badly in coursework too.", "They should be allowed extra time."],
                answer: "B",
                why: "Test anxiety can lower results well below what their knowledge would justify.",
                quote: "can lower their results well below what their knowledge would justify",
              },
              {
                n: 29,
                text: "What is the writer's main point about artificial intelligence?",
                options: ["It can help teachers mark coursework.", "It makes it harder to know whether coursework is a student's own.", "It should be banned from schools.", "It is mainly used by wealthy students."],
                answer: "B",
                why: "AI tools that produce essays make the authenticity problem more serious.",
                quote: "This concern has become much more serious with the arrival of artificial intelligence tools",
              },
              {
                n: 30,
                text: "What happened in England in the early 2000s?",
                options: ["Coursework was introduced for the first time.", "Teachers said coursework took up too much of the school year.", "Exams were abolished in several subjects.", "Moderation systems were found to be too cheap."],
                answer: "B",
                why: "Many teachers reported that coursework dominated the school year.",
                quote: "many teachers reported that it dominated the school year",
              },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Coursework can measure some skills better than exams can.", answer: "YES", why: "The writer says coursework demonstrates skills that a timed exam cannot easily measure.", quote: "demonstrate skills that a timed exam cannot easily measure" },
              { n: 32, text: "The arguments against exams are sometimes exaggerated.", answer: "YES", why: "The writer believes the case against exams is often overstated.", quote: "the case against exams is often overstated" },
              { n: 33, text: "Moderation systems can check all coursework thoroughly.", answer: "NO", why: "They can never review more than a small fraction of what is produced.", quote: "can never review more than a small fraction of what is produced" },
              { n: 34, text: "Students prefer coursework to exams.", answer: "NOT GIVEN", why: "The writer does not report students' preferences." },
              { n: 35, text: "Schools should stop using exams altogether.", answer: "NO", why: "The writer argues for a combination and against abandoning exams altogether.", quote: "without abandoning them altogether" },
            ],
          },
        },
        {
          instruction: "Complete each sentence with the correct ending, A–G, below.",
          group: {
            kind: "match",
            prompt: "Endings",
            options: [
              { key: "A", text: "may give higher marks to students they like." },
              { key: "B", text: "are more likely to receive help with coursework." },
              { key: "C", text: "can reduce the weaknesses of both methods." },
              { key: "D", text: "can face several deadlines at the same time." },
              { key: "E", text: "always prefer timed exams." },
              { key: "F", text: "should ask students to analyse rather than recall." },
              { key: "G", text: "are usually marked by external examiners." },
            ],
            items: [
              { n: 36, text: "Students from wealthier families", answer: "B", why: "They are more likely to have access to help from parents, tutors and siblings.", quote: "students from wealthier families are more likely to have access to such support" },
              { n: 37, text: "Teachers marking their own students' work", answer: "A", why: "Teachers tend to give higher marks to students they know and like.", quote: "tend to give higher marks to students they know and like" },
              { n: 38, text: "Students doing coursework in several subjects", answer: "D", why: "They may face a series of deadlines across several subjects at once.", quote: "a series of deadlines across several subjects at once" },
              { n: 39, text: "A mix of exams and supervised coursework", answer: "C", why: "A combination can reduce the weaknesses of both.", quote: "can reduce the weaknesses of both" },
              { n: 40, text: "Well-designed exam questions", answer: "F", why: "Questions should ask students to analyse and apply information rather than recall it.", quote: "Questions that ask students to analyse and apply information, rather than simply recall it" },
            ],
          },
        },
      ],
    },
  ],
};
