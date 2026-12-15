import type { ReadingTest } from "../types";

/** Academic Reading Test 14. Original passages written for A* English. */
export const R14: ReadingTest = {
  id: "reading-14",
  skill: "reading",
  title: "Academic Reading Test 14",
  topics: ["Lighthouses and their keepers", "What sleep does for memory", "Should museums go digital?"],
  level: "Band 5–6",
  passages: [
    {
      title: "Lights Along the Coast",
      subtitle: "For more than two thousand years, people have built towers to guide ships safely past dangerous shores.",
      paragraphs: [
        { text: "The most famous lighthouse of the ancient world stood on the island of Pharos, at the entrance to the harbour of Alexandria in Egypt. Completed in about 280 BCE, it is thought to have been more than 100 metres tall, which made it one of the tallest buildings on Earth for many centuries. At night a fire burned at the top, and some ancient writers claimed that a large mirror reflected its light far out to sea. The tower survived for more than a thousand years before a series of earthquakes brought it down, and its stones were later used to build a fort on the same site." },
        { text: "For most of history, however, lighthouses were simple structures. Fires of wood or coal were lit on towers or hilltops, and their light was weak and unreliable, especially in rain or strong wind. Coal fires also needed enormous amounts of fuel: a single lighthouse could burn more than 100 tonnes in a year. In the eighteenth century, oil lamps began to replace open fires, and in 1780 a Swiss inventor, Aimé Argand, designed a lamp with a hollow wick that drew in air from the centre and burned far more brightly and cleanly than earlier lamps." },
        { text: "The greatest improvement came in 1822, when the French physicist Augustin Fresnel designed a new kind of lens. Instead of one thick piece of glass, which would have been extremely heavy, Fresnel's lens was made of many rings of glass arranged around a central bulb, each ring bending the light into a single strong beam. A lighthouse fitted with a Fresnel lens could be seen from more than 30 kilometres away, compared with a few kilometres for many older lights. The design was so successful that it was soon adopted around the world, and it is still used today in car headlights and traffic signals." },
        { text: "Lighthouses also had to be recognised. A ship's captain needed to know not only that there was land nearby but exactly which lighthouse he was looking at. Engineers therefore gave each light its own pattern. Some lights flashed a certain number of times, some shone steadily, and others were hidden for regular periods by a turning screen. These patterns were printed in lists that were carried on every ship. During the day, lighthouses were identified by their shape and by the stripes or bands painted on their towers." },
        { text: "Until the twentieth century, every lighthouse needed people to look after it. Keepers lived in or beside the tower, often with their families, and their main task was to keep the light burning from sunset to sunrise. This meant trimming wicks, cleaning soot from the glass, winding the machinery that turned the lens and keeping a written record of the weather. On lighthouses built on rocks far out at sea, keepers worked in teams and could be cut off by storms for weeks. The work was lonely, and in Britain keepers were usually moved to a new station every few years." },
        { text: "Electricity and automatic machinery gradually made keepers unnecessary. The last British lighthouse to be staffed, in Kent, became automatic in 1998, and today most lighthouses around the world are controlled from distant offices. Satellite navigation has also reduced their importance, since modern ships can find their position without seeing the coast. Nevertheless, lighthouses are still maintained in most countries, partly as a back-up in case electronic systems fail and partly because many have become popular with visitors. Some former keepers' cottages are now rented out as holiday homes." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "The lighthouse at Pharos was destroyed by earthquakes.", answer: "TRUE", why: "A series of earthquakes brought it down.", quote: "a series of earthquakes brought it down" },
              { n: 2, text: "All ancient writers agreed that the Pharos lighthouse used a mirror.", answer: "FALSE", why: "Only some ancient writers made this claim.", quote: "some ancient writers claimed that a large mirror reflected its light" },
              { n: 3, text: "Coal fires produced a stronger light than wood fires.", answer: "NOT GIVEN", why: "The passage says fires of wood or coal were weak, but does not compare the two." },
              { n: 4, text: "Argand's lamp produced less smoke than earlier lamps.", answer: "TRUE", why: "It burned far more brightly and cleanly than earlier lamps.", quote: "burned far more brightly and cleanly than earlier lamps" },
              { n: 5, text: "Fresnel's lens was heavier than a single thick piece of glass.", answer: "FALSE", why: "A single thick piece of glass would have been extremely heavy; Fresnel used rings of glass instead.", quote: "Instead of one thick piece of glass, which would have been extremely heavy" },
              { n: 6, text: "Fresnel's design is used in some products today.", answer: "TRUE", why: "It is still used today in car headlights and traffic signals.", quote: "it is still used today in car headlights and traffic signals" },
            ],
          },
        },
        {
          instruction: "Complete the table below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Identifying and running lighthouses",
            lines: [
              "| Topic | Details |",
              "| Night | each light had its own {7}, e.g. flashing or steady |",
              "| Day | identified by shape and painted {8} or bands |",
              "| Keepers' duties | trimming wicks, removing {9} from the glass, recording the {10} |",
              "| Life at sea | keepers could be cut off by {11} |",
              "| Today | most lights are controlled from distant {12} |",
              "| Uses of old buildings | some cottages are now holiday {13} |",
            ],
            answers: {
              7: { a: ["pattern"], why: "Engineers gave each light its own pattern.", quote: "Engineers therefore gave each light its own pattern" },
              8: { a: ["stripes"], why: "Lighthouses were identified by their shape and by stripes or bands painted on their towers.", quote: "by the stripes or bands painted on their towers" },
              9: { a: ["soot"], why: "Keepers cleaned soot from the glass.", quote: "cleaning soot from the glass" },
              10: { a: ["weather"], why: "Keepers kept a written record of the weather.", quote: "keeping a written record of the weather" },
              11: { a: ["storms"], why: "Keepers on rocks at sea could be cut off by storms for weeks.", quote: "could be cut off by storms for weeks" },
              12: { a: ["offices"], why: "Most lighthouses are controlled from distant offices.", quote: "controlled from distant offices" },
              13: { a: ["homes"], why: "Some former keepers' cottages are rented out as holiday homes.", quote: "rented out as holiday homes" },
            },
          },
        },
      ],
    },
    {
      title: "Sleeping on It",
      subtitle: "Scientists have long suspected that sleep helps us remember. New research is showing how.",
      paragraphs: [
        { label: "A", text: "People have always said that it helps to 'sleep on' a problem, and students preparing for exams are often told that a good night's sleep is as important as an extra hour of study. For much of the twentieth century, scientists treated these ideas with caution. Sleep was widely seen as a time when the brain simply rested. Over the last few decades, however, a large body of research has shown that the sleeping brain is extremely active, and that some of this activity plays an important part in turning the experiences of the day into lasting memories." },
        { label: "B", text: "One of the earliest experiments on sleep and memory was carried out in 1924 by two American psychologists, John Jenkins and Karl Dallenbach. They asked students to learn lists of nonsense syllables and then tested them after periods of either sleep or ordinary daytime activity. The students remembered considerably more after sleeping. At the time, the researchers believed that sleep simply protected memories from being disturbed by new information, rather than strengthening them in any active way." },
        { label: "C", text: "Later studies suggested that sleep does more than protect. Sleep is made up of several stages that repeat in cycles of about ninety minutes through the night. During deep sleep, recordings of brain activity show slow, regular waves, along with short bursts of faster activity called sleep spindles. Researchers have found that the number of spindles a person produces is linked to how well they remember facts they learned before going to bed. In experiments with rats, scientists have also observed that the patterns of brain cell activity seen while an animal explored a maze are repeated, at high speed, while it sleeps, as if the brain were practising the route." },
        { label: "D", text: "Different stages of sleep may help different kinds of memory. Deep sleep appears to be especially important for facts and events, while the stage known as REM sleep, when most dreaming takes place, seems to support skills and emotional memories. In one study, people who learned a new piano melody in the evening played it more accurately the next morning, without any further practice, than people who learned it in the morning and were tested after twelve hours awake. The improvement was greatest in those who had spent more time in the later stages of sleep." },
        { label: "E", text: "Some researchers have tried to strengthen memories during sleep. In a well-known experiment, volunteers learned the positions of objects on a computer screen while a particular smell, such as roses, was present in the room. When the same smell was released again during their deep sleep, they remembered the positions better the next day than people who had not been exposed to it. Similar results have been reported using quiet sounds linked to particular items. These findings have raised hopes that sleep could one day be used to help people learn, although scientists warn that the effects so far are small." },
        { label: "F", text: "The research also has a less encouraging side. Studies consistently show that people who are deprived of sleep find it harder to learn new information the following day; one experiment found that a single night without sleep reduced people's ability to form new memories by around 40 per cent. Teenagers may be particularly affected, because their natural sleep pattern shifts later during adolescence, while school usually starts early. This has led some education experts to argue that secondary schools should begin their day later in the morning." },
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
              { n: 14, text: "a suggestion about changing school timetables", answer: "F", why: "Some experts argue that secondary schools should begin their day later.", quote: "secondary schools should begin their day later in the morning" },
              { n: 15, text: "an early explanation of why sleep helps memory", answer: "B", why: "Jenkins and Dallenbach believed sleep protected memories from being disturbed.", quote: "sleep simply protected memories from being disturbed by new information" },
              { n: 16, text: "evidence from experiments with animals", answer: "C", why: "Brain activity recorded while rats explored a maze was repeated during sleep.", quote: "In experiments with rats" },
              { n: 17, text: "a change in how scientists viewed the sleeping brain", answer: "A", why: "Sleep was seen as rest, but research has shown the sleeping brain is extremely active.", quote: "the sleeping brain is extremely active" },
              { n: 18, text: "an attempt to improve memory by using smells", answer: "E", why: "A smell of roses was released during deep sleep.", quote: "When the same smell was released again during their deep sleep" },
              { n: 19, text: "an example of improving a musical skill without practice", answer: "D", why: "People who learned a piano melody played it better the next morning without further practice.", quote: "without any further practice" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ In the 1924 experiment, students learned lists of {20}.",
              "_ Each cycle of sleep stages lasts roughly {21} minutes.",
              "_ Short bursts of fast brain activity in deep sleep are known as {22}.",
              "_ Most dreams happen during {23}.",
              "_ Scientists say the effects of using smells and sounds during sleep are {24} so far.",
              "_ One night without sleep cut the ability to form new memories by about {25} per cent.",
              "_ During adolescence, the natural sleep pattern moves {26}.",
            ],
            answers: {
              20: { a: ["nonsense syllables"], why: "Students learned lists of nonsense syllables.", quote: "learn lists of nonsense syllables" },
              21: { a: ["ninety", "90"], why: "Stages repeat in cycles of about ninety minutes.", quote: "cycles of about ninety minutes" },
              22: { a: ["sleep spindles", "spindles"], why: "Short bursts of faster activity are called sleep spindles.", quote: "short bursts of faster activity called sleep spindles" },
              23: { a: ["REM sleep"], why: "REM sleep is when most dreaming takes place.", quote: "REM sleep, when most dreaming takes place" },
              24: { a: ["small"], why: "Scientists warn that the effects so far are small.", quote: "the effects so far are small" },
              25: { a: ["40", "forty"], why: "A single night without sleep reduced the ability to form new memories by around 40 per cent.", quote: "by around 40 per cent" },
              26: { a: ["later"], why: "Teenagers' natural sleep pattern shifts later during adolescence.", quote: "their natural sleep pattern shifts later during adolescence" },
            },
          },
        },
      ],
    },
    {
      title: "The Museum in Your Pocket",
      subtitle: "Museums are putting millions of objects online. A museum educator asks whether this is changing what museums are for.",
      paragraphs: [
        { text: "Twenty years ago, if you wanted to see a particular painting or ancient pot, you usually had to travel to the museum that owned it, and even then it might be kept in a storeroom out of public view. Today many of the world's largest museums have photographed their collections and placed the images online, free for anyone to see. Some have gone further, offering virtual tours, three-dimensional scans of sculptures and recordings of talks by their experts. During the period when museums were forced to close their doors in 2020, these digital services suddenly became the only way to visit them at all." },
        { text: "The benefits are real. Most museums can display only a small fraction of what they own, often less than ten per cent, because of limits on space. Online collections allow the public to see objects that would otherwise remain hidden in boxes. They also make museums available to people who cannot visit in person, whether because of distance, cost or disability. A student in a small town can now examine details of a famous painting more closely on a screen than a visitor standing in front of it, and researchers on different continents can study the same object at the same time." },
        { text: "Yet I am uneasy about some of the claims made for digital museums. One argument, often heard from those who fund them, is that online collections will eventually make physical visits unnecessary. I do not accept this. A photograph of a sculpture, however sharp, cannot show its size in relation to your own body, the texture of its surface or the way its appearance changes as you walk around it. Visitors I have spoken to describe the experience of standing in front of a real object as quite different from looking at a picture of it, and visitor numbers in many museums returned to their previous levels within two years of reopening." },
        { text: "A more serious problem is that online collections tend to show objects without the stories that give them meaning. In a gallery, an object is placed alongside others, with labels, maps and guides that explain where it came from and why it matters. Online, it often appears as a single image with a short catalogue entry written for specialists. A visitor searching a database of millions of items may find something beautiful but come away knowing very little. Museums that do digital work well, in my view, are those that build online exhibitions and learning materials around their images, rather than simply uploading them." },
        { text: "Digital collections have also raised difficult questions about ownership. Many objects in European and North American museums were taken from other countries during periods of colonial rule, and communities in those countries have long asked for them to be returned. Some museums have suggested that putting such objects online, so that people anywhere can see them, is a fair alternative to sending them back. Many of the communities concerned reject this idea, pointing out that an image on a screen is not the same as having an object of cultural or religious importance at home. I find their argument convincing." },
        { text: "None of this means that museums should stop investing in digital collections. They are a valuable tool, and for many people they are the only way to see the world's treasures. But they work best as a door into the museum rather than a replacement for it. The aim should be to make people curious enough to come and see the real thing, and to help those who cannot come to understand what they are looking at." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              {
                n: 27,
                text: "According to the writer, why do museums show only a small part of their collections?",
                options: ["Many objects are too fragile to display.", "They do not have enough room.", "Visitors prefer to see famous items.", "Most objects are lent to other museums."],
                answer: "B",
                why: "Museums can display only a small fraction of what they own because of limits on space.",
                quote: "because of limits on space",
              },
              {
                n: 28,
                text: "What does the writer say a photograph of a sculpture cannot show?",
                options: ["its colour", "its age", "how big it is compared with the viewer", "who made it"],
                answer: "C",
                why: "A photograph cannot show its size in relation to your own body.",
                quote: "cannot show its size in relation to your own body",
              },
              {
                n: 29,
                text: "What evidence does the writer give that people still want to visit museums?",
                options: ["Online visitor numbers fell after 2020.", "Visitor numbers recovered within two years of reopening.", "Museums opened new galleries.", "Ticket prices were reduced."],
                answer: "B",
                why: "Visitor numbers in many museums returned to their previous levels within two years of reopening.",
                quote: "visitor numbers in many museums returned to their previous levels within two years of reopening",
              },
              {
                n: 30,
                text: "Which museums does the writer think do digital work well?",
                options: ["those that upload the largest number of images", "those that write catalogue entries for specialists", "those that create online exhibitions and learning materials", "those that charge for access to their websites"],
                answer: "C",
                why: "Museums that do digital work well build online exhibitions and learning materials around their images.",
                quote: "build online exhibitions and learning materials around their images",
              },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Online collections make museums easier to reach for people with disabilities.", answer: "YES", why: "The writer lists disability among the reasons people cannot visit and says online collections help them.", quote: "whether because of distance, cost or disability" },
              { n: 32, text: "Physical museum visits will no longer be needed in the future.", answer: "NO", why: "The writer rejects the argument that online collections will make physical visits unnecessary.", quote: "I do not accept this" },
              { n: 33, text: "Museums should employ more staff to photograph their collections.", answer: "NOT GIVEN", why: "The writer discusses photographing collections but says nothing about the number of staff." },
              { n: 34, text: "Showing objects online is not an acceptable substitute for returning them.", answer: "YES", why: "The writer finds the communities' argument against this idea convincing.", quote: "I find their argument convincing" },
              { n: 35, text: "Museums should reduce their spending on digital collections.", answer: "NO", why: "The writer says this does not mean museums should stop investing in digital collections.", quote: "None of this means that museums should stop investing in digital collections" },
            ],
          },
        },
        {
          instruction: "Complete each sentence with the correct ending, A–H, below.",
          group: {
            kind: "match",
            prompt: "Endings",
            options: [
              { key: "A", text: "can study the same item at the same time." },
              { key: "B", text: "were taken during colonial rule." },
              { key: "C", text: "was the only way to visit museums for a time." },
              { key: "D", text: "often lacks the information that explains it." },
              { key: "E", text: "should lead people to visit the real objects." },
              { key: "F", text: "are always written for young visitors." },
              { key: "G", text: "was mainly paid for by governments." },
              { key: "H", text: "is now more popular than the museum building." },
            ],
            items: [
              { n: 36, text: "In 2020, using digital services", answer: "C", why: "When museums closed in 2020, digital services became the only way to visit them.", quote: "these digital services suddenly became the only way to visit them at all" },
              { n: 37, text: "Researchers in different parts of the world", answer: "A", why: "Researchers on different continents can study the same object at the same time.", quote: "researchers on different continents can study the same object at the same time" },
              { n: 38, text: "A single image in an online database", answer: "D", why: "Online objects often appear without the stories that give them meaning.", quote: "online collections tend to show objects without the stories that give them meaning" },
              { n: 39, text: "Many objects in European and North American museums", answer: "B", why: "Many were taken from other countries during periods of colonial rule.", quote: "taken from other countries during periods of colonial rule" },
              { n: 40, text: "According to the writer, a museum's online collection", answer: "E", why: "The aim should be to make people curious enough to come and see the real thing.", quote: "make people curious enough to come and see the real thing" },
            ],
          },
        },
      ],
    },
  ],
};
