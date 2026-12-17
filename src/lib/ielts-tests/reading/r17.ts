import type { ReadingTest } from "../types";

/** Academic Reading Test 17. Original passages written for Aenglish. */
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
        { text: "According to a Chinese legend, tea was discovered in 2737 BCE by the emperor Shennong, when leaves from a nearby bush blew into a pot of water he was boiling. Historians treat this story with caution, but there is good evidence that people in south-west China were using the tea plant by around 2,000 years ago. Archaeologists have found tea leaves in the tomb of a Han dynasty emperor who died in 141 BCE, buried with other goods intended for the afterlife. At first, tea seems to have been valued mainly as a medicine, believed to improve concentration and digestion. The leaves in the tomb were identified only in 2016, when scientists examined small samples using modern chemical methods and found compounds that occur only in the tea plant." },
        { text: "By the time of the Tang dynasty, which lasted from 618 to 907 CE, tea had become a popular drink across China. In about 760, a writer named Lu Yu completed the first known book devoted entirely to tea, describing how it should be grown, prepared and served. In this period tea leaves were usually steamed, pressed into hard cakes and then broken up and boiled. Later, under the Song dynasty, it became fashionable to grind the leaves into a fine powder and whisk them with hot water, a method that Buddhist monks carried to Japan, where it developed into the formal tea ceremony." },
        { text: "Tea reached Europe in the early seventeenth century, brought by Dutch traders who bought it in Asian ports. At first it was extremely expensive and was sold in shops that specialised in medicines and foreign goods. In Britain, its popularity is often linked to Catherine of Braganza, a Portuguese princess who married King Charles II in 1662 and who was already accustomed to drinking tea at home. Her habit made the drink fashionable among the wealthy at court. Early European writers disagreed about whether the new drink was good for the health, and some warned that it weakened the body or encouraged laziness." },
        { text: "During the eighteenth century, tea in Britain changed from a luxury into an everyday drink. Part of the reason was price. The British government placed a high tax on tea, which encouraged widespread smuggling; by some estimates, more tea entered the country illegally than legally. When the tax was cut sharply in 1784, smuggling became unprofitable almost overnight, and tea became affordable for ordinary families. By the nineteenth century, it was being drunk by people of all social classes, often several times a day. Tea was usually drunk with sugar and milk, and the combination of a hot sweet drink and bread became an important part of the diet of many working families." },
        { text: "For a long time almost all the tea sold in Europe came from China, which tightly controlled the trade. The British East India Company paid for its purchases largely in silver, and this drain of money worried the government. One response was to begin growing tea in British-ruled India. In the 1830s a native variety of the tea plant was identified in Assam, in the north-east of the country, and large plantations were established there and later in Ceylon, now Sri Lanka. The work on these plantations was hard, and many workers were brought from other regions under contracts that gave them very few rights. Tea from India was at first regarded as inferior to Chinese tea, but its strong flavour suited the British taste for tea with milk, and by the end of the nineteenth century it had overtaken Chinese tea in the British market." },
        { text: "The twentieth century brought further changes in how tea was consumed. The tea bag was invented in the United States in the early 1900s, reportedly by accident, when customers who received samples in small silk bags put the bags straight into hot water. Tea bags did not become common in Britain until the 1970s, but today they account for the great majority of tea sold there. Meanwhile, new styles of tea drinking continue to spread, from Taiwanese bubble tea to the green tea drinks now popular across Europe and North America. Tea also remains an important part of social life in many cultures, from the afternoon tea of Britain to the strong, sweet tea served to guests in homes across the Middle East and North Africa." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Historians accept the story of Shennong as a reliable account.", answer: "FALSE", why: "Historians treat the legend with caution, which means they do not accept it as a reliable account.", quote: "Historians treat this story with caution", para: "\"accept ... as a reliable account\" is contradicted by \"treat this story with caution\"", trap: "The next sentence gives \"good evidence\" about early tea use, which can look like support for the legend. That evidence is about 2,000 years ago, not Shennong in 2737 BCE.", tip: "An attitude word such as \"caution\" or \"doubt\" can contradict a statement about accepting or believing something." },
              { n: 2, text: "Tea was originally used mainly for medical purposes.", answer: "TRUE", why: "The passage says that at first tea was valued mainly as a medicine, which matches \"originally ... medical purposes\".", quote: "valued mainly as a medicine", para: "\"originally\" = \"At first\"; \"used mainly for medical purposes\" = \"valued mainly as a medicine\"", trap: "\"seems to have been\" sounds uncertain, so some students choose NOT GIVEN. A cautious verb still gives the information; it does not remove it.", tip: "Hedging words like \"seems\" or \"appears\" do not by themselves make an answer NOT GIVEN." },
              { n: 3, text: "Lu Yu's book was translated into several languages during his lifetime.", answer: "NOT GIVEN", why: "The passage tells us when Lu Yu finished the book and what it covers, but never mentions any translations.", para: "The text gives the date (about 760) and the content of the book (growing, preparing and serving tea); nothing about translations or other languages.", trap: "\"the first known book devoted entirely to tea\" makes the book sound famous, so you might guess it was translated. That is your guess, not the writer's statement.", tip: "Do not use your own knowledge or guesses; if the specific detail (here, translation) is missing, choose NOT GIVEN." },
              { n: 4, text: "Powdered tea was introduced to Japan by Buddhist monks.", answer: "TRUE", why: "The method of grinding leaves into powder and whisking them is the method Buddhist monks carried to Japan, so the statement agrees.", quote: "a method that Buddhist monks carried to Japan", para: "\"Powdered tea was introduced to Japan\" = \"grind the leaves into a fine powder ... a method that Buddhist monks carried to Japan\"", trap: "\"a method\" points back to the powder-and-whisk method of the Song dynasty, not the steamed tea cakes of the Tang dynasty described earlier.", tip: "Follow reference words like \"this\", \"it\" and \"a method that\" back to the idea they replace." },
              { n: 5, text: "When tea first arrived in Europe, it was cheap enough for most people to buy.", answer: "FALSE", why: "Tea was extremely expensive when it first reached Europe, so it was not cheap enough for most people to buy.", quote: "At first it was extremely expensive", para: "\"When tea first arrived\" = \"At first\"; \"cheap enough for most people\" is the opposite of \"extremely expensive\"", trap: "Paragraph D says tea later became \"affordable for ordinary families\". That was after 1784, not when tea first arrived, so the time words decide.", tip: "Match the time period in the statement; a fact that is true later in the passage can be false for an earlier time." },
              { n: 6, text: "Catherine of Braganza first tasted tea after arriving in England.", answer: "FALSE", why: "Catherine already drank tea at home in Portugal before she married Charles II, so she did not first taste it in England.", quote: "who was already accustomed to drinking tea at home", para: "\"first tasted tea after arriving in England\" contradicts \"was already accustomed to drinking tea at home\"", trap: "The passage says her habit made tea fashionable at court, which may make you think tea was new to her. \"already\" shows she knew it before.", tip: "Small words like \"already\", \"still\" and \"yet\" show the order of events and often decide TRUE or FALSE." },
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
              7: { a: ["smuggling"], why: "The passage says the high tax on tea encouraged widespread smuggling, so large-scale smuggling fills the gap.", quote: "which encouraged widespread smuggling", para: "\"A high tax on tea led to large-scale\" = \"placed a high tax on tea, which encouraged widespread\"", trap: "\"illegally\" appears in the same sentence, but it is an adverb; after the adjective \"large-scale\" the gap needs a noun.", tip: "Check the grammar before the gap: after an adjective such as \"large-scale\" you need a noun." },
              8: { a: ["1784"], why: "The tax was cut sharply in 1784, and after that tea became affordable for ordinary families.", quote: "When the tax was cut sharply in 1784", para: "\"the tax was reduced in\" = \"the tax was cut sharply in\"", trap: "Other dates nearby, such as 1662 (the royal marriage), belong to different events. Only 1784 is tied to the tax cut.", tip: "For a date gap, find the event in the summary first, then take the date attached to that event." },
              9: { a: ["silver"], why: "The East India Company paid China largely in silver, and this loss of money worried the government.", quote: "paid for its purchases largely in silver", para: "\"Britain paid China for tea mainly in\" = \"The British East India Company paid for its purchases largely in\"", trap: "\"money\" appears in \"this drain of money\", but the summary asks what the payment was made in, and the passage names the metal: silver.", tip: "When two words could fit, choose the one in the same position as the summary's copied phrase (\"paid ... largely in\")." },
              10: { a: ["Assam"], why: "A native variety of the tea plant was identified in Assam, in the north-east of India.", quote: "a native variety of the tea plant was identified in Assam", para: "\"A local variety of the plant was found in\" = \"a native variety of the tea plant was identified in\"", trap: "\"India\" is also in the paragraph, but the plant was found in one region of it, Assam. Ceylon is already printed in the summary, so it cannot be this answer.", tip: "Capital letters help you scan for names of places; then check which place the question's verb (\"found\") goes with." },
              11: { a: ["rights"], why: "Plantation workers were brought from other regions under contracts that gave them very few rights.", quote: "contracts that gave them very few rights", para: "\"contracts that gave them few\" = \"contracts that gave them very few\"", trap: "\"hard\" is nearby (\"The work ... was hard\"), but it describes the work, not what the contracts gave the workers.", tip: "If the summary copies most of a phrase from the text, the answer is usually the next word in that phrase." },
              12: { a: ["1900s"], why: "The tea bag was invented in the United States in the early 1900s, reportedly by accident.", quote: "in the early 1900s", para: "\"tea bags were invented in the early\" = \"The tea bag was invented ... in the early 1900s\"", trap: "\"twentieth\" also fits the idea, but the summary already says \"In the twentieth century\", and the text's word after \"early\" is \"1900s\".", tip: "Write a decade exactly as the passage writes it (1900s), so it fits the words printed around the gap." },
              13: { a: ["1970s"], why: "Tea bags did not become common in Britain until the 1970s, although they were invented much earlier.", quote: "did not become common in Britain until the 1970s", para: "\"were not widely used in Britain until the\" = \"did not become common in Britain until the\"", trap: "\"1900s\" is the answer to the gap before; the word \"until\" in both texts points to the later decade, the 1970s.", tip: "Gap answers usually follow the order of the passage, so the next answer is normally a little further on." },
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
        { label: "B", text: "The oldest explanation is that we yawn to take in more oxygen when levels in the blood are low. This idea seems logical, and it is still widely repeated, but it has not survived testing. In a series of experiments in the 1980s, the psychologist Robert Provine asked volunteers to breathe air containing extra oxygen or extra carbon dioxide. Neither made any difference to how often they yawned. Exercise, which increases the body's need for oxygen, also failed to produce more yawning. Provine also showed that yawning continued in situations where breathing was not affected at all, which suggested that its main purpose lay elsewhere." },
        { label: "C", text: "A more recent theory is that yawning helps to cool the brain. The brain works best within a narrow range of temperatures, and the deep breath of a yawn, along with the stretching of the jaw, increases blood flow to the head and brings in cooler air. Supporting this, studies have found that people yawn less when they hold a cold pack to their forehead, and that yawning is more frequent when the outside temperature is moderate than when it is very hot or very cold. If the air is hotter than the body, a yawn would not cool the brain at all. Supporters of the theory also point out that animals with larger brains tend to have longer yawns." },
        { label: "D", text: "Yawning is also closely linked to changes in alertness. People yawn most often shortly before sleeping and soon after waking, but they also yawn when they are bored, or just before a demanding activity. Athletes often yawn before a race, and parachutists before a jump. Some researchers believe that yawning helps us move from one state to another, for example from drowsiness to readiness, although exactly how it might do this is not clear. Musicians and actors sometimes report yawning in the minutes before a performance, even when they feel nervous rather than sleepy." },
        { label: "E", text: "The most intriguing feature of yawning is that it is contagious. Seeing, hearing, reading about or even thinking about yawning can make us yawn; it is quite possible that you have yawned while reading this passage. Contagious yawning has also been observed in chimpanzees, dogs and some other social animals. Notably, it does not appear in human children until around the age of four or five, the age at which they begin to understand that other people have thoughts and feelings different from their own. In some studies, simply showing people a picture of a face with its mouth open was enough to make many of them yawn within a few minutes." },
        { label: "F", text: "This has led to the suggestion that contagious yawning is connected with empathy, the ability to share and understand the feelings of others. Some studies have reported that people are more likely to catch a yawn from close family members and friends than from strangers. However, the evidence is mixed. A large study in 2014 found that age was the most reliable predictor of contagious yawning, with older people catching yawns less often, while scores on tests of empathy made little difference. The question remains open." },
        { label: "G", text: "Whatever its purpose, yawning has long been considered impolite in many cultures, and people often cover their mouths or try to suppress the urge. Interestingly, attempts to stifle a yawn by clenching the teeth tend to make it less satisfying, and some researchers suggest that this is because the full stretch of the jaw is an important part of the process. Yawning that is unusually frequent can occasionally be a sign of a medical condition, so doctors sometimes ask about it when making a diagnosis. For now, this everyday action remains one of the small mysteries of human biology." },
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
              { n: 14, text: "Paragraph A", answer: "iv", why: "Paragraph A shows that yawning starts before birth and is found in fish, reptiles, birds and mammals, so it is early and universal.", quote: "Fish, reptiles, birds and mammals all yawn", para: "\"early\" = \"before we are even born\"; \"universal\" = \"Fish, reptiles, birds and mammals all yawn\"", trap: "Heading vi (animals yawn more than humans) uses the list of animals, but the paragraph never compares how much animals and humans yawn.", tip: "A heading must cover the whole paragraph; check that each key word in it (here \"early\" and \"universal\") has support." },
              { n: 15, text: "Paragraph B", answer: "iii", why: "Paragraph B describes the oxygen theory, which is still widely repeated, and shows that experiments did not support it.", quote: "it has not survived testing", para: "\"A popular explanation\" = \"still widely repeated\"; \"has been disproved\" = \"has not survived testing\"", trap: "The paragraph is full of details about oxygen and exercise, which could suggest a heading about breathing. The main point is that the old theory failed the tests.", tip: "Look for the writer's verdict sentence (\"but it has not survived testing\"); it often carries the heading." },
              { n: 16, text: "Paragraph C", answer: "v", why: "Paragraph C explains the theory that yawning cools the brain and gives evidence that supports it.", quote: "yawning helps to cool the brain", para: "\"reducing temperature\" = \"cool the brain\" and \"brings in cooler air\"", trap: "The paragraph mentions very hot and very cold weather, which might suggest a heading about climate. These details only support the brain-cooling idea.", tip: "Treat examples and studies as support; the heading names the idea they support." },
              { n: 17, text: "Paragraph D", answer: "viii", why: "Paragraph D says people yawn before sleep, after waking and before demanding activities, and that yawning may help us move between states.", quote: "yawning helps us move from one state to another", para: "\"Moments of transition\" = \"move from one state to another\", for example \"from drowsiness to readiness\"", trap: "Athletes and parachutists may suggest a heading about sport or fear, but they are only examples of yawning just before a change in alertness.", tip: "When a paragraph gives several examples, ask what they have in common; that shared idea is often the heading." },
              { n: 18, text: "Paragraph E", answer: "i", why: "Paragraph E explains that yawning is contagious: seeing, hearing or even thinking about a yawn can make us yawn.", quote: "it is contagious", para: "\"Catching a yawn from others\" = \"it is contagious\"", trap: "E ends with children understanding other people's feelings, which matches heading vii. That link is the topic of Paragraph F; in E it is only a final detail.", tip: "Do not choose a heading from the last sentence alone; it may be a bridge to the next paragraph." },
              { n: 19, text: "Paragraph F", answer: "vii", why: "Paragraph F presents the idea that contagious yawning is linked to empathy, then shows that the evidence for it is mixed.", quote: "However, the evidence is mixed.", para: "\"understanding feelings\" = \"empathy, the ability to share and understand the feelings of others\"; \"questioned\" = \"the evidence is mixed\"", trap: "Heading i (catching a yawn) also fits F's topic, but it was the main idea of E. F's new point is doubt about the empathy link.", tip: "When two headings seem to fit, look for the word that adds an attitude, such as \"questioned\" or \"disproved\"." },
              { n: 20, text: "Paragraph G", answer: "ii", why: "Paragraph G covers the social rule that yawning is impolite and the chance that frequent yawning signals a medical problem.", quote: "can occasionally be a sign of a medical condition", para: "\"Social rules\" = \"considered impolite in many cultures\"; \"a possible warning sign\" = \"can occasionally be a sign of a medical condition\"", trap: "G begins \"Whatever its purpose\", which may suggest another theory about why we yawn. It actually moves on to manners and medical signs.", tip: "A two-part heading (\"X and Y\") fits a paragraph that makes two separate points; check that both parts are there." },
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
              { n: 21, text: "People yawned less when their foreheads were kept cool.", answer: "B", why: "The cold-pack finding is given in Paragraph C as evidence for the brain-cooling theory.", quote: "people yawn less when they hold a cold pack to their forehead", para: "\"their foreheads were kept cool\" = \"they hold a cold pack to their forehead\"", trap: "Provine's experiments (A) also changed conditions for volunteers, but they changed the air people breathed, not the temperature of the head.", tip: "In matching findings to studies, mark the paragraph where each study is described and keep its findings separate." },
              { n: 22, text: "Changing the air people breathed did not affect how often they yawned.", answer: "A", why: "Provine gave volunteers air with extra oxygen or extra carbon dioxide, and neither changed how often they yawned.", quote: "Neither made any difference to how often they yawned", para: "\"Changing the air people breathed\" = \"breathe air containing extra oxygen or extra carbon dioxide\"; \"did not affect\" = \"Neither made any difference\"", trap: "The cooling theory (B) mentions \"cooler air\", so B is tempting. That air comes in during a yawn; researchers did not change it.", tip: "Paraphrases often turn a specific list (oxygen, carbon dioxide) into a general word (the air); match general to specific." },
              { n: 23, text: "Older people were less likely to catch yawns.", answer: "C", why: "The 2014 study found that age predicted contagious yawning best, with older people catching yawns less often.", quote: "with older people catching yawns less often", para: "\"Older people were less likely to catch yawns\" = \"older people catching yawns less often\"", trap: "Paragraph F also reports \"some studies\" about catching yawns from family and friends. Those are not the 2014 study, which was about age.", tip: "Dates and years are easy to scan for; use them to find the right study, then read the whole sentence." },
              { n: 24, text: "Yawning was more common in moderate temperatures.", answer: "B", why: "This finding is part of the brain-cooling evidence: yawning is more frequent when the outside temperature is moderate.", quote: "yawning is more frequent when the outside temperature is moderate", para: "\"more common in moderate temperatures\" = \"more frequent when the outside temperature is moderate\"", trap: "This is the second B answer, and some students avoid using a letter twice. In this task a letter can be used more than once.", tip: "In matching tasks with only a few options, expect to use some letters more than once." },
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
              25: { a: ["six", "6"], why: "Paragraph A says a typical yawn lasts about six seconds, with a deep breath in, a pause and a breath out.", quote: "A typical yawn lasts about six seconds", para: "\"roughly\" = \"about\"; \"A typical yawn lasts\" is the same in both", trap: "\"eleven weeks\" is another number in Paragraph A, but it is about babies yawning in the womb. \"seconds\" is already printed, so write only the number.", tip: "Check the unit after a number gap (seconds, weeks) to choose between numbers in the same paragraph." },
              26: { a: ["five", "5"], why: "Contagious yawning appears in children around the age of four or five, so the missing number is five.", quote: "around the age of four or five", para: "\"start to catch yawns\" = contagious yawning \"does not appear ... until\"; \"about\" = \"around\"", trap: "\"four or\" is already printed, so writing \"four or five\" repeats words and breaks the two-word limit.", tip: "Read the full sentence with your answer in it; words printed around the gap must not be written again." },
            },
          },
        },
      ],
    },
    {
      title: "Beyond the Exam Hall",
      subtitle: "Some educators want to replace final exams with continuous assessment. An education researcher examines the arguments.",
      paragraphs: [
        { text: "Few experiences in school life produce as much anxiety as final examinations. Months or even years of study are judged in a few hours, under timed conditions, in a silent hall. Critics argue that this system rewards a narrow set of skills, above all the ability to recall information quickly under pressure, and that it says little about how well students can apply their knowledge in the real world. They propose that exams should be replaced, wholly or partly, by coursework: essays, projects and practical tasks completed over a longer period and assessed by teachers. The debate is not new, but it has gained fresh energy in recent years, as many countries have reviewed their school qualifications and employers have complained that young people leave education without the skills they need at work." },
        { text: "There is much to be said for this view. Coursework allows students to research a topic in depth, to revise their work in response to feedback and to demonstrate skills that a timed exam cannot easily measure, such as planning an extended project or working with others. It may also be fairer to students who perform badly under pressure. Research has consistently found that a minority of students suffer from severe test anxiety, which can lower their results well below what their knowledge would justify. For these students, a single exam can be a very poor measure of ability. Coursework can also encourage habits that are valuable beyond school, such as managing time over several weeks, finding and checking sources, and improving a piece of work through several drafts." },
        { text: "However, I believe that the case against exams is often overstated, and that coursework brings problems of its own. The most obvious is authenticity: how can we be sure that the work a student submits is really their own? Parents, tutors and older siblings may help, sometimes considerably, and students from wealthier families are more likely to have access to such support. This concern has become much more serious with the arrival of artificial intelligence tools that can produce fluent essays in seconds. Exams, whatever their faults, guarantee that the work is the student's own." },
        { text: "A second problem is consistency. When thousands of teachers mark coursework from their own students, it is very difficult to ensure that they all apply the same standards. Moderation systems, in which a sample of work is checked by an external examiner, help to some extent, but they are expensive and can never review more than a small fraction of what is produced. There is also evidence that teachers, perhaps without realising it, tend to give higher marks to students they know and like. Even when teachers are careful and fair, they may interpret marking criteria differently, so that the same piece of work could receive a higher mark in one school than in another." },
        { text: "Coursework can also create a different kind of pressure. Instead of one intense period of revision, students may find themselves facing a series of deadlines across several subjects at once, with little time to recover between them. In England, when coursework formed a large part of school qualifications in the early 2000s, many teachers reported that it dominated the school year, leaving less time for teaching new material. These concerns were among the reasons why its role was later reduced. Families with fewer resources at home, such as a quiet place to work or reliable internet access, may also find long projects harder to complete." },
        { text: "The answer, in my view, is not to choose one method over the other but to use each for what it does best. Exams are well suited to testing knowledge and the ability to think quickly; coursework is better for assessing research, creativity and extended writing. A combination, with some coursework completed under supervised conditions in school, can reduce the weaknesses of both. We should also pay more attention to the way exams are designed. Questions that ask students to analyse and apply information, rather than simply recall it, can address many of the criticisms levelled at traditional exams without abandoning them altogether. No system of assessment will ever be perfect, but a thoughtful balance is likely to serve students better than either extreme." },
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
                why: "Critics say the exam system rewards a narrow set of skills, above all recalling information quickly under pressure.",
                quote: "the ability to recall information quickly under pressure",
                para: "\"mainly test\" = \"rewards ... above all\"; option B copies \"the ability to recall information quickly\"",
                trap: "Option C (applying knowledge in the real world) is in the same sentence, but critics say exams tell us \"little\" about it, the opposite of testing it.",
                tip: "An option can use words from the right sentence but reverse their meaning; check the verb or negative around them.",
              },
              {
                n: 28,
                text: "What does the writer say about students with severe test anxiety?",
                options: ["They are the majority of students.", "Their exam results may not reflect what they know.", "They usually do badly in coursework too.", "They should be allowed extra time."],
                answer: "B",
                why: "Test anxiety can push a student's results well below what their knowledge deserves, so the results do not show what they know.",
                quote: "can lower their results well below what their knowledge would justify",
                para: "\"may not reflect what they know\" = \"lower their results well below what their knowledge would justify\"",
                trap: "Option A is wrong because the text says \"a minority of students\", not the majority. Option D (extra time) is never mentioned.",
                tip: "Eliminate options that change \"minority\" to \"majority\" or add an idea the text never states.",
              },
              {
                n: 29,
                text: "What is the writer's main point about artificial intelligence?",
                options: ["It can help teachers mark coursework.", "It makes it harder to know whether coursework is a student's own.", "It should be banned from schools.", "It is mainly used by wealthy students."],
                answer: "B",
                why: "AI tools that write essays make the authenticity problem, whether work is really the student's own, much more serious.",
                quote: "This concern has become much more serious with the arrival of artificial intelligence tools",
                para: "\"harder to know whether coursework is a student's own\" = \"how can we be sure that the work a student submits is really their own\", now \"much more serious\"",
                trap: "Option D links wealth to AI, but wealthy families are linked to help from parents and tutors, in the sentence before AI is mentioned.",
                tip: "When a question asks for the writer's \"main point\", connect the sentence to the paragraph's topic (here, authenticity).",
              },
              {
                n: 30,
                text: "What happened in England in the early 2000s?",
                options: ["Coursework was introduced for the first time.", "Teachers said coursework took up too much of the school year.", "Exams were abolished in several subjects.", "Moderation systems were found to be too cheap."],
                answer: "B",
                why: "Teachers in England reported that coursework dominated the school year and left less time for teaching new material.",
                quote: "many teachers reported that it dominated the school year",
                para: "\"took up too much of the school year\" = \"dominated the school year, leaving less time for teaching new material\"",
                trap: "Option A is tempting because of the date, but coursework already \"formed a large part\" of qualifications then; nothing says it was introduced for the first time.",
                tip: "Watch for options that add \"for the first time\" or another detail the passage does not support.",
              },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Coursework can measure some skills better than exams can.", answer: "YES", why: "The writer agrees that coursework shows skills, such as planning a long project, that a timed exam cannot easily measure.", quote: "demonstrate skills that a timed exam cannot easily measure", para: "\"measure some skills better than exams can\" = \"demonstrate skills that a timed exam cannot easily measure\"", trap: "The writer criticises coursework later, so you may think the answer is NO. In Paragraph B the writer says \"There is much to be said for this view\", accepting this point.", tip: "A writer can accept some points of a view while rejecting others; judge each statement on its own sentence." },
              { n: 32, text: "The arguments against exams are sometimes exaggerated.", answer: "YES", why: "The writer states a personal belief that the case against exams is often overstated, which means exaggerated.", quote: "the case against exams is often overstated", para: "\"The arguments against exams\" = \"the case against exams\"; \"sometimes exaggerated\" = \"often overstated\"", trap: "\"sometimes\" and \"often\" are different words, but both say the exaggeration happens, so they do not disagree. The answer is YES, not NO.", tip: "Phrases like \"I believe\" and \"in my view\" mark the writer's own claims, which YES/NO/NOT GIVEN questions test." },
              { n: 33, text: "Moderation systems can check all coursework thoroughly.", answer: "NO", why: "The writer says moderation can only review a small fraction of the coursework produced, so it cannot check all of it.", quote: "can never review more than a small fraction of what is produced", para: "\"check all coursework\" contradicts \"never review more than a small fraction of what is produced\"", trap: "The writer does say moderation systems \"help to some extent\", which sounds positive. Helping a little is not checking everything.", tip: "Compare the size words: \"all\" in the statement against \"a small fraction\" in the text gives NO." },
              { n: 34, text: "Students prefer coursework to exams.", answer: "NOT GIVEN", why: "The writer discusses anxiety and deadlines but never says which method students themselves prefer.", para: "The text says some students suffer test anxiety and others face many deadlines; it never reports what students would choose.", trap: "Because exams cause anxiety, it seems logical that students prefer coursework. But coursework also creates pressure, and no preference is stated.", tip: "For NOT GIVEN, ask whether the text states the exact claim; a logical guess from other facts is not enough." },
              { n: 35, text: "Schools should stop using exams altogether.", answer: "NO", why: "The writer recommends combining exams with coursework and improving exam questions, not getting rid of exams.", quote: "without abandoning them altogether", para: "\"stop using exams altogether\" contradicts \"not to choose one method over the other\" and \"without abandoning them altogether\"", trap: "The word \"altogether\" appears in both the statement and the text, which may look like agreement, but in the text it follows \"without\".", tip: "The final paragraph often holds the writer's conclusion; read it closely for opinion questions." },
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
              { n: 36, text: "Students from wealthier families", answer: "B", why: "Wealthier students are more likely to get help with coursework from parents, tutors and older siblings.", quote: "students from wealthier families are more likely to have access to such support", para: "\"are more likely to receive help\" = \"are more likely to have access to such support\"", trap: "Ending A (higher marks) is also an advantage, but it is about teachers marking students they like, not about family money.", tip: "For sentence endings, check that the ending fits both the meaning and the grammar of the beginning." },
              { n: 37, text: "Teachers marking their own students' work", answer: "A", why: "The writer reports evidence that teachers tend to give higher marks to students they know and like.", quote: "tend to give higher marks to students they know and like", para: "\"may give higher marks to students they like\" = \"tend to give higher marks to students they know and like\"", trap: "Ending G (external examiners) is in the same paragraph, but external examiners only check samples; they are not teachers marking their own students.", tip: "Several endings may come from one paragraph; link each one to the exact person or group that does the action." },
              { n: 38, text: "Students doing coursework in several subjects", answer: "D", why: "Students doing coursework in several subjects may face a series of deadlines at once, with little time to recover.", quote: "a series of deadlines across several subjects at once", para: "\"can face several deadlines at the same time\" = \"facing a series of deadlines across several subjects at once\"", trap: "Ending E (always prefer timed exams) seems to follow from the pressure described, but the text never says what students prefer, and \"always\" is too strong.", tip: "Reject endings with absolute words like \"always\" unless the text is equally absolute." },
              { n: 39, text: "A mix of exams and supervised coursework", answer: "C", why: "The writer says a combination of methods, with some supervised coursework, can reduce the weaknesses of both.", quote: "can reduce the weaknesses of both", para: "\"A mix of exams and supervised coursework\" = \"A combination, with some coursework completed under supervised conditions\"", trap: "Ending F also comes from the last paragraph, but it is about how exam questions are designed, not about mixing the two methods.", tip: "Match the subject of the sentence beginning (a mix) to the same subject in the text (a combination) before reading the endings." },
              { n: 40, text: "Well-designed exam questions", answer: "F", why: "The writer says exam questions that ask students to analyse and apply information, rather than recall it, answer many criticisms.", quote: "Questions that ask students to analyse and apply information, rather than simply recall it", para: "\"Well-designed exam questions\" = \"the way exams are designed. Questions that ask ...\"; \"rather than recall\" = \"rather than simply recall it\"", trap: "Ending C (reduce the weaknesses of both methods) is just before, but it belongs to the combination of methods, not to question design.", tip: "Cross out endings you have already used, then confirm the last match in the text instead of guessing from what is left." },
            ],
          },
        },
      ],
    },
  ],
};
