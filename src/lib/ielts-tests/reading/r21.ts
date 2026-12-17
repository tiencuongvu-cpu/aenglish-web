import type { ReadingTest } from "../types";

/** Academic Reading Test 21. Original passages written for Aenglish. */
export const R21: ReadingTest = {
  id: "reading-21",
  skill: "reading",
  title: "Academic Reading Test 21",
  topics: ["The rise of the bicycle courier", "How birds survive the winter", "Is handwriting still worth teaching?"],
  level: "Band 5–6",
  passages: [
    {
      title: "Riders of the City",
      subtitle: "Bicycle couriers have carried documents and parcels through busy cities for more than a century.",
      paragraphs: [
        { text: "Long before email and online shopping, businesses in large cities needed a fast way to send letters and documents across town. In the late nineteenth century, boys on foot or on bicycles carried telegrams from telegraph offices to homes and businesses. In New York, the telegraph company Western Union employed thousands of these young messengers, some as young as twelve." },
        { text: "The modern bicycle courier industry began in the 1970s and 1980s, especially in cities such as New York, San Francisco and London. Traffic in city centres had become so heavy that a cyclist could often deliver a document faster than a van or taxi. Law firms, banks and advertising agencies were among the most important customers, because they regularly needed contracts and designs delivered on the same day." },
        { text: "Couriers were usually paid for each delivery rather than by the hour, so the faster they rode, the more they earned. This encouraged a culture of speed and risk-taking, and couriers developed a reputation for riding fast through traffic. Many used simple bicycles with a single gear, which were cheap to maintain and less attractive to thieves. A distinctive courier style also appeared, with large shoulder bags and radios used to receive instructions from a central office." },
        { text: "The arrival of fax machines and later email in the 1990s was expected to destroy the industry, and many courier companies did close. In London, the number of bicycle couriers is estimated to have fallen from around 2,000 in the late 1980s to only a few hundred by the early 2000s. Documents that once had to be carried by hand could now be sent in seconds." },
        { text: "In recent years, however, bicycles have returned to city streets in a new form. The growth of online shopping and food delivery apps has created huge demand for fast local deliveries. Some companies now use cargo bikes, which have a large box at the front or back and can carry loads of up to 250 kilograms, often with the help of an electric motor. Studies in European cities suggest that cargo bikes can make deliveries in city centres faster than vans, because they do not get stuck in traffic and can park more easily." },
        { text: "Not everything about the new delivery economy is positive. Many riders work for apps as self-employed workers, which means they often have no sick pay or holiday pay, and their earnings can vary greatly from week to week. Riders have organised protests in several countries to demand better conditions. Even so, many city authorities are encouraging cargo bikes, as they produce no exhaust fumes and take up less road space than vans." },
      ],
      sections: [
        {
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.",
          group: {
            kind: "tfng",
            items: [
              { n: 1, text: "Some telegram messengers in New York were children.", answer: "TRUE", why: "Some were as young as twelve.", quote: "some as young as twelve", para: "\"children\" in the question = \"as young as twelve\" in the text", trap: "The text never uses the word \"children\", so a word-matching reader may say NOT GIVEN. An age of twelve is the same idea.", tip: "TRUE often means the same fact in different words. Look for the idea, not the same word." },
              { n: 2, text: "Banks were among the main users of bicycle couriers.", answer: "TRUE", why: "Law firms, banks and advertising agencies were important customers.", quote: "Law firms, banks and advertising agencies were among the most important customers", para: "\"among the main users\" = \"among the most important customers\"", trap: "Banks appear in a list with law firms and advertising agencies; some readers think one item in a list is not \"main\". The list itself is the main customers.", tip: "When a question names one item from a list, check what the whole list is said to be." },
              { n: 3, text: "Most couriers received a fixed hourly wage.", answer: "FALSE", why: "They were usually paid for each delivery rather than by the hour.", quote: "paid for each delivery rather than by the hour", para: "\"a fixed hourly wage\" is the opposite of \"paid for each delivery rather than by the hour\"", trap: "The word \"hour\" appears in the text, but inside \"rather than\", which rejects it.", tip: "Watch for \"rather than\", \"instead of\" and \"not\": they turn a matching word into a FALSE." },
              { n: 4, text: "Single-gear bicycles were popular partly because they were less likely to be stolen.", answer: "TRUE", why: "They were less attractive to thieves.", quote: "less attractive to thieves", para: "\"less likely to be stolen\" = \"less attractive to thieves\"", trap: "The first reason given is that they were cheap to maintain, so some readers stop there. The question says \"partly\", so a second reason is enough.", tip: "\"Partly\" in a statement means you only need one of the reasons to match." },
              { n: 5, text: "Courier companies in London were the first to use radios.", answer: "NOT GIVEN", why: "Radios are mentioned, but not who used them first.", para: "The text says couriers \"used radios\" but says nothing about who used them first.", trap: "London and radios are both in the passage, so the statement feels familiar. Nothing compares cities or says \"first\".", tip: "Words like \"first\", \"only\" and \"most\" need their own support in the text; without it the answer is NOT GIVEN." },
              { n: 6, text: "All courier companies closed after email became common.", answer: "FALSE", why: "Many courier companies did close, not all.", quote: "many courier companies did close", para: "\"All courier companies closed\" contradicts \"many courier companies did close\"", trap: "The text does describe closures, so it is tempting to say TRUE. \"Many\" is not \"all\".", tip: "Check quantity words: all, many, some, few. A change of quantity usually makes the answer FALSE." },
              { n: 7, text: "Food delivery riders always receive holiday pay.", answer: "FALSE", why: "They often have no sick pay or holiday pay.", quote: "they often have no sick pay or holiday pay", para: "\"always receive holiday pay\" contradicts \"often have no ... holiday pay\"", trap: "\"Often\" might look too weak to contradict the statement, but \"always\" is disproved if riders often go without.", tip: "An absolute word (always, never) is FALSE as soon as the text shows exceptions." },
            ],
          },
        },
        {
          instruction: "Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD AND/OR A NUMBER",
            title: "Bicycle couriers",
            lines: [
              "- 19th century: messengers carried {8}",
              "- 1970s–80s: heavy {9} made bicycles faster than vans",
              "- typical equipment: large shoulder {10} and radios",
              "- London: about {11} couriers in the late 1980s",
              "- cargo bikes can carry up to {12} kilograms",
              "- cities like cargo bikes because they produce no exhaust {13}",
            ],
            answers: {
              8: { a: ["telegrams"], why: "In the nineteenth century, boys on foot or on bicycles carried telegrams across the city.", quote: "carried telegrams from telegraph offices", para: "\"messengers carried\" in the notes = \"boys ... carried telegrams\" in the text", trap: "\"Letters\" and \"documents\" appear in the sentence before, but those describe what businesses needed, not what the boys carried.", tip: "Read the words just before and after the gap in the notes and find the same grammar slot in the text." },
              9: { a: ["traffic"], why: "Traffic had become so heavy that cyclists were faster.", quote: "Traffic in city centres had become so heavy", para: "\"heavy ... made bicycles faster\" = \"Traffic ... had become so heavy that a cyclist could often deliver ... faster\"", trap: "\"Cities\" or \"centres\" also come before \"heavy\" in the text, but the gap needs the noun that is heavy.", tip: "Note the word class the gap needs (here a noun after \"heavy\") before you scan." },
              10: { a: ["bags"], why: "The passage lists large shoulder bags as standard courier equipment, with radios.", quote: "large shoulder bags", para: "\"typical equipment\" = what couriers \"used\"; the notes copy \"large shoulder\" and leave the noun out", trap: "Writing \"shoulder bags\" breaks nothing in meaning but repeats a word already in the notes; the gap only needs \"bags\".", tip: "Do not repeat words already printed next to the gap; write only the missing word." },
              11: { a: ["2,000", "2000"], why: "Around 2,000 in the late 1980s.", quote: "from around 2,000 in the late 1980s", para: "\"in the late 1980s\" matches the text exactly; the number before it is the answer", trap: "Two numbers are close together: about 2,000 then, and \"a few hundred\" later. The date in the notes tells you which one.", tip: "When a sentence has two figures, use the date or time word in the question to choose." },
              12: { a: ["250"], why: "Cargo bikes can carry up to 250 kilograms.", quote: "loads of up to 250 kilograms", para: "\"can carry up to\" = \"can carry loads of up to\"", trap: "Do not add \"kg\" or \"kilograms\": the unit is already printed after the gap.", tip: "Check whether the unit is printed after a number gap; if it is, write the number only." },
              13: { a: ["fumes"], why: "Cities welcome cargo bikes partly because they produce no exhaust fumes.", quote: "they produce no exhaust fumes", para: "\"produce no exhaust ...\" is copied from the text, so the next word fills the gap", trap: "\"Pollution\" fits the meaning but is not the word in the passage; IELTS gap answers must be words from the text.", tip: "For note completion, copy the exact word from the passage, even if a synonym seems more natural." },
            },
          },
        },
      ],
    },
    {
      title: "Getting Through the Cold",
      subtitle: "Winter is a difficult time for birds. Different species have found very different ways to survive it.",
      paragraphs: [
        { label: "A", text: "For small birds, winter presents a serious challenge. Days are short, so there is less time to find food, and nights are long and cold. A small bird such as a blue tit, which weighs only about eleven grams, can lose up to ten per cent of its body weight in a single winter night simply by keeping warm. It must eat enough during the day to build up the fat reserves it needs to survive until morning." },
        { label: "B", text: "One solution is to leave. Around half of all bird species that breed in Europe migrate south for the winter, some travelling thousands of kilometres to Africa. Migration is dangerous and uses enormous amounts of energy, but it allows birds to spend the winter where food is plentiful. Swallows, for example, feed on flying insects, which almost disappear in northern Europe in winter, so they have little choice but to move." },
        { label: "C", text: "Birds that stay behind use a range of strategies to keep warm. Feathers provide excellent insulation, and many birds grow extra feathers before winter. When it is very cold, birds fluff up their feathers to trap a layer of warm air close to the body. They may also tuck their beaks into their feathers and stand on one leg to reduce the amount of heat lost from their bare skin." },
        { label: "D", text: "Some species save energy by sharing body heat. Wrens, which are among the smallest birds in Britain, sometimes gather in large numbers in a single nest box or hole on cold nights. In one famous record, more than sixty wrens were found sleeping together in one box. By pressing close together, each bird loses less heat than it would alone." },
        { label: "E", text: "Other birds prepare for winter by storing food. Jays bury acorns in autumn, hiding thousands of them in different places, and return to dig them up months later, even when the ground is covered with snow. Research suggests that jays have an excellent spatial memory, and they appear to remember the location of a large proportion of their hidden food. The acorns they fail to recover may grow into new oak trees, so jays play an important role in spreading forests." },
        { label: "F", text: "A few species can lower their body temperature at night to save energy, a state known as torpor. Hummingbirds in the Americas are the best-known example: on cold nights their body temperature can drop by more than twenty degrees, and their heart rate slows dramatically. In the morning they warm up again by shivering. This ability is rare among birds in northern Europe, although some small species are able to lower their temperature slightly." },
        { label: "G", text: "People can help birds in winter in simple ways. Providing high-energy food such as seeds and fat balls helps birds build up their reserves, and fresh water is important when ponds are frozen. However, experts advise that bird feeders should be cleaned regularly, as diseases can spread quickly where many birds gather to feed." },
      ],
      sections: [
        {
          instruction: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.",
          group: {
            kind: "headings",
            options: [
              { key: "i", text: "Keeping warm together" },
              { key: "ii", text: "Saving food for later" },
              { key: "iii", text: "Ways humans can support birds" },
              { key: "iv", text: "The cost of a cold night" },
              { key: "v", text: "Using feathers and body position" },
              { key: "vi", text: "Escaping to warmer places" },
              { key: "vii", text: "Slowing the body down" },
              { key: "viii", text: "Why some birds sing in winter" },
              { key: "ix", text: "Birds that change colour" },
            ],
            items: [
              { n: 14, text: "Paragraph A", answer: "iv", why: "Paragraph A shows how much one cold night costs a small bird: a blue tit can lose a tenth of its body weight just keeping warm.", quote: "can lose up to ten per cent of its body weight in a single winter night", para: "\"The cost of a cold night\" = a bird \"can lose up to ten per cent of its body weight in a single winter night\"", trap: "\"build up the fat reserves\" may make heading ii (Saving food for later) look right, but storing food is paragraph E; here fat is the bird's own energy for the night.", tip: "Read the opening sentences and the main example together; the example (the blue tit) often shows what the paragraph is really about." },
              { n: 15, text: "Paragraph B", answer: "vi", why: "Paragraph B is about birds that leave Europe and fly south to spend the winter where food is plentiful.", quote: "One solution is to leave.", para: "\"Escaping to warmer places\" = \"to leave\" and \"migrate south for the winter\", \"some travelling thousands of kilometres to Africa\"", trap: "Swallows and their insect food are mentioned, so a food heading such as ii may tempt; but the insects only explain why swallows have to leave.", tip: "An opening line such as \"One solution is ...\" usually states the main idea; match the heading to that line." },
              { n: 16, text: "Paragraph C", answer: "v", why: "Paragraph C describes how birds that stay use their feathers and body positions, such as standing on one leg, to keep warm.", quote: "fluff up their feathers", para: "\"Using feathers\" = \"grow extra feathers\", \"fluff up their feathers\"; \"body position\" = \"tuck their beaks\" and \"stand on one leg\"", trap: "Heading i (Keeping warm together) also sounds right because C is about keeping warm, but nothing here is done in a group; sharing heat is paragraph D.", tip: "When two headings share an idea like \"warm\", decide by the other part: together, or feathers and body position." },
              { n: 17, text: "Paragraph D", answer: "i", why: "Paragraph D shows wrens crowding into one nest box so that each bird loses less heat than it would alone.", quote: "save energy by sharing body heat", para: "\"Keeping warm together\" = \"sharing body heat\" and \"By pressing close together, each bird loses less heat\"", trap: "The nest box might suggest iii (Ways humans can support birds), but people are not mentioned in D; the birds themselves crowd together.", tip: "Do not let one striking number or example pull you away; ask what general point the example proves." },
              { n: 18, text: "Paragraph E", answer: "ii", why: "Paragraph E explains that jays bury acorns in autumn and dig them up months later, so they store food for the winter.", quote: "prepare for winter by storing food", para: "\"Saving food for later\" = \"storing food\" and \"return to dig them up months later\"", trap: "The end of E says lost acorns grow into oak trees, which looks like a new topic; it is only a side effect, and no heading is about forests.", tip: "The heading must cover most of the paragraph, so do not choose it from a side point in the last sentence." },
              { n: 19, text: "Paragraph F", answer: "vii", why: "Paragraph F describes torpor, in which a bird lowers its body temperature and heart rate at night to save energy.", quote: "a state known as torpor", para: "\"Slowing the body down\" = \"lower their body temperature\" and \"their heart rate slows dramatically\"", trap: "Cold nights might suggest iv (The cost of a cold night), but F describes a way to survive the night, not its cost, and iv already fits A.", tip: "Do the paragraphs you are sure of first, then cross out those headings so fewer choices are left for the hard ones." },
              { n: 20, text: "Paragraph G", answer: "iii", why: "Paragraph G gives simple things people can do, such as putting out seeds, fat balls and fresh water, to help birds in winter.", quote: "People can help birds in winter in simple ways.", para: "\"Ways humans can support birds\" = \"People can help birds in winter in simple ways\"", trap: "The warning about diseases at feeders might suggest a heading about danger, but it is advice inside the main topic of helping birds.", tip: "A \"However\" sentence near the end often adds a warning; check that it does not change the main idea before you choose." },
            ],
          },
        },
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 21, text: "Why do swallows migrate?", options: ["Their nests are destroyed by snow.", "The insects they eat almost disappear in winter.", "They cannot grow extra feathers.", "They need to breed in Africa."], answer: "B", why: "Swallows eat flying insects, and these insects almost disappear in northern Europe in winter, so the birds must move.", quote: "which almost disappear in northern Europe in winter", para: "\"The insects they eat\" = \"feed on flying insects\"; \"almost disappear in winter\" is nearly the same words", trap: "D (They need to breed in Africa) uses \"Africa\" from the paragraph, but birds that breed in Europe go to Africa for the winter, not to breed.", tip: "An option that reuses a word from the text (like \"Africa\") may change its meaning; check the whole idea, not one word." },
              { n: 22, text: "What does the passage say about jays?", options: ["They forget most of their food.", "They help oak trees spread.", "They store food only in trees.", "They migrate when it snows."], answer: "B", why: "Acorns that jays fail to dig up may grow into oak trees, so the passage says jays help forests spread.", quote: "jays play an important role in spreading forests", para: "\"help oak trees spread\" = \"play an important role in spreading forests\"", trap: "A (They forget most of their food) is the opposite of the text: jays remember \"a large proportion\". Only the acorns they \"fail to recover\" grow.", tip: "Look for options that turn the text upside down, such as \"forget most\" against \"remember a large proportion\"." },
              { n: 23, text: "How do hummingbirds warm up in the morning?", options: ["by sitting in the sun", "by eating nectar", "by shivering", "by flying fast"], answer: "C", why: "The passage says plainly that in the morning hummingbirds warm up again by shivering.", quote: "they warm up again by shivering", para: "\"How do hummingbirds warm up in the morning?\" = \"In the morning they warm up again by shivering\"", trap: "A (by sitting in the sun) is a common-sense way to warm up, but the passage never says it; choose what the text states.", tip: "Do not choose an option just because it is true in real life; the answer must be stated in the passage." },
            ],
          },
        },
        {
          instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
            lines: [
              "_ A blue tit weighs about {24} grams.",
              "_ More than {25} wrens were once found in a single nest box.",
              "_ Bird feeders should be cleaned often because {26} can spread quickly.",
            ],
            answers: {
              24: { a: ["11", "eleven"], why: "The passage says a blue tit weighs only about eleven grams, so the answer is eleven (11).", quote: "weighs only about eleven grams", para: "\"A blue tit weighs about ... grams\" = \"A small bird such as a blue tit ... weighs only about eleven grams\"", trap: "\"ten per cent\" comes in the same sentence, but that is the weight lost in one night, not the bird's weight.", tip: "A number can be written in figures (11) or words (eleven); figures are quicker and avoid spelling mistakes." },
              25: { a: ["60", "sixty"], why: "In one famous record, more than sixty wrens were found sleeping together in one nest box.", quote: "more than sixty wrens were found sleeping together in one box", para: "\"were once found in a single nest box\" = \"In one famous record ... were found sleeping together in one box\"", trap: "\"in large numbers\" in the sentence before is not a figure; the gap needs the exact number, sixty, and \"More than\" is already printed.", tip: "If \"more than\" or \"about\" is printed before the gap, write only the number that follows it in the text." },
              26: { a: ["diseases"], why: "Feeders should be cleaned regularly because diseases can spread quickly where many birds gather to feed.", quote: "diseases can spread quickly where many birds gather to feed", para: "\"cleaned often\" = \"cleaned regularly\"; \"because\" = \"as\"; \"can spread quickly\" is copied", trap: "\"birds\" also comes after \"spread quickly where many\", but birds are what gather; diseases are what spread.", tip: "Copy the exact form of the word, including a plural -s, because a different form can be marked wrong." },
            },
          },
        },
      ],
    },
    {
      title: "The Case for the Pen",
      subtitle: "As children spend more time typing, some schools have reduced the time spent teaching handwriting. An education writer considers whether this is wise.",
      paragraphs: [
        { text: "For most of the last two centuries, learning to write neatly by hand was a central part of primary education. Today, children are as likely to type on a tablet as to pick up a pencil, and adults in many jobs rarely write anything longer than a shopping list by hand. Some education systems have responded by reducing or removing handwriting lessons, particularly the teaching of joined-up writing. I understand the reasons for this change, but I believe it may be a mistake." },
        { text: "The most persuasive evidence concerns learning. Several studies have found that students who take notes by hand remember lectures better than those who type. One explanation is that people can type almost as fast as a speaker talks, so they tend to copy words without thinking about them. Writing by hand is slower, which forces the writer to select the main ideas and put them into their own words. This extra mental effort appears to help understanding and memory." },
        { text: "Handwriting also seems to play a role in learning to read. Research with young children has found that those who practise writing letters by hand recognise them more quickly than those who learn to type them. Brain scans suggest that forming letters by hand activates areas of the brain linked with reading more strongly than typing does. It is important not to exaggerate these findings, as many of the studies are small, but they point in a consistent direction." },
        { text: "There are also practical arguments. Many important exams are still taken on paper, and students who write slowly may be unable to show everything they know in the time available. Handwriting is also useful in everyday situations where no device is available, and for writing quick notes, cards and messages. However, I accept that the argument for joined-up writing is weaker than the argument for clear printed letters. What matters most is that children can write legibly and at a reasonable speed." },
        { text: "None of this means that typing is unimportant. Children clearly need to be able to type efficiently, and for some students with physical difficulties or conditions such as dyslexia, typing can remove barriers to expressing their ideas. Schools should teach both skills. The question is one of balance, and of timing: the evidence suggests that handwriting is most valuable in the early years of school, when children are learning to read and to organise their thoughts." },
        { text: "My concern is that handwriting is being reduced not because of evidence but because of pressure on timetables and a belief that it is old-fashioned. A decision with such long-term effects should be based on research. If handwriting does support reading and learning, as the evidence increasingly suggests, then removing it from the curriculum could have costs that will not become clear for many years." },
      ],
      sections: [
        {
          instruction: "Choose the correct letter, A, B, C or D.",
          group: {
            kind: "mcq",
            items: [
              { n: 27, text: "What is the writer's opinion of reducing handwriting lessons?", options: ["It is necessary because of new technology.", "It may be a mistake.", "It should happen more quickly.", "It is popular with teachers."], answer: "B", why: "In the first paragraph the writer understands the reasons for cutting handwriting lessons but says the change may be a mistake.", quote: "I believe it may be a mistake", para: "\"the writer's opinion\" = \"I believe\"; \"It may be a mistake\" is copied", trap: "A (necessary because of new technology) repeats the reasons the writer says \"I understand\", but understanding a reason is not agreeing with it.", tip: "For opinion questions, find \"I believe\", \"in my view\" or \"I would argue\"; the writer's own view follows." },
              { n: 28, text: "Why might typed notes be less effective?", options: ["Typing is tiring.", "People tend to copy words without thinking.", "Laptops are distracting.", "Typed notes are harder to read."], answer: "B", why: "People can type almost as fast as a speaker talks, so they copy words without thinking about them.", quote: "they tend to copy words without thinking about them", para: "\"less effective\" is explained by \"they tend to copy words without thinking about them\"", trap: "C (Laptops are distracting) is a popular belief, but the passage never mentions distraction.", tip: "For a \"why\" question, look for cause words such as \"because\", \"so\" or \"One explanation is\"." },
              { n: 29, text: "What does the writer say about the research on reading?", options: ["It is conclusive.", "It is based only on adults.", "The studies are small but consistent.", "It shows typing is better."], answer: "C", why: "The writer warns that many of the studies are small, but says they all point in the same direction.", quote: "many of the studies are small, but they point in a consistent direction", para: "\"small but consistent\" = \"many of the studies are small, but they point in a consistent direction\"", trap: "A (conclusive) goes too far: the writer says \"It is important not to exaggerate these findings\". B is wrong because the research is with young children.", tip: "Be careful with strong options like \"conclusive\" when the writer uses careful words such as \"suggest\" or \"not exaggerate\"." },
              { n: 30, text: "According to the writer, handwriting is most valuable", options: ["at university.", "in the early years of school.", "for adults at work.", "for students with dyslexia."], answer: "B", why: "The writer says the evidence shows handwriting matters most in the early years, when children learn to read and organise thoughts.", quote: "handwriting is most valuable in the early years of school", para: "\"most valuable\" and \"in the early years of school\" are both copied from the text", trap: "D (students with dyslexia) uses a word from the same paragraph, but dyslexia is given as a case where typing helps, not handwriting.", tip: "When an option names a group from the text, check which skill the text links that group to." },
            ],
          },
        },
        {
          instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Write YES if the statement agrees with the claims of the writer, NO if the statement contradicts the claims of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this.",
          group: {
            kind: "ynng",
            items: [
              { n: 31, text: "The case for joined-up writing is as strong as the case for clear printing.", answer: "NO", why: "The writer says the argument for joined-up writing is weaker, so the two cases are not equally strong.", quote: "the argument for joined-up writing is weaker", para: "\"as strong as the case for clear printing\" contradicts \"weaker than the argument for clear printed letters\"", trap: "The writer supports handwriting in general, so YES may seem likely; but on joined-up writing the writer gives ground (\"I accept\").", tip: "Notice concession words like \"I accept\" or \"admittedly\": the writer may disagree with part of their own side." },
              { n: 32, text: "Typing can help some students with physical difficulties.", answer: "YES", why: "The writer says that typing can remove barriers for students with physical difficulties or dyslexia.", quote: "typing can remove barriers to expressing their ideas", para: "\"help some students with physical difficulties\" = \"for some students with physical difficulties ... typing can remove barriers\"", trap: "Because the writer defends handwriting, NO may seem likely; but this paragraph says plainly that typing has real benefits.", tip: "Judge each statement by its own sentence; a writer who prefers one side can still agree with points for the other." },
              { n: 33, text: "Schools should stop teaching typing.", answer: "NO", why: "The writer says schools should teach both skills, so stopping typing lessons goes against the writer's view.", quote: "Schools should teach both skills.", para: "\"stop teaching typing\" contradicts \"Schools should teach both skills\" and \"Children clearly need to be able to type efficiently\"", trap: "Some choose NOT GIVEN because typing lessons are never discussed directly, but \"teach both skills\" clearly includes typing.", tip: "A NO can come from a positive sentence: \"teach both\" contradicts \"stop teaching one\"." },
              { n: 34, text: "Handwriting lessons are more expensive than typing lessons.", answer: "NOT GIVEN", why: "The writer mentions pressure on timetables but never compares the money cost of handwriting and typing lessons.", para: "The text talks about \"pressure on timetables\" and future \"costs\" to learning, but says nothing about the price of lessons.", trap: "\"costs\" appears in the last sentence, but it means future harm to children's learning, not how expensive lessons are.", tip: "A word like \"cost\" can appear with another meaning; check the text uses it about the same thing as the statement." },
              { n: 35, text: "Decisions about handwriting should be based on research.", answer: "YES", why: "The writer states that a decision with such long-term effects should be based on research, not on timetables or fashion.", quote: "A decision with such long-term effects should be based on research", para: "\"Decisions about handwriting\" = \"A decision with such long-term effects\"; \"should be based on research\" is copied", trap: "The writer says handwriting is being cut \"not because of evidence\"; this criticises what is happening now, but it still agrees decisions should use research.", tip: "When the writer criticises what is happening, ask what they say should happen instead; that is their claim." },
            ],
          },
        },
        {
          instruction: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.",
          group: {
            kind: "gap",
            limit: "ONE WORD ONLY",
            title: "Handwriting and learning",
            lines: [
              "_ Writing by hand is {36}, so writers must choose the main ideas.",
              "_ Young children who write letters by hand {37} them more quickly.",
              "_ Many exams are still taken on {38}.",
              "_ Children should be able to write {39} and at a reasonable speed.",
              "_ The writer thinks handwriting is being cut because of pressure on {40}.",
            ],
            answers: {
              36: { a: ["slower"], why: "Writing by hand is slower than typing, and this forces the writer to select the main ideas.", quote: "Writing by hand is slower", para: "\"so writers must choose the main ideas\" = \"which forces the writer to select the main ideas\"", trap: "\"slow\" may come to mind, but the text uses the comparative \"slower\"; copy the word as it appears.", tip: "In a summary, use the result after the gap (\"so writers must ...\") to find the cause in the text." },
              37: { a: ["recognise", "recognize"], why: "Children who practise writing letters by hand recognise them more quickly than children who learn to type them.", quote: "recognise them more quickly", para: "\"Young children who write letters by hand\" = \"those who practise writing letters by hand\"; \"them more quickly\" is copied", trap: "\"read\" fits the topic, but the text's verb is \"recognise\". Both spellings, recognise and recognize, are accepted.", tip: "When the gap is a verb, take the verb from the text and keep the form that fits the sentence (no -s or -ed here)." },
              38: { a: ["paper"], why: "The writer says many important exams are still taken on paper, so slow writers may not show all they know.", quote: "Many important exams are still taken on paper", para: "\"Many exams are still taken on\" = \"Many important exams are still taken on paper\"", trap: "\"time\" comes in the same sentence (\"in the time available\"), but it is about speed, not where exams are taken.", tip: "When most of the summary sentence is copied, the answer is simply the next word in the text; check it makes sense." },
              39: { a: ["legibly"], why: "What matters most, the writer says, is that children write legibly (clearly enough to read) and at a reasonable speed.", quote: "children can write legibly and at a reasonable speed", para: "\"should be able to write ... and at a reasonable speed\" = \"can write legibly and at a reasonable speed\"", trap: "\"neatly\" (used in paragraph 1) has a similar meaning, but the word joined to \"at a reasonable speed\" is \"legibly\".", tip: "If the gap comes before \"and\", find the same \"and\" phrase in the text; the word before it is your answer." },
              40: { a: ["timetables"], why: "The writer thinks handwriting is being cut because of pressure on timetables and a belief that it is old-fashioned.", quote: "pressure on timetables", para: "\"being cut\" = \"being reduced\"; \"because of pressure on\" is copied", trap: "\"evidence\" comes just before (\"not because of evidence\"), but the writer says evidence is NOT the reason.", tip: "In \"not because of X but because of Y\", the real reason is Y." },
            },
          },
        },
      ],
    },
  ],
};
