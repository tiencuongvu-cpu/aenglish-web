import type { Task2Prompt } from "../types";

const CAUSE_SOLUTION =
  "This question has two parts. Answer BOTH, one per body paragraph. The best essays link them: each solution should fix a cause you explained, so the essay reads as one logical argument.";

export const TASK2_PROBLEM_B: Task2Prompt[] = [
  {
    id: "t2-problem-10",
    task: 2,
    type: "problem",
    topic: "culture",
    title: "Disappearing languages",
    prompt:
      "Many of the world's languages are disappearing, as fewer young people learn to speak them.\n\nWhy is this happening? What can be done to protect these languages?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: economic pressure to speak a dominant language (jobs, education), migration to cities, media and the internet in global languages, past policies or stigma.",
        "Solutions matched: bilingual schooling, giving the language value (media, apps, official use), recording speakers, family transmission.",
      ],
      thesis: "Languages disappear mainly because dominant languages bring economic opportunity, so protection must make minority languages useful and visible again, especially in schools and media.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; preview causes and solutions.", develop: [] },
        { role: "Body 1", idea: "Causes: jobs and education in the majority language; migration; media.", develop: ["Example: parents choose not to pass their language on, hoping children will succeed."] },
        { role: "Body 2", idea: "Solutions matched.", develop: ["Bilingual education from early childhood.", "Media, apps and public signs in the language; record older speakers."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["minority languages", "a dominant language", "pass on", "bilingual education", "cultural identity", "native speakers", "revive"],
    },
    samples: [
      {
        approach: "Economic causes → make the language useful again",
        text: `Linguists estimate that a significant share of the world's languages may no longer be spoken by the end of this century, as young people increasingly abandon the languages of their parents and grandparents. This decline is driven largely by economic and social pressure to use a dominant language, but it can be slowed if minority languages are given a valued place in education and public life.

The main reason why languages disappear is that a more widely spoken language offers greater opportunities. When higher education, well-paid jobs and government services are available only in a national or global language, families understandably see it as the key to success. Many parents who speak a minority language at home therefore choose to speak only the dominant language to their children, hoping to give them an advantage at school. The movement of young people from villages to cities accelerates this process, as they marry partners from other language groups and raise children in a new linguistic environment. Meanwhile, television, social media and video games are dominated by a handful of major languages, so children may come to see their family's language as old-fashioned and irrelevant to modern life.

Since the problem is largely one of value and use, the solutions must make minority languages useful and visible again. The most effective measure is bilingual education, in which young children learn to read and write in their local language as well as the national one, which research suggests does not harm their progress in either. Governments can also give these languages official status, using them on road signs, in local government and in public broadcasting, so that speaking them becomes a normal part of public life rather than something confined to the home. Finally, modern technology can work in their favour: recording older native speakers, creating dictionaries and learning apps, and supporting young creators who make music or videos in the language can make it attractive to a new generation.

In conclusion, languages are dying mainly because dominant languages offer greater economic opportunity, but bilingual schooling, official recognition and modern media can give them renewed value and help them survive.`,
        notes: {
          ta: "Both parts of the question are answered fully, and the solutions are explicitly linked to the causes ('Since the problem is largely one of value and use, the solutions must…'). Ideas are specific, realistic and well developed.",
          cc: "Clear structure with cause and solution paragraphs. Cohesive devices are varied and natural ('therefore', 'accelerates this process', 'Meanwhile', 'The most effective measure', 'Finally'), and the link between paragraphs is excellent.",
          lr: "Precise vocabulary: 'linguists', 'abandon', 'a dominant language', 'linguistic environment', 'a handful of major languages', 'official status', 'public broadcasting', 'confined to the home', 'renewed value'.",
          gra: "Accurate, varied structures: participle clauses ('hoping to give them an advantage'), relative clauses with 'in which', 'so that' clause of purpose, and a list of gerund subjects ('recording…, creating…, and supporting… can make…'). Error-free.",
        },
        study: {
          grammar: [
            ["'The main reason why … is that …'", "The main reason why languages disappear is that a more widely spoken language offers greater opportunities", "A clear, formal way to introduce the main cause."],
            ["List of gerund phrases as subject", "recording older native speakers, creating dictionaries and learning apps, and supporting young creators… can make it attractive", "Several actions together form the subject of one verb."],
            ["'Since' + cause to link paragraphs", "Since the problem is largely one of value and use, the solutions must make minority languages useful and visible again", "Connects your solutions directly to the cause."],
          ],
          vocab: [
            ["abandon", "stop using or doing something completely"],
            ["accelerates", "makes something happen faster"],
            ["irrelevant", "not connected or important"],
            ["confined", "kept within limits"],
            ["linguistic", "relating to language"],
          ],
          phrases: ["a dominant language", "the key to success", "a handful of major languages", "official status", "public broadcasting", "work in their favour"],
          idioms: [["work in their favour", "help them; give them an advantage"]],
          sentences: ["The main reason why languages disappear is that a more widely spoken language offers greater opportunities.", "Since the problem is largely one of value and use, the solutions must make minority languages useful and visible again."],
        },
      },
      {
        approach: "Social causes → families and communities",
        text: `Across the world, many smaller languages are spoken mainly by older people, while their grandchildren grow up speaking only a national or international language. This trend is caused by a combination of social pressure, changing lifestyles and a lack of practical support, and reversing it requires action from both governments and communities.

One important cause is the stigma that has long been attached to some minority languages. In the past, children in many countries were discouraged or even punished for speaking their home language at school, and some adults still associate their mother tongue with poverty or a lack of education. As a result, they may feel embarrassed to use it in public and decide not to pass it on. In addition, modern lifestyles reduce the contact between generations through which languages have traditionally been transmitted. Grandparents, who were once the main speakers in many households, now often live far away, and children spend much of their free time with screens rather than listening to stories told by older relatives. Without daily use in the family, a language can disappear within two or three generations.

To protect these languages, the first step is to change attitudes. Schools and the media can celebrate linguistic diversity, presenting the ability to speak two languages as a skill and a source of pride rather than a sign of backwardness. Communities themselves also have a vital role. Some have successfully organised 'language nests', where young children spend time with fluent older speakers who care for them entirely in the traditional language, rebuilding the link between generations that modern life has weakened. Summer camps, storytelling evenings and local radio programmes can create further opportunities for young people to hear and use the language in enjoyable settings. Governments can support these efforts with funding and training for teachers, but they cannot succeed without families who choose to speak the language at home.

In conclusion, minority languages are declining because of past stigma and weaker links between generations, and they can best be protected by changing attitudes and creating new opportunities for children to hear them from fluent speakers.`,
        notes: {
          ta: "Both questions are answered in full, and the solutions respond directly to the social causes explained (stigma → change attitudes; weaker links between generations → 'language nests' that rebuild them). Ideas are original and well supported.",
          cc: "Logical progression: two causes in Body 1, linked by 'In addition'; Body 2 begins with 'the first step' and builds through community and government roles. The final sentence of Body 2 shows how the solutions depend on each other.",
          lr: "Sophisticated, accurate vocabulary: 'stigma', 'mother tongue', 'transmitted', 'linguistic diversity', 'a sign of backwardness', 'fluent older speakers', 'rebuilding the link between generations'.",
          gra: "Accurate range: passive ('were discouraged or even punished'), relative clause with 'through which', non-defining relative clause, participle clauses ('presenting the ability… as a skill', 'rebuilding the link…'). Error-free.",
        },
        study: {
          grammar: [
            ["Relative clause with 'through which'", "the contact between generations through which languages have traditionally been transmitted", "Formal relative clause showing the route or means."],
            ["Passive with 'even'", "children in many countries were discouraged or even punished for speaking their home language at school", "'even' adds emphasis to the more surprising action."],
            ["Participle clause to explain a purpose", "where young children spend time with fluent older speakers…, rebuilding the link between generations that modern life has weakened", "The '-ing' clause shows what the action achieves."],
          ],
          vocab: [
            ["stigma", "a feeling of shame linked to something"],
            ["transmitted", "passed from one person to another"],
            ["backwardness", "the state of being old-fashioned and undeveloped"],
            ["fluent", "able to speak a language easily and well"],
            ["diversity", "variety; many different kinds"],
          ],
          phrases: ["mother tongue", "pass it on", "linguistic diversity", "a source of pride", "a sign of backwardness", "the link between generations"],
          sentences: ["Without daily use in the family, a language can disappear within two or three generations.", "To protect these languages, the first step is to change attitudes."],
        },
      },
    ],
  },
  {
    id: "t2-problem-11",
    task: 2,
    type: "problem",
    topic: "cities",
    title: "Young people priced out of housing",
    prompt:
      "In many cities, young people cannot afford to buy or even rent a home.\n\nWhat are the causes of this problem? What solutions can you suggest?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: not enough homes built (planning rules, land), property as investment (second homes, short-term rentals), wages rising slower than prices.",
        "Solutions matched: build more affordable homes, tax empty/second homes and limit short-term lets, help for first-time buyers or social housing.",
      ],
      thesis: "Housing is unaffordable mainly because supply has not kept up with demand and homes are treated as investments; building more and discouraging speculation are the answer.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: shortage of supply; investment demand; wages.", develop: [] },
        { role: "Body 2", idea: "Solutions matched.", develop: [] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["housing shortage", "property investors", "short-term rentals", "first-time buyers", "affordable housing", "planning restrictions", "keep up with demand"],
    },
    samples: [
      {
        approach: "Supply and speculation → build and regulate",
        text: `For many young people in large cities, owning a home has become an unrealistic dream, and even renting a small flat can consume most of their income. This situation is caused mainly by a shortage of housing and by the growing use of homes as investments, and it can be addressed by building more affordable homes and discouraging property speculation.

The most fundamental cause is that the supply of housing has failed to keep up with demand. As jobs and universities concentrate in big cities, more people move there every year, but new construction is often slowed by strict planning regulations, a lack of available land and opposition from existing residents who do not want new buildings nearby. When too many people compete for too few homes, prices inevitably rise. This shortage is made worse by investors. Wealthy individuals and companies increasingly buy flats not to live in but to rent out at high prices or simply to hold as their value grows, and in tourist cities many homes have been converted into short-term holiday rentals. Meanwhile, the wages of young workers have not risen nearly as fast as property prices, so the gap between what they earn and what homes cost continues to widen.

Since the problem is fundamentally one of supply and demand, the solutions should increase supply and reduce speculative demand. Governments can simplify planning procedures, release unused public land for development and require that a proportion of every new project is affordable housing for first-time buyers and low-income tenants. Building more social housing, owned by local authorities and rented at fair prices, would also give young people a secure alternative to the private market. At the same time, higher taxes on second homes and on properties left empty, together with limits on short-term holiday lets in residential areas, would encourage owners to sell or rent their properties to people who actually live in the city.

In conclusion, young people are being priced out of urban housing mainly because of a shortage of homes and investment demand, and governments can help by building more affordable housing and making speculation less profitable.`,
        notes: {
          ta: "Both parts are fully answered, with causes clearly explained and solutions directly matched ('Since the problem is fundamentally one of supply and demand, the solutions should increase supply and reduce speculative demand'). Every solution addresses a named cause.",
          cc: "Logical, cohesive development: the main cause first, then aggravating factors ('This shortage is made worse by investors', 'Meanwhile…'). Body 2 mirrors Body 1, moving from supply solutions to demand solutions ('At the same time').",
          lr: "Precise economic vocabulary: 'property speculation', 'keep up with demand', 'planning regulations', 'short-term holiday rentals', 'release unused public land', 'social housing', 'priced out of urban housing'.",
          gra: "Accurate, complex grammar: 'not to live in but to rent out', passive ('is often slowed', 'have been converted'), subjunctive-like 'require that a proportion… is', reduced relative clause ('owned by local authorities and rented at fair prices'). Error-free.",
        },
        study: {
          grammar: [
            ["'not to … but to …' for purpose contrast", "buy flats not to live in but to rent out at high prices or simply to hold as their value grows", "Shows the real purpose behind an action."],
            ["Reduced relative clause with two participles", "Building more social housing, owned by local authorities and rented at fair prices, would also give young people a secure alternative", "Adds detail compactly."],
            ["'When too many … compete for too few …'", "When too many people compete for too few homes, prices inevitably rise", "A clear, memorable way to explain supply and demand."],
          ],
          vocab: [
            ["consume", "use up"],
            ["speculation", "buying something hoping to sell it later for a profit"],
            ["concentrate", "gather in one place"],
            ["procedures", "official ways of doing something"],
            ["residential", "with homes rather than offices or shops"],
          ],
          phrases: ["an unrealistic dream", "keep up with demand", "planning regulations", "rent out", "social housing", "priced out of urban housing"],
          idioms: [["priced out of", "unable to buy something because it is too expensive"]],
          sentences: ["When too many people compete for too few homes, prices inevitably rise.", "Since the problem is fundamentally one of supply and demand, the solutions should increase supply and reduce speculative demand."],
        },
      },
      {
        approach: "Causes in lifestyle and finance → practical support",
        text: `In many cities around the world, young adults are struggling to find a home they can afford, and many are forced to share crowded flats or live with their parents well into adulthood. This problem has several causes, including high deposits, insecure employment and the concentration of opportunities in a few cities, and it requires a combination of financial support and wider economic planning.

One major obstacle for young people is the large deposit required to buy a home. Even when monthly mortgage payments would be similar to rent, saving tens of thousands of dollars for a deposit is almost impossible for someone who is already spending much of their salary on rent. Insecure employment adds to the difficulty: many young people work on short-term contracts or as freelancers, and banks are often unwilling to lend to them because their income is irregular. Renting is also problematic, since landlords may demand several months' rent in advance and prefer tenants with stable jobs. Finally, the best-paid jobs are often concentrated in a small number of large cities, so young people feel they have no choice but to move to the most expensive places in the country.

These causes point to several practical solutions. To overcome the deposit barrier, governments could offer schemes in which first-time buyers save with a bonus added by the state, or guarantee part of the loan so that banks accept smaller deposits. Laws could limit the amount of rent that landlords can demand in advance and offer longer, more secure tenancies, giving young renters stability. In the longer term, governments should encourage businesses and universities to develop in smaller cities, for example through tax incentives and better transport links, so that young people can build careers in places where housing is cheaper. Remote working, which has become far more common, can also allow some young professionals to earn city salaries while living in more affordable areas.

In conclusion, young people struggle to afford homes because of high deposits, insecure jobs and the concentration of opportunities in expensive cities, and practical financial help combined with more balanced regional development could ease the problem.`,
        notes: {
          ta: "Both parts are answered fully, and the essay offers a fresh angle (deposits, insecure work, regional concentration) with solutions that directly match each cause. Ideas are realistic and well developed.",
          cc: "Clearly organised with logical sequencing ('One major obstacle…', 'Insecure employment adds to the difficulty', 'Finally'). Body 2 begins with 'These causes point to several practical solutions' and presents them in the same order as the causes.",
          lr: "Accurate, topic-specific vocabulary: 'well into adulthood', 'deposit barrier', 'short-term contracts', 'freelancers', 'unwilling to lend', 'in advance', 'secure tenancies', 'tax incentives', 'balanced regional development'.",
          gra: "Accurate range: gerund subject ('saving tens of thousands of dollars… is almost impossible'), relative clauses with 'in which', 'so that' clauses, participle clause ('giving young renters stability'). Error-free.",
        },
        study: {
          grammar: [
            ["'Even when …' for a surprising contrast", "Even when monthly mortgage payments would be similar to rent, saving tens of thousands of dollars for a deposit is almost impossible", "Shows that the problem exists even in good conditions."],
            ["'have no choice but to' + verb", "young people feel they have no choice but to move to the most expensive places in the country", "Expresses that something is necessary, not wanted."],
            ["'so that' + can for purpose", "so that young people can build careers in places where housing is cheaper", "Explains the goal of a long-term solution."],
          ],
          vocab: [
            ["obstacle", "something that blocks progress"],
            ["irregular", "not the same every time; not steady"],
            ["tenancies", "agreements to rent a property"],
            ["incentives", "things that encourage people to do something"],
            ["regional", "relating to an area of a country"],
          ],
          phrases: ["well into adulthood", "short-term contracts", "in advance", "have no choice but to", "tax incentives", "ease the problem"],
          sentences: ["These causes point to several practical solutions.", "Insecure employment adds to the difficulty"],
        },
      },
    ],
  },
  {
    id: "t2-problem-12",
    task: 2,
    type: "problem",
    topic: "environment",
    title: "Water shortages",
    prompt:
      "In many parts of the world, there is not enough clean water for people's needs.\n\nWhat are the causes of this problem? What can be done to solve it?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: inefficient farming irrigation (largest user), population growth in cities, leaking pipes, pollution, climate change and droughts.",
        "Solutions matched: drip irrigation, fixing leaks, water pricing, recycling wastewater, protecting rivers.",
      ],
      thesis: "Water shortages are caused mainly by wasteful use in farming and cities and by pollution, so efficient irrigation, repaired networks and recycling are the key solutions.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: agriculture, leaks, pollution, climate.", develop: [] },
        { role: "Body 2", idea: "Solutions matched.", develop: [] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["irrigation", "groundwater", "droughts", "wastewater", "leaking pipes", "conserve water", "industrial pollution"],
    },
    samples: [
      {
        approach: "Waste and pollution → efficiency and recycling",
        text: `Access to clean water is a basic human need, yet millions of people live in regions where water is scarce or unsafe to drink. This problem results mainly from the wasteful use of water in agriculture and cities and from pollution, although climate change is making it worse. Fortunately, there are practical ways to use water more efficiently and protect existing supplies.

The largest single cause of water shortages is agriculture, which accounts for the majority of the fresh water used worldwide. In many areas, farmers still flood their fields or use sprinklers that lose much of the water to evaporation, and crops that need large amounts of water are sometimes grown in dry regions. As a result, rivers shrink and underground water reserves are pumped out faster than rain can refill them. Cities also waste enormous quantities of water. Old, poorly maintained pipe networks can lose a substantial share of treated water through leaks before it ever reaches homes. At the same time, pollution from factories, farms and untreated sewage makes water from many rivers and lakes unsafe to use. Climate change adds to these pressures by making rainfall less predictable and droughts more frequent and severe.

Since wasteful use and pollution are at the heart of the problem, solutions should focus on efficiency and protection. Governments can help farmers switch to drip irrigation, which delivers water directly to the roots of plants and uses far less than traditional methods, and encourage them to grow crops suited to the local climate. In cities, investing in the repair of leaking pipes is often cheaper than finding new water sources. Wastewater can also be treated and reused for farming, industry and even drinking, as some countries already do successfully. Finally, stricter laws and regular inspections should prevent factories and farms from releasing pollutants into rivers, so that existing water sources remain safe.

In conclusion, water shortages are caused largely by inefficient farming, leaking urban networks and pollution, and they can be eased through modern irrigation, repairing infrastructure, recycling wastewater and protecting rivers.`,
        notes: {
          ta: "Both questions are answered fully, with causes and solutions explicitly linked ('Since wasteful use and pollution are at the heart of the problem…'). Points are relevant and supported with accurate, specific detail.",
          cc: "Clear organisation and logical progression from the largest cause to contributing causes ('Cities also…', 'At the same time…', 'Climate change adds to these pressures…'). Solutions follow the same order, giving the essay strong coherence.",
          lr: "Precise, topic-specific vocabulary used naturally: 'scarce', 'evaporation', 'underground water reserves', 'poorly maintained pipe networks', 'untreated sewage', 'drip irrigation', 'pollutants', 'eased'.",
          gra: "Accurate range: relative clauses ('which accounts for…', 'which delivers water directly…'), passive ('are pumped out'), comparative structures ('faster than rain can refill them', 'cheaper than finding…'), and 'so that'. Error-free.",
        },
        study: {
          grammar: [
            ["Non-defining relative clause giving a fact", "agriculture, which accounts for the majority of the fresh water used worldwide", "Adds an important fact about the noun."],
            ["Comparison 'faster than … can …'", "underground water reserves are pumped out faster than rain can refill them", "Explains why a resource runs out."],
            ["Gerund phrase as subject + comparison", "investing in the repair of leaking pipes is often cheaper than finding new water sources", "Compares two solutions clearly."],
          ],
          vocab: [
            ["scarce", "not enough; hard to find"],
            ["evaporation", "water turning into gas because of heat"],
            ["reserves", "supplies kept for future use"],
            ["sewage", "dirty water and waste from toilets and drains"],
            ["pollutants", "substances that pollute"],
          ],
          phrases: ["a basic human need", "accounts for the majority", "underground water reserves", "untreated sewage", "at the heart of the problem", "drip irrigation"],
          idioms: [["at the heart of", "at the most important or central part of"]],
          sentences: ["Since wasteful use and pollution are at the heart of the problem, solutions should focus on efficiency and protection.", "In cities, investing in the repair of leaking pipes is often cheaper than finding new water sources."],
        },
      },
      {
        approach: "Demand and price → value water properly",
        text: `Although water covers most of the Earth's surface, only a small fraction is fresh water that people can use, and in many regions demand now exceeds supply. In my view, the root of the problem is that water is used as if it were unlimited, mainly because it is too cheap and poorly managed, and the solution lies in managing demand as carefully as supply.

The first cause is rapid population growth, particularly in cities. As urban populations expand, demand for water for drinking, washing and sanitation rises, often in places where local rivers and underground sources are already under pressure. Rising living standards add to this demand, since wealthier households use more water for appliances, gardens and swimming pools, and changing diets increase consumption of meat, which requires far more water to produce than grains or vegetables. A second, less obvious cause is that water is frequently underpriced. In many countries it is heavily subsidised or even free for farmers and industry, so there is little financial incentive to save it. Farmers may continue to use outdated irrigation methods and grow thirsty crops in dry areas, and factories have little reason to invest in recycling the water they use.

To solve the problem, governments must encourage people to value water. Introducing fair pricing, in which households and businesses pay more as their consumption increases, would reward careful use while ensuring that everyone can afford the basic amount they need. The extra revenue could be invested in modern infrastructure and efficient irrigation. Public awareness campaigns can also change habits, for example by encouraging shorter showers, water-saving taps and collecting rainwater for gardens. In addition, governments could reward farmers who switch to less water-intensive crops, and require new buildings to include systems that reuse water from sinks and showers for flushing toilets.

In conclusion, water shortages are driven by growing demand and the underpricing of water, and they can be solved by charging fairly for water, investing the revenue wisely and changing the habits of households, farmers and industry.`,
        notes: {
          ta: "Both questions are answered, with a clear thesis that frames the whole essay (water is treated as unlimited). Causes and solutions match closely: underpricing → fair pricing; habits → awareness and incentives. Pricing is handled fairly ('while ensuring that everyone can afford the basic amount').",
          cc: "Clear signposting ('The first cause…', 'A second, less obvious cause…', 'To solve the problem…', 'In addition…'). Ideas progress logically, and the solutions refer directly back to the causes.",
          lr: "Accurate and varied: 'demand now exceeds supply', 'sanitation', 'under pressure', 'underpriced', 'financial incentive', 'thirsty crops', 'pay more as their consumption increases', 'water-intensive crops'.",
          gra: "Accurate range: 'as if it were unlimited', relative clauses, comparison ('far more water to produce than…'), gerund subject ('Introducing fair pricing… would reward…'), 'while ensuring'. Error-free.",
        },
        study: {
          grammar: [
            ["'as if' + past for an unreal situation", "water is used as if it were unlimited", "'as if it were' shows that this belief is not true."],
            ["Gerund subject with a relative clause inside", "Introducing fair pricing, in which households and businesses pay more as their consumption increases, would reward careful use", "Introduces a solution and explains how it works."],
            ["'while' + -ing for a balancing condition", "would reward careful use while ensuring that everyone can afford the basic amount they need", "Shows the solution is fair as well as effective."],
          ],
          vocab: [
            ["exceeds", "is greater than"],
            ["sanitation", "systems for clean water and removing waste"],
            ["underpriced", "sold at a price that is too low"],
            ["outdated", "old-fashioned; no longer the best"],
            ["revenue", "money received, e.g. from taxes or sales"],
          ],
          phrases: ["demand now exceeds supply", "under pressure", "financial incentive", "thirsty crops", "public awareness campaigns", "water-intensive crops"],
          sentences: ["In my view, the root of the problem is that water is used as if it were unlimited", "To solve the problem, governments must encourage people to value water."],
        },
      },
    ],
  },
  {
    id: "t2-problem-13",
    task: 2,
    type: "problem",
    topic: "education",
    title: "Cheating with technology",
    prompt:
      "Cheating in exams and assignments is becoming more common, as students use technology to copy work or get answers.\n\nWhy is this happening? What can be done to prevent it?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: easy access (phones, AI, essay websites), high-stakes pressure, assignments that are easy to copy, weak sense that it is wrong.",
        "Solutions matched: assessment design (in-class, oral, process), lower stakes/varied assessment, teaching integrity, clear consequences.",
      ],
      thesis: "Cheating has increased because technology makes it easy and exams carry high stakes, so the best prevention is redesigning assessment rather than relying only on detection.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: opportunity + pressure + copyable tasks.", develop: [] },
        { role: "Body 2", idea: "Solutions: assessment design, values, consequences.", develop: [] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["academic dishonesty", "high-stakes exams", "plagiarism", "detection software", "oral exams", "integrity", "under pressure"],
    },
    samples: [
      {
        approach: "Opportunity and pressure → redesign assessment",
        text: `Teachers in many countries report that cheating has become easier and more widespread, as students use phones, websites and artificial intelligence to obtain answers or copy work. This trend is driven by both opportunity and pressure, and I believe it is best tackled by changing how students are assessed, rather than relying solely on catching those who cheat.

The most obvious reason for the increase is that technology has made cheating effortless. A few years ago, copying an essay meant finding a book or a friend's work and rewriting it by hand; today, a complete essay can be downloaded or generated in seconds, and a hidden phone can give access to answers during a test. At the same time, many students face intense pressure to achieve high grades, since a single exam result can determine their university place, scholarship or future career. When the stakes are this high, some students convince themselves that cheating is a reasonable response. In addition, many assignments are easy to copy because they ask for standard information, such as a summary of a well-known topic, that is already available online in countless versions.

Because cheating is encouraged by easy opportunity and high pressure, solutions should reduce both. The most effective approach is to design assessments that are difficult to fake. Teachers can ask students to write important pieces of work in class, submit plans and drafts that show how their ideas developed, or explain their answers in short oral discussions, which quickly reveal whether a student understands the work they have submitted. Tasks that require personal reflection or local research are also much harder to copy than general essays. Reducing the weight of a single final exam, by spreading marks across several pieces of work, would lower the pressure that tempts students to cheat. Finally, schools should explain clearly why honesty matters and apply consistent consequences, so that students understand that cheating harms their own learning.

In conclusion, cheating is increasing because technology makes it easy and exams carry high stakes, and schools can prevent it most effectively by redesigning assessment, reducing pressure and promoting honesty.`,
        notes: {
          ta: "Both questions are answered fully, and the essay presents a clear view (assessment design over detection). Each solution is linked to a cause, and the ideas are practical and well explained.",
          cc: "Excellent coherence: the past–present comparison clarifies the first cause; 'At the same time' and 'In addition' add further causes; 'Because cheating is encouraged by easy opportunity and high pressure, solutions should reduce both' links the paragraphs tightly.",
          lr: "Precise, natural vocabulary: 'widespread', 'effortless', 'determine their university place', 'the stakes are this high', 'countless versions', 'difficult to fake', 'personal reflection', 'consistent consequences'.",
          gra: "Accurate range: semicolon contrast between past and present, passive ('can be downloaded or generated'), relative clauses, gerund phrases ('Reducing the weight of a single final exam… would lower…'), 'so that'. Error-free.",
        },
        study: {
          grammar: [
            ["Past vs present with a semicolon", "copying an essay meant finding a book… and rewriting it by hand; today, a complete essay can be downloaded or generated in seconds", "A semicolon joins two closely related contrasting ideas."],
            ["'When the stakes are this high, …'", "When the stakes are this high, some students convince themselves that cheating is a reasonable response", "'this high' = so high. Natural in formal writing too."],
            ["Gerund subject + 'By' + -ing inside", "Reducing the weight of a single final exam, by spreading marks across several pieces of work, would lower the pressure", "Gives a solution and explains how to do it."],
          ],
          vocab: [
            ["widespread", "happening in many places or among many people"],
            ["effortless", "needing no effort"],
            ["fake", "make something false look real"],
            ["reflection", "careful thought about your own experience"],
            ["consistent", "always the same; fair to everyone"],
          ],
          phrases: ["rewriting it by hand", "intense pressure", "the stakes are this high", "countless versions", "difficult to fake", "consistent consequences"],
          idioms: [["high stakes", "when a lot can be won or lost"]],
          sentences: ["Because cheating is encouraged by easy opportunity and high pressure, solutions should reduce both.", "When the stakes are this high, some students convince themselves that cheating is a reasonable response."],
        },
      },
      {
        approach: "Attitudes and systems → values and better monitoring",
        text: `Academic cheating is not new, but modern technology has given students far more ways to do it, from searching for answers during online exams to submitting essays written by artificial intelligence. In my view, this rise reflects a combination of changing attitudes towards copying and assessment systems that have not kept pace with technology, and both need to be addressed.

One important reason is that many young people do not see copying as seriously wrong. Having grown up with the internet, where images, music and text are constantly shared and reused, some students regard taking material from online sources as normal rather than dishonest. Others believe that 'everyone does it', so they feel at a disadvantage if they do not. Another reason is that many schools and universities still use assessment methods designed for a world without smartphones or AI. Unsupervised online tests, homework marked only for the final answer and essays on predictable topics are all easy to complete dishonestly, and teachers with large classes often lack the time to notice when work does not match a student's usual ability.

To prevent cheating, institutions should first teach students what academic honesty means and why it matters. Clear lessons on how to use sources, quote correctly and use AI tools in permitted ways would remove the excuse of ignorance, and discussing real cases can show students that cheating ultimately deprives them of the skills they will need in future. Second, assessment systems must be updated. Important exams should be supervised, whether in person or with secure online systems, and teachers can reduce the opportunities for copying by setting more varied and personalised tasks. Smaller classes, or more teaching assistants, would also allow teachers to know their students' work well enough to recognise sudden changes. Finally, honour codes, in which students sign a promise not to cheat, have been shown in some institutions to strengthen a culture of honesty.

In conclusion, cheating with technology is rising because of relaxed attitudes and outdated assessment, and it can be reduced by teaching academic integrity clearly and modernising the way students are tested.`,
        notes: {
          ta: "Both questions are answered fully with a clear framework (attitudes + outdated systems), and the solutions match these causes in the same order. Points are realistic and fully explained.",
          cc: "Very well organised: 'One important reason…', 'Another reason…', 'To prevent cheating, institutions should first…', 'Second…', 'Finally…'. Linking is natural and ideas within paragraphs are tightly connected.",
          lr: "Varied, accurate vocabulary: 'kept pace with technology', 'at a disadvantage', 'unsupervised', 'predictable topics', 'the excuse of ignorance', 'deprives them of', 'honour codes', 'a culture of honesty', 'relaxed attitudes'.",
          gra: "Accurate range: perfect participle clause ('Having grown up with the internet…'), relative clause with 'in which', 'whether… or…', passive perfect ('have been shown'). Error-free.",
        },
        study: {
          grammar: [
            ["Perfect participle clause for cause", "Having grown up with the internet, … some students regard taking material from online sources as normal", "'Having + past participle' = because they have…"],
            ["'regard X as Y'", "regard taking material from online sources as normal rather than dishonest", "A formal way to describe someone's opinion."],
            ["'whether … or …'", "Important exams should be supervised, whether in person or with secure online systems", "Covers two options in one phrase."],
          ],
          vocab: [
            ["unsupervised", "without anyone watching or controlling"],
            ["predictable", "easy to guess in advance"],
            ["ignorance", "lack of knowledge"],
            ["deprives", "takes something important away from someone"],
            ["institutions", "large organisations such as schools and universities"],
          ],
          phrases: ["kept pace with technology", "at a disadvantage", "predictable topics", "the excuse of ignorance", "deprives them of", "a culture of honesty"],
          idioms: [["kept pace with technology", "keep pace with = change as fast as something else"]],
          sentences: ["One important reason is that many young people do not see copying as seriously wrong.", "Clear lessons on how to use sources, quote correctly and use AI tools in permitted ways would remove the excuse of ignorance"],
        },
      },
    ],
  },
  {
    id: "t2-problem-14",
    task: 2,
    type: "problem",
    topic: "society",
    title: "Villages losing their young people",
    prompt:
      "In many countries, young people are moving from rural areas to cities, leaving behind an ageing population in the countryside.\n\nWhat problems does this cause? What can be done to solve these problems?",
    plan: {
      thinking: [
        "Note: this question asks for PROBLEMS (effects), not causes. Body 1 = problems for villages (and cities); Body 2 = solutions matched to those problems.",
        "Problems: elderly without care, schools/shops/clinics closing, farms abandoned, cultural loss; city overcrowding.",
        "Solutions: rural internet and remote work, services (mobile clinics), support for young farmers and rural businesses, tourism.",
      ],
      thesis: "Rural depopulation leaves older people isolated and services collapsing, but good internet, remote work and support for rural businesses can make villages viable again.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Problems: care for elderly, vicious circle of closing services, farming decline.", develop: [] },
        { role: "Body 2", idea: "Solutions matched.", develop: [] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["rural depopulation", "an ageing population", "a vicious circle", "local services", "remote work", "high-speed internet", "revitalise"],
    },
    samples: [
      {
        approach: "Problems for villages → make villages attractive again",
        text: `As young people leave the countryside to study and work in cities, many villages are left with mostly elderly residents and fewer people each year. This migration causes serious problems for both the people who remain and the wider society, but these problems can be reduced if rural areas are given the infrastructure and opportunities that young people need.

The most immediate problem is that older people in rural areas are left without the support they need. In the past, elderly parents were usually cared for by children and grandchildren living nearby, but when the younger generation moves hundreds of kilometres away, many older people live alone, with no one to help them with shopping, transport or health problems. Depopulation also creates a vicious circle. As the number of residents falls, schools, shops, banks, bus services and clinics lose customers and close, which makes the village even less attractive to young families and encourages more people to leave. Over time, farmland may be abandoned, traditional crafts and festivals may disappear, and whole villages can become almost empty. Meanwhile, the cities that receive these young migrants face rising housing costs and overcrowding.

To address these problems, governments should make it possible for young people to build a life in the countryside. The most important step is to provide fast, reliable internet in rural areas, which would allow people to work remotely for city companies, run online businesses and access education without moving away. Financial support, such as grants for young farmers and lower taxes for small businesses that open in villages, could create local jobs. At the same time, essential services can be delivered in new ways: mobile clinics, online medical consultations and community buses can reach older residents, while volunteer schemes can connect lonely elderly people with neighbours. Some regions have also revitalised villages through sustainable tourism, turning empty houses into guesthouses and promoting local food and traditions.

In conclusion, the movement of young people to cities leaves rural areas with isolated elderly residents and disappearing services, but better internet access, support for rural businesses and creative ways of delivering services can help villages survive.`,
        notes: {
          ta: "The essay correctly answers the actual question (problems, not causes) and gives solutions that clearly match the problems described: isolation → services and volunteers; vicious circle → jobs and internet. The ideas are specific and convincing.",
          cc: "Logical progression with a clearly explained 'vicious circle' as the central idea. Body 2 moves from the most important step to financial support, services and tourism, using clear signposting ('The most important step', 'At the same time', 'also').",
          lr: "Precise vocabulary: 'depopulation', 'a vicious circle', 'abandoned', 'young migrants', 'work remotely', 'grants', 'online medical consultations', 'revitalised', 'sustainable tourism'.",
          gra: "Accurate range: passive ('were usually cared for', 'are left without'), relative clauses with 'which' referring to whole clauses, participle phrases ('turning empty houses into guesthouses and promoting…'), modal structures. Error-free.",
        },
        study: {
          grammar: [
            ["'As …, …' for a gradual process", "As the number of residents falls, schools, shops, banks, bus services and clinics lose customers and close", "'As' shows two changes happening together."],
            ["'which' commenting on a whole idea in a chain", "lose customers and close, which makes the village even less attractive to young families and encourages more people to leave", "Explains how one effect causes another (a vicious circle)."],
            ["Participle phrases for method", "revitalised villages through sustainable tourism, turning empty houses into guesthouses and promoting local food and traditions", "Two '-ing' phrases show how it was done."],
          ],
          vocab: [
            ["depopulation", "a fall in the number of people living in an area"],
            ["migrants", "people who move to another place to live or work"],
            ["grants", "money given by the government for a purpose"],
            ["consultations", "meetings with a doctor or expert"],
            ["revitalised", "given new life and energy"],
          ],
          phrases: ["a vicious circle", "build a life", "work remotely", "online medical consultations", "sustainable tourism", "empty houses"],
          idioms: [["a vicious circle", "a situation where one problem causes another that makes the first worse"]],
          sentences: ["Depopulation also creates a vicious circle.", "As the number of residents falls, schools, shops, banks, bus services and clinics lose customers and close, which makes the village even less attractive to young families and encourages more people to leave."],
        },
      },
      {
        approach: "Problems for care and farming → community and policy",
        text: `In many countries, villages that were once full of families now consist largely of older residents, as young people move to cities in search of education and employment. This trend creates significant social and economic problems, but a combination of community initiatives and government policy can help to solve them.

The first problem concerns the welfare of elderly people. Many older villagers now live alone, far from their children, and may struggle with everyday tasks such as shopping, cooking and attending medical appointments, especially when public transport is limited. Loneliness is a serious risk to their mental and physical health, and in emergencies there may be nobody nearby to help. A second problem is economic. Agriculture in many rural areas depends on hard physical work, and when young workers leave, farms are either abandoned or run by people who are too old to manage them efficiently. This can reduce food production and lead to the loss of farming knowledge that has been passed down for generations. Finally, as the tax base in rural areas shrinks, local governments have less money to maintain roads, schools and health services, so the quality of life for those who stay declines further.

These problems require different types of solution. To support elderly residents, local communities can organise volunteer networks in which younger retirees or remaining neighbours check on vulnerable people, help with transport and share meals. Governments can fund home-care workers and introduce telephone or video-based health services, so that older people can receive medical advice without long journeys. To tackle the economic problems, governments could offer incentives such as land, housing or training to young people who choose to farm or start businesses in the countryside, and invest in machinery that makes farming less physically demanding. Encouraging cooperatives, in which small farmers share equipment and sell their products together, would also make rural agriculture more profitable and attractive.

In conclusion, the migration of young people to cities leaves elderly rural residents isolated and weakens local economies, but volunteer networks, better care services and incentives for young farmers can help rural communities to thrive again.`,
        notes: {
          ta: "The question (problems and solutions) is answered fully and precisely. Three problems are explained in Body 1, and Body 2 groups the solutions to match them ('To support elderly residents…', 'To tackle the economic problems…').",
          cc: "Clear signposting ('The first problem concerns…', 'A second problem is economic', 'Finally') and a clear organising sentence in Body 2 ('These problems require different types of solution'). Highly coherent.",
          lr: "Accurate, varied vocabulary: 'in search of', 'welfare', 'passed down for generations', 'the tax base', 'volunteer networks', 'retirees', 'check on vulnerable people', 'cooperatives', 'thrive'.",
          gra: "Accurate range: 'either… or…', relative clauses with 'in which', passive ('are either abandoned or run by…'), 'too old to manage them efficiently', 'so that' clause. Error-free.",
        },
        study: {
          grammar: [
            ["'either … or …' with passive", "farms are either abandoned or run by people who are too old to manage them efficiently", "Two possible results in one structure."],
            ["'too + adjective + to'", "people who are too old to manage them efficiently", "Shows that something is not possible because of a quality."],
            ["Infinitive of purpose at the start", "To support elderly residents, local communities can organise volunteer networks", "Starting with 'To…' links each solution clearly to its problem."],
          ],
          vocab: [
            ["welfare", "health, happiness and safety"],
            ["retirees", "people who have stopped working because of their age"],
            ["cooperatives", "businesses owned and run by their members"],
            ["incentives", "things that encourage people to act"],
            ["thrive", "grow and do very well"],
          ],
          phrases: ["in search of", "passed down for generations", "the tax base", "volunteer networks", "check on vulnerable people", "physically demanding"],
          idioms: [["check on vulnerable people", "check on someone = make sure they are safe and well"]],
          sentences: ["These problems require different types of solution.", "Loneliness is a serious risk to their mental and physical health, and in emergencies there may be nobody nearby to help."],
        },
      },
    ],
  },
];
