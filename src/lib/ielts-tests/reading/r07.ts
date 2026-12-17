import type { ReadingTest } from "../types";

/** Academic Reading Test 7. Original passages written for Aenglish. */
export const R07: ReadingTest = {
  id: "reading-07",
  skill: "reading",
  title: "Academic Reading Test 7",
  topics: ["Ice before refrigerators", "Plastic in the sea", "Growing up with two languages"],
  level: "Band 6–7",
  passages: [
    {
      title: "Ice Before Refrigerators",
      subtitle: "For centuries, keeping things cold meant moving frozen water across the world.",
      paragraphs: [
        { text: "Long before electric refrigerators, people in many parts of the world found ways to store ice through the hot months. In ancient Persia, builders constructed tall, dome-shaped structures known as yakhchals. Water was channelled into shallow pools on winter nights, where it froze, and the ice was then cut and stored in a deep pit beneath the dome. The thick walls, made of a special mortar containing sand, clay, ash and goat hair, kept heat out so effectively that ice could last until the end of summer." },
        { text: "In Europe, wealthy landowners built ice houses on their estates from the seventeenth century onwards. These were usually brick-lined chambers partly sunk into the ground, often on a north-facing slope where they received little sun. Ice was collected from nearby lakes and ponds in winter and packed in layers of straw, which acted as insulation. A good ice house could keep ice for well over a year. The ice was used mainly to chill drinks and make desserts rather than to preserve food, and it was a sign of status as much as a practical necessity." },
        { text: "The trade in ice became a global business thanks to a Boston merchant named Frederic Tudor. In 1806, Tudor shipped a cargo of ice cut from a frozen pond in Massachusetts to the Caribbean island of Martinique. Many people thought the idea was ridiculous, and the first voyage lost money, partly because much of the ice melted and partly because the local people had no idea what to do with it. Tudor persisted, building insulated storage houses in tropical ports and teaching customers how to use ice in drinks. By the 1830s, he was sending ice as far as India, a voyage of four months." },
        { text: "Technical improvements helped the trade to grow. In the 1820s, Tudor's supplier Nathaniel Wyeth invented a horse-drawn ice cutter that marked out blocks of identical size. Regular blocks could be packed tightly together, which reduced melting and made it easier to calculate the size of a cargo. Sawdust, a waste product of the timber industry, proved to be an excellent and cheap insulating material for ships' holds." },
        { text: "By the middle of the nineteenth century, ice had become an everyday product in American cities. Households bought blocks from delivery men and kept them in wooden 'iceboxes' lined with tin or zinc. Ice also changed the food industry. Brewers could produce beer throughout the summer, and meat-packing companies in Chicago used ice-cooled railway wagons to send fresh meat to cities in the east." },
        { text: "The natural ice trade declined in the early twentieth century. Ice from rivers and lakes was increasingly polluted by sewage and industrial waste, and there were fears that it could spread disease. Factories that produced artificial ice by machine offered a cleaner and more reliable product, and later the electric refrigerator brought cold storage into the home. By the 1930s, the harvesting of natural ice on a commercial scale had almost disappeared in the United States." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Ice for yakhchals was made during the night.", answer: "TRUE", why: "In Persia, water was led into shallow pools on winter nights, where it froze, so the ice was made at night.", quote: "Water was channelled into shallow pools on winter nights, where it froze", para: "\"made during the night\" = \"on winter nights, where it froze\"", trap: "The ice was stored until \"the end of summer\", so you may link yakhchals with summer. Summer is when the ice was kept, not when it was made.", tip: "Separate the stages of a process (making, storing, using) and check which stage the statement is about." },
              { n: 2, text: "European ice houses were mainly used to keep meat fresh.", answer: "FALSE", why: "European ice was used mainly to chill drinks and make desserts, not to preserve food such as meat.", quote: "The ice was used mainly to chill drinks and make desserts rather than to preserve food", para: "\"mainly used to keep meat fresh\" contradicts \"used mainly to chill drinks and make desserts rather than to preserve food\"", trap: "The text never says \"meat\", so NOT GIVEN is tempting. But \"rather than to preserve food\" rejects keeping any food fresh as the main use.", tip: "A general word in the text (\"food\") can cover a specific word in the statement (\"meat\"); check the category, not just the word." },
              { n: 3, text: "Owning an ice house showed that a person was rich and important.", answer: "TRUE", why: "The passage says an ice house was a sign of status, meaning it showed the owner's wealth and importance.", quote: "it was a sign of status as much as a practical necessity", para: "\"showed that a person was rich and important\" = \"a sign of status\"; also the owners were \"wealthy landowners\"", trap: "The sentence also says \"as much as a practical necessity\", so the ice house was useful too. That does not cancel the status point; both are true.", tip: "Learn abstract nouns that paraphrase ideas: \"status\" means a person's social position, often wealth and importance." },
              { n: 4, text: "Tudor's first shipment of ice was profitable.", answer: "FALSE", why: "Tudor's first voyage to Martinique lost money, so the first shipment was not profitable.", quote: "the first voyage lost money", para: "\"was profitable\" contradicts \"the first voyage lost money\"", trap: "Tudor later built a global business, so it is easy to assume he made money from the start. The text says the first voyage failed.", tip: "Match the time in the statement (\"first\") to the right part of the story; later success does not describe the first attempt." },
              { n: 5, text: "Tudor's ice was more expensive in India than in the Caribbean.", answer: "NOT GIVEN", why: "The passage says Tudor sent ice as far as India, a four-month voyage, but it gives no prices for India or the Caribbean.", para: "The text says \"he was sending ice as far as India, a voyage of four months\"; it never mentions prices in either place.", trap: "A long voyage makes higher prices seem logical, and some ice melted on the way. But the writer never compares prices.", tip: "Do not answer from common sense; a likely reason (a long journey) is not the same as a stated fact (a higher price)." },
              { n: 6, text: "Wyeth's machine made it easier to store ice efficiently.", answer: "TRUE", why: "Wyeth's cutter made blocks of the same size, which could be packed tightly together and melted less, so storage was more efficient.", quote: "Regular blocks could be packed tightly together, which reduced melting", para: "\"store ice efficiently\" = \"packed tightly together, which reduced melting\"; \"Wyeth's machine\" = \"a horse-drawn ice cutter\"", trap: "The machine's direct job was cutting blocks, not storing them, so some readers say NOT GIVEN. The next sentence links the regular blocks to better packing.", tip: "Follow cause and result across sentences: the machine made regular blocks, and regular blocks made storage better." },
            ],
          },
        },
        {
          instruction: "Complete the table below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            title: "Keeping ice cold",
            lines: [
              "| Place or time | Building or container | Insulation |",
              "| Ancient Persia | yakhchal with ice stored in a {7} | mortar including goat hair |",
              "| Europe, 17th century on | ice house, often on a {8} slope | layers of {9} |",
              "| Ships in the ice trade | ships' holds | {10}, a waste product |",
              "| American homes | wooden iceboxes lined with tin or {11} | — |",
            ],
            answers: {
              7: { a: ["deep pit", "pit"], why: "In a yakhchal, the ice was cut and stored in a deep pit beneath the dome.", quote: "stored in a deep pit beneath the dome", para: "\"ice stored in a ...\" = \"the ice was then cut and stored in a deep pit beneath the dome\"", trap: "\"Dome\" and \"shallow pools\" are in the same description. The pools were where water froze; the pit was where ice was stored.", tip: "In a table about a process, check which column you are filling: where something is made, stored or used." },
              8: { a: ["north-facing"], why: "European ice houses were often built on a north-facing slope, where they received little sun.", quote: "often on a north-facing slope", para: "\"often on a ... slope\" = \"often on a north-facing slope where they received little sun\"", trap: "\"Little sun\" explains the reason, but it does not fit before \"slope\". The gap needs the adjective \"north-facing\", one hyphenated word.", tip: "A hyphenated word such as \"north-facing\" counts as one word, so it fits within a two-word limit." },
              9: { a: ["straw"], why: "The ice in European ice houses was packed in layers of straw, which acted as insulation.", quote: "packed in layers of straw", para: "\"layers of ...\" = \"packed in layers of straw, which acted as insulation\"", trap: "\"Brick\" is also in the description (\"brick-lined chambers\"), but the brick is the wall of the building, not the insulation column.", tip: "Check the column heading before you answer; here \"Insulation\" tells you to find what kept the heat out." },
              10: { a: ["sawdust"], why: "On ships, sawdust, a waste product of the timber industry, was a cheap and excellent insulating material.", quote: "Sawdust, a waste product of the timber industry", para: "\"..., a waste product\" = \"Sawdust, a waste product of the timber industry\"", trap: "\"Timber\" is also in the phrase, but timber is where sawdust comes from. The insulation itself is sawdust.", tip: "When the table repeats part of the text (\"a waste product\"), the answer is usually the word right next to that phrase." },
              11: { a: ["zinc"], why: "American households kept ice in wooden iceboxes lined with tin or zinc.", quote: "lined with tin or zinc", para: "\"lined with tin or ...\" = \"lined with tin or zinc\"", trap: "\"Tin\" is already printed in the table, so writing \"tin or zinc\" repeats it and breaks the pattern. Only \"zinc\" is missing.", tip: "If the table gives one item of a pair (\"tin or\"), the answer is the other item." },
            },
          },
        },
        {
          instruction: "Answer the questions below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "Which industry in Chicago used ice-cooled railway wagons? {12}",
              "What made natural ice dangerous in the early twentieth century? {13}",
            ],
            answers: {
              12: { a: ["meat-packing", "meat packing"], why: "In Chicago, meat-packing companies used ice-cooled railway wagons to send fresh meat to cities in the east.", quote: "meat-packing companies in Chicago used ice-cooled railway wagons", para: "\"Which industry in Chicago used ice-cooled railway wagons?\" = \"meat-packing companies in Chicago used ice-cooled railway wagons\"", trap: "Brewers are mentioned in the same sentence, but they used ice to make beer in summer, not railway wagons.", tip: "For short-answer questions, find the unique detail in the question (here \"railway wagons\") and read the words just before it." },
              13: { a: ["sewage", "industrial waste", "pollution"], why: "Natural ice became dangerous because rivers and lakes were polluted by sewage and industrial waste, which could spread disease.", quote: "increasingly polluted by sewage and industrial waste", para: "\"dangerous\" = \"there were fears that it could spread disease\"; the cause = \"polluted by sewage and industrial waste\"", trap: "\"Disease\" is the danger itself, not what made the ice dangerous. \"Factories\" and \"machines\" are the solution, not the cause.", tip: "In \"what made X ...\" questions, give the cause, not the result; look for \"polluted by\", \"caused by\" or \"because of\"." },
            },
          },
        },
      ],
    },
    {
      title: "Plastic in the Sea",
      subtitle: "Scientists are still learning where ocean plastic goes and what it does.",
      paragraphs: [
        { label: "A", text: "Every year, somewhere between eight and twelve million tonnes of plastic are thought to enter the oceans. Images of turtles tangled in fishing nets and seabirds with stomachs full of bottle tops have made marine plastic one of the most widely recognised environmental issues of our time. Yet scientists are still surprisingly uncertain about where most of this plastic ends up and how much harm it causes." },
        { label: "B", text: "The best-known concentrations of floating plastic are the ocean 'garbage patches', the largest of which lies between California and Hawaii. The name gives a misleading picture. Rather than a solid island of rubbish, the patch is an area of water where plastic fragments are more common than elsewhere, carried there by circular ocean currents called gyres. Much of the material is invisible from a ship, and a large share of its weight comes not from household waste but from discarded fishing gear." },
        { label: "C", text: "Puzzlingly, when researchers add up the plastic floating on the ocean surface, they find far less than the amount believed to have entered the sea. This 'missing plastic' problem has led to several explanations. Some plastic sinks to the sea floor, where samples from deep-sea trenches have revealed fragments at depths of more than ten kilometres. Some is washed back onto coastlines. And much breaks down into particles so small that ordinary nets cannot catch them." },
        { label: "D", text: "These particles, known as microplastics, are defined as pieces less than five millimetres across. Some are produced deliberately, such as the tiny beads once added to face washes, but most are created when larger items are broken up by waves and sunlight. Synthetic clothing is another major source: a single wash of a fleece jacket can release hundreds of thousands of fibres, many of which pass through water treatment plants and into rivers." },
        { label: "E", text: "The effects of microplastics on marine life are an area of active research. Laboratory studies have shown that small animals such as zooplankton eat microplastic particles, which can reduce how much real food they consume. Plastics can also absorb toxic chemicals from the surrounding water, raising concerns that these chemicals could be passed up the food chain to fish and eventually to humans. However, many laboratory experiments use far higher concentrations of plastic than are found in the open ocean, so their results may overstate the risk." },
        { label: "F", text: "Efforts to clean up the oceans have attracted public attention. One well-known project uses long floating barriers to collect plastic from the Pacific garbage patch. Critics point out that such schemes can remove only large pieces from the surface and do nothing about microplastics or sunken waste. Most scientists agree that the most effective solution is to stop plastic reaching the sea in the first place, and studies suggest that a relatively small number of rivers, mainly in Asia and Africa, carry a large proportion of the plastic that enters the oceans from land." },
        { label: "G", text: "This has shifted attention towards waste management on land. In many fast-growing economies, the use of plastic packaging has risen far more quickly than the systems needed to collect and process it. Improving rubbish collection, recycling and landfill in these regions could, researchers argue, achieve more than any ocean clean-up. Many governments have also introduced bans or charges on single-use plastic bags, which have reduced their use sharply in several countries." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for paragraphs B–F from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Where has the plastic gone?" },
              { key: "ii", text: "Limits of removing waste from the water" },
              { key: "iii", text: "Not an island of rubbish" },
              { key: "iv", text: "The rising cost of recycling" },
              { key: "v", text: "Where the smallest pieces come from" },
              { key: "vi", text: "Possible dangers, uncertain evidence" },
              { key: "vii", text: "New laws against fishing nets" },
            ],
            items: [
              { n: 14, text: "Paragraph B", answer: "iii", why: "Paragraph B says the garbage patch is not a solid island of rubbish but an area where plastic fragments are more common.", quote: "Rather than a solid island of rubbish", para: "\"Not an island of rubbish\" = \"Rather than a solid island of rubbish\"", trap: "Paragraph B also mentions fishing gear, so heading vii (laws against fishing nets) seems linked. The paragraph mentions no laws.", tip: "A heading that uses one word from the paragraph (\"fishing\") may be a trap; check that the whole heading is in the text." },
              { n: 15, text: "Paragraph C", answer: "i", why: "Paragraph C asks why far less plastic is found floating than expected, and gives possible places where the \"missing plastic\" has gone.", quote: "This 'missing plastic' problem has led to several explanations.", para: "\"Where has the plastic gone?\" = \"This 'missing plastic' problem has led to several explanations\"", trap: "Paragraph C ends with tiny particles, which leads into paragraph D. Heading v is about the sources of small pieces, which is paragraph D's topic.", tip: "A question heading (\"Where has ... gone?\") often matches a paragraph that presents a puzzle and its possible answers." },
              { n: 16, text: "Paragraph D", answer: "v", why: "Paragraph D explains where microplastics come from: beads in face washes, larger items broken up by waves and sunlight, and clothing fibres.", quote: "most are created when larger items are broken up by waves and sunlight", para: "\"Where the smallest pieces come from\" = \"Some are produced deliberately ... most are created when larger items are broken up ... Synthetic clothing is another major source\"", trap: "Heading vi also concerns microplastics, but it is about their dangers. Paragraph D is only about their sources.", tip: "When two headings share a topic, ask what the paragraph says about it: causes, effects or solutions." },
              { n: 17, text: "Paragraph E", answer: "vi", why: "Paragraph E describes possible harm to marine life but warns that many laboratory studies may overstate the risk.", quote: "so their results may overstate the risk", para: "\"Possible dangers\" = \"raising concerns that these chemicals could be passed up the food chain\"; \"uncertain evidence\" = \"their results may overstate the risk\"", trap: "The paragraph starts with harm to zooplankton, so you may want a heading only about danger. The final \"However\" adds the doubt.", tip: "Read to the end of the paragraph: a \"However\" near the end often changes the meaning that the heading must cover." },
              { n: 18, text: "Paragraph F", answer: "ii", why: "Paragraph F says clean-up schemes can remove only large pieces from the surface and do nothing about microplastics or sunken waste.", quote: "such schemes can remove only large pieces from the surface", para: "\"Limits of removing waste from the water\" = \"such schemes can remove only large pieces from the surface and do nothing about microplastics\"", trap: "Paragraph F ends with rivers in Asia and Africa, which points forward to land-based waste. Heading iv (recycling costs) is never discussed.", tip: "Words like \"only\" and \"do nothing about\" signal limits or problems; match them to a heading about weaknesses." },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 19, text: "According to paragraph B, much of the weight of the Pacific garbage patch comes from", options: ["plastic bottles.", "household waste.", "old fishing equipment.", "plastic bags."], answer: "C", why: "Paragraph B says a large share of the patch's weight comes not from household waste but from discarded fishing gear.", quote: "a large share of its weight comes not from household waste but from discarded fishing gear", para: "\"old fishing equipment\" = \"discarded fishing gear\"", trap: "Option B, household waste, is in the same sentence, but after \"not from\". The text rejects it.", tip: "In \"not A but B\" sentences, B is the answer the text supports; A is often offered as a wrong option." },
              { n: 20, text: "What is said about deep-sea trenches?", options: ["Plastic has been found in them.", "They contain most of the missing plastic.", "Scientists cannot take samples from them.", "Currents carry plastic away from them."], answer: "A", why: "Samples from deep-sea trenches have revealed plastic fragments at depths of more than ten kilometres.", quote: "samples from deep-sea trenches have revealed fragments at depths of more than ten kilometres", para: "\"Plastic has been found in them\" = \"samples from deep-sea trenches have revealed fragments\"", trap: "Option B is tempting because the trenches are one explanation for the missing plastic. But the text never says they hold most of it.", tip: "Reject options with words like \"most\" or \"all\" unless the text gives that amount." },
              { n: 21, text: "Why does the writer question some laboratory studies?", options: ["They were carried out on too few animals.", "They used more plastic than exists in the sea.", "They ignored the effect of chemicals.", "They were paid for by plastic manufacturers."], answer: "B", why: "The writer says many laboratory experiments use far higher concentrations of plastic than are found in the open ocean.", quote: "many laboratory experiments use far higher concentrations of plastic than are found in the open ocean", para: "\"used more plastic than exists in the sea\" = \"use far higher concentrations of plastic than are found in the open ocean\"", trap: "Option C is tempting because chemicals are mentioned in paragraph E. But the writer's doubt is about how much plastic the studies used, not about chemicals being ignored.", tip: "For \"why does the writer question ...\", look for a contrast word like \"However\" and read the reason that follows it." },
            ],
          },
        },
        {
          instruction: "Complete the summary using the list of words, A–I, below.",
          group: {
            kind: "match",
            prompt: "List of words",
            options: [
              { key: "A", text: "fibres" },
              { key: "B", text: "rivers" },
              { key: "C", text: "packaging" },
              { key: "D", text: "barriers" },
              { key: "E", text: "charges" },
              { key: "F", text: "beaches" },
              { key: "G", text: "beads" },
              { key: "H", text: "collection" },
              { key: "I", text: "ships" },
            ],
            items: [
              { n: 22, text: "Washing synthetic clothes releases large numbers of ______ into the water.", answer: "A", why: "A single wash of a fleece jacket can release hundreds of thousands of fibres into the water.", quote: "a single wash of a fleece jacket can release hundreds of thousands of fibres", para: "\"Washing synthetic clothes\" = \"a single wash of a fleece jacket\"; \"large numbers of\" = \"hundreds of thousands of\"", trap: "\"Beads\" (G) are also tiny plastic pieces in paragraph D, but they come from face washes, not clothes.", tip: "With a word list, decide what kind of word fits first, then check that the text links that word to the same source." },
              { n: 23, text: "One clean-up project uses floating ______ to gather plastic.", answer: "D", why: "One well-known clean-up project uses long floating barriers to collect plastic from the Pacific garbage patch.", quote: "One well-known project uses long floating barriers", para: "\"uses floating ... to gather plastic\" = \"uses long floating barriers to collect plastic\"", trap: "\"Ships\" (I) might seem a natural way to gather plastic, but the text names barriers, not ships.", tip: "A summary often keeps a word from the text (\"floating\"); find it and the answer is usually the next noun." },
              { n: 24, text: "A small number of ______ carry much of the plastic that reaches the sea from land.", answer: "B", why: "A relatively small number of rivers, mainly in Asia and Africa, carry a large share of the plastic entering the sea from land.", quote: "a relatively small number of rivers", para: "\"A small number of ... carry much of the plastic\" = \"a relatively small number of rivers ... carry a large proportion of the plastic\"", trap: "\"Beaches\" (F) seems possible because plastic washes onto coastlines in paragraph C, but beaches do not carry plastic to the sea.", tip: "Use the verb in the summary (\"carry\") to test each option; only one of them can do that action." },
              { n: 25, text: "In some growing economies, the use of plastic ______ has grown faster than waste systems.", answer: "C", why: "In many fast-growing economies, plastic packaging use has risen far more quickly than the systems to collect and process it.", quote: "the use of plastic packaging has risen far more quickly", para: "\"has grown faster than waste systems\" = \"has risen far more quickly than the systems needed to collect and process it\"", trap: "\"Collection\" (H) is in the same sentence, but it is part of the waste systems, which grew too slowly. Packaging is what grew fast.", tip: "In a comparison, check which side of \"faster than\" each word belongs to before you choose." },
              { n: 26, text: "Bans and ______ have cut the use of plastic bags in several countries.", answer: "E", why: "Many governments have introduced bans or charges on single-use plastic bags, and these have reduced bag use in several countries.", quote: "bans or charges on single-use plastic bags", para: "\"Bans and ... have cut the use\" = \"bans or charges on single-use plastic bags, which have reduced their use sharply\"", trap: "\"Collection\" (H) and \"packaging\" (C) are also from paragraph G, but only \"charges\" goes with \"bans\" as a government measure.", tip: "Words joined by \"and\" or \"or\" in the text usually stay together in the summary; look for the partner word." },
            ],
          },
        },
      ],
    },
    {
      title: "Growing Up With Two Languages",
      subtitle: "Does speaking two languages change the way children think?",
      paragraphs: [
        { label: "A", text: "For much of the twentieth century, parents and teachers were warned that bringing up a child with two languages could cause harm. Early studies, many carried out in the 1920s and 1930s, reported that bilingual children performed worse than monolingual children on intelligence tests, and some researchers claimed that learning two languages confused the young mind. Looking back, these studies had serious weaknesses. They often compared children from poor immigrant families with wealthier native speakers, and they tested bilingual children in a language they had not fully mastered." },
        { label: "B", text: "Opinion changed dramatically after a 1962 study in Montreal by Elizabeth Peal and Wallace Lambert. When they compared children from similar social backgrounds, they found that bilingual children did better on a range of tests, especially those requiring flexible thinking. Over the following decades, a large body of research appeared to support the idea of a 'bilingual advantage'. The psychologist Ellen Bialystok, in particular, reported that bilingual children and adults were better at tasks requiring them to ignore distracting information and switch between rules." },
        { label: "C", text: "The explanation offered was that bilingual people constantly practise a kind of mental control. Because both languages are active in the brain at the same time, speakers must suppress the one they are not using. This daily exercise, it was argued, strengthens the brain's 'executive functions', the set of skills that allow us to plan, focus attention and resist distractions. Some studies even suggested that lifelong bilingualism could delay the symptoms of dementia by several years." },
        { label: "D", text: "In the past fifteen years, however, the bilingual advantage has become one of the most disputed claims in psychology. A number of large studies, involving thousands of children, have failed to find any consistent difference between bilinguals and monolinguals in executive function. Critics such as Kenneth Paap argue that many of the original positive results came from small samples and that studies finding no effect were less likely to be published. When researchers have attempted to repeat earlier experiments with larger groups, the advantage has often disappeared." },
        { label: "E", text: "Supporters of the bilingual advantage respond that 'bilingual' is not a single category. A child who hears two languages at home but uses only one at school has a very different experience from a teenager who switches between languages many times a day. If studies group all these people together, any effect may be hidden. In my opinion, this argument deserves to be taken seriously, but it also makes the original claim much harder to test, since almost any negative result can be explained away." },
        { label: "F", text: "What is not in dispute is that bilingualism does no harm. The fears of the early twentieth century have been firmly disproved: children are perfectly capable of learning two or more languages from birth, and while bilingual children may know fewer words in each language than monolingual children, their total vocabulary across both languages is similar. Speaking another language also brings obvious practical benefits, from wider job opportunities to closer links with family and culture. Whether or not it makes us better at ignoring distractions, there are plenty of good reasons to learn one." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "What does the writer say about studies from the 1920s and 1930s?", options: ["They were carried out in too few countries.", "Their comparisons were unfair.", "They were later found to be invented.", "They were mainly about adults."], answer: "B", why: "The early studies compared poor immigrant children with wealthier native speakers and tested them in a weaker language, so the comparisons were unfair.", quote: "They often compared children from poor immigrant families with wealthier native speakers", para: "\"Their comparisons were unfair\" = \"They often compared children from poor immigrant families with wealthier native speakers\"", trap: "Option C is too strong: the writer says the studies had \"serious weaknesses\", not that the results were invented.", tip: "Choose the option that matches the writer's level of criticism; \"weaknesses\" is not the same as \"invented\"." },
              { n: 28, text: "Peal and Lambert's study was different from earlier research because it", options: ["used children of similar backgrounds.", "tested children in both languages.", "included many more children.", "was carried out over several years."], answer: "A", why: "Unlike the earlier studies, Peal and Lambert compared children from similar social backgrounds, which made the comparison fair.", quote: "When they compared children from similar social backgrounds", para: "\"used children of similar backgrounds\" = \"compared children from similar social backgrounds\"", trap: "Option B links to paragraph A's problem of testing in a weaker language, but the text does not say Peal and Lambert solved that one.", tip: "For \"different from earlier research\", find the problem in the earlier work and see which one the new study fixed." },
              { n: 29, text: "According to paragraph C, bilingual people exercise mental control by", options: ["learning new words every day.", "translating between their languages.", "holding back the language they are not using.", "choosing which language to think in."], answer: "C", why: "Paragraph C says bilingual speakers must suppress the language they are not using, which is a kind of mental control.", quote: "speakers must suppress the one they are not using", para: "\"holding back the language they are not using\" = \"suppress the one they are not using\"", trap: "Option B (translating) sounds natural for bilinguals, but the text never mentions translation.", tip: "Learn verbs that mean \"stop\" or \"control\": suppress, hold back, resist, restrain." },
            ],
          },
        },
        {
          instruction: "Look at the following statements (Questions 30–33) and the list of people below. Match each statement with the correct person, A–D.",
          group: {
            kind: "match",
            prompt: "List of people",
            options: [
              { key: "A", text: "Peal and Lambert" },
              { key: "B", text: "Ellen Bialystok" },
              { key: "C", text: "Kenneth Paap" },
              { key: "D", text: "supporters of the bilingual advantage" },
            ],
            items: [
              { n: 30, text: "Research that found no effect was less likely to be published.", answer: "C", why: "Kenneth Paap argues that studies finding no effect were less likely to be published, which made the advantage look bigger.", quote: "studies finding no effect were less likely to be published", para: "\"Research that found no effect\" = \"studies finding no effect\"; \"less likely to be published\" is the same in both", trap: "Paragraph D also mentions large studies with no difference, but they are not linked to one person. Only Paap is named for the publishing point.", tip: "Look for \"Critics such as ...\" or \"According to ...\": the name next to it owns the view that follows." },
              { n: 31, text: "Bilingual people can ignore unhelpful information more easily.", answer: "B", why: "Bialystok reported that bilingual children and adults were better at tasks requiring them to ignore distracting information.", quote: "better at tasks requiring them to ignore distracting information", para: "\"ignore unhelpful information\" = \"ignore distracting information\"", trap: "Peal and Lambert also found that bilinguals did better on tests, but about flexible thinking, not ignoring distractions.", tip: "When several people found an \"advantage\", match the exact skill named in the question to each person." },
              { n: 32, text: "People's experiences of using two languages vary widely.", answer: "D", why: "Supporters respond that \"bilingual\" is not a single category, because a child at home and a teenager who switches often have very different experiences.", quote: "'bilingual' is not a single category", para: "\"People's experiences of using two languages vary widely\" = \"'bilingual' is not a single category\"", trap: "The writer comments on this argument in paragraph E too, but the idea itself belongs to the supporters, option D.", tip: "In a matching task, separate the writer's comment from the view of the group that the writer is reporting." },
              { n: 33, text: "Bilingual children showed more flexible thinking.", answer: "A", why: "Peal and Lambert found bilingual children did better on a range of tests, especially those requiring flexible thinking.", quote: "especially those requiring flexible thinking", para: "\"showed more flexible thinking\" = \"did better on a range of tests, especially those requiring flexible thinking\"", trap: "Bialystok also found an advantage, about switching between rules, which sounds flexible. But the words \"flexible thinking\" belong to Peal and Lambert.", tip: "When two findings sound alike, look for the exact key phrase and check whose paragraph it is in." },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 34, text: "The argument made by supporters in paragraph E has a weakness.", answer: "YES", why: "The writer accepts the supporters' point but says it makes the claim much harder to test, because negative results can be explained away.", quote: "it also makes the original claim much harder to test", para: "\"has a weakness\" = \"it also makes the original claim much harder to test, since almost any negative result can be explained away\"", trap: "The writer says the argument \"deserves to be taken seriously\", so you may choose NO. The \"but\" that follows shows the weakness.", tip: "In \"X, but Y\" opinions, Y usually carries the writer's main judgement; read past the first half." },
              { n: 35, text: "Learning two languages from birth can slow a child's development.", answer: "NO", why: "The writer says bilingualism does no harm and children are perfectly capable of learning two languages from birth.", quote: "What is not in dispute is that bilingualism does no harm.", para: "\"can slow a child's development\" contradicts \"bilingualism does no harm\" and \"children are perfectly capable of learning two or more languages from birth\"", trap: "Paragraph A describes early warnings that two languages harm children. Those were old views that the writer says are \"firmly disproved\".", tip: "Do not take an old belief described in the past tense as the writer's view; check whether the writer later rejects it." },
              { n: 36, text: "Bilingual children usually have a smaller total vocabulary than monolingual children.", answer: "NO", why: "Bilingual children may know fewer words in each language, but their total vocabulary across both languages is similar.", quote: "their total vocabulary across both languages is similar", para: "\"a smaller total vocabulary\" contradicts \"their total vocabulary across both languages is similar\"", trap: "\"May know fewer words in each language\" is true, so YES is tempting. The statement is about the total, which is similar.", tip: "Notice small qualifying words like \"total\" or \"each\"; they decide which part of the sentence the statement matches." },
              { n: 37, text: "Schools should teach all subjects in two languages.", answer: "NOT GIVEN", why: "The writer talks about home and school experiences of bilinguals but never gives a view on how schools should teach subjects.", para: "The text mentions a child who \"uses only one at school\", but the writer gives no opinion on teaching subjects in two languages.", trap: "The passage praises bilingualism, so it may seem the writer would support two-language schooling. That is your guess, not the writer's claim.", tip: "\"Should\" statements test opinions about action; if the writer recommends nothing on that topic, choose NOT GIVEN." },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            lines: [
              "Executive functions help us to plan, focus attention and resist {38}.",
              "Some studies claimed that bilingualism could delay the signs of {39}.",
              "When earlier experiments were repeated with bigger groups, the advantage often {40}.",
            ],
            answers: {
              38: { a: ["distractions"], why: "Executive functions are the skills that allow us to plan, focus attention and resist distractions.", quote: "plan, focus attention and resist distractions", para: "\"help us to plan, focus attention and resist ...\" = \"allow us to plan, focus attention and resist distractions\"", trap: "\"Distracting\" also appears in paragraph B (\"ignore distracting information\"), but it is an adjective. After \"resist\" you need the noun \"distractions\".", tip: "Check the word form the gap needs; the text may use the same root as a noun, verb or adjective in different places." },
              39: { a: ["dementia"], why: "Some studies suggested lifelong bilingualism could delay the symptoms of dementia by several years.", quote: "could delay the symptoms of dementia", para: "\"delay the signs of ...\" = \"delay the symptoms of dementia\"", trap: "\"Years\" follows in the same sentence (\"by several years\"), but that is how long the delay is, not what is delayed.", tip: "Learn medical synonyms: \"signs\" and \"symptoms\" are often used to paraphrase each other." },
              40: { a: ["disappeared"], why: "When researchers repeated earlier experiments with larger groups, the bilingual advantage often disappeared.", quote: "the advantage has often disappeared", para: "\"repeated with bigger groups\" = \"attempted to repeat earlier experiments with larger groups\"", trap: "The gap needs a past-tense verb after \"the advantage often\". Writing \"disappear\" or a noun such as \"failure\" does not fit the grammar.", tip: "If the gap follows a subject and an adverb, it usually needs a verb in the same tense as the rest of the sentence." },
            },
          },
        },
      ],
    },
  ],
};
