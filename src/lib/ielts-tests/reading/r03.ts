import type { ReadingTest } from "../types";

/** Academic Reading Test 3. Original passages written for A* English. */
export const R03: ReadingTest = {
  id: "reading-03",
  skill: "reading",
  title: "Academic Reading Test 3",
  topics: ["The story of salt", "Saving coral reefs", "Is homework worth it?"],
  level: "Band 6–7",
  passages: [
    {
      title: "White Gold: A Short History of Salt",
      subtitle: "How a common mineral shaped trade, cities and even the words we use.",
      paragraphs: [
        { text: "Salt is so cheap today that it is easy to forget how valuable it once was. Every human being needs a small amount of salt to stay alive, and for most of history it was also the only reliable way to stop meat and fish from going bad. Before refrigerators, a community that controlled a supply of salt could store food through the winter, feed soldiers on long journeys and trade its surplus with its neighbours. For these reasons, salt has been called 'white gold'." },
        { text: "The oldest known salt works were found near the village of Duzdağı in what is now Azerbaijan, where people appear to have collected salt more than 6,000 years ago. In China, workers at Yuncheng were taking salt from a lake by around 2000 BCE, and later Chinese engineers drilled wells hundreds of metres deep to reach underground salt water. They used long pipes made of bamboo to carry the water, and burned natural gas from the same wells to boil it until only the salt remained." },
        { text: "In Europe, salt was obtained in three main ways. Along warm coasts, seawater was let into shallow pools and left to dry in the sun. In colder regions, salt water from springs was boiled in large metal pans over wood fires, which used enormous quantities of timber. Where salt lay underground in solid layers, it was mined. The mine at Wieliczka in Poland was worked for over 700 years, and miners carved whole chapels out of the salt rock, including statues and chandeliers." },
        { text: "Because salt was so necessary, rulers found it an easy thing to tax. In ancient China, the state took control of salt production in the second century BCE, and salt taxes paid for armies and canals for many centuries afterwards. In France, a hated salt tax known as the gabelle required people in some regions to buy a fixed quantity of salt each year at a price set by the government. The tax was finally abolished in 1790, shortly after the French Revolution began." },
        { text: "Salt also left its mark on language. The English word 'salary' is often said to come from the Latin word for salt, and some writers claim that Roman soldiers were paid in salt. Historians now doubt this story, as there is little direct evidence for it, but the connection between salt and money is real enough. In parts of West Africa, slabs of salt carried across the Sahara by camel were traded for gold, and blocks of salt were used as a form of currency in Ethiopia until the twentieth century." },
        { text: "The importance of salt began to fall in the nineteenth century. New methods of drilling and cheap transport by railway made salt plentiful, and the arrival of canned food and, later, refrigeration meant that salt was no longer essential for keeping food. Today most salt is not eaten at all: the largest share is used by the chemical industry, and much of the rest is spread on roads to melt ice in winter. The mineral that once paid for armies now costs less than almost anything else in the supermarket." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Salt was once the main way of keeping meat and fish fresh.", answer: "TRUE", why: "For most of history salt was the only reliable way to stop meat and fish going bad.", quote: "it was also the only reliable way to stop meat and fish from going bad" },
              { n: 2, text: "The salt works at Duzdağı were discovered by accident.", answer: "NOT GIVEN", why: "The passage gives the place and the age of the salt works, but says nothing about how they were found." },
              { n: 3, text: "Chinese engineers used gas from their wells as fuel.", answer: "TRUE", why: "They burned natural gas from the same wells to boil the salt water.", quote: "burned natural gas from the same wells to boil it" },
              { n: 4, text: "Boiling salt water from springs needed very little wood.", answer: "FALSE", why: "It used enormous quantities of timber.", quote: "which used enormous quantities of timber" },
              { n: 5, text: "The Wieliczka mine is still producing salt today.", answer: "NOT GIVEN", why: "The mine was worked for over 700 years, but the passage does not say whether it still produces salt." },
              { n: 6, text: "The gabelle forced some people to buy salt whether they wanted it or not.", answer: "TRUE", why: "People had to buy a fixed quantity each year at a price set by the government.", quote: "required people in some regions to buy a fixed quantity of salt each year" },
              { n: 7, text: "Historians agree that Roman soldiers were paid in salt.", answer: "FALSE", why: "Historians now doubt this story because there is little direct evidence.", quote: "Historians now doubt this story, as there is little direct evidence for it" },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Salt through history",
            lines: [
              "## Ways of getting salt",
              "- China: pipes made of {8} carried salt water from deep wells",
              "- warm European coasts: seawater dried by the {9} in shallow pools",
              "- Wieliczka, Poland: miners carved chapels with statues and {10}",
              "## Salt and money",
              "- West Africa: salt brought across the Sahara by {11} and exchanged for gold",
              "- Ethiopia: blocks of salt used as {12}",
              "## Salt today",
              "- most salt goes to the {13} industry",
              "- a lot is put on {14} in winter",
            ],
            answers: {
              8: { a: ["bamboo"], why: "They used long pipes made of bamboo.", quote: "They used long pipes made of bamboo to carry the water" },
              9: { a: ["sun"], why: "Seawater was left to dry in the sun.", quote: "left to dry in the sun" },
              10: { a: ["chandeliers"], why: "The chapels included statues and chandeliers.", quote: "including statues and chandeliers" },
              11: { a: ["camel"], why: "Slabs of salt were carried across the Sahara by camel.", quote: "carried across the Sahara by camel" },
              12: { a: ["currency"], why: "Blocks of salt were used as a form of currency.", quote: "blocks of salt were used as a form of currency in Ethiopia" },
              13: { a: ["chemical"], why: "The largest share is used by the chemical industry.", quote: "the largest share is used by the chemical industry" },
              14: { a: ["roads"], why: "Much of the rest is spread on roads to melt ice.", quote: "spread on roads to melt ice in winter" },
            },
          },
        },
      ],
    },
    {
      title: "Gardeners of the Sea",
      subtitle: "Scientists are trying new ways to help the world's coral reefs survive a warming ocean.",
      paragraphs: [
        { label: "A", text: "Coral reefs cover less than one per cent of the ocean floor, yet they are home to roughly a quarter of all known marine species. They protect coastlines from storms, support fishing communities and bring in billions of dollars from tourism. Despite this, reefs are in serious trouble. When the sea becomes too warm, corals push out the tiny algae that live inside them and give them both their colour and most of their food. The coral turns white, a process known as bleaching, and if the heat lasts for several weeks it may starve to death." },
        { label: "B", text: "Bleaching events used to be rare, but they are now happening more often and over larger areas. Between 2023 and 2025 the world experienced its fourth global bleaching event, affecting reefs in more than eighty countries. Scientists warn that if ocean temperatures keep rising, reefs may not have enough time to recover between one event and the next. This has led researchers to look for ways of actively helping reefs, rather than simply protecting them from local threats such as pollution and overfishing." },
        { label: "C", text: "The most widely used method is coral gardening. Divers break off small fragments of healthy coral and grow them in underwater nurseries, often hanging from frames that look like trees made of plastic pipe. Corals grow much faster in these nurseries than on the reef, and after a year or so the fragments are large enough to be fixed back onto damaged areas. Dr Maria Santos, who runs a restoration project in the Caribbean, says the method is simple enough to be carried out by local volunteers, which keeps costs low and gives communities a sense of ownership." },
        { label: "D", text: "Gardening has its critics, however. Professor Liam O'Connor, a marine ecologist, points out that the largest restoration projects have replanted a few hectares at most, while bleaching can damage thousands of square kilometres in a single summer. In his view, restoration can buy time for particular reefs but cannot replace the only real solution, which is to reduce the emissions that are warming the ocean. He also worries that successful projects may give governments an excuse to delay action on climate change." },
        { label: "E", text: "Other scientists are trying to produce corals that can survive higher temperatures. In one approach, corals from naturally hot waters, such as the Red Sea, are bred with corals from cooler reefs in the hope that their offspring will inherit heat tolerance. In another, the algae inside corals are grown in the laboratory at gradually rising temperatures until some strains can cope with heat that would kill ordinary algae. Dr Akiko Tanaka, who leads one of these laboratory programmes, describes the work as 'assisted evolution': speeding up a process that might happen naturally over many centuries." },
        { label: "F", text: "Some of the newest ideas are mechanical. Researchers in Australia have tested underwater speakers that play the sounds of a healthy reef, and found that young fish were more likely to settle on damaged reefs when the sounds were present. Others have experimented with spraying tiny droplets of seawater into the air above reefs to create bright clouds that reflect sunlight and cool the water below. These methods are still at an early stage, and their effects over large areas are unknown." },
        { label: "G", text: "Most researchers agree that no single technique will save the world's reefs. Dr Santos believes that the best results will come from combining restoration with strong local protection, so that replanted corals are not lost to pollution or damage from boats. Dr Tanaka hopes that heat-tolerant corals will eventually be used in gardening projects. Even Professor O'Connor accepts that restoration has a role, as long as it is seen as a way of keeping reefs alive until the climate is brought under control." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for paragraphs B–F from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Why corals lose their colour" },
              { key: "ii", text: "Using sound and cloud to help reefs" },
              { key: "iii", text: "A growing problem that calls for a new approach" },
              { key: "iv", text: "The high cost of tourism" },
              { key: "v", text: "A method that local people can manage" },
              { key: "vi", text: "Creating stronger corals" },
              { key: "vii", text: "A question of scale" },
              { key: "viii", text: "Laws that protect the ocean" },
            ],
            items: [
              { n: 15, text: "Paragraph B", answer: "iii", why: "Bleaching is happening more often, so researchers are looking for ways to actively help reefs.", quote: "This has led researchers to look for ways of actively helping reefs" },
              { n: 16, text: "Paragraph C", answer: "v", why: "Coral gardening is simple enough for local volunteers.", quote: "simple enough to be carried out by local volunteers" },
              { n: 17, text: "Paragraph D", answer: "vii", why: "Projects replant a few hectares while bleaching damages thousands of square kilometres.", quote: "the largest restoration projects have replanted a few hectares at most" },
              { n: 18, text: "Paragraph E", answer: "vi", why: "Scientists breed corals and grow algae that survive higher temperatures.", quote: "trying to produce corals that can survive higher temperatures" },
              { n: 19, text: "Paragraph F", answer: "ii", why: "Underwater speakers and bright clouds are tested.", quote: "underwater speakers that play the sounds of a healthy reef" },
            ],
          },
        },
        {
          instruction: "Look at the following statements and the list of people below. Match each statement with the correct person, A, B or C. You may use any letter more than once.",
          group: {
            kind: "match",
            prompt: "People",
            reuse: true,
            options: [
              { key: "A", text: "Dr Maria Santos" },
              { key: "B", text: "Professor Liam O'Connor" },
              { key: "C", text: "Dr Akiko Tanaka" },
            ],
            items: [
              { n: 20, text: "Restoration might be used as a reason to postpone climate policies.", answer: "B", why: "O'Connor worries projects may give governments an excuse to delay action.", quote: "may give governments an excuse to delay action on climate change" },
              { n: 21, text: "Scientists can make a natural process happen faster.", answer: "C", why: "Tanaka calls her work assisted evolution, speeding up a natural process.", quote: "speeding up a process that might happen naturally over many centuries" },
              { n: 22, text: "Replanted reefs also need protecting from local dangers.", answer: "A", why: "Santos wants restoration combined with strong local protection.", quote: "combining restoration with strong local protection" },
              { n: 23, text: "Involving local people makes a project cheaper.", answer: "A", why: "Santos says using local volunteers keeps costs low.", quote: "which keeps costs low and gives communities a sense of ownership" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "Corals get most of their {24} from the algae that live inside them.",
              "In coral nurseries, fragments often hang from frames made of {25}.",
              "Corals from the Red Sea are used because they come from naturally {26}.",
            ],
            answers: {
              24: { a: ["food"], why: "The algae give corals their colour and most of their food.", quote: "give them both their colour and most of their food" },
              25: { a: ["plastic pipe"], why: "The frames look like trees made of plastic pipe.", quote: "frames that look like trees made of plastic pipe" },
              26: { a: ["hot waters"], why: "Corals from naturally hot waters, such as the Red Sea.", quote: "corals from naturally hot waters, such as the Red Sea" },
            },
          },
        },
      ],
    },
    {
      title: "Homework: Help or Hindrance?",
      subtitle: "Children around the world spend hours on schoolwork at home. Is it time well spent?",
      paragraphs: [
        { label: "A", text: "Few aspects of school life cause as many arguments at home as homework. Parents complain that it takes over family evenings; teachers say it is needed to cover the curriculum; children, unsurprisingly, would rather be doing something else. The amount set varies enormously from one country to another. International surveys have found fifteen-year-olds in some East Asian systems reporting well over ten hours a week, while their peers in parts of northern Europe report fewer than four. Yet the countries at the top of international rankings include examples from both groups, which should make us cautious about simple conclusions." },
        { label: "B", text: "The research on homework is larger than most people imagine, and its central finding is, I believe, clear: the effect depends heavily on age. For students in the last years of secondary school, those who do a reasonable amount of homework tend to achieve higher results, although the benefit levels off and even falls once the total passes about two hours a night. For younger children the picture is very different. Most studies of primary school pupils find little or no link between time spent on homework and achievement." },
        { label: "C", text: "There are several possible reasons for this difference. Young children are less able to concentrate without an adult present, and they have not yet learned how to plan their time or check their own work. Older students, by contrast, can use homework to practise skills they have already been taught and to prepare for examinations. It is also worth remembering that a correlation is not a cause. Students who are already doing well may simply be more willing to complete the work they are given, which would make homework look more effective than it really is." },
        { label: "D", text: "Homework also raises questions of fairness. A child with a quiet room, a computer and a parent who can explain fractions has a large advantage over one who shares a crowded flat and looks after younger brothers and sisters after school. When marks for homework count towards a final grade, these differences at home can become differences on a school report. Some schools have responded by opening their libraries after lessons so that any student can work in a calm place with help available. This seems to me a far more sensible solution than abolishing homework altogether." },
        { label: "E", text: "What matters most, the research suggests, is not the quantity of homework but its quality. Tasks that ask students to retrieve what they have learned, for example by answering short questions from memory, appear to strengthen long-term learning far more than copying notes or colouring in posters. Reading for pleasure is another exception to the general rule for young children: a habit of reading at home is one of the strongest predictors of later success at school. Long projects that depend on parents' help, on the other hand, often teach parents more than they teach children." },
        { label: "F", text: "Teachers, too, have reasons to rethink what they set. Marking large amounts of homework takes up time that could be spent planning better lessons, and feedback that arrives a week later is of limited value. Short tasks that can be checked quickly at the start of the next lesson give both teacher and student useful information about what has been understood. In my experience, a few minutes of focused practice, set with a clear purpose, does more good than an hour of work set because the timetable says it must be." },
        { label: "G", text: "The debate over homework is unlikely to end soon, but it should be moved onto firmer ground. Rather than asking whether homework is good or bad, schools should ask what each task is for, how long it should take and whether every student has the conditions to complete it. Answered honestly, these questions would probably lead to less homework for young children and better homework for everyone." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "What does the writer suggest about international rankings in paragraph A?", options: ["They prove that more homework leads to better results.", "They do not show a clear link between homework and success.", "They are mostly won by countries in northern Europe.", "They measure the wrong kinds of skills."], answer: "B", why: "Top countries include both high-homework and low-homework systems, so we should be cautious.", quote: "the countries at the top of international rankings include examples from both groups" },
              { n: 28, text: "According to paragraph B, what happens when older students do more than about two hours a night?", options: ["Their results keep improving steadily.", "They stop doing their homework.", "The benefit stops growing and may decline.", "They do better than students in primary school."], answer: "C", why: "The benefit levels off and even falls after about two hours.", quote: "the benefit levels off and even falls once the total passes about two hours a night" },
              { n: 29, text: "Why does the writer mention that 'a correlation is not a cause'?", options: ["to show that good students may make homework seem more useful than it is", "to criticise teachers who set too much homework", "to explain why young children cannot concentrate", "to argue that examinations should be abolished"], answer: "A", why: "Students who already do well may complete more work, making homework look more effective.", quote: "which would make homework look more effective than it really is" },
              { n: 30, text: "Which type of task does the writer say helps long-term learning most?", options: ["copying notes", "making posters", "answering short questions from memory", "long projects done with parents"], answer: "C", why: "Retrieval tasks, such as answering short questions from memory, strengthen long-term learning.", quote: "answering short questions from memory" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "The main research finding about homework is uncertain.", answer: "NO", why: "The writer believes the central finding is clear.", quote: "its central finding is, I believe, clear" },
              { n: 32, text: "Opening school libraries after lessons is better than getting rid of homework.", answer: "YES", why: "The writer calls this far more sensible than abolishing homework.", quote: "This seems to me a far more sensible solution than abolishing homework altogether." },
              { n: 33, text: "Parents should be paid to help their children with homework.", answer: "NOT GIVEN", why: "Parents' help is discussed, but there is no view on paying parents." },
              { n: 34, text: "A short task with a clear purpose is more useful than a long task set out of habit.", answer: "YES", why: "A few focused minutes do more good than an hour set because the timetable says so.", quote: "does more good than an hour of work set because the timetable says it must be" },
              { n: 35, text: "Young children should be given more homework than they are now.", answer: "NO", why: "The writer expects honest answers to lead to less homework for young children.", quote: "less homework for young children" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            title: "Homework and fairness",
            lines: [
              "Some students have a quiet room, a computer and a parent who can help, while others live in a crowded {36} and care for younger family members. When homework marks count towards a final {37}, home differences affect school results. For young children, reading for {38} is an important exception, since it strongly predicts later success. Teachers also lose time on {39}, and feedback that comes a week later is of {40}.",
            ],
            answers: {
              36: { a: ["flat"], why: "One child shares a crowded flat and looks after younger brothers and sisters.", quote: "shares a crowded flat" },
              37: { a: ["grade"], why: "Marks for homework count towards a final grade.", quote: "count towards a final grade" },
              38: { a: ["pleasure"], why: "Reading for pleasure is an exception for young children.", quote: "Reading for pleasure is another exception" },
              39: { a: ["marking"], why: "Marking large amounts of homework takes up teachers' time.", quote: "Marking large amounts of homework takes up time" },
              40: { a: ["limited value"], why: "Feedback a week later is of limited value.", quote: "is of limited value" },
            },
          },
        },
      ],
    },
  ],
};
