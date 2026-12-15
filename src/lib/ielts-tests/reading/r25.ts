import type { ReadingTest } from "../types";

/** Academic Reading Test 25. Original passages written for A* English. */
export const R25: ReadingTest = {
  id: "reading-25",
  skill: "reading",
  title: "Academic Reading Test 25",
  topics: ["The penny post and the first stamp", "Losing the night sky", "Should social media have an age limit?"],
  level: "Band 7–8+",
  passages: [
    {
      title: "The Penny Post",
      subtitle: "A small piece of paper introduced in Britain in 1840 changed the way the world communicated.",
      paragraphs: [
        { text: "In the early nineteenth century, sending a letter in Britain was complicated and expensive. The cost depended on the distance the letter travelled and on the number of sheets of paper it contained, and it was normally paid not by the sender but by the person who received it. A letter from London to Edinburgh could cost more than a labourer earned in a day, so ordinary people wrote very few letters." },
        { text: "The system also encouraged cheating. Because the receiver paid, people developed clever ways of sending messages for nothing. One common trick was to mark the outside of a letter with a code, such as a pattern of dots. The receiver would look at the code, understand the message, and then refuse to accept the letter, so that no payment was made at all." },
        { text: "The reformer Rowland Hill, a former teacher, studied the postal service in detail and published his findings in 1837. He showed that the actual cost of carrying a letter was very small, and that most of the expense came from the complicated work of calculating and collecting charges. He proposed that every letter weighing up to half an ounce should cost the same amount, one penny, wherever it was sent in the country, and that the sender should pay in advance." },
        { text: "To show that payment had been made, Hill suggested 'a bit of paper just large enough to bear the stamp, and covered at the back with a glutinous wash'. The result was the Penny Black, issued in May 1840, which carried a portrait of the young Queen Victoria. It was the first adhesive postage stamp in the world. Because the stamp's red cancellation marks were hard to see on a black background, it was replaced within a year by the Penny Red." },
        { text: "The effect was dramatic. In the year before the reform, around seventy-six million letters were sent in Britain; within ten years the figure had risen to more than three hundred and forty million. Businesses could advertise by post, families separated by distance could stay in touch, and the growth in letter writing is thought to have encouraged more people to learn to read and write." },
        { text: "Other countries soon followed. Switzerland and Brazil issued their own stamps in 1843, and the United States in 1847. Within a few decades, prepaid postage at a fixed price had become normal across much of the world. In 1874 the Universal Postal Union was founded to make it easier to send letters between countries, and it still exists today as an agency of the United Nations." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Before 1840, the cost of a letter depended partly on how far it travelled.", answer: "TRUE", why: "The cost depended on the distance the letter travelled.", quote: "The cost depended on the distance the letter travelled" },
              { n: 2, text: "Senders usually paid for their letters before 1840.", answer: "FALSE", why: "It was normally paid by the person who received it.", quote: "paid not by the sender but by the person who received it" },
              { n: 3, text: "Some people refused letters after reading a code on the outside.", answer: "TRUE", why: "The receiver read the code and refused the letter.", quote: "then refuse to accept the letter" },
              { n: 4, text: "Rowland Hill had worked for the postal service before his reform.", answer: "FALSE", why: "He was a former teacher who studied the postal service.", quote: "a former teacher" },
              { n: 5, text: "Hill found that carrying letters was the most expensive part of the service.", answer: "FALSE", why: "Most of the expense came from calculating and collecting charges.", quote: "most of the expense came from the complicated work of calculating and collecting charges" },
              { n: 6, text: "The government at first opposed Hill's ideas.", answer: "NOT GIVEN", why: "The government's reaction is not described." },
              { n: 7, text: "The Penny Black was replaced because cancellation marks were difficult to see on it.", answer: "TRUE", why: "Red marks were hard to see on black.", quote: "red cancellation marks were hard to see on a black background" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "The effects of the penny post",
            lines: [
              "_ Under Hill's plan, every letter up to half an ounce would cost one {8}.",
              "_ The Penny Black showed a {9} of Queen Victoria.",
              "_ It was the world's first {10} postage stamp.",
              "_ Businesses began to {11} by post.",
              "_ More letters may have encouraged people to learn to read and {12}.",
              "_ The Universal Postal Union is now part of the United {13}.",
            ],
            answers: {
              8: { a: ["penny"], why: "Every letter should cost one penny.", quote: "one penny" },
              9: { a: ["portrait"], why: "It carried a portrait of the young Queen Victoria.", quote: "a portrait of the young Queen Victoria" },
              10: { a: ["adhesive"], why: "The first adhesive postage stamp.", quote: "the first adhesive postage stamp in the world" },
              11: { a: ["advertise"], why: "Businesses could advertise by post.", quote: "Businesses could advertise by post" },
              12: { a: ["write"], why: "To learn to read and write.", quote: "learn to read and write" },
              13: { a: ["Nations"], why: "An agency of the United Nations.", quote: "an agency of the United Nations" },
            },
          },
        },
      ],
    },
    {
      title: "Losing the Night",
      subtitle: "Artificial light has transformed human life after dark, but it is also changing the natural world in ways scientists are only starting to measure.",
      paragraphs: [
        { label: "A", text: "For almost all of human history, night was dark. On a clear night away from towns, a person could see thousands of stars and the pale band of the Milky Way across the sky. Today, more than eighty per cent of the world's population lives under skies polluted by artificial light, and around a third of people can no longer see the Milky Way at all from where they live." },
        { label: "B", text: "Light pollution has several forms. The most obvious is skyglow, the orange or white haze that hangs over cities and can be seen from more than a hundred kilometres away. There is also glare, which is light so bright that it makes it harder, not easier, to see, and light trespass, when light shines where it is not wanted, such as through a bedroom window from a street lamp." },
        { label: "C", text: "Animals that are active at night are especially affected. Many insects are attracted to lamps and die from exhaustion as they circle them, which may be one cause of the steep fall in insect numbers recorded in many countries. Newly hatched sea turtles find the sea by moving towards the brightest horizon, which on a natural beach is the moonlit water; on beaches near towns, they often head inland towards the lights instead." },
        { label: "D", text: "Birds are affected too. Many species migrate at night and use the stars to find their way. Brightly lit buildings can confuse them, and in some cities thousands of birds die each year after flying into windows. In response, several cities now ask the owners of tall buildings to switch off unnecessary lights during the spring and autumn migration seasons." },
        { label: "E", text: "Humans are not immune. Our bodies follow a daily rhythm controlled partly by light, and exposure to bright light at night, especially the blue light produced by many modern LEDs, reduces the production of melatonin, a hormone that helps us sleep. Researchers are studying whether long-term exposure to light at night may be linked to health problems, although the evidence is not yet conclusive." },
        { label: "F", text: "The switch to LED street lighting has had mixed effects. LEDs use far less electricity than older lamps, which has led many councils to replace their street lights. But because LEDs are cheap to run, some places have installed more lights than before, and early LEDs often produced a cold, blue-white light that scatters more in the atmosphere and adds more to skyglow than the orange lamps they replaced." },
        { label: "G", text: "Unlike many forms of pollution, light pollution can be reduced almost immediately. Lights can be shielded so that they point downwards rather than into the sky, fitted with warmer colours, dimmed late at night or switched off when they are not needed. Some places have gone further and become 'dark sky reserves', where lighting is carefully controlled. These areas have become popular with tourists who want to experience a truly dark sky." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "A cheaper light with hidden costs" },
              { key: "ii", text: "Lost on the way to the sea" },
              { key: "iii", text: "Different kinds of unwanted light" },
              { key: "iv", text: "A problem that is easy to fix" },
              { key: "v", text: "A sky most people no longer see" },
              { key: "vi", text: "Effects on human sleep" },
              { key: "vii", text: "Dangers for night-time travellers in the air" },
              { key: "viii", text: "The history of street lighting" },
              { key: "ix", text: "How astronomers measure stars" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "v", why: "Most people live under polluted skies; many can't see the Milky Way.", quote: "can no longer see the Milky Way at all" },
              { n: 15, text: "Paragraph B", answer: "iii", why: "Skyglow, glare and light trespass.", quote: "Light pollution has several forms." },
              { n: 16, text: "Paragraph C", answer: "ii", why: "Insects and sea turtles heading the wrong way.", quote: "they often head inland towards the lights instead" },
              { n: 17, text: "Paragraph D", answer: "vii", why: "Migrating birds confused by lit buildings.", quote: "Many species migrate at night" },
              { n: 18, text: "Paragraph E", answer: "vi", why: "Light at night reduces melatonin.", quote: "a hormone that helps us sleep" },
              { n: 19, text: "Paragraph F", answer: "i", why: "LEDs save electricity but add to skyglow.", quote: "The switch to LED street lighting has had mixed effects." },
              { n: 20, text: "Paragraph G", answer: "iv", why: "Light pollution can be reduced almost immediately.", quote: "light pollution can be reduced almost immediately" },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 21, text: "What is light trespass?", options: ["light that makes it harder to see", "light shining where it is not wanted", "the haze over cities at night", "light reflected from the sea"], answer: "B", why: "Light shines where it is not wanted.", quote: "when light shines where it is not wanted" },
              { n: 22, text: "How do newly hatched sea turtles normally find the sea?", options: ["by following sounds of the waves", "by moving towards the brightest horizon", "by following adult turtles", "by smelling the salt water"], answer: "B", why: "They move towards the brightest horizon.", quote: "moving towards the brightest horizon" },
              { n: 23, text: "What does the writer say about the link between night light and long-term health?", options: ["It has been clearly proved.", "It has been ruled out.", "It is still being studied.", "It affects only children."], answer: "C", why: "Researchers are studying it; evidence not yet conclusive.", quote: "the evidence is not yet conclusive" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ Skyglow can be seen from more than a {24} kilometres away.",
              "_ Some cities ask tall buildings to switch off lights during the {25} seasons.",
              "_ Areas with carefully controlled lighting are called dark sky {26}.",
            ],
            answers: {
              24: { a: ["hundred"], why: "More than a hundred kilometres away.", quote: "more than a hundred kilometres away" },
              25: { a: ["migration"], why: "During the spring and autumn migration seasons.", quote: "spring and autumn migration seasons" },
              26: { a: ["reserves"], why: "Become 'dark sky reserves'.", quote: "dark sky reserves" },
            },
          },
        },
      ],
    },
    {
      title: "Should Social Media Have an Age Limit?",
      subtitle: "Several governments are moving to ban children from social media. Is this the right response?",
      paragraphs: [
        { text: "Most social media platforms already set a minimum age of thirteen, but these rules are widely ignored: surveys in several countries suggest that a large proportion of ten- to twelve-year-olds have accounts. In response, some governments have begun to pass laws that go further. Australia has introduced a ban on social media accounts for children under sixteen, with platforms facing heavy fines if they fail to keep younger users out, and other countries are considering similar measures." },
        { text: "Those in favour of a ban point to growing concern about young people's mental health. In many countries, rates of anxiety and depression among teenagers have risen since the early 2010s, the period when smartphones became common. Supporters also argue that platforms are designed to keep users scrolling for as long as possible, using features such as endless feeds and notifications, and that children are less able than adults to resist this." },
        { text: "I share these concerns, but I think the evidence is more complicated than supporters of a ban often suggest. The rise in teenage anxiety has many possible causes, including academic pressure and economic uncertainty, and studies that link social media use to poor mental health generally find only small effects on average. It also matters how young people use these platforms: chatting with friends seems to be very different from passively scrolling through images of other people's apparently perfect lives." },
        { text: "A more practical objection is that age limits are very hard to enforce. Checking every user's age would require platforms to collect identity documents or use facial analysis, which raises serious privacy concerns for adults as well as children. And determined teenagers have always found ways around rules; many will simply borrow a parent's account or lie about their age, possibly moving to less regulated parts of the internet where they are at greater risk." },
        { text: "There is also a risk that a ban removes the benefits along with the harms. For young people who feel isolated, such as those living in remote areas or those who feel different from their classmates, online communities can provide valuable support. Social media is also where many teenagers find news, learn new skills and express their creativity." },
        { text: "None of this means that governments should do nothing. In my view, the most effective approach would be to regulate the design of platforms rather than simply who can use them: for example, banning features that encourage compulsive use for younger users, and making the safest settings the default. Schools also have a role in teaching young people to think critically about what they see online. An age limit may have a place in this mix, but on its own it is unlikely to solve the problems it is meant to address." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "What does the writer say about existing age limits of thirteen?", options: ["They are strictly enforced.", "Many younger children ignore them.", "They were set by governments.", "They apply only in Australia."], answer: "B", why: "These rules are widely ignored.", quote: "these rules are widely ignored" },
              { n: 28, text: "What happens to platforms in Australia that do not keep younger users out?", options: ["They are closed down.", "They must pay large fines.", "They lose their advertisers.", "They must inform parents."], answer: "B", why: "Platforms face heavy fines.", quote: "platforms facing heavy fines" },
              { n: 29, text: "According to the writer, what do studies linking social media and mental health usually find?", options: ["very large effects", "small average effects", "no effects at all", "effects only on boys"], answer: "B", why: "Generally find only small effects on average.", quote: "generally find only small effects on average" },
              { n: 30, text: "Why does the writer mention identity documents and facial analysis?", options: ["to show that checking ages raises privacy problems", "to recommend a new system", "to explain how Australia's law works", "to criticise teenagers"], answer: "A", why: "This raises serious privacy concerns.", quote: "raises serious privacy concerns for adults as well as children" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "Social media is the main cause of rising anxiety among teenagers.", answer: "NO", why: "The rise has many possible causes.", quote: "The rise in teenage anxiety has many possible causes" },
              { n: 32, text: "The way young people use social media affects its impact.", answer: "YES", why: "It also matters how young people use these platforms.", quote: "It also matters how young people use these platforms" },
              { n: 33, text: "Parents spend too much time on social media themselves.", answer: "NOT GIVEN", why: "Parents' own use is not discussed." },
              { n: 34, text: "Online communities can help some isolated young people.", answer: "YES", why: "They can provide valuable support.", quote: "online communities can provide valuable support" },
              { n: 35, text: "An age limit alone would probably solve the problems.", answer: "NO", why: "On its own it is unlikely to solve the problems.", quote: "on its own it is unlikely to solve the problems" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Children and social media",
            lines: [
              "_ Platforms use features such as endless feeds and {36}.",
              "_ Chatting with friends differs from {37} scrolling.",
              "_ Teenagers might move to less {38} parts of the internet.",
              "_ The writer prefers to regulate the {39} of platforms.",
              "_ Schools should teach young people to think {40} about what they see.",
            ],
            answers: {
              36: { a: ["notifications"], why: "Endless feeds and notifications.", quote: "endless feeds and notifications" },
              37: { a: ["passively"], why: "Passively scrolling through images.", quote: "passively scrolling" },
              38: { a: ["regulated"], why: "Less regulated parts of the internet.", quote: "less regulated parts of the internet" },
              39: { a: ["design"], why: "Regulate the design of platforms.", quote: "regulate the design of platforms" },
              40: { a: ["critically"], why: "Think critically about what they see online.", quote: "think critically about what they see online" },
            },
          },
        },
      ],
    },
  ],
};
