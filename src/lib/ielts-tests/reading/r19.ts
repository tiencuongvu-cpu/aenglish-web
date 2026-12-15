import type { ReadingTest } from "../types";

/** Academic Reading Test 19. Original passages written for A* English. */
export const R19: ReadingTest = {
  id: "reading-19",
  skill: "reading",
  title: "Academic Reading Test 19",
  topics: ["Finding longitude at sea", "Foxes in the city", "Should everyone receive a basic income?"],
  level: "Band 7–8+",
  passages: [
    {
      title: "The Problem of Longitude",
      subtitle: "For centuries, sailors could tell how far north or south they were, but not how far east or west.",
      paragraphs: [
        { text: "Any position on Earth can be described by two numbers: latitude, which measures distance north or south of the equator, and longitude, which measures distance east or west. Sailors had been able to find their latitude since ancient times, by measuring the height of the sun at midday or of certain stars at night. Longitude was far more difficult. Because the Earth rotates, the sky looks the same at a given latitude whatever one's longitude, so the stars alone could not solve the problem." },
        { text: "The consequences of this ignorance were serious. Ships often sailed along a known line of latitude until they reached land, a slow method that made them easy targets for pirates. Errors could also be fatal. In 1707, four British warships ran onto rocks off the Isles of Scilly, south-west of England, because their navigators believed they were further east than they actually were. Around 1,400 sailors are thought to have died. The disaster increased pressure on governments to find a reliable method." },
        { text: "In 1714, the British Parliament passed the Longitude Act, offering a prize of up to £20,000, a fortune at the time, for a method that could determine longitude to within half a degree. A committee, later known as the Board of Longitude, was set up to judge proposals. Many of its members were astronomers, and most of them expected the answer to come from the sky, through careful observation of the movements of the moon against the background of the stars." },
        { text: "There was, however, another possible approach. Since the Earth turns through 15 degrees of longitude every hour, the difference between local time on a ship and the time at a fixed reference point, such as the port of departure, reveals how far east or west the ship has travelled. Local time could be found from the sun. The difficulty lay in carrying the reference time on board: the pendulum clocks of the period were thrown off by the motion of the ship and by changes in temperature and humidity." },
        { text: "John Harrison, a carpenter from the north of England with no formal training, spent more than forty years working on this problem. His first three sea clocks were large and heavy, and each took him years to build. His fourth timekeeper, completed in 1759, was very different: it was about the size of a large pocket watch. On a voyage to Jamaica in 1761–62, it lost only about five seconds over more than two months at sea, an accuracy well within the requirements of the Act." },
        { text: "Despite this, the Board was reluctant to give Harrison the full prize. Some members suspected that his success had been partly a matter of luck, and they demanded further trials and full details of how the watch was made, so that others could copy it. Harrison, by then in his seventies, appealed directly to King George III, and in 1773 Parliament awarded him a further sum of money, although he never officially received the prize itself. Within a few decades, marine timekeepers based on his principles had become standard equipment on ocean-going ships, while the astronomical method continued to be used as a check." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Ancient sailors were unable to calculate their latitude.", answer: "FALSE", why: "Sailors had been able to find their latitude since ancient times.", quote: "Sailors had been able to find their latitude since ancient times" },
              { n: 2, text: "Following a line of latitude made ships more vulnerable to attack.", answer: "TRUE", why: "The method made them easy targets for pirates.", quote: "made them easy targets for pirates" },
              { n: 3, text: "The navigators in 1707 thought their ships were further west than they were.", answer: "FALSE", why: "They believed they were further east than they actually were.", quote: "believed they were further east than they actually were" },
              { n: 4, text: "Most members of the Board of Longitude expected an astronomical solution.", answer: "TRUE", why: "Most of them expected the answer to come from the sky.", quote: "most of them expected the answer to come from the sky" },
              { n: 5, text: "Other countries also offered prizes for solving the longitude problem.", answer: "NOT GIVEN", why: "Only the British prize is mentioned." },
              { n: 6, text: "Harrison had been trained as a clockmaker.", answer: "FALSE", why: "He was a carpenter with no formal training.", quote: "a carpenter from the north of England with no formal training" },
              { n: 7, text: "Harrison's fourth timekeeper was smaller than his earlier ones.", answer: "TRUE", why: "His first three were large and heavy; the fourth was about the size of a large pocket watch.", quote: "it was about the size of a large pocket watch" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Using time to find longitude",
            lines: [
              "_ The Earth turns through {8} degrees of longitude each hour.",
              "_ Comparing local time with the time at a fixed point, such as the {9} of departure, shows how far a ship has travelled east or west.",
              "_ Pendulum clocks were affected by the ship's movement and by changes in temperature and {10}.",
              "_ On the voyage to {11}, Harrison's watch lost only about five seconds.",
              "_ The Board wanted more trials because some members thought his result was partly due to {12}.",
              "_ In {13}, Parliament gave Harrison an additional payment.",
            ],
            answers: {
              8: { a: ["15", "fifteen"], why: "The Earth turns through 15 degrees of longitude every hour.", quote: "the Earth turns through 15 degrees of longitude every hour" },
              9: { a: ["port"], why: "A fixed reference point such as the port of departure.", quote: "such as the port of departure" },
              10: { a: ["humidity"], why: "Clocks were thrown off by changes in temperature and humidity.", quote: "changes in temperature and humidity" },
              11: { a: ["Jamaica"], why: "On a voyage to Jamaica it lost only about five seconds.", quote: "On a voyage to Jamaica" },
              12: { a: ["luck"], why: "Some members suspected his success was partly a matter of luck.", quote: "partly a matter of luck" },
              13: { a: ["1773"], why: "In 1773 Parliament awarded him a further sum.", quote: "in 1773 Parliament awarded him a further sum of money" },
            },
          },
        },
      ],
    },
    {
      title: "The Urban Fox",
      subtitle: "Red foxes have made themselves at home in many of the world's cities. Their success raises questions about how wild animals adapt to human environments.",
      paragraphs: [
        { label: "A", text: "The red fox has the widest natural range of any wild land carnivore, found across Europe, Asia, North America and North Africa, and introduced by humans to Australia. Part of the reason for this success is its flexibility: it will eat almost anything, from insects and earthworms to small mammals, birds and fruit, and it can live in habitats as different as Arctic tundra and desert. It is perhaps not surprising, then, that it has also adapted to life in towns and cities." },
        { label: "B", text: "In Britain, foxes began to colonise cities in the 1930s, when large areas of low-density suburban housing were built around London and other cities. These suburbs, with their large gardens, quiet railway lines and patches of unused land, provided ideal conditions. Today foxes are found in almost every British city, and in parts of London the density can reach around 18 adults per square kilometre, many times higher than in most rural areas." },
        { label: "C", text: "Studies of urban foxes have revealed a number of differences from their rural relatives. City foxes tend to have smaller territories, because food is more concentrated. Many rely partly on food provided by people, whether deliberately, through feeding, or accidentally, through rubbish bins and food left out for pets. Research using cameras and tracking collars has shown that urban foxes are mostly active at night and are skilled at avoiding contact with people, often moving along walls, fences and railway lines." },
        { label: "D", text: "There is also evidence that city life may be changing foxes physically. A study comparing skulls of urban and rural foxes from London found that city foxes had shorter, wider snouts and smaller brain cases. One interpretation is that the easier availability of food reduces the need for powerful jaws used in hunting. The researchers noted that similar changes have been observed in animals in the early stages of domestication, although they stressed that urban foxes are certainly not becoming pets." },
        { label: "E", text: "Public attitudes to urban foxes are mixed. Surveys in Britain have found that a majority of people like having foxes nearby and enjoy seeing them, but a significant minority regard them as pests. Common complaints include noise during the breeding season, damage to gardens and the mess caused when bins are torn open. Concerns about foxes attacking pets or children receive a great deal of media attention, although serious incidents are extremely rare." },
        { label: "F", text: "Attempts to reduce fox numbers in cities have generally been unsuccessful. When foxes are removed from an area, others quickly move in to occupy the empty territory, often within weeks. For this reason, wildlife experts usually recommend non-lethal methods, such as securing bins, blocking access under sheds and avoiding leaving food outside. These approaches address the reasons foxes are attracted to particular places, rather than the animals themselves." },
        { label: "G", text: "The story of the urban fox is part of a much wider trend. As cities expand, many species are being forced either to adapt or to disappear. Some, like foxes, crows and certain gulls, have proved remarkably capable of exploiting human environments. Ecologists argue that understanding how these animals succeed may help in designing cities that support a wider range of wildlife, and that encounters with such animals may be one of the few regular contacts many city dwellers have with nature." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Which paragraph contains the following information? You may use any letter more than once.",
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
              { key: "G", text: "Paragraph G" },
            ],
            items: [
              { n: 14, text: "a comparison with animals that are becoming tame", answer: "D", why: "Similar changes have been seen in the early stages of domestication.", quote: "in the early stages of domestication" },
              { n: 15, text: "the type of housing that first attracted foxes to cities", answer: "B", why: "Low-density suburban housing with large gardens.", quote: "large areas of low-density suburban housing were built" },
              { n: 16, text: "a reason why killing foxes does not reduce their numbers", answer: "F", why: "Other foxes quickly move into empty territory.", quote: "others quickly move in to occupy the empty territory" },
              { n: 17, text: "the range of places where foxes can survive", answer: "A", why: "Foxes live in habitats from Arctic tundra to desert.", quote: "as different as Arctic tundra and desert" },
              { n: 18, text: "a claim that wild animals offer city people a link to nature", answer: "G", why: "Encounters may be one of the few regular contacts with nature.", quote: "one of the few regular contacts many city dwellers have with nature" },
              { n: 19, text: "the technology used to study fox behaviour", answer: "C", why: "Research used cameras and tracking collars.", quote: "Research using cameras and tracking collars" },
              { n: 20, text: "a fear that is reported more often than it occurs", answer: "E", why: "Concerns about attacks receive media attention, but incidents are extremely rare.", quote: "serious incidents are extremely rare" },
            ],
          },
        },
        {
          instruction: "Choose TWO letters, A–E.",
          group: {
            kind: "multi",
            ns: [21, 22],
            text: "Which TWO differences between urban and rural foxes are mentioned in the passage?",
            options: ["Urban foxes live in smaller territories.", "Urban foxes have larger litters.", "Urban foxes are more active during the day.", "Urban foxes have shorter snouts.", "Urban foxes live longer."],
            answer: ["A", "D"],
            why: "City foxes have smaller territories and shorter, wider snouts. They are mostly active at night; litter size and lifespan are not mentioned.",
            quote: "City foxes tend to have smaller territories",
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ British foxes started moving into cities in the {23}.",
              "_ In parts of London there may be about {24} adult foxes per square kilometre.",
              "_ The researchers suggest that urban foxes need less powerful {25} because food is easy to find.",
              "_ Experts advise people to secure their bins and block access under {26}.",
            ],
            answers: {
              23: { a: ["1930s"], why: "Foxes began to colonise cities in the 1930s.", quote: "in the 1930s" },
              24: { a: ["18", "eighteen"], why: "The density can reach around 18 adults per square kilometre.", quote: "around 18 adults per square kilometre" },
              25: { a: ["jaws"], why: "Easier food reduces the need for powerful jaws.", quote: "reduces the need for powerful jaws" },
              26: { a: ["sheds"], why: "Experts recommend blocking access under sheds.", quote: "blocking access under sheds" },
            },
          },
        },
      ],
    },
    {
      title: "Money for Nothing?",
      subtitle: "The idea of paying every citizen a regular income, with no conditions, has moved from the margins to mainstream debate. An economist considers the case.",
      paragraphs: [
        { text: "A universal basic income, or UBI, is a regular cash payment made by the state to every adult, regardless of whether they work or how much they earn. The idea is not new: versions of it were proposed by the English writer Thomas Paine in the eighteenth century, and in the 1960s and 1970s it attracted support from economists on both the left and the right. What has changed in recent years is the scale of interest, driven partly by fears that automation will eliminate large numbers of jobs, and partly by frustration with existing welfare systems." },
        { text: "Supporters of UBI make several arguments. First, it would be simpler than current systems, which often involve complicated rules about who qualifies for which benefit. Second, because the payment does not stop when people find work, it would remove what economists call the 'welfare trap', in which taking a job can leave someone barely better off once lost benefits are taken into account. Third, they argue that a guaranteed income would give people the security to retrain, start businesses or care for family members, activities that are valuable but often unpaid." },
        { text: "Critics raise equally serious objections. The most obvious is cost. A payment large enough to live on, given to every adult, would require very large increases in taxation. Some critics also fear that an unconditional income would discourage people from working. I find the first objection far more persuasive than the second. The evidence from trials, while limited, suggests that the effect on employment is small. In a two-year experiment in Finland between 2017 and 2018, in which 2,000 unemployed people received a monthly payment, participants were no less likely to find work than a comparison group, and they reported lower levels of stress." },
        { text: "We should, however, be cautious about drawing broad conclusions from such trials. Most have been short, and participants know the payments will end, so they are unlikely to change their behaviour as they might under a permanent scheme. Trials also usually involve small groups, which means they cannot show what would happen to prices, wages or tax revenues if an entire country adopted UBI. These are precisely the questions that matter most for policy." },
        { text: "The question of cost deserves closer attention. Advocates often point out that a UBI would replace some existing benefits and reduce administrative spending, and that much of the money paid to better-off people would be recovered through taxes. This is true, but it does not make the problem disappear. If the payment is set at a level that genuinely allows people to live without other income, the net cost remains very high. If it is set at a lower level, it becomes affordable but cannot replace benefits for groups with greater needs, such as disabled people, without leaving them worse off." },
        { text: "For these reasons, I am not convinced that a full UBI is the right goal for most countries at present. But I believe the debate has been valuable. It has drawn attention to real weaknesses in existing systems, particularly the complexity and the welfare trap, and some of the ideas behind UBI could be adopted without the full cost. Making benefits easier to claim, and allowing people to keep more of their benefits as their earnings rise, would capture many of the advantages that supporters describe, at a fraction of the price." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "According to the first paragraph, what is new about UBI?", options: ["the basic idea", "the amount of attention it receives", "support from economists", "its link with welfare systems"], answer: "B", why: "What has changed is the scale of interest.", quote: "What has changed in recent years is the scale of interest" },
              { n: 28, text: "What is the 'welfare trap'?", options: ["People cannot leave the benefit system once they join it.", "Starting work may not make people much better off.", "Benefit rules are too complicated to understand.", "People lose benefits when they retrain."], answer: "B", why: "Taking a job can leave someone barely better off once lost benefits are counted.", quote: "taking a job can leave someone barely better off" },
              { n: 29, text: "What does the writer think about the two main objections to UBI?", options: ["Both are equally convincing.", "Neither is supported by evidence.", "The cost objection is stronger.", "The objection about work is stronger."], answer: "C", why: "The writer finds the first objection (cost) far more persuasive.", quote: "I find the first objection far more persuasive than the second" },
              { n: 30, text: "Why does the writer say trials have limited value?", options: ["They are too expensive to run.", "They cannot show effects on the whole economy.", "Participants usually stop working.", "The results are often kept secret."], answer: "B", why: "Small trials cannot show what would happen to prices, wages or tax revenues.", quote: "they cannot show what would happen to prices, wages or tax revenues" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "The Finnish trial found that UBI had little effect on employment.", answer: "YES", why: "Participants were no less likely to find work than a comparison group.", quote: "participants were no less likely to find work than a comparison group" },
              { n: 32, text: "Savings from replacing other benefits would fully cover the cost of a UBI.", answer: "NO", why: "The writer says the net cost remains very high.", quote: "the net cost remains very high" },
              { n: 33, text: "A low-level UBI could safely replace benefits for disabled people.", answer: "NO", why: "It would leave groups with greater needs worse off.", quote: "without leaving them worse off" },
              { n: 34, text: "Automation will eliminate more jobs than it creates.", answer: "NOT GIVEN", why: "The writer only mentions that people fear this; no view is given." },
              { n: 35, text: "The debate about UBI has been useful.", answer: "YES", why: "The writer believes the debate has been valuable.", quote: "I believe the debate has been valuable" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "The writer's view",
            lines: [
              "_ Supporters say UBI would be {36} than current systems and would let people retrain or start businesses.",
              "_ In the Finnish trial, participants reported less {37}.",
              "_ Because trials are short, participants may not change their {38} as they would under a permanent scheme.",
              "_ UBI would replace some benefits and cut {39} spending.",
              "_ The writer suggests letting people keep more benefits as their {40} rise.",
            ],
            answers: {
              36: { a: ["simpler"], why: "It would be simpler than current systems.", quote: "it would be simpler than current systems" },
              37: { a: ["stress"], why: "Participants reported lower levels of stress.", quote: "they reported lower levels of stress" },
              38: { a: ["behaviour", "behavior"], why: "They are unlikely to change their behaviour.", quote: "they are unlikely to change their behaviour" },
              39: { a: ["administrative"], why: "UBI would reduce administrative spending.", quote: "reduce administrative spending" },
              40: { a: ["earnings"], why: "Allow people to keep more benefits as their earnings rise.", quote: "as their earnings rise" },
            },
          },
        },
      ],
    },
  ],
};
