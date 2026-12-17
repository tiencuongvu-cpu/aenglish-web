import type { ReadingTest } from "../types";

/** Academic Reading Test 26. Original passages written for Aenglish. */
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
              { n: 1, text: "The basic chemistry of soap has changed little since ancient times.", answer: "TRUE", why: "The fat-and-ash recipe from about 2800 BC is described as still the chemical basis of soap today, so the chemistry has changed little.", quote: "is still the chemical basis of soap today", para: "\"has changed little since ancient times\" = \"This basic recipe ... is still the chemical basis of soap today\"", trap: "The last paragraph describes huge factories and synthetic detergents, which may suggest big change. Those are changes in how soap is made and sold, not in its basic chemistry.", tip: "\"Still\" in a text often supports a statement that something \"has changed little\" or \"remains\"." },
              { n: 2, text: "The Mesopotamians used soap mainly to wash their bodies.", answer: "FALSE", why: "The Mesopotamians seem to have used soap mainly for cleaning wool and cotton before weaving, not for washing themselves.", quote: "used it mainly for cleaning wool and cotton", para: "\"mainly to wash their bodies\" contradicts \"mainly for cleaning wool and cotton ... not for washing themselves\"", trap: "The Egyptians in the next paragraph did bathe with a soap-like paste; do not mix up the two peoples.", tip: "When a passage moves from one group to another, check that the statement's subject matches the group in your sentence." },
              { n: 3, text: "The Romans usually washed with soap in their public baths.", answer: "FALSE", why: "Roman public baths were important social centres, but soap was rarely used there; Romans cleaned with olive oil and a strigil instead.", quote: "soap was rarely used in them", para: "\"usually washed with soap\" contradicts \"soap was rarely used in them\"", trap: "The baths are called \"important social centres\", which may suggest that washing with soap was normal there. The \"but\" that follows gives the real fact.", tip: "A contrast word such as \"but\" often comes just before the fact that decides a TRUE/FALSE question." },
              { n: 4, text: "Castile soap was exported to many parts of Asia.", answer: "NOT GIVEN", why: "The passage says Castile soap was highly valued for being mild and white, but it never mentions exports or Asia.", para: "The text says Castile soap \"was highly valued because it was mild and white\"; where it was sold is not mentioned.", trap: "\"Highly valued\" may make you think it was sold widely abroad. Being valued is not the same as being exported, and Asia is never named.", tip: "If a place name in the statement (Asia) never appears in the passage, NOT GIVEN is very likely." },
              { n: 5, text: "Soap made in northern Europe was often used for cleaning floors.", answer: "TRUE", why: "Northern European soap was harsh and unpleasant-smelling, so it was used mostly for washing clothes and floors rather than people.", quote: "used mostly for washing clothes and floors", para: "\"often used for cleaning floors\" = \"used mostly for washing clothes and floors\"", trap: "The soap is described as \"harsh and unpleasant-smelling\", which sounds negative, so you may expect FALSE. Its unpleasantness is the reason it was used on floors.", tip: "\"Often\" in a statement is supported by \"mostly\" or \"usually\" in the text; similar quantity words can match." },
              { n: 6, text: "The British soap tax lasted for more than a century.", answer: "TRUE", why: "The British soap tax ran from 1712 to 1853, which is 141 years, so it lasted more than a century.", quote: "introduced in 1712 and lasted until 1853", para: "\"more than a century\" = from 1712 to 1853, a period of 141 years", trap: "The text never says \"century\", so you might choose NOT GIVEN. Do the simple calculation: 1853 minus 1712 is 141 years.", tip: "Some TRUE answers need simple maths with dates or numbers, so calculate before deciding." },
              { n: 7, text: "Semmelweis's colleagues quickly accepted his findings.", answer: "FALSE", why: "Many of Semmelweis's colleagues rejected his ideas at the time; only later work on germs proved that he was right.", quote: "His ideas were rejected by many colleagues at the time", para: "\"quickly accepted\" contradicts \"rejected by many colleagues at the time\"", trap: "The text says later work \"proved him right\" and handwashing is now accepted, which could suggest TRUE. The acceptance came later, not quickly.", tip: "Time words (quickly, at first, later) can change the answer; check when something happened, not only whether it did." },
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
              8: { a: ["ash"], why: "Clay tablets from Mesopotamia describe a mixture of animal fat and wood ash boiled in water.", quote: "animal fat and wood ash", para: "\"animal fat and wood ... boiled in water\" = \"animal fat and wood ash boiled in water\"", trap: "\"Clay\" from \"clay tablets\" is nearby, but the recipe was written on clay, not made with it. \"Alkaline\" describes the ash in the next sentence.", tip: "If the notes copy a long phrase, the answer is the one word that completes the copied phrase." },
              9: { a: ["strigil"], why: "The Greeks and Romans scraped off oil, dirt and sweat using a curved metal tool called a strigil.", quote: "using a curved metal tool called a strigil", para: "\"removed oil and dirt\" = \"scraped it off, together with dirt and sweat\"; \"a tool called a\" is copied", trap: "Unusual words are easy to misspell, so copy s-t-r-i-g-i-l exactly. \"Olive\" is also close by, but it is the oil, not the tool.", tip: "Copy rare or technical words letter by letter; one wrong letter loses the mark." },
              10: { a: ["white"], why: "Castile soap, made with olive oil instead of animal fat, was highly valued because it was mild and white.", quote: "it was mild and white", para: "\"valued for being\" = \"highly valued because it was\"", trap: "\"Mild\" is printed already, so the answer is the next word, \"white\". Do not confuse it with northern soap, which was \"harsh\".", tip: "When the notes say \"valued for\" or \"known for\", look for \"because\" in the text; the reason follows it." },
              11: { a: ["locked"], why: "During the British tax, soap-makers had to store their soap in locked containers that only tax officials opened.", quote: "store their soap in locked containers", para: "\"soap was kept in ... containers\" = \"Soap-makers had to store their soap in locked containers\"", trap: "The gap comes before a noun, so it needs a describing word; \"lock\" or \"locks\" would be the wrong form.", tip: "Notes often change active to passive (\"had to store\" becomes \"was kept\"), so look for the meaning, not the same verb." },
              12: { a: ["hard"], why: "Since the twentieth century, soap has competed with synthetic detergents, which work better in hard water.", quote: "work better in hard water", para: "\"Synthetic detergents work better in ... water\" = \"synthetic detergents, which work better in hard water\"", trap: "\"Huge\" and \"factories\" are in the same sentence, but they describe where soap is made. Only \"hard\" fits before \"water\".", tip: "Use \"which\" and \"that\" in the text to see which noun a description belongs to." },
              13: { a: ["perfumes"], why: "Many small producers now sell handmade soaps made from natural oils and without added perfumes.", quote: "without added perfumes", para: "\"make soap without added\" = \"soaps made from natural oils and without added perfumes\"", trap: "\"Oils\" is in the same phrase, but the soaps are made from oils, not without them. Keep the plural -s in \"perfumes\".", tip: "Watch \"with\", \"from\" and \"without\" in one sentence, and make sure your answer is on the right side." },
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
              { n: 14, text: "Paragraph A", answer: "iv", why: "Paragraph A explains how silk starts as a liquid protein in glands and becomes a solid thread as it leaves the spinnerets.", quote: "the liquid turns into a solid thread", para: "\"From liquid to thread\" = \"a liquid protein\" that \"turns into a solid thread\"", trap: "A also lists silks for the frame and the sticky spiral, which might suggest heading iii about construction. Building the web is described in C.", tip: "The heading should cover the paragraph's main process; details at the end may only lead into a later paragraph." },
              { n: 15, text: "Paragraph B", answer: "ii", why: "Paragraph B says some silk is stronger than steel for its weight and can stretch a third of its length, a rare mix of strength and elasticity.", quote: "This combination of strength and elasticity is extremely rare.", para: "\"Strong\" = \"stronger than steel\"; \"flexible\" = \"stretch ... without breaking\" and \"elasticity\"", trap: "The safety-net comparison may make you think of uses (heading v). The comparison only explains why strength plus stretch matters.", tip: "\"Yet\" in a heading signals two contrasting qualities, so the paragraph must mention both." },
              { n: 16, text: "Paragraph C", answer: "iii", why: "Paragraph C describes the order in which a garden spider builds its web: a bridge thread, a frame and spokes, then the sticky spiral.", quote: "is built in a set order", para: "\"Step by step construction\" = \"built in a set order\", with \"First\", \"then\" and \"Finally\"", trap: "Heading i is also about webs (spiders rebuilding them), but that is D. C is about the order of building, not reusing silk.", tip: "Sequence words like first, then and finally signal a process paragraph." },
              { n: 17, text: "Paragraph D", answer: "i", why: "Paragraph D explains that spiders eat their old web and reuse much of its protein in the next web, which saves energy.", quote: "Rather than wasting the old silk, they eat it", para: "\"Nothing goes to waste\" = \"Rather than wasting the old silk, they eat it\", and the protein \"is reused\"", trap: "D begins with spiders building a new web every day, which could suggest heading iii. The main point is recycling, not the building process.", tip: "Look for words from the same family (waste/wasting, use/reused) linking a heading and a paragraph." },
              { n: 18, text: "Paragraph E", answer: "vii", why: "Paragraph E describes spiders that make tangled webs or sheets, or no webs at all, hunting by chasing or ambushing prey.", quote: "Not all spiders build wheel-shaped webs.", para: "\"Other ways of living\" = spiders that do \"not build wheel-shaped webs\" and hunt \"by chasing or ambushing\"", trap: "Heading viii (dangerous spiders) may seem to fit \"ambushing\" prey, but E says nothing about danger to people.", tip: "\"Not all\" at the start of a paragraph often introduces exceptions, matching headings like \"other ways\"." },
              { n: 19, text: "Paragraph F", answer: "vi", why: "Paragraph F describes efforts to make spider silk in large amounts using bacteria, yeast and goats, because farming spiders does not work.", quote: "produce spider silk in large quantities", para: "\"mass production\" = \"produce spider silk in large quantities\"; \"Attempts\" = researchers' work, where \"progress is being made\"", trap: "Heading v (future applications) is close, because both are about making use of silk. F is about how to make it; G is about what to use it for.", tip: "Separate headings about methods (how to make something) from headings about uses (what it is for)." },
              { n: 20, text: "Paragraph G", answer: "v", why: "Paragraph G lists possible uses of artificial silk, such as medical stitches, body armour, fishing lines and outdoor clothing.", quote: "Possible uses are wide-ranging.", para: "\"Future applications\" = \"Possible uses\" such as stitches, armour and fabrics", trap: "G ends with companies already selling a few products, which may seem to fit mass production (vi). The paragraph's main idea is the range of uses.", tip: "\"Applications\" in a heading usually means uses, so learn common academic synonyms like this." },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 21, text: "Why does the writer compare a web to a safety net?", options: ["Both are made of protein.", "Both absorb the energy of something moving fast.", "Both are built in the same order.", "Both are used by acrobats."], answer: "B", why: "The writer compares a web to a safety net because both can absorb the energy of something moving fast without breaking.", quote: "absorb the energy of a fast-flying insect without snapping", para: "\"absorb the energy of something moving fast\" = \"absorb the energy of a fast-flying insect\" and a net that \"catches a falling acrobat\"", trap: "D is tempting because acrobats are mentioned, but webs are not used by acrobats; the acrobat belongs only to the safety net.", tip: "For a comparison question, find what the two things have in common, not what belongs to only one of them." },
              { n: 22, text: "How does a garden spider start building a web?", options: ["by laying the sticky spiral", "by letting a thread be carried by the wind", "by climbing to the highest branch", "by building the frame from the centre"], answer: "B", why: "The garden spider starts by releasing a thread into the wind and waiting until it catches on a branch or wall.", quote: "releases a thread into the wind", para: "\"start building\" = \"First\"; \"letting a thread be carried by the wind\" = \"releases a thread into the wind\"", trap: "A, laying the sticky spiral, is the last step (\"Finally\"). D is wrong because the threads running from the centre come after the bridge.", tip: "For a process question, use \"first\", \"then\" and \"finally\" to find the right step." },
              { n: 23, text: "Why is farming spiders not practical?", options: ["They produce too little silk.", "They need special food.", "They attack each other.", "They live only a short time."], answer: "C", why: "Spider farming is not practical because spiders are territorial and will eat each other if they are kept together.", quote: "will eat each other if kept together", para: "\"attack each other\" = \"will eat each other\"", trap: "A (too little silk) sounds reasonable, but it is not the reason given; the passage only mentions spiders eating each other.", tip: "For \"why\" questions, find the reason in the text; ignore options that are only sensible guesses." },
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
              24: { a: ["spinnerets"], why: "Silk is pulled out of the spider's body through small openings called spinnerets, where the liquid turns into thread.", quote: "small openings called spinnerets", para: "\"leaves the spider's body through openings called\" = \"pulls it out through small openings called\"", trap: "\"Glands\" also appears, but glands are where the liquid is stored inside the body, not the openings it leaves through.", tip: "When the text names two body parts, check which one the question describes (where something is stored or where it exits)." },
              25: { a: ["dusk"], why: "Many orb-weaving spiders build a new web every day, usually at dawn or dusk, and eat the old one.", quote: "usually at dawn or dusk", para: "\"often build a new web\" = \"build a new web every day, usually\"; \"at dawn or\" is copied", trap: "\"Every day\" and \"half an hour\" are also time phrases in this paragraph, but the gap must be the word paired with \"dawn\".", tip: "When \"or\" or \"and\" comes before the gap, find the word paired with the printed one in the text." },
              26: { a: ["milk"], why: "Researchers have put silk-protein genes into goats, whose milk then contains the proteins.", quote: "whose milk then contains the proteins", para: "\"produced in the ... of goats\" = \"goats, whose milk then contains the proteins\"", trap: "The genes are put into the goats, but the proteins are found in the milk. \"Bacteria\" and \"yeast\" are other hosts, not parts of goats.", tip: "\"Whose\" links a thing to its owner; use it to find which part of the animal the sentence describes." },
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
              { n: 27, text: "How do most students in England pay their fees?", options: ["with help from their families", "with government loans", "through part-time work", "with university scholarships"], answer: "B", why: "Most English students pay fees of over nine thousand pounds a year, usually funded by government loans repaid after graduation.", quote: "usually funded by government loans", para: "\"How do most students pay\" = \"most students pay fees ... usually funded by\"; \"government loans\" is the same", trap: "A (families) may be true in real life, but the text does not say it. C (part-time work) is mentioned later for students in free-tuition countries.", tip: "Do not answer from what is common in real life; answer only from what the passage states." },
              { n: 28, text: "What message does free tuition send, according to supporters?", options: ["that research is important", "that university is open to poorer students", "that graduates earn more", "that taxes should be lower"], answer: "B", why: "Supporters say free tuition tells young people from poorer families that university is for them too.", quote: "university is for them too", para: "\"university is open to poorer students\" = telling \"young people from poorer families that university is for them too\"", trap: "C (graduates earn more) is also in the supporters' paragraph, but it is an argument for free tuition, not the \"message\" it sends.", tip: "If several options appear in the same paragraph, match the exact noun in the question (here \"message\")." },
              { n: 29, text: "Why do some economists see free tuition as unfair?", options: ["It reduces the quality of teaching.", "It uses everyone's taxes to help people who are often better-off.", "It attracts too many international students.", "It makes degrees less valuable."], answer: "B", why: "Some economists say free tuition uses taxes from everyone, including non-graduates, to support people who often earn above-average salaries.", quote: "a transfer from the less well-off to the better-off", para: "\"everyone's taxes\" = \"taxes paid by everyone\"; \"people who are often better-off\" = \"the better-off\"", trap: "C is wrong: international students appear only in paragraph 1 about Germany and Norway, not as the economists' reason.", tip: "Check that an option is given as the reason the question asks about, not just mentioned somewhere." },
              { n: 30, text: "What happened in England after fees were increased?", options: ["Fewer poor students applied.", "More students from disadvantaged backgrounds went to university.", "Universities reduced their courses.", "The government stopped giving loans."], answer: "B", why: "After fees rose in England, the number of students from disadvantaged backgrounds actually went up, probably because of the loan repayment rules.", quote: "the number of students from disadvantaged backgrounds actually rose", para: "\"More students from disadvantaged backgrounds went to university\" = \"the number of students from disadvantaged backgrounds actually rose\"", trap: "A (fewer poor students) is what most people would expect, and the word \"actually\" shows the result was the opposite of that.", tip: "\"Actually\" often signals a surprising result that goes against the obvious answer." },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "The critics' argument about fairness should be taken seriously.", answer: "YES", why: "The writer says the critics' fairness argument is difficult to dismiss, which means the writer takes it seriously.", quote: "I find this argument difficult to dismiss", para: "\"should be taken seriously\" = \"difficult to dismiss\"", trap: "The writer adds \"but I am not convinced that high fees are the answer\", which may lead you to NO. That doubt is about high fees, not about the critics' point.", tip: "A double negative like \"difficult to dismiss\" expresses agreement, so turn it into a positive." },
              { n: 32, text: "High fees are the best way to make higher education fair.", answer: "NO", why: "The writer is not convinced that high fees are the answer and later recommends a middle way between free and expensive.", quote: "I am not convinced that high fees are the answer", para: "\"High fees are the best way\" contradicts \"I am not convinced that high fees are the answer\"", trap: "Paragraph 4 says poorer students' numbers rose after fees increased, which seems to support high fees. The writer then adds that fear of debt puts some people off.", tip: "Do not take one piece of evidence as the writer's conclusion; look for the writer's stated opinion." },
              { n: 33, text: "German universities offer better teaching than English ones.", answer: "NOT GIVEN", why: "Germany is mentioned only for its low fees; the writer never compares the teaching quality of German and English universities.", para: "The text says German public universities \"charge little or nothing in tuition fees\"; teaching quality is not discussed.", trap: "Germany and England are both in paragraph 1, so a comparison feels present. The comparison is about cost only, not quality.", tip: "If the text compares two things on one point (cost), it tells you nothing about another point (quality)." },
              { n: 34, text: "Living costs can be a greater obstacle than tuition fees.", answer: "YES", why: "The writer says living costs such as rent and food are often a bigger problem for poorer students than tuition fees.", quote: "are often a bigger problem for poorer students than fees", para: "\"a greater obstacle\" = \"a bigger problem\"; \"Living costs\" is the same in both", trap: "The statement says \"can be\" and the text says \"often\", and some students think these differ. \"Often\" is enough to support \"can be\".", tip: "Weak statements (can, may, sometimes) are supported if the text shows the idea is true at least some of the time." },
              { n: 35, text: "Governments should focus mainly on universities to widen access.", answer: "NO", why: "The writer says governments that want to widen access should, above all, invest more in early education, not focus mainly on universities.", quote: "should invest more in early education", para: "\"focus mainly on universities\" contradicts \"Above all ... invest more in early education\"", trap: "Most of the passage is about university fees, so the statement seems natural. \"Above all\" shows the writer's main priority is early education.", tip: "Compare the priority in the statement (mainly) with the text's priority words (above all, most importantly)." },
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
              36: { a: ["unemployed"], why: "Supporters say graduates tend to earn more, pay more tax and are less likely to be unemployed.", quote: "less likely to be unemployed", para: "\"Graduates are less likely to be\" = \"Graduates ... are less likely to be unemployed\"", trap: "\"Employed\" would give the opposite meaning, so check the prefix \"un-\" carefully when you copy.", tip: "Prefixes like un-, dis- and in- reverse the meaning, so copy them exactly." },
              37: { a: ["income"], why: "English loans are repaid only once graduates earn above a certain income, which may explain why poorer students were not put off.", quote: "above a certain income", para: "\"repaid only above a certain\" = \"repaid only once graduates earn above a certain income\"", trap: "\"Salaries\" appears elsewhere (\"above-average salaries\"), but in the text \"above a certain\" is followed by \"income\".", tip: "If a synonym seems to fit, search for the exact phrase around the gap; the word after it in the text is the answer." },
              38: { a: ["debts"], why: "Surveys suggest that the fear of large debts puts some capable young people off going to university.", quote: "the fear of large debts", para: "\"Fear of ... may discourage\" = \"the fear of large debts does put some capable young people off\"", trap: "\"Large\" comes before \"debts\", but \"large\" alone makes no sense and \"large debts\" is two words. Keep the -s on \"debts\".", tip: "\"Put off\" means discourage; learn phrasal verbs, as notes often replace them with one word." },
              39: { a: ["tax"], why: "The writer suggests that graduates who earn high salaries could contribute through a modest graduate tax.", quote: "a modest graduate tax", para: "\"The writer suggests\" = \"In my view, the most sensible system\"; \"a modest graduate\" is copied", trap: "\"Grants\" is in the same sentence, but grants go to low-income students (Q40); the tax is what graduates pay.", tip: "When two answers come from one sentence, link each gap to who pays and who receives." },
              40: { a: ["grants"], why: "The writer says generous grants for living costs should be available to students from low-income families.", quote: "generous grants for living costs", para: "\"Low-income students should receive generous ... for living costs\" = \"generous grants for living costs should be available to students from low-income families\"", trap: "\"Loans\" are another form of student money in the passage, but loans pay fees and must be repaid; the writer suggests \"grants\" for living costs.", tip: "Notes may reorder a sentence (who receives first), so match the key words, not their position." },
            },
          },
        },
      ],
    },
  ],
};
