import type { ReadingTest } from "../types";

/** Academic Reading Test 11. Original passages written for A* English. */
export const R11: ReadingTest = {
  id: "reading-11",
  skill: "reading",
  title: "Academic Reading Test 11",
  topics: ["Lights on the rocks: a history of lighthouses", "How bats see with sound", "Does handwriting still matter?"],
  level: "Band 6–7",
  passages: [
    {
      title: "Lights on the Rocks",
      subtitle: "For more than two thousand years, people have built towers to keep ships away from danger.",
      paragraphs: [
        { text: "For as long as people have travelled by sea, the most dangerous part of any voyage has been its beginning and its end. Open water is rarely the problem; it is the rocks, sandbanks and narrow channels near the coast that sink ships. The earliest attempts to warn sailors were simple fires lit on hilltops near harbours. These had obvious weaknesses: they could be put out by rain, they were hard to see in fog, and a fire on one hill looked much like a fire on another, so a sailor could easily mistake one harbour for the next." },
        { text: "The most famous early lighthouse was the Pharos of Alexandria, built in Egypt in the third century BCE. Ancient writers describe a tower well over one hundred metres tall, with a fire burning at the top. Some accounts say that a large mirror of polished metal reflected the light out to sea during the night and the sun's rays during the day. The Pharos stood for more than a thousand years before a series of earthquakes brought it down, and its name lives on in the word for lighthouse in several languages, including French, Italian and Spanish." },
        { text: "For centuries after the Pharos, most lights were still open fires of wood or coal, and keeping them burning was hard, dirty work. A coal fire on an exposed tower could consume several hundred tonnes of fuel in a year. Candles, used in some towers from the seventeenth century, were cleaner but gave a weak light. The real breakthrough in fuel came in the 1780s, when the Swiss scientist Aimé Argand invented an oil lamp with a hollow, circular wick. Air was drawn up through the centre of the flame, which made it burn far more brightly and with almost no smoke." },
        { text: "Even the brightest flame is of little use if most of its light escapes upwards or into the land. Early improvements used curved metal reflectors placed behind each lamp, but these absorbed a great deal of the light and needed constant polishing. In 1822 the French engineer Augustin Fresnel proposed a completely different solution: a lens made of many separate rings of glass, arranged around the lamp like the sections of a beehive. Each ring bent the light so that almost all of it travelled outwards in a narrow, horizontal beam. A first-order Fresnel lens could stand taller than a person and allowed a single lamp to be seen more than thirty kilometres away." },
        { text: "Lighthouses also had to be told apart. Engineers solved this by giving each light its own pattern, known as its character. Some lights shone steadily, while others flashed once, twice or several times at fixed intervals, or showed red and white in turn. The lens was often turned by a heavy clockwork mechanism that the keeper had to wind up by hand every few hours. A sailor who saw three white flashes every fifteen seconds could check a printed list and know exactly which part of the coast lay ahead." },
        { text: "For most of their history, lighthouses depended on keepers, who trimmed the wicks, cleaned the glass and kept a written record of the weather and of passing ships. On remote rock towers, keepers often worked in teams of three and spent weeks at a time cut off from land. During the twentieth century, electric lamps, automatic switches and radio signals gradually removed the need for anyone to live at the light. In Britain, the last keepers left their tower in 1998. Today satellite navigation guides most ships, but lighthouses are still maintained as a back-up, and many of the old keepers' cottages now welcome visitors as museums and holiday homes." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Most shipwrecks happen far from land.", answer: "FALSE", why: "Open water is rarely the problem; the dangers near the coast are what sink ships.", quote: "Open water is rarely the problem; it is the rocks, sandbanks and narrow channels near the coast that sink ships" },
              { n: 2, text: "Sailors sometimes confused one hilltop fire with another.", answer: "TRUE", why: "A fire on one hill looked much like a fire on another, so sailors could mistake one harbour for the next.", quote: "a fire on one hill looked much like a fire on another" },
              { n: 3, text: "The Pharos of Alexandria was designed by a Greek architect.", answer: "NOT GIVEN", why: "The passage gives the place, the century, the height and how it fell, but says nothing about who designed it." },
              { n: 4, text: "The Pharos was destroyed by fire.", answer: "FALSE", why: "It was brought down by a series of earthquakes.", quote: "a series of earthquakes brought it down" },
              { n: 5, text: "Candles were a dirtier fuel than coal.", answer: "FALSE", why: "Coal fires were hard, dirty work, while candles were cleaner.", quote: "Candles, used in some towers from the seventeenth century, were cleaner but gave a weak light" },
              { n: 6, text: "Argand's lamp was quickly adopted in lighthouses across Europe.", answer: "NOT GIVEN", why: "The passage explains how Argand's lamp worked but not how quickly lighthouses began to use it." },
              { n: 7, text: "Metal reflectors had to be cleaned regularly.", answer: "TRUE", why: "They needed constant polishing.", quote: "needed constant polishing" },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "How lighthouses improved",
            lines: [
              "## The Fresnel lens (1822)",
              "- made of separate rings of glass, arranged like a {8}",
              "- sent the light out in a narrow, {9} beam",
              "## Telling lights apart",
              "- each light had its own pattern, called its {10}",
              "- the lens was turned by a {11} mechanism wound up by the keeper",
              "## Keepers and their work",
              "- on remote rock towers, keepers usually worked in groups of {12}",
              "- old keepers' cottages are now used as museums and holiday {13}",
            ],
            answers: {
              8: { a: ["beehive"], why: "The rings were arranged around the lamp like the sections of a beehive.", quote: "like the sections of a beehive" },
              9: { a: ["horizontal"], why: "Almost all the light travelled outwards in a narrow, horizontal beam.", quote: "in a narrow, horizontal beam" },
              10: { a: ["character"], why: "Each light's pattern is known as its character.", quote: "known as its character" },
              11: { a: ["clockwork"], why: "The lens was turned by a heavy clockwork mechanism.", quote: "turned by a heavy clockwork mechanism" },
              12: { a: ["three", "3"], why: "Keepers on remote rock towers often worked in teams of three.", quote: "keepers often worked in teams of three" },
              13: { a: ["homes"], why: "Many cottages now welcome visitors as museums and holiday homes.", quote: "as museums and holiday homes" },
            },
          },
        },
      ],
    },
    {
      title: "Seeing with Sound",
      subtitle: "Bats hunt in total darkness by listening to the echoes of their own calls. Scientists are still discovering how precise this system is.",
      paragraphs: [
        { label: "A", text: "In 1793 the Italian scientist Lazzaro Spallanzani carried out a series of experiments that puzzled him for the rest of his life. He found that bats released in a dark room could fly between silk threads hung from the ceiling without touching them, even when their eyes were covered. When he blocked their ears, however, the bats flew helplessly into walls. Spallanzani concluded that bats somehow used their ears to find their way, but he could not explain how, because the bats seemed to make no sound at all. Many of his fellow scientists simply refused to believe his results." },
        { label: "B", text: "The mystery was solved in 1938, when Donald Griffin, a student at Harvard University, brought a cage of bats to a physicist who had built a device able to detect sounds too high for humans to hear. The machine immediately picked up a stream of calls. Griffin later named the bats' method echolocation: the animal produces a call, the sound bounces off objects around it, and the returning echoes tell the bat what is there. Most of these calls are pitched between 20 and 120 kilohertz, far above the upper limit of human hearing, which is why Spallanzani had heard nothing." },
        { label: "C", text: "An echo carries a surprising amount of information. The time it takes to return tells the bat how far away an object is, and the difference between the echo reaching its left and right ears tells it the direction. Changes in the pitch of the echo, caused by movement, reveal whether an insect is flying towards or away from the bat, and the strength of the echo gives clues about its size. Laboratory studies suggest that some bats can detect a wire thinner than a human hair and judge distance differences of less than a centimetre." },
        { label: "D", text: "Echolocation is not a single fixed system. A bat searching open sky for insects may call about ten times a second, using long calls that travel far. As it closes in on its prey, it calls faster and faster, and in the final moments before capture it may produce more than 150 calls a second. Researchers call this rapid burst the feeding buzz. The faster rate means that the bat receives fresh information about its target's position many times in the last fraction of a second, which is essential when the insect is trying to escape." },
        { label: "E", text: "Producing these calls is costly, and bats have evolved remarkable ways to protect themselves. Some calls are as loud as a smoke alarm held next to the ear, so a bat could easily damage its own hearing. To prevent this, a tiny muscle in the middle ear contracts just before each call, reducing the bat's sensitivity, and relaxes again in time to hear the returning echo. The whole cycle can be repeated many times a second." },
        { label: "F", text: "Insects, for their part, have not remained defenceless. Many moths have ears that can detect bat calls, and when they hear a bat approaching they dive suddenly towards the ground. Some tiger moths go further and produce clicking sounds of their own, which appear to confuse the bat's system or warn it that the moth tastes bad. Certain moths even have soft, furry scales on their wings that absorb sound, making their echoes weaker and harder for bats to notice." },
        { label: "G", text: "The study of bats has had practical results for people. Engineers developing sonar for ships and submarines took a close interest in Griffin's work, and researchers today are designing robots and drones that use bat-inspired echolocation to move through dark or smoky spaces where cameras fail. Perhaps most remarkably, some blind people have taught themselves to echolocate by clicking their tongues and listening to the sound that returns. Brain scans of these expert human echolocators show that the part of the brain normally used for vision becomes active when they interpret echoes." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for paragraphs A–E from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "How bats avoid deafening themselves" },
              { key: "ii", text: "Finding the missing sound" },
              { key: "iii", text: "Why bats prefer to hunt at night" },
              { key: "iv", text: "Speeding up for the final attack" },
              { key: "v", text: "An experiment that no one could explain" },
              { key: "vi", text: "What a single echo can reveal" },
              { key: "vii", text: "The dangers bats face from humans" },
              { key: "viii", text: "Different species, different sounds" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "v", why: "Spallanzani's results puzzled him, he could not explain them, and other scientists refused to believe them.", quote: "he could not explain how" },
              { n: 15, text: "Paragraph B", answer: "ii", why: "In 1938 a special device picked up the bats' calls, which are too high for humans to hear.", quote: "The machine immediately picked up a stream of calls" },
              { n: 16, text: "Paragraph C", answer: "vi", why: "The paragraph lists the information an echo carries: distance, direction, movement and size.", quote: "An echo carries a surprising amount of information" },
              { n: 17, text: "Paragraph D", answer: "iv", why: "As it closes in on its prey, the bat calls faster and faster, ending in the feeding buzz.", quote: "As it closes in on its prey, it calls faster and faster" },
              { n: 18, text: "Paragraph E", answer: "i", why: "A muscle in the middle ear reduces the bat's sensitivity before each loud call so it does not damage its hearing.", quote: "a bat could easily damage its own hearing" },
            ],
          },
        },
        {
          instruction: "Look at the following statements (Questions 19–22) and the list of people below. Match each statement with the correct person, A, B or C. You may use any letter more than once.",
          group: {
            kind: "match",
            prompt: "List of people",
            reuse: true,
            options: [
              { key: "A", text: "Lazzaro Spallanzani" },
              { key: "B", text: "Donald Griffin" },
              { key: "C", text: "modern engineers and researchers" },
            ],
            items: [
              { n: 19, text: "gave a name to the way bats find objects using sound", answer: "B", why: "Griffin later named the bats' method echolocation.", quote: "Griffin later named the bats' method echolocation" },
              { n: 20, text: "showed that bats could not fly safely when their hearing was blocked", answer: "A", why: "When Spallanzani blocked their ears, the bats flew into walls.", quote: "When he blocked their ears, however, the bats flew helplessly into walls" },
              { n: 21, text: "used ideas from bats to help machines move where cameras do not work", answer: "C", why: "Researchers are designing robots and drones that use bat-inspired echolocation in dark or smoky spaces where cameras fail.", quote: "designing robots and drones that use bat-inspired echolocation" },
              { n: 22, text: "had results that other scientists of the time did not accept", answer: "A", why: "Many of Spallanzani's fellow scientists refused to believe his results.", quote: "Many of his fellow scientists simply refused to believe his results" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            title: "Moths and people",
            lines: [
              "Many moths can hear bats coming, and react by making a sudden {23} towards the ground. Some tiger moths make {24} that may confuse the bat or warn it that they taste unpleasant. Other moths are covered in soft, {25} on their wings, which absorb sound and make their echoes weaker.",
              "People have learned from bats too. Some blind people echolocate by clicking their {26}, and brain scans show that the area normally used for vision becomes active.",
            ],
            answers: {
              23: { a: ["dive"], why: "When moths hear a bat approaching, they dive suddenly towards the ground.", quote: "they dive suddenly towards the ground" },
              24: { a: ["clicking sounds", "sounds"], why: "Some tiger moths produce clicking sounds of their own.", quote: "produce clicking sounds of their own" },
              25: { a: ["furry scales", "scales"], why: "Certain moths have soft, furry scales on their wings that absorb sound.", quote: "soft, furry scales on their wings that absorb sound" },
              26: { a: ["tongues"], why: "Some blind people echolocate by clicking their tongues.", quote: "clicking their tongues" },
            },
          },
        },
      ],
    },
    {
      title: "Does Handwriting Still Matter?",
      subtitle: "As schools move to screens, a psychologist asks what we may lose when children stop writing by hand.",
      paragraphs: [
        { text: "In many classrooms today, the pencil is giving way to the keyboard. Some education systems have already removed joined-up handwriting from their required curriculum, arguing that the hours once spent practising letters would be better spent on typing and digital skills. On the surface, this seems sensible. Adults write most of their messages on phones and computers, typed work is easier for teachers to read, and pupils with poor handwriting are no longer judged on the neatness of their letters rather than the quality of their ideas. I have some sympathy with all of these arguments. Yet I believe that abandoning handwriting altogether would be a serious mistake." },
        { text: "My main concern is with how children learn to read. Forming a letter by hand requires a child to plan and control a sequence of small movements, and this physical effort seems to help the brain remember the shape of the letter. In one well-known study, young children who learned new letters by writing them later recognised those letters more accurately than children who learned them by typing or by tracing over printed shapes. Brain scans taken during the same research showed that writing by hand activated areas linked with reading far more strongly than typing did. Pressing a key produces the same movement for every letter, so it offers the brain much less to hold on to." },
        { text: "There is also evidence that handwriting affects how well older students learn new material. In a series of experiments, university students took notes on a lecture either by hand or on a laptop. Those using laptops wrote down far more words, often copying the lecturer's sentences almost exactly. Those writing by hand could not keep up, so they had to decide what mattered and put it in their own words. When both groups were tested later, the students who had written by hand understood the ideas better, although the two groups remembered simple facts equally well. It is worth noting that some later studies have failed to find such a clear difference, so the advantage may be smaller than the first results suggested." },
        { text: "None of this means that typing should be kept out of schools. Typing is an essential skill, and for many children with physical difficulties or conditions such as dyslexia, a keyboard can open doors that a pen keeps shut. Forcing such pupils to produce long handwritten essays helps no one. The question is not whether children should type, but whether they should also continue to write by hand, particularly in the first years of school when they are still learning to read." },
        { text: "I am less convinced by another argument that is often made in favour of handwriting: that joined-up, or cursive, writing is especially valuable. Supporters claim that cursive improves concentration and even character, but the research on this is thin, and much of it compares cursive with no handwriting at all rather than with printed letters. What seems to matter for learning is the act of forming letters by hand, not whether those letters are joined together. Schools that are short of time could reasonably focus on clear printing and leave cursive as an option." },
        { text: "Finally, there is a cost that is harder to measure. A handwritten letter, a note in the margin of a book, or a shopping list in a grandparent's writing carries something of the person who wrote it. I would not want to argue that schools should teach handwriting for sentimental reasons alone. But when the research on learning points in the same direction, it would be foolish to throw away a skill that has served people well for thousands of years simply because a faster tool has arrived. The sensible path is a balanced one: children should learn to write by hand first and to type well afterwards." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              {
                n: 27,
                text: "In the first paragraph, the writer says that removing handwriting from schools",
                options: ["has been a complete failure wherever it has been tried.", "is supported by some reasonable arguments.", "was mainly a decision made to save money.", "is popular with most parents and teachers."],
                answer: "B",
                why: "The writer lists arguments that seem sensible and says they have some sympathy with them, before disagreeing.",
                quote: "I have some sympathy with all of these arguments",
              },
              {
                n: 28,
                text: "According to the writer, why might writing letters by hand help children learn to read?",
                options: ["It is slower, so children concentrate harder on each word.", "It is more enjoyable than using a keyboard.", "The different movements help the brain remember each letter's shape.", "Children can see their mistakes more clearly on paper."],
                answer: "C",
                why: "Forming a letter by hand requires planning a sequence of movements, which seems to help the brain remember the letter's shape; a key press is the same for every letter.",
                quote: "this physical effort seems to help the brain remember the shape of the letter",
              },
              {
                n: 29,
                text: "What did the experiments with university students show?",
                options: ["Students who typed remembered fewer facts.", "Students who wrote by hand understood the ideas better.", "Students who typed wrote more of the lecture in their own words.", "Students who wrote by hand did better on every kind of question."],
                answer: "B",
                why: "The handwriting group understood the ideas better, although both groups remembered simple facts equally well.",
                quote: "the students who had written by hand understood the ideas better",
              },
              {
                n: 30,
                text: "What does the writer say about later studies of note-taking?",
                options: ["They proved the first results were wrong.", "They used much larger groups of students.", "They suggest the benefit of handwriting may be smaller.", "They found that laptops were more useful."],
                answer: "C",
                why: "Some later studies failed to find such a clear difference, so the advantage may be smaller than first suggested.",
                quote: "the advantage may be smaller than the first results suggested",
              },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the views of the writer in Reading Passage 3? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Typing should not be taught in primary schools.", answer: "NO", why: "The writer says typing is an essential skill and should not be kept out of schools.", quote: "None of this means that typing should be kept out of schools" },
              { n: 32, text: "Pupils with dyslexia should not be made to write long essays by hand.", answer: "YES", why: "The writer says forcing such pupils to produce long handwritten essays helps no one.", quote: "Forcing such pupils to produce long handwritten essays helps no one" },
              { n: 33, text: "Children who write by hand will have better careers.", answer: "NOT GIVEN", why: "The writer discusses reading and learning, but says nothing about careers." },
              { n: 34, text: "There is strong evidence that cursive writing improves concentration.", answer: "NO", why: "The writer says the research on this is thin.", quote: "the research on this is thin" },
              { n: 35, text: "Sentimental value alone is not a good enough reason to teach handwriting.", answer: "YES", why: "The writer would not argue that schools should teach handwriting for sentimental reasons alone.", quote: "I would not want to argue that schools should teach handwriting for sentimental reasons alone" },
            ],
          },
        },
        {
          instruction: "Complete each sentence with the correct ending, A–G, below.",
          group: {
            kind: "match",
            prompt: "List of endings",
            options: [
              { key: "A", text: "focus on clear printed letters." },
              { key: "B", text: "copied the speaker's words closely." },
              { key: "C", text: "are judged on how neat their writing looks." },
              { key: "D", text: "could be more useful than a pen." },
              { key: "E", text: "learn to type before they learn to write." },
              { key: "F", text: "showed stronger activity in reading areas." },
              { key: "G", text: "learn handwriting first and typing later." },
            ],
            items: [
              { n: 36, text: "With typed work, pupils with untidy handwriting no longer", answer: "C", why: "Pupils with poor handwriting are no longer judged on the neatness of their letters.", quote: "pupils with poor handwriting are no longer judged on the neatness of their letters" },
              { n: 37, text: "Students who used laptops in lectures often", answer: "B", why: "Laptop users often copied the lecturer's sentences almost exactly.", quote: "often copying the lecturer's sentences almost exactly" },
              { n: 38, text: "For some children with physical difficulties, a keyboard", answer: "D", why: "A keyboard can open doors that a pen keeps shut.", quote: "a keyboard can open doors that a pen keeps shut" },
              { n: 39, text: "Schools with little time for handwriting could", answer: "A", why: "Schools that are short of time could focus on clear printing.", quote: "could reasonably focus on clear printing" },
              { n: 40, text: "The writer's conclusion is that children should", answer: "G", why: "Children should learn to write by hand first and to type well afterwards.", quote: "children should learn to write by hand first and to type well afterwards" },
            ],
          },
        },
      ],
    },
  ],
};
