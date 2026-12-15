import type { ReadingTest } from "../types";

/** Academic Reading Test 26. Original passages written for A* English. */
export const R26: ReadingTest = {
  id: "reading-26",
  skill: "reading",
  title: "Academic Reading Test 26",
  topics: ["A short history of soap", "How spiders build their webs", "Should university education be free?"],
  level: "Band 6–7",
  passages: [
    {
      title: "Keeping Clean",
      subtitle: "Soap is one of the oldest chemical products made by humans, yet for most of history it was not used for washing the body.",
      paragraphs: [
        { text: "The earliest evidence of soap-making comes from ancient Mesopotamia, where clay tablets from around 2800 BC describe a mixture of animal fat and wood ash boiled in water. This basic recipe, combining fat with an alkaline substance, is still the chemical basis of soap today. However, the Mesopotamians seem to have used it mainly for cleaning wool and cotton before they were made into cloth, not for washing themselves." },
        { text: "The ancient Egyptians bathed regularly, using a soap-like paste made from animal and vegetable oils mixed with a type of salt. The Greeks and Romans, on the other hand, generally cleaned their bodies without soap. They covered their skin with olive oil and then scraped it off, together with dirt and sweat, using a curved metal tool called a strigil. Roman public baths were important social centres, but soap was rarely used in them." },
        { text: "In medieval Europe, soap-making became an established craft, particularly in Mediterranean regions where olive oil was plentiful. Soap from Castile in Spain, made with olive oil instead of animal fat, was highly valued because it was mild and white. In northern Europe, soap was usually made from animal fat and was harsh and unpleasant-smelling, so it was used mostly for washing clothes and floors." },
        { text: "For centuries, soap was expensive, partly because it was taxed. In Britain, a tax on soap was introduced in 1712 and lasted until 1853. Soap-makers had to store their soap in locked containers that were opened by tax officials, and some people made their own soap secretly at home to avoid paying. When the tax was removed, the price fell sharply and soap became available to ordinary families." },
        { text: "The link between washing and health became widely accepted only in the nineteenth century. In the 1840s, the Hungarian doctor Ignaz Semmelweis found that the death rate among mothers in his hospital fell dramatically when doctors washed their hands between patients. His ideas were rejected by many colleagues at the time, but later work on germs proved him right, and handwashing with soap is now regarded as one of the cheapest and most effective ways of preventing disease." },
        { text: "Modern soap is produced in huge factories, and since the twentieth century it has competed with synthetic detergents, which work better in hard water. Interest in traditional, handmade soaps has grown in recent years, however, with many small producers selling soaps made from natural oils and without added perfumes." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "The basic chemistry of soap has changed little since ancient times.", answer: "TRUE", why: "The recipe is still the chemical basis of soap today.", quote: "is still the chemical basis of soap today" },
              { n: 2, text: "The Mesopotamians used soap mainly to wash their bodies.", answer: "FALSE", why: "They used it mainly for cleaning wool and cotton.", quote: "used it mainly for cleaning wool and cotton" },
              { n: 3, text: "The Romans usually washed with soap in their public baths.", answer: "FALSE", why: "Soap was rarely used in them.", quote: "soap was rarely used in them" },
              { n: 4, text: "Castile soap was exported to many parts of Asia.", answer: "NOT GIVEN", why: "Exports are not mentioned." },
              { n: 5, text: "Soap made in northern Europe was often used for cleaning floors.", answer: "TRUE", why: "It was used mostly for washing clothes and floors.", quote: "used mostly for washing clothes and floors" },
              { n: 6, text: "The British soap tax lasted for more than a century.", answer: "TRUE", why: "From 1712 until 1853.", quote: "introduced in 1712 and lasted until 1853" },
              { n: 7, text: "Semmelweis's colleagues quickly accepted his findings.", answer: "FALSE", why: "His ideas were rejected by many colleagues.", quote: "His ideas were rejected by many colleagues at the time" },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Soap through history",
            lines: [
              "_ Mesopotamian soap: animal fat and wood {8} boiled in water.",
              "_ Greeks and Romans removed oil and dirt with a tool called a {9}.",
              "_ Castile soap was valued for being mild and {10}.",
              "_ Under the tax, soap was kept in {11} containers.",
              "_ Synthetic detergents work better in {12} water.",
              "_ Many small producers make soap without added {13}.",
            ],
            answers: {
              8: { a: ["ash"], why: "Animal fat and wood ash.", quote: "animal fat and wood ash" },
              9: { a: ["strigil"], why: "A curved metal tool called a strigil.", quote: "called a strigil" },
              10: { a: ["white"], why: "It was mild and white.", quote: "it was mild and white" },
              11: { a: ["locked"], why: "Stored in locked containers.", quote: "store their soap in locked containers" },
              12: { a: ["hard"], why: "They work better in hard water.", quote: "work better in hard water" },
              13: { a: ["perfumes"], why: "Without added perfumes.", quote: "without added perfumes" },
            },
          },
        },
      ],
    },
    {
      title: "Silk Engineers",
      subtitle: "A spider's web is one of the most remarkable structures in nature, built from a material that engineers still struggle to copy.",
      paragraphs: [
        { label: "A", text: "Spider silk begins as a liquid protein stored in glands inside the spider's body. As the spider pulls it out through small openings called spinnerets, the proteins line up and the liquid turns into a solid thread. Most spiders can produce several different kinds of silk, each from a different gland, and use them for different purposes: one for the frame of a web, another for the sticky spiral, and others for wrapping prey or protecting eggs." },
        { label: "B", text: "Weight for weight, some spider silk is stronger than steel, and it can stretch to more than a third of its length without breaking. This combination of strength and elasticity is extremely rare. It allows a web to absorb the energy of a fast-flying insect without snapping, in the same way that a safety net catches a falling acrobat." },
        { label: "C", text: "The familiar wheel-shaped web of the garden spider is built in a set order. First the spider releases a thread into the wind and waits until it catches on a branch or wall, forming a bridge. It then adds a frame and a set of threads running out from the centre like the spokes of a wheel. Finally it lays down a sticky spiral, working from the outside inwards. The whole process can take less than an hour." },
        { label: "D", text: "Many orb-weaving spiders build a new web every day, usually at dawn or dusk. Rather than wasting the old silk, they eat it, and studies using marked silk have shown that much of the protein is reused in the next web within half an hour. This recycling helps the spider save energy, since making silk is costly." },
        { label: "E", text: "Not all spiders build wheel-shaped webs. Some make tangled webs in corners, others build flat sheets close to the ground, and some do not build webs at all, hunting their prey by chasing or ambushing it. Even these spiders use silk, however: many leave a safety line behind them as they move, which catches them if they fall." },
        { label: "F", text: "Because of its remarkable properties, scientists have long wanted to produce spider silk in large quantities. Farming spiders is not practical, because they are territorial and will eat each other if kept together. Instead, researchers have inserted the genes for silk proteins into bacteria, yeast and even goats, whose milk then contains the proteins. Spinning these proteins into fibres as good as natural silk has proved difficult, but progress is being made." },
        { label: "G", text: "Possible uses are wide-ranging. Because silk is not usually rejected by the human body, it could be used for medical stitches or to help damaged nerves grow back. Other suggestions include lightweight body armour, biodegradable fishing lines and fabrics for outdoor clothing. A few companies have already sold small numbers of products made from artificial spider silk, though prices remain high." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Nothing goes to waste" },
              { key: "ii", text: "Strong yet flexible" },
              { key: "iii", text: "Step by step construction" },
              { key: "iv", text: "From liquid to thread" },
              { key: "v", text: "Future applications" },
              { key: "vi", text: "Attempts at mass production" },
              { key: "vii", text: "Other ways of living" },
              { key: "viii", text: "Dangerous spiders around the world" },
              { key: "ix", text: "Why people fear spiders" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "iv", why: "Liquid protein turns into solid thread.", quote: "the liquid turns into a solid thread" },
              { n: 15, text: "Paragraph B", answer: "ii", why: "Stronger than steel and can stretch.", quote: "This combination of strength and elasticity is extremely rare." },
              { n: 16, text: "Paragraph C", answer: "iii", why: "The web is built in a set order.", quote: "is built in a set order" },
              { n: 17, text: "Paragraph D", answer: "i", why: "Spiders eat and reuse old silk.", quote: "Rather than wasting the old silk, they eat it" },
              { n: 18, text: "Paragraph E", answer: "vii", why: "Spiders with other kinds of webs or no webs.", quote: "Not all spiders build wheel-shaped webs." },
              { n: 19, text: "Paragraph F", answer: "vi", why: "Trying to produce silk in large quantities.", quote: "produce spider silk in large quantities" },
              { n: 20, text: "Paragraph G", answer: "v", why: "Possible uses are wide-ranging.", quote: "Possible uses are wide-ranging." },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 21, text: "Why does the writer compare a web to a safety net?", options: ["Both are made of protein.", "Both absorb the energy of something moving fast.", "Both are built in the same order.", "Both are used by acrobats."], answer: "B", why: "A web absorbs the energy of a fast insect like a net catching an acrobat.", quote: "absorb the energy of a fast-flying insect without snapping" },
              { n: 22, text: "How does a garden spider start building a web?", options: ["by laying the sticky spiral", "by letting a thread be carried by the wind", "by climbing to the highest branch", "by building the frame from the centre"], answer: "B", why: "It releases a thread into the wind until it catches.", quote: "releases a thread into the wind" },
              { n: 23, text: "Why is farming spiders not practical?", options: ["They produce too little silk.", "They need special food.", "They attack each other.", "They live only a short time."], answer: "C", why: "They will eat each other if kept together.", quote: "will eat each other if kept together" },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ Silk leaves the spider's body through openings called {24}.",
              "_ Spiders often build a new web at dawn or {25}.",
              "_ Silk proteins have been produced in the {26} of goats.",
            ],
            answers: {
              24: { a: ["spinnerets"], why: "Small openings called spinnerets.", quote: "small openings called spinnerets" },
              25: { a: ["dusk"], why: "Usually at dawn or dusk.", quote: "usually at dawn or dusk" },
              26: { a: ["milk"], why: "Goats whose milk contains the proteins.", quote: "whose milk then contains the proteins" },
            },
          },
        },
      ],
    },
    {
      title: "Should University Be Free?",
      subtitle: "Countries take very different approaches to paying for higher education. Which is fairest?",
      paragraphs: [
        { text: "The cost of a university degree varies enormously from one country to another. In Germany and Norway, public universities charge little or nothing in tuition fees, even to many international students. In England, by contrast, most students pay fees of more than nine thousand pounds a year, usually funded by government loans that are repaid after graduation. In the United States, the total cost of a degree at a private university can exceed a quarter of a million dollars." },
        { text: "Supporters of free higher education argue that it is a public good. Graduates, they point out, tend to earn more and pay more tax, are less likely to be unemployed and contribute to research and innovation that benefits everyone. If society gains from a well-educated population, it seems reasonable that society, through taxation, should pay for it. Free tuition also sends a clear message to young people from poorer families that university is for them too." },
        { text: "Critics reply that free tuition is not as fair as it appears. In most countries, students from wealthier families are still far more likely to go to university than those from poorer ones. Making university free therefore means that taxes paid by everyone, including those who never attend university, are used to support people who will often go on to earn above-average salaries. Some economists describe this as a transfer from the less well-off to the better-off." },
        { text: "I find this argument difficult to dismiss, but I am not convinced that high fees are the answer. The evidence on whether fees discourage poorer students is mixed: in England, the number of students from disadvantaged backgrounds actually rose after fees were increased, probably because loans are repaid only once graduates earn above a certain income. Yet surveys also suggest that the fear of large debts does put some capable young people off, particularly those from families with no experience of higher education." },
        { text: "Moreover, free tuition alone does not solve the main barriers to access. Living costs, such as rent and food, are often a bigger problem for poorer students than fees, and in countries with free tuition many students still work long hours alongside their studies. The quality of schooling before university matters even more: students who leave school without good qualifications cannot benefit from free places." },
        { text: "In my view, the most sensible system lies somewhere in between. Graduates who earn high salaries should contribute something towards the cost of their education, perhaps through a modest graduate tax, while generous grants for living costs should be available to students from low-income families. Above all, governments that genuinely want to widen access should invest more in early education, where the gaps between rich and poor children first appear." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "How do most students in England pay their fees?", options: ["with help from their families", "with government loans", "through part-time work", "with university scholarships"], answer: "B", why: "Usually funded by government loans.", quote: "usually funded by government loans" },
              { n: 28, text: "What message does free tuition send, according to supporters?", options: ["that research is important", "that university is open to poorer students", "that graduates earn more", "that taxes should be lower"], answer: "B", why: "University is for young people from poorer families too.", quote: "university is for them too" },
              { n: 29, text: "Why do some economists see free tuition as unfair?", options: ["It reduces the quality of teaching.", "It uses everyone's taxes to help people who are often better-off.", "It attracts too many international students.", "It makes degrees less valuable."], answer: "B", why: "A transfer from the less well-off to the better-off.", quote: "a transfer from the less well-off to the better-off" },
              { n: 30, text: "What happened in England after fees were increased?", options: ["Fewer poor students applied.", "More students from disadvantaged backgrounds went to university.", "Universities reduced their courses.", "The government stopped giving loans."], answer: "B", why: "The number from disadvantaged backgrounds actually rose.", quote: "the number of students from disadvantaged backgrounds actually rose" },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "The critics' argument about fairness should be taken seriously.", answer: "YES", why: "The writer finds it difficult to dismiss.", quote: "I find this argument difficult to dismiss" },
              { n: 32, text: "High fees are the best way to make higher education fair.", answer: "NO", why: "The writer is not convinced high fees are the answer.", quote: "I am not convinced that high fees are the answer" },
              { n: 33, text: "German universities offer better teaching than English ones.", answer: "NOT GIVEN", why: "Teaching quality is not compared." },
              { n: 34, text: "Living costs can be a greater obstacle than tuition fees.", answer: "YES", why: "Living costs are often a bigger problem than fees.", quote: "are often a bigger problem for poorer students than fees" },
              { n: 35, text: "Governments should focus mainly on universities to widen access.", answer: "NO", why: "They should invest more in early education.", quote: "should invest more in early education" },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Paying for university",
            lines: [
              "_ Graduates are less likely to be {36}.",
              "_ English loans are repaid only above a certain {37}.",
              "_ Fear of {38} may discourage some capable young people.",
              "_ The writer suggests a modest graduate {39}.",
              "_ Low-income students should receive generous {40} for living costs.",
            ],
            answers: {
              36: { a: ["unemployed"], why: "Less likely to be unemployed.", quote: "less likely to be unemployed" },
              37: { a: ["income"], why: "Repaid only once graduates earn above a certain income.", quote: "above a certain income" },
              38: { a: ["debts"], why: "The fear of large debts.", quote: "the fear of large debts" },
              39: { a: ["tax"], why: "A modest graduate tax.", quote: "a modest graduate tax" },
              40: { a: ["grants"], why: "Generous grants for living costs.", quote: "generous grants for living costs" },
            },
          },
        },
      ],
    },
  ],
};
