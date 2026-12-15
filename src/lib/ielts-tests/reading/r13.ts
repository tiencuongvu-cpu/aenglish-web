import type { ReadingTest } from "../types";

/** Academic Reading Test 13. Original passages written for A* English. */
export const R13: ReadingTest = {
  id: "reading-13",
  skill: "reading",
  title: "Academic Reading Test 13",
  topics: ["How the bicycle took shape", "How honeybees find their way", "Learning a language later in life"],
  level: "Band 6–7",
  passages: [
    {
      title: "Two Wheels and a Long Road",
      subtitle: "The bicycle looks like a simple machine, but it took almost a century of experiments to arrive at its modern form.",
      paragraphs: [
        { text: "The earliest ancestor of the bicycle had no pedals at all. In 1817 a German official named Karl Drais built a wooden machine with two wheels, a seat and a simple steering bar, which the rider pushed along by running with his feet on the ground. Drais called it a 'running machine'. Some historians believe he was looking for a replacement for the horse after a volcanic eruption in Indonesia in 1815 caused crop failures across Europe, making oats so expensive that many people could no longer afford to feed their animals. Whatever the reason, the machine became fashionable among wealthy young men for a short time, but it was heavy, and several cities banned it from pavements after riders collided with pedestrians." },
        { text: "For the next forty years, inventors in several countries tried to find a way of driving the wheels without touching the ground. The breakthrough came in France in the 1860s, when pedals were fixed directly to the front wheel. The new machines, known in Britain as 'boneshakers', had iron tyres on wooden wheels, and riding them on cobbled streets was an uncomfortable experience. Even so, they sold in large numbers, and indoor riding schools opened in Paris, London and New York so that customers could learn without being laughed at in public." },
        { text: "Because the pedals were attached to the front wheel, each turn of the pedals moved the machine forward by exactly the distance around that wheel. Makers therefore began to build front wheels of increasing size in order to travel faster, and by the 1870s some measured as much as one and a half metres across. These 'high-wheelers', later called penny-farthings because the large and small wheels resembled two coins of different sizes, were fast and surprisingly efficient. However, the rider sat so high that a small stone could throw him over the handlebars, and serious injuries were common. In practice, the machine was ridden almost entirely by athletic young men." },
        { text: "The solution to this danger was the chain. In 1885 the British manufacturer John Kemp Starley produced the Rover, which had two wheels of similar size and a chain that connected the pedals to the rear wheel. Gears allowed the wheels to turn faster than the pedals, so there was no longer any need for a giant front wheel. Advertisements described it as the 'safety bicycle', and the name stuck. Three years later, a Scottish vet named John Boyd Dunlop developed an air-filled rubber tyre to make his son's tricycle more comfortable, and when the tyre was added to the safety bicycle, the basic design that we still ride today was complete." },
        { text: "The effect on society was considerable. A bicycle cost far less than a horse and did not need to be fed, so for the first time ordinary working people could travel several kilometres to find work or visit friends. The bicycle also played a part in the changing position of women. Many women took up cycling in the 1890s, and because long skirts caught in the chain, some began to wear shorter skirts or loose trousers, a change that caused angry debate in the newspapers. The American campaigner Susan B. Anthony remarked that the bicycle had done more to free women than anything else in the world." },
        { text: "Interest faded in the twentieth century as cars became affordable, and in many Western countries the bicycle came to be seen as a children's toy. In recent decades, however, concerns about traffic, pollution and health have brought it back into city planning. Some cities now build separate cycle lanes and offer bicycles for hire at street stations, and electric bicycles, which help the rider with a small motor, have made cycling possible for people who live on hills or travel long distances." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Drais's machine was moved forward by the rider's feet touching the ground.", answer: "TRUE", why: "The rider pushed it along by running with his feet on the ground.", quote: "the rider pushed along by running with his feet on the ground" },
              { n: 2, text: "Drais made a large profit from selling his running machine.", answer: "NOT GIVEN", why: "The passage says the machine was briefly fashionable but says nothing about Drais's income." },
              { n: 3, text: "Some cities made rules against riding the running machine on pavements.", answer: "TRUE", why: "Several cities banned it from pavements after collisions with pedestrians.", quote: "several cities banned it from pavements" },
              { n: 4, text: "The first pedals were fixed to the back wheel.", answer: "FALSE", why: "In the 1860s pedals were fixed directly to the front wheel.", quote: "pedals were fixed directly to the front wheel" },
              { n: 5, text: "Boneshakers were not popular because they were uncomfortable.", answer: "FALSE", why: "Although uncomfortable, they sold in large numbers.", quote: "they sold in large numbers" },
              { n: 6, text: "Penny-farthings were mainly used by fit young men.", answer: "TRUE", why: "The machine was ridden almost entirely by athletic young men.", quote: "ridden almost entirely by athletic young men" },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "The development of the bicycle",
            lines: [
              "## The safety bicycle",
              "- Starley's Rover used a {7} to drive the rear wheel.",
              "- {8} meant the wheels could turn faster than the pedals.",
              "- Dunlop's tyre was first made for his son's {9}.",
              "## Effects on society",
              "- Cheaper than a {10}, so working people could travel further.",
              "- Some women wore shorter skirts or {11} trousers.",
              "## Recent years",
              "- Cities now provide cycle lanes and bicycles for {12}.",
              "- Electric bicycles have a small {13} to help the rider.",
            ],
            answers: {
              7: { a: ["chain"], why: "A chain connected the pedals to the rear wheel.", quote: "a chain that connected the pedals to the rear wheel" },
              8: { a: ["gears"], why: "Gears allowed the wheels to turn faster than the pedals.", quote: "Gears allowed the wheels to turn faster than the pedals" },
              9: { a: ["tricycle"], why: "Dunlop developed the tyre to make his son's tricycle more comfortable.", quote: "to make his son's tricycle more comfortable" },
              10: { a: ["horse"], why: "A bicycle cost far less than a horse.", quote: "A bicycle cost far less than a horse" },
              11: { a: ["loose"], why: "Some women began to wear shorter skirts or loose trousers.", quote: "shorter skirts or loose trousers" },
              12: { a: ["hire"], why: "Cities offer bicycles for hire at street stations.", quote: "offer bicycles for hire at street stations" },
              13: { a: ["motor"], why: "Electric bicycles help the rider with a small motor.", quote: "help the rider with a small motor" },
            },
          },
        },
      ],
    },
    {
      title: "The Bee's Map",
      subtitle: "A honeybee may fly several kilometres from its hive and still return directly home. Scientists have spent a century trying to work out how.",
      paragraphs: [
        { label: "A", text: "A worker honeybee searching for food may travel three or four kilometres from its hive, flying in loops and zigzags as it moves from flower to flower. When it has finished, however, it does not retrace this winding route. Instead it flies home in a straight line, and it can later lead other bees back to the same flowers. For an insect with a brain smaller than a grain of rice, this is a remarkable achievement, and it has made the honeybee one of the most studied animals in the science of navigation." },
        { label: "B", text: "The first clue came from the Austrian scientist Karl von Frisch, who noticed in the 1940s that bees returning from a good source of food performed a curious movement on the vertical surface of the honeycomb. In this 'waggle dance', the bee runs forward in a straight line while shaking its body from side to side, then circles back and repeats the run. Von Frisch showed that the angle of the straight run, measured from the vertical, matched the angle between the food and the sun, while the length of the waggle indicated the distance. Other bees that followed the dancer were able to fly directly to the food. Von Frisch shared a Nobel Prize for this work in 1973." },
        { label: "C", text: "Using the sun as a compass creates an obvious problem: the sun moves across the sky during the day. Experiments in which bees were trained to visit a feeding table and then kept inside the hive for several hours showed that they adjusted for this movement. When released, they flew in the correct direction even though the sun had changed position, which means that bees must carry some form of internal clock. On cloudy days they can still find their way, because their eyes detect patterns of polarised light in the sky that reveal where the sun is even when it is hidden." },
        { label: "D", text: "Bees also keep track of how far they have travelled. For many years researchers assumed that they measured the energy they used, but a series of clever experiments in the 1990s suggested otherwise. Bees were trained to fly through narrow tunnels lined with patterns of black and white stripes. When the stripes were close together, the bees danced as if they had flown much further than they really had. The researchers concluded that bees judge distance by the amount of visual movement that passes across their eyes, rather like counting the trees going past the window of a train." },
        { label: "E", text: "Whether bees have anything that could be called a map has been a matter of long and sometimes bitter disagreement. Some scientists argued that bees simply add up the directions and distances of each part of their journey, a method known as path integration, and that they do not need any picture of the landscape. Others believed that bees recognise landmarks such as trees, rivers and buildings and remember how they are arranged. A study published in 2005 used tiny radar transmitters attached to bees' backs to follow their flights. Bees that were captured and released at an unfamiliar spot first flew in the direction they had originally intended, then searched in loops until they found familiar landmarks, and then flew straight home. To many researchers this suggested a kind of mental map, although the debate is not completely settled." },
        { label: "F", text: "Understanding how bees navigate has practical importance. Some pesticides, even at levels that do not kill bees, appear to affect their ability to find their way home, and bees that become lost cannot contribute to the colony. Researchers have used radar tracking to show that bees exposed to certain chemicals take longer to return and are more likely to disappear altogether. Such findings have influenced decisions in several countries to limit the use of these products on crops that flower." },
        { label: "G", text: "Engineers are also interested. Small flying robots, or drones, usually depend on satellite positioning, which can fail inside buildings or in narrow streets. Because the bee manages with very little brain power, its methods offer a model for simple, light navigation systems. Some research teams have already built miniature flying machines that estimate their speed from the movement of the scene beneath them, in much the same way that bees appear to do." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Learning from insects to guide machines" },
              { key: "ii", text: "How bees allow for a changing sky" },
              { key: "iii", text: "A movement that passes on directions" },
              { key: "iv", text: "Why bees prefer certain flowers" },
              { key: "v", text: "A direct journey home after a winding one" },
              { key: "vi", text: "Measuring distance by what the eyes see" },
              { key: "vii", text: "Farming chemicals and lost bees" },
              { key: "viii", text: "Tracking bees to test competing ideas" },
              { key: "ix", text: "The size of a colony and its success" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "v", why: "The bee flies in loops when searching but returns in a straight line.", quote: "Instead it flies home in a straight line" },
              { n: 15, text: "Paragraph B", answer: "iii", why: "The waggle dance tells other bees the direction and distance of food.", quote: "Other bees that followed the dancer were able to fly directly to the food" },
              { n: 16, text: "Paragraph C", answer: "ii", why: "Bees adjust for the sun's movement and use polarised light on cloudy days.", quote: "they adjusted for this movement" },
              { n: 17, text: "Paragraph D", answer: "vi", why: "Bees judge distance by the visual movement passing across their eyes.", quote: "bees judge distance by the amount of visual movement that passes across their eyes" },
              { n: 18, text: "Paragraph E", answer: "viii", why: "Radar transmitters were used to test path integration against the idea of a mental map.", quote: "used tiny radar transmitters attached to bees' backs to follow their flights" },
              { n: 19, text: "Paragraph F", answer: "vii", why: "Some pesticides affect bees' ability to find their way home.", quote: "appear to affect their ability to find their way home" },
              { n: 20, text: "Paragraph G", answer: "i", why: "Engineers use the bee's methods as a model for drone navigation.", quote: "its methods offer a model for simple, light navigation systems" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS",
            lines: [
              "_ In the waggle dance, the {21} shows how far away the food is.",
              "_ Bees kept inside the hive still flew the right way, so they must have an {22}.",
              "_ When the sun is hidden, bees use {23} to locate it.",
              "_ In the 1990s experiments, bees flew through tunnels marked with {24}.",
              "_ Adding up the direction and distance of each stage of a flight is called {25}.",
              "_ Drones often rely on {26}, which may not work indoors.",
            ],
            answers: {
              21: { a: ["length"], why: "The length of the waggle indicated the distance.", quote: "the length of the waggle indicated the distance" },
              22: { a: ["internal clock"], why: "Bees must carry some form of internal clock.", quote: "bees must carry some form of internal clock" },
              23: { a: ["polarised light"], why: "Their eyes detect patterns of polarised light that reveal where the sun is.", quote: "patterns of polarised light in the sky that reveal where the sun is" },
              24: { a: ["stripes"], why: "The tunnels were lined with patterns of black and white stripes.", quote: "lined with patterns of black and white stripes" },
              25: { a: ["path integration"], why: "Adding up directions and distances is a method known as path integration.", quote: "a method known as path integration" },
              26: { a: ["satellite positioning"], why: "Drones usually depend on satellite positioning, which can fail inside buildings.", quote: "usually depend on satellite positioning, which can fail inside buildings" },
            },
          },
        },
      ],
    },
    {
      title: "Never Too Late?",
      subtitle: "It is widely believed that adults cannot learn a new language as well as children. A linguist argues that the picture is more complicated.",
      paragraphs: [
        { text: "Almost everyone has heard that children learn languages effortlessly while adults struggle, and that anyone who starts after the teenage years will never sound like a native speaker. This belief is so widespread that many adults give up before they begin. In my experience of teaching and researching language learning for more than twenty years, I have come to think that it contains some truth but also a great deal of misunderstanding, and that the misunderstanding does real harm." },
        { text: "Let me begin with what the research does support. Large studies of immigrants have found that people who arrive in a new country as young children usually end up with an accent that cannot be distinguished from that of local speakers, while those who arrive as adults usually keep some trace of their first language. A well-known study of nearly 670,000 English learners, published in 2018, concluded that the ability to master grammar to a native-like level declines sharply after about the age of seventeen or eighteen. I accept these findings. If your goal is to be mistaken for a native speaker, starting young clearly helps." },
        { text: "But that is a very narrow goal, and it is not the one most learners have. Most adults want to hold conversations, read the news, do their jobs or make friends in another language. For these purposes, the evidence suggests that adults are often faster learners than children, at least at the beginning. Adults already understand how language works in general, they can use dictionaries and grammar explanations, and they are able to study in an organised way. In classroom studies that compare children and adults over the same number of hours, adults typically make quicker progress in the first year. Children catch up later mainly because they spend so much more time surrounded by the language." },
        { text: "This last point is, I believe, the real key. A young child who moves to a new country spends most of each day hearing and using the language at school and with friends, and nobody expects them to be perfect. An adult in the same situation often works in their first language, socialises with people from their own country, and feels embarrassed to make mistakes. When we compare the two, we are not comparing brains so much as lives. I am not suggesting that age makes no difference; the brain does become less flexible over time. My point is that we tend to give age the credit for differences that are largely explained by opportunity." },
        { text: "There are also benefits of language learning for older people that have nothing to do with fluency. Several studies have reported that people who speak two or more languages show signs of dementia several years later, on average, than those who speak only one. These studies cannot prove that language learning prevents memory loss, since bilingual people may differ in other ways, such as education or income. Still, the results are encouraging, and learning a language is in any case a sociable and enjoyable activity that keeps the mind busy." },
        { text: "What, then, should adult learners do? First, they should choose a realistic goal: clear communication, not a perfect accent. Second, they should seek out as much contact with the language as possible, through conversation groups, films, podcasts or online exchanges, because the quantity of practice matters more than the age at which it begins. Third, they should accept mistakes as a normal part of learning. Teachers, for their part, should stop telling adults that it is too late. Nothing discourages a learner more quickly, and for most of what people actually want to do with a language, it simply is not true." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              {
                n: 27,
                text: "What does the writer say about the common belief in the first paragraph?",
                options: ["It is completely false.", "It has been proved by recent research.", "It is partly true but often misunderstood.", "It mainly affects teenage learners."],
                answer: "C",
                why: "The writer thinks it contains some truth but also a great deal of misunderstanding.",
                quote: "it contains some truth but also a great deal of misunderstanding",
              },
              {
                n: 28,
                text: "According to the 2018 study, what becomes much harder after about seventeen?",
                options: ["learning new vocabulary", "learning grammar to a native-like level", "understanding spoken language", "losing an accent from the first language"],
                answer: "B",
                why: "The study concluded that mastering grammar to a native-like level declines sharply after about seventeen or eighteen.",
                quote: "the ability to master grammar to a native-like level declines sharply after about the age of seventeen or eighteen",
              },
              {
                n: 29,
                text: "Why, according to the writer, do children eventually catch up with adults?",
                options: ["Their brains are more flexible.", "They use dictionaries more effectively.", "They spend far more time exposed to the language.", "Their teachers are better trained."],
                answer: "C",
                why: "Children catch up mainly because they spend so much more time surrounded by the language.",
                quote: "Children catch up later mainly because they spend so much more time surrounded by the language",
              },
              {
                n: 30,
                text: "What does the writer say about studies of bilingual people and dementia?",
                options: ["They prove that learning a language prevents memory loss.", "They show no difference between bilingual and monolingual people.", "Their results are hopeful but do not show a clear cause.", "They were carried out only with highly educated people."],
                answer: "C",
                why: "The studies cannot prove that language learning prevents memory loss, but the results are encouraging.",
                quote: "These studies cannot prove that language learning prevents memory loss",
              },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "The popular belief about age stops some adults from trying to learn a language.", answer: "YES", why: "The belief is so widespread that many adults give up before they begin.", quote: "many adults give up before they begin" },
              { n: 32, text: "Starting young is helpful for people who want to sound like a native speaker.", answer: "YES", why: "The writer accepts that starting young clearly helps if that is the goal.", quote: "If your goal is to be mistaken for a native speaker, starting young clearly helps" },
              { n: 33, text: "Age has no effect at all on a person's ability to learn a language.", answer: "NO", why: "The writer says they are not suggesting that age makes no difference.", quote: "I am not suggesting that age makes no difference" },
              { n: 34, text: "Online language courses are more effective than classroom lessons.", answer: "NOT GIVEN", why: "Online exchanges are mentioned as one source of contact, but the writer does not compare them with classroom lessons." },
              { n: 35, text: "Teachers should warn adult learners that they may be starting too late.", answer: "NO", why: "The writer says teachers should stop telling adults that it is too late.", quote: "Teachers, for their part, should stop telling adults that it is too late" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Advice for adult learners",
            lines: [
              "The writer believes that differences between child and adult learners are mostly due to {36} rather than age. Adults often feel {37} about making errors and may socialise mainly with people who share their first language.",
              "Adult learners should aim for clear {38} instead of a perfect accent. They should find as much contact with the language as they can, since the {39} of practice is more important than starting age. Finally, they should treat {40} as a normal part of learning.",
            ],
            answers: {
              36: { a: ["opportunity"], why: "We give age the credit for differences that are largely explained by opportunity.", quote: "differences that are largely explained by opportunity" },
              37: { a: ["embarrassed"], why: "An adult often feels embarrassed to make mistakes.", quote: "feels embarrassed to make mistakes" },
              38: { a: ["communication"], why: "Learners should choose clear communication, not a perfect accent.", quote: "clear communication, not a perfect accent" },
              39: { a: ["quantity"], why: "The quantity of practice matters more than the age at which it begins.", quote: "the quantity of practice matters more than the age at which it begins" },
              40: { a: ["mistakes"], why: "Learners should accept mistakes as a normal part of learning.", quote: "accept mistakes as a normal part of learning" },
            },
          },
        },
      ],
    },
  ],
};
