import type { ReadingTest } from "../types";

/** Academic Reading Test 22. Original passages written for A* English. */
export const R22: ReadingTest = {
  id: "reading-22",
  skill: "reading",
  title: "Academic Reading Test 22",
  topics: ["The box that changed world trade", "Bees on the roof", "Does background music help us work?"],
  level: "Band 6–7",
  passages: [
    {
      title: "The Box That Changed the World",
      subtitle: "A simple steel box made shipping goods across the world faster and far cheaper.",
      paragraphs: [
        { text: "For most of history, loading a ship was slow, hard and expensive work. Goods arrived at the port in sacks, barrels and wooden crates of every shape and size, and teams of dock workers carried them on board one piece at a time. A large cargo ship could spend a week or more in port being loaded and unloaded, and during that time it earned no money for its owner. Theft was also common, because goods passed through many hands before they reached the ship." },
        { text: "The idea that changed this is usually credited to Malcom McLean, an American trucking businessman. In 1956 he sent a converted oil tanker, the Ideal X, from New Jersey to Texas carrying fifty-eight metal boxes that could be lifted straight from a truck onto the ship. McLean had calculated that loading the ship in this way cost less than sixteen cents per ton, compared with almost six dollars for loose cargo. The saving was so large that other shipping companies soon began to copy him." },
        { text: "At first, however, there was no agreement about the size of the boxes. Different companies used containers of different lengths and with different fittings, so a box from one company often could not be carried on another company's ship or lifted by another port's cranes. It took more than ten years of negotiation before international standards were agreed in the late 1960s. Today the most common sizes are twenty and forty feet long, and the capacity of a ship is measured in twenty-foot equivalent units, or TEU." },
        { text: "Ports had to change completely. Old harbours with narrow streets and small warehouses next to the water were not suitable for the huge cranes and wide storage areas that containers needed. New container terminals were built further from city centres, often on land that had once been marshes. Thousands of dock workers lost their jobs, because a few crane operators could now do the work of many people, and in several countries there were long strikes as unions tried to protect employment." },
        { text: "The effect on world trade was enormous. Economists have estimated that in the first twenty years after standard containers were introduced, trade between rich countries grew far faster than it would otherwise have done. Because transport became cheap and predictable, companies could make different parts of a product in different countries and bring them together for final assembly. Many historians argue that the modern global economy would be impossible without the container." },
        { text: "Container ships have grown steadily larger. The biggest vessels today can carry more than twenty-four thousand TEU, and only a small number of ports in the world are deep enough to receive them. Some experts warn that this growth has risks: when one of these giant ships blocked the Suez Canal for six days in 2021, hundreds of other vessels were delayed and supplies of goods around the world were disrupted for months." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Before containers, a ship in port was not making any profit.", answer: "TRUE", why: "During loading it earned no money for its owner.", quote: "it earned no money for its owner" },
              { n: 2, text: "The Ideal X was built as a container ship.", answer: "FALSE", why: "It was a converted oil tanker.", quote: "a converted oil tanker" },
              { n: 3, text: "McLean's first voyage carried more than fifty containers.", answer: "TRUE", why: "It carried fifty-eight metal boxes.", quote: "carrying fifty-eight metal boxes" },
              { n: 4, text: "McLean had previously worked for a shipping company in Texas.", answer: "NOT GIVEN", why: "He was a trucking businessman; nothing is said about earlier work in Texas." },
              { n: 5, text: "International container standards were agreed within five years of the first voyage.", answer: "FALSE", why: "It took more than ten years, until the late 1960s.", quote: "It took more than ten years of negotiation" },
              { n: 6, text: "Many new container terminals were built on former wetland.", answer: "TRUE", why: "They were often on land that had once been marshes.", quote: "often on land that had once been marshes" },
              { n: 7, text: "Most dock workers who lost their jobs found work as crane operators.", answer: "NOT GIVEN", why: "The passage says workers lost jobs but not what work they found." },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "The container revolution",
            lines: [
              "- before containers, {8} was common because goods passed through many hands",
              "- loose cargo cost almost {9} dollars per ton to load",
              "- ship capacity is measured in units of {10} feet",
              "- workers in several countries went on {11} to protect jobs",
              "- cheap transport let companies do final {12} of products in one place",
              "- in 2021 a giant ship blocked the Suez Canal for {13} days",
            ],
            answers: {
              8: { a: ["theft"], why: "Theft was also common.", quote: "Theft was also common" },
              9: { a: ["six", "6"], why: "Almost six dollars for loose cargo.", quote: "almost six dollars for loose cargo" },
              10: { a: ["twenty", "20"], why: "Twenty-foot equivalent units.", quote: "twenty-foot equivalent units" },
              11: { a: ["strikes", "strike"], why: "There were long strikes.", quote: "there were long strikes" },
              12: { a: ["assembly"], why: "Bring parts together for final assembly.", quote: "bring them together for final assembly" },
              13: { a: ["six", "6"], why: "It blocked the canal for six days.", quote: "blocked the Suez Canal for six days" },
            },
          },
        },
      ],
    },
    {
      title: "Bees on the Roof",
      subtitle: "Beekeeping has become a fashionable city hobby. Is it good for bees?",
      paragraphs: [
        { label: "A", text: "Over the past twenty years, beehives have appeared on the roofs of offices, hotels and museums in cities such as London, Paris and New York. Companies like to advertise their hives as proof that they care about the environment, and restaurants serve honey made only a few floors above the dining room. In London alone, the number of registered hives roughly doubled in less than a decade." },
        { label: "B", text: "Cities can be surprisingly good places for bees. Parks, private gardens, railway banks and street trees provide a long season of flowers, and cities are often a few degrees warmer than the countryside around them. In many rural areas, by contrast, huge fields of a single crop flower for only a few weeks, and the use of pesticides can harm insects. Some studies have found that urban hives produce more honey than rural ones." },
        { label: "C", text: "However, scientists have begun to warn that there may now be too many honeybees in some cities. A honeybee colony can contain fifty thousand bees in summer, and every one of them needs nectar and pollen. Researchers at a British university calculated that in parts of central London there were no longer enough flowers to feed all the hives that had been installed, and beekeepers there reported falling honey harvests." },
        { label: "D", text: "The bigger concern is for wild bees. Most people think of the honeybee when they hear the word 'bee', but Britain alone has more than two hundred and fifty species, most of which live alone rather than in large colonies. These solitary bees and bumblebees are often more important pollinators of wild plants than honeybees, and many of them are in decline. Because honeybees are so numerous, they can take food that wild bees depend on, and they can also spread diseases to them." },
        { label: "E", text: "Keeping bees well is also more demanding than many new beekeepers expect. Hives must be inspected regularly, colonies must be treated for parasites, and a beekeeper must stop a colony from swarming, which happens when half of the bees leave with the old queen to find a new home. A swarm of thousands of bees landing on a city street can alarm the public, although swarming bees are in fact rarely aggressive." },
        { label: "F", text: "For these reasons, many conservation groups now say that the best way to help bees in cities is not to add more hives but to plant more flowers. Mixed planting that flowers from early spring to late autumn helps all kinds of bees, as do patches of bare soil, where many solitary species make their nests. Some cities have begun to turn roadside verges and roundabouts into wildflower meadows, which are also cheaper to maintain than cut grass." },
        { label: "G", text: "None of this means that urban beekeeping should stop. Supporters point out that hives on public buildings help people learn about insects and where food comes from. What experts recommend is better planning: registering hives, checking how many an area can support, and making sure that planting for pollinators keeps pace with the number of colonies." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Competition with less familiar species" },
              { key: "ii", text: "A growing trend in urban areas" },
              { key: "iii", text: "Why honey tastes different in cities" },
              { key: "iv", text: "Advantages of the urban environment" },
              { key: "v", text: "A balanced way forward" },
              { key: "vi", text: "More work than people imagine" },
              { key: "vii", text: "Signs of overcrowding" },
              { key: "viii", text: "Flowers rather than boxes" },
              { key: "ix", text: "The danger of bee stings" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "ii", why: "Hives have spread across city roofs and doubled in London.", quote: "the number of registered hives roughly doubled" },
              { n: 15, text: "Paragraph B", answer: "iv", why: "Cities offer flowers, warmth and fewer pesticides.", quote: "Cities can be surprisingly good places for bees." },
              { n: 16, text: "Paragraph C", answer: "vii", why: "There are not enough flowers for all the hives.", quote: "there may now be too many honeybees in some cities" },
              { n: 17, text: "Paragraph D", answer: "i", why: "Honeybees take food from wild bees.", quote: "they can take food that wild bees depend on" },
              { n: 18, text: "Paragraph E", answer: "vi", why: "Beekeeping is more demanding than expected.", quote: "more demanding than many new beekeepers expect" },
              { n: 19, text: "Paragraph F", answer: "viii", why: "Plant more flowers rather than add hives.", quote: "not to add more hives but to plant more flowers" },
              { n: 20, text: "Paragraph G", answer: "v", why: "Keep beekeeping but plan it better.", quote: "What experts recommend is better planning" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 21, text: "Why do some companies keep hives on their roofs?", options: ["to earn money from honey", "to show that they care about nature", "to train their staff", "because the law requires it"], answer: "B", why: "They advertise hives as proof that they care about the environment.", quote: "proof that they care about the environment" },
              { n: 22, text: "What did researchers find in central London?", options: ["Hives produced more honey every year.", "There were not enough flowers for the hives.", "Wild bees had disappeared completely.", "Pesticides were the main problem."], answer: "B", why: "There were no longer enough flowers to feed all the hives.", quote: "there were no longer enough flowers to feed all the hives" },
              { n: 23, text: "What does the writer say about swarming bees?", options: ["They usually attack people.", "They are seldom aggressive.", "They leave without a queen.", "They only swarm in the countryside."], answer: "B", why: "Swarming bees are in fact rarely aggressive.", quote: "swarming bees are in fact rarely aggressive" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ In summer, one honeybee colony may hold {24} bees.",
              "_ Many solitary bees build their nests in {25}.",
              "_ Wildflower meadows on verges cost less to look after than {26}.",
            ],
            answers: {
              24: { a: ["fifty thousand", "50,000", "50000"], why: "A colony can contain fifty thousand bees in summer.", quote: "can contain fifty thousand bees in summer" },
              25: { a: ["bare soil"], why: "Patches of bare soil, where many solitary species make their nests.", quote: "patches of bare soil, where many solitary species make their nests" },
              26: { a: ["cut grass"], why: "Meadows are cheaper to maintain than cut grass.", quote: "cheaper to maintain than cut grass" },
            },
          },
        },
      ],
    },
    {
      title: "Does Background Music Help Us Work?",
      subtitle: "Millions of people study and work with music playing. The research gives a more complicated answer than they might hope.",
      paragraphs: [
        { text: "Walk into any university library or open-plan office and you will see people wearing headphones. Many of them say that music helps them concentrate, blocks out distracting noise and makes dull tasks more bearable. Streaming services offer playlists with names such as 'Deep Focus' and 'Study Beats', some of which have millions of followers. Yet when psychologists test the effect of background music on demanding mental work, the results are far less encouraging than these playlists suggest." },
        { text: "The best-known claim in this area, the so-called 'Mozart effect', came from a small study in 1993 which reported that students who listened to a Mozart sonata performed better on a spatial reasoning task shortly afterwards. The finding was widely reported, and in some places parents were even encouraged to play classical music to babies. Later research, however, found that the effect was small, lasted only a few minutes and was not specific to Mozart: any music that put listeners in a more cheerful and alert mood had a similar effect, as did listening to an exciting story. In my view, the episode is a useful warning about how quickly a weak result can become accepted as fact." },
        { text: "More careful studies suggest that what matters most is the type of task and the type of music. Music with lyrics appears to be particularly harmful to tasks that involve reading, writing or memorising words, probably because the brain processes the words in songs using some of the same systems it needs for language. In one experiment, students who read a passage while listening to songs with lyrics remembered significantly less than those who read in silence. Instrumental music did less damage, but it rarely improved performance." },
        { text: "There is also evidence that people differ. Introverts, who tend to prefer calm surroundings, seem to be more easily distracted by music than extroverts. People who regularly listen to music while studying may also be less affected, perhaps because they have learned to ignore it. Even so, I would argue that the fact that some people are less harmed by music is not the same as music being helpful." },
        { text: "Why, then, do so many people believe that music helps them? One reason may be that it improves mood, and a better mood can make it easier to start a task and to keep going with it. Music may also be genuinely useful for simple, repetitive work such as sorting, cleaning or physical exercise, where it reduces boredom and does not compete for the mental resources the task needs. The mistake is to assume that what works for a repetitive task will also work for learning a new and difficult subject." },
        { text: "For students, the practical advice is fairly clear. When the aim is to read carefully, write or memorise, silence or quiet natural sound is likely to be the best background. If music is used to lift the mood before studying, it can be played during a break rather than during the work itself. And if a noisy environment makes silence impossible, instrumental music at a low volume is probably a better choice than songs with words. It would be a pity if the popularity of study playlists persuaded students to make their own learning harder." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "What does the writer say about study playlists?", options: ["They are based on good research.", "Their popularity is not supported by the research.", "They are mostly used by older workers.", "They contain only classical music."], answer: "B", why: "The results are far less encouraging than the playlists suggest.", quote: "the results are far less encouraging than these playlists suggest" },
              { n: 28, text: "Later research on the 'Mozart effect' found that", options: ["it was large and long-lasting.", "it only worked with babies.", "other cheerful music produced a similar result.", "it improved reading skills."], answer: "C", why: "Any music that made listeners cheerful and alert had a similar effect.", quote: "any music that put listeners in a more cheerful and alert mood had a similar effect" },
              { n: 29, text: "Why might songs with lyrics harm reading?", options: ["They are usually too loud.", "They use the same brain systems as language.", "They make people feel sleepy.", "They are too short."], answer: "B", why: "The brain processes song words with the same systems it needs for language.", quote: "using some of the same systems it needs for language" },
              { n: 30, text: "According to the passage, music can be useful for", options: ["memorising new vocabulary.", "writing essays.", "simple, repetitive tasks.", "learning a difficult subject."], answer: "C", why: "It may be useful for simple, repetitive work.", quote: "genuinely useful for simple, repetitive work" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "The 'Mozart effect' shows how a weak finding can spread too quickly.", answer: "YES", why: "The writer calls it a warning about how quickly a weak result can become accepted as fact.", quote: "a useful warning about how quickly a weak result can become accepted as fact" },
              { n: 32, text: "If music harms some people less, it must be helpful to them.", answer: "NO", why: "Being less harmed is not the same as music being helpful.", quote: "is not the same as music being helpful" },
              { n: 33, text: "Streaming services should remove study playlists.", answer: "NOT GIVEN", why: "The writer does not say what streaming services should do." },
              { n: 34, text: "Music can be played in a break to improve mood before studying.", answer: "YES", why: "It can be played during a break rather than during the work.", quote: "it can be played during a break rather than during the work itself" },
              { n: 35, text: "Songs with words are a better choice than instrumental music in a noisy place.", answer: "NO", why: "Instrumental music at a low volume is probably better than songs with words.", quote: "instrumental music at a low volume is probably a better choice than songs with words" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Music and concentration",
            lines: [
              "_ The 1993 study tested students on a {36} reasoning task.",
              "_ {37} seem to be more easily distracted by music than extroverts.",
              "_ Music may help people start and continue work because it improves their {38}.",
              "_ Music reduces {39} during repetitive work.",
              "_ For careful reading, the best background is silence or quiet {40} sound.",
            ],
            answers: {
              36: { a: ["spatial"], why: "A spatial reasoning task.", quote: "a spatial reasoning task" },
              37: { a: ["introverts"], why: "Introverts seem more easily distracted.", quote: "Introverts, who tend to prefer calm surroundings, seem to be more easily distracted" },
              38: { a: ["mood"], why: "Music improves mood.", quote: "it improves mood" },
              39: { a: ["boredom"], why: "It reduces boredom.", quote: "where it reduces boredom" },
              40: { a: ["natural"], why: "Silence or quiet natural sound.", quote: "silence or quiet natural sound" },
            },
          },
        },
      ],
    },
  ],
};
