/** Academic IELTS Band 7–8, Unit 5, "Water and the planet". Original material. The research group, its trial, the people, the lecture's model and all data are invented (practice data). */
import type { CourseUnit } from "../types";

export const I7_05: CourseUnit = {
  level: "I7",
  no: 5,
  code: "I7-05",
  title: "Water and the planet",
  theme: "Natural resources",
  topic: "environment",
  ielts: "Reading matching information · Listening Part 4 · Task 1 natural process · Speaking Part 2",
  goals: [
    "find specific kinds of information (a reason, a comparison, an example) in a long passage for matching information questions",
    "use nominalisation and long noun phrases to write in a precise, academic style",
    "follow a Part 4 lecture on water and complete notes with exactly the words you hear, despite corrections",
    "move the stress correctly in word families such as irrigate and irrigation",
    "give a fully developed Part 2 long turn about a place connected with water",
    "write a Task 1 report on a natural process and a Task 2 essay that discusses both views and gives an opinion",
  ],

  warmup: {
    intro: "Work in pairs. Discuss the questions, then share one surprising idea with the class.",
    questions: [
      "Where does the water in your home come from? How sure are you?",
      "Which uses more water in a year, in your opinion: your household or the food you eat? Why?",
      "Have you ever experienced a water shortage, a flood or saltwater in a well? What happened?",
    ],
  },

  reading: {
    title: "The water beneath our feet",
    lead: "Groundwater is the world's largest store of liquid fresh water, yet it is rarely seen and poorly measured. A trial in Vietnam's Central Highlands asks whether it can be refilled as well as drained.",
    paras: [
      "Most people picture the world's fresh water as rivers, lakes and reservoirs. Yet far more of it lies out of sight, held in the tiny spaces between grains of sand and gravel or in the cracks of solid rock. These underground stores, known as aquifers, supply drinking water to hundreds of millions of people and irrigate a large share of the world's crops. Because they cannot be seen, however, they are rarely measured with any precision, and their decline tends to be noticed only when wells begin to run dry.",
      "Few places illustrate this better than the coffee-growing districts of Vietnam's Central Highlands. Over the past three decades, the expansion of coffee farming has transformed the region's economy and, with it, the demand for water. Coffee trees must be watered during the long dry season, which runs roughly from November to April, and because rainfall in those months is minimal, most farmers rely on their own wells. A survey of 1,200 farms carried out by the Highlands Water Research Group found that the average depth of household wells had grown from about 15 metres in the early 2000s to almost 40 metres today, as farmers drilled ever deeper to follow a falling water table. Each new well is a private decision; the falling water table is a shared consequence.",
      "The consequences of this depletion extend well beyond the cost of drilling. When groundwater is extracted faster than it is replenished, the land above it can gradually sink, a process known as subsidence, which cracks roads, tilts buildings and damages irrigation channels. In coastal regions, the same problem takes a different form. As fresh water is pumped out of the ground, salt water from the sea moves inland to take its place, and this saline intrusion can leave wells unusable for decades. Once an aquifer has been contaminated with salt, flushing it clean is an extremely slow process, and in some cases it may never be complete.",
      "Hydrologists often speak of an aquifer's 'sustainable yield': the amount that can be withdrawn each year without causing long-term decline. In principle, this is straightforward, since it is roughly equal to the volume of water that enters the aquifer, known as recharge. In practice, recharge is notoriously difficult to measure. It depends on the intensity of rainfall, the type of soil, the slope of the land and the vegetation that covers it, and all of these vary from one hillside to the next. Dr Phạm Thu Lan, who leads the research group, compares the task to 'working out the balance of a bank account when you can see every withdrawal but can only guess at the deposits'.",
      "It was this imbalance that led the group to test whether recharge could be increased deliberately. In 2021, it persuaded 40 farming households in one district to dig infiltration pits on their land: simple holes, about two metres deep, filled with gravel and placed wherever rainwater naturally collected. Instead of becoming surface runoff and rushing down the hillsides into streams during heavy storms, part of this water could now soak into the ground. A further 40 households, whose farms and wells were similar in size and depth, were asked to make no changes and served as a comparison group.",
      "After three rainy seasons, the difference was measurable but modest. Over the dry season, water levels in the wells of participating farms fell by an average of 0.6 metres, compared with 1.1 metres on the comparison farms. The effect was strongest on gentle slopes with sandy soil and almost absent where the ground was heavy clay, which allows little water to pass through. More surprising to the researchers was how quickly the pits lost their value when they were neglected: those that were not cleared of silt at the end of each rainy season captured barely half as much water in their third year as in their first.",
      "The pits are cheap; digging one costs roughly the same as a day's wages for a farm labourer. Yet Dr Lan is careful not to present them as a solution in themselves. Recharge can only narrow the gap if extraction is also controlled, and at present there is no practical limit on how much water an individual farmer may pump. Other specialists add a note of caution about timescales. Three years is a short time in the life of an aquifer, and some of the water that soaks into the ground today may take decades to reach the wells it eventually supplies. The full effect of the trial, in other words, may not yet be visible.",
      "Perhaps the most lasting result of the study has been a change in the way farmers think about the water beneath their land. Before the trial, most of those interviewed described groundwater as something that would always be there if they drilled deep enough. By the end, several had begun to share weekly readings of their water levels through a messaging group, and two villages had agreed informally to stagger their pumping so that neighbouring wells were not drawn down at the same time. 'You cannot manage what you cannot see,' Dr Lan says. 'The first step is simply to make the invisible visible.'",
    ],
    words: 0,
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Reading: Matching information",
        instruction:
          "The passage has eight paragraphs, A–H. Which paragraph contains the following information? Write the correct letter, A–H. The questions describe a KIND of information (an analogy, a reason, an example), not the topic, and they are not in passage order. Decide what kind of information you need, then scan for it; a paragraph that shares the topic but not the function is the trap.",
        items: [
          "an analogy used to explain why one quantity is hard to calculate: Paragraph [[D]]",
          "a description of how a problem changes in areas near the sea: Paragraph [[C]]",
          "information about households that were asked to leave their land as it was: Paragraph [[E]]",
          "a finding that the researchers had not anticipated: Paragraph [[F]]",
          "a reason why the benefits of the trial may have been underestimated: Paragraph [[G]]",
          "an example of cooperation between farming communities: Paragraph [[H]]",
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary of the trial. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "In the trial, 40 households dug [[infiltration pits]] filled with gravel in places where rainwater collected.",
          "Without these, storm water would rush down the hillsides into [[streams]].",
          "The pits worked best on gentle slopes with [[sandy soil]] and had almost no effect on heavy clay.",
          "Pits that were not cleared of [[silt]] each year captured far less water by their third year.",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. Check every option against the passage: a wrong option often uses words from the right paragraph.",
        items: [
          { q: "According to paragraph B, why have wells in the Central Highlands become deeper?", options: ["The dry season now lasts longer than it did in the early 2000s.", "Farmers have had to follow the groundwater as its level drops.", "Older coffee trees need more water than young ones."], answer: 1 },
          { q: "What is Dr Lan's view of the infiltration pits?", options: ["They are too costly for most small farmers.", "They could make limits on pumping unnecessary.", "They will only help if pumping is also controlled."], answer: 2 },
          { q: "What is the writer's main point in paragraph H?", options: ["The trial changed the way farmers regard groundwater.", "Messaging groups are the most reliable way to manage water.", "Villages should be legally required to share their wells."], answer: 0 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["aquifer", "noun", "a layer of rock, sand or gravel under the ground that holds water", "The town's drinking water comes from an aquifer about 60 metres below the surface."],
      ["irrigate", "verb", "supply water to land or crops through channels, pipes or sprinklers", "Many farmers in the delta irrigate their fields with water from canals."],
      ["depletion", "noun", "a serious reduction in the amount of something that is available", "The depletion of fish stocks has hit coastal villages hard."],
      ["replenish", "verb", "fill something up again after part of it has been used", "Heavy rain in October helped to replenish the reservoir."],
      ["subsidence", "noun", "the gradual sinking of land, often because water has been removed from below", "Cracks in the walls of the old market were caused by subsidence."],
      ["saline intrusion", "noun", "the movement of salt water into fresh water in rivers or underground", "Saline intrusion has forced some rice farmers to switch to other crops."],
      ["contaminate", "verb", "make something dirty or harmful by adding a dangerous substance", "Chemicals from the factory contaminated the river for several kilometres."],
      ["sustainable yield", "noun", "the amount of a natural resource that can be used each year without reducing it in the long term", "The forest is managed so that the harvest never exceeds its sustainable yield."],
      ["recharge", "noun / verb", "(the process of) water entering an aquifer from the surface", "Paving over fields reduces recharge, because rain can no longer soak into the ground."],
      ["notoriously", "adv", "in a way that is well known for being bad or difficult", "Rainfall in the mountains is notoriously hard to predict."],
      ["extraction", "noun", "the process of taking something out, especially from the ground", "The province has limited the extraction of sand from the riverbed."],
      ["infiltration", "noun", "the slow movement of water into the ground through the surface", "Grass and trees improve infiltration, while concrete prevents it."],
      ["runoff", "noun", "rainwater that flows over the surface of the land instead of soaking into it", "After the storm, runoff from the hills flooded the lower streets."],
      ["water table", "noun", "the level under the ground below which the soil or rock is full of water", "In the dry season, the water table can drop by several metres."],
      ["scarcity", "noun", "a situation in which there is not enough of something", "Water scarcity is now a serious concern along parts of the south-central coast."],
      ["stagger", "verb", "arrange things so that they do not all happen at the same time", "The school staggers its lunch breaks to avoid crowds in the canteen."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Years of over-pumping have led to the [[depletion]] of the aquifer.",
          "Cracks appeared in the road and the walls because of [[subsidence]].",
          "It can take several wet seasons to [[replenish]] an aquifer that has been heavily used.",
          "Concrete surfaces increase [[runoff]], so the streets flood more quickly.",
          "In the dry season the [[water table]] falls and shallow wells dry up.",
          "Measuring recharge is [[notoriously]] difficult, even for experts.",
          "To avoid drawing down each other's wells, the villages agreed to [[stagger]] their pumping.",
          "Fertiliser washed off the fields can [[contaminate]] drinking water.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Farmers drilled deeper to follow a ___ water table.", options: ["falling", "lowering", "descending"], answer: 0 },
          { q: "Water ___ is likely to become more serious as the climate warms.", options: ["scarce", "scarcity", "scarcely"], answer: 1 },
          { q: "The ___ of groundwater should never exceed the aquifer's sustainable yield.", options: ["extract", "extractive", "extraction"], answer: 2 },
          { q: "Rainwater needs time to ___ into the ground.", options: ["soak", "absorb", "dip"], answer: 0 },
          { q: "The pits produced a ___ but measurable rise in water levels.", options: ["humble", "modest", "shy"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Nominalisation and noun phrases",
    notice:
      "Find these phrases in the passage. Which verb or adjective is hidden inside each noun? the expansion of coffee farming (expand) / the depth of household wells / The consequences of this depletion / the intensity of rainfall / the amount that can be withdrawn each year without causing long-term decline. Why does the writer prefer them to full clauses?",
    rules: [
      ["verb → noun + of + object", "the expansion of coffee farming; the extraction of groundwater", "Turns an action into a 'thing' that can be the subject of a sentence. Essential in Task 1 processes and Task 2: the formation of clouds, the overuse of water."],
      ["nouns of change + in (+ of for the amount)", "a rise in sea levels; a fall of 0.6 metres", "Use in before WHAT changed and of before HOW MUCH: an increase in demand, an increase of 20%. Never an increase of demand."],
      ["adjective → noun", "water scarcity; the depth of household wells", "scarce → scarcity, deep → depth, available → availability, intense → intensity. Lets you name a problem precisely in Task 2."],
      ["noun + noun (pre-modifier)", "groundwater depletion; a comparison group; household wells", "The first noun works like an adjective and is usually singular: a water shortage, a three-year trial (not three-years)."],
      ["head noun + post-modifier", "the amount that can be withdrawn each year without causing long-term decline", "A relative clause, prepositional phrase or participle packs a whole idea into one noun phrase. The verb agrees with the HEAD noun, not the nearest noun."],
    ],
    signals: {
      head: ["Verb or adjective", "Noun", "Typical collocation"],
      rows: [
        ["deplete", "depletion", "groundwater depletion, the depletion of an aquifer"],
        ["evaporate", "evaporation", "evaporation from the sea"],
        ["infiltrate", "infiltration", "the infiltration of rainwater into the soil"],
        ["scarce", "scarcity", "water scarcity, the scarcity of clean water"],
        ["available", "availability", "the availability of fresh water"],
      ],
    },
    trap: [
      { wrong: "There was a significant increase of water consumption in 2020.", right: "There was a significant increase in water consumption in 2020.", why: "After increase, rise, fall and decline, use in before the thing that changes; of is only for the amount (an increase of 15%)." },
      { wrong: "The using of groundwater for farming has risen sharply.", right: "The use of groundwater for farming has risen sharply.", why: "When a real noun exists (use, growth, loss, removal), do not make one from the -ing form + of. Band 7 candidates often invent the using of, the developing of." },
      { wrong: "The depletion of aquifers in many regions are a serious concern.", right: "The depletion of aquifers in many regions is a serious concern.", why: "In a long noun phrase the verb agrees with the head noun (depletion), not with the plural noun next to the verb (regions)." },
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Make the noun",
        instruction: "Complete the second sentence with the noun form of the word in bold in the first. Keep the meaning the same.",
        items: [
          "Farmers EXTRACT groundwater faster than it is replaced. → The [[extraction]] of groundwater is faster than its replacement.",
          "Rainfall VARIES greatly from year to year. → There is great [[variation]] in rainfall from year to year.",
          "Water is SCARCE in the dry season. → Water [[scarcity]] is a problem in the dry season.",
          "Water EVAPORATES from the surface of the sea. → [[Evaporation]] from the surface of the sea produces clouds.",
          "The wells are now much DEEPER. → The average [[depth]] of the wells has more than doubled.",
          "The aquifer was CONTAMINATED with salt. → The [[contamination]] of the aquifer took decades to reverse.",
          "Fresh water is not always AVAILABLE. → The [[availability]] of fresh water varies by season.",
        ],
      },
      {
        kind: "choice",
        title: "B. The right preposition after the noun",
        instruction: "Choose the correct preposition.",
        items: [
          { q: "There has been a sharp decline ___ water quality in the river.", options: ["of", "in", "at"], answer: 1 },
          { q: "Rising demand ___ water is putting pressure on aquifers.", options: ["for", "of", "to"], answer: 0 },
          { q: "The trial had a measurable impact ___ water levels.", options: ["to", "in", "on"], answer: 2 },
          { q: "One solution ___ the problem is to stagger pumping.", options: ["to", "of", "at"], answer: 0 },
          { q: "Over the dry season, the wells recorded a fall ___ 0.6 metres.", options: ["in", "of", "by"], answer: 1 },
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 6.5–7 essays and reports. Each has one mistake with a noun phrase. Write the correct sentence.",
        items: [
          { q: "There was a significant increase of water consumption between 2010 and 2020.", answer: "There was a significant increase in water consumption between 2010 and 2020." },
          { q: "The using of plastic bottles has risen dramatically.", answer: "The use of plastic bottles has risen dramatically." },
          { q: "The depletion of aquifers in many regions are a serious concern.", answer: "The depletion of aquifers in many regions is a serious concern." },
          { q: "The demand of water rises every summer.", answer: "The demand for water rises every summer." },
          { q: "The waters shortage in summer affects farmers badly.", answer: "The water shortage in summer affects farmers badly." },
        ],
      },
      {
        kind: "open",
        title: "D. Rewrite in academic style",
        instruction: "Rewrite each sentence so that it starts with a noun phrase. Keep the meaning the same.",
        items: [
          { q: "Because farmers pumped too much groundwater, the land sank.", answer: "The over-extraction of groundwater by farmers caused the land to sink. (or: Excessive pumping of groundwater led to subsidence.)" },
          { q: "When the sea level rises, salt water moves into coastal wells.", answer: "A rise in sea level leads to the intrusion of salt water into coastal wells." },
          { q: "If people used water more efficiently, cities would need fewer new reservoirs.", answer: "More efficient use of water would reduce the need for new reservoirs." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: a lecture on virtual water",
    context: "You will hear part of a university lecture on environmental geography. The lecturer explains the idea of virtual water and some arguments about it. First you have some time to look at the notes.",
    speakers: {
      "Dr Marsh": "female, British, university lecturer in environmental geography, clear and measured",
    },
    script: [
      ["Dr Marsh", "Good morning, everyone. Last week we looked at water scarcity at the level of rivers and aquifers. Today I want to approach the same problem from a rather different angle, through an idea known as virtual water."],
      ["Dr Marsh", "So what is virtual water? Put simply, it's the water used in the production of a good or a crop. It isn't physically inside the product, of course, but that water had to be used somewhere to grow it, and in that sense it's embedded in the product."],
      ["Dr Marsh", "Researchers usually divide virtual water into three types, which they describe as colours. The first is green water. That's rainwater that's stored in the soil and taken up by plants. The second is blue water, which is taken from rivers, lakes and aquifers, typically for irrigation. And the third is grey water. Now, grey water usually means the water from your shower, but here it means something different: the amount of fresh water that would be needed to dilute pollution to a safe level."],
      ["Dr Marsh", "Why does the colour matter? Because blue water usually has a much bigger cost. Rain would fall on the land anyway, whereas every litre of blue water is a litre no longer available for drinking, for industry or for the river itself."],
      ["Dr Marsh", "Here's an example from our course model, using rounded practice figures. In our model, producing one kilogram of rice uses about 2,500 litres of water. Sorry, let me correct that: 2,500 is the figure for the irrigated farm in the model. On the rain-fed farm it's lower, around 1,800 litres, and almost all of it is green water."],
      ["Dr Marsh", "Now, here's where it gets interesting. Once you think of products as containing water, international trade starts to look like a movement of water from one country to another. A dry country that imports wheat, for example, is effectively importing all the water that was used to grow that wheat elsewhere. Some textbooks use maize to illustrate this point, but in our case study the crop that matters is wheat, because it makes up by far the largest share of the country's food imports."],
      ["Dr Marsh", "This has led some economists to propose a policy. If a country is short of water, perhaps it should stop growing thirsty crops itself and import them instead, keeping its own limited water for drinking and for industry. On paper, it's an attractive idea."],
      ["Dr Marsh", "But there are serious objections. The first is that it increases a country's dependence on others. If a major exporter has a poor harvest, or decides to restrict exports, the importing country may struggle to feed its population. The second objection is social rather than political. In many dry regions, farming is still the main source of income in rural areas, and telling farmers to stop growing certain crops can mean telling them to stop earning a living."],
      ["Dr Marsh", "There's also a more technical criticism of the idea itself. A virtual water figure tells you how many litres were used, but not where they came from. A thousand litres taken from a river in a wet region and a thousand litres pumped from a shrinking aquifer in a desert are simply not equivalent. So the figure on its own says nothing about whether the water was scarce in the place where it was used."],
      ["Dr Marsh", "Finally, a word on consumers. A supermarket chain in our case study tried printing virtual water figures on the labels of about two hundred products. Sales hardly changed. Shoppers found large numbers like three thousand litres very difficult to interpret. What did seem to work, in a later trial, was a simple comparison with similar products: a coloured scale showing whether an item used more or less water than the average for its type. People don't respond very well to absolute numbers, but they respond quite strongly to being told they're doing worse than average."],
      ["Dr Marsh", "Right. Next week we'll look at the other side of the equation: technologies that create fresh water, starting with desalination. Thank you."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD ONLY for each answer. In Part 4 there is no break in the middle, so read all the notes before you listen and use the headings to follow the lecture. The words you hear are the words you write; the notes around them are paraphrased.",
        items: [
          "Virtual water: the water used in the [[production]] of a good or a crop",
          "Green water: rainwater stored in the [[soil]] and used by plants",
          "Blue water: taken from rivers, lakes and aquifers, mainly for [[irrigation]]",
          "Grey water: fresh water needed to dilute [[pollution]] to a safe level",
          "Rice, rain-fed farm in the model: about 1,800 litres per kilogram, nearly all of it [[green]] water",
          "Case study: the dry country's largest food import is [[wheat]]",
          "Objection 1: greater [[dependence]] on other countries",
          "Objection 2: farming is the main source of [[income]] in rural areas",
          "A litre figure does not show whether the water was [[scarce]] where it was used",
          "Supermarket trial: a [[comparison]] with similar products worked better than large numbers on labels",
        ],
      },
    ],
  },

  pron: {
    title: "Stress shift in word families",
    explain: [
      "In many word families, the main stress moves when you add a suffix: irRIgate → irriGAtion, conTAMinate → contamiNAtion, CLImate → cliMATic.",
      "The endings -tion, -sion, -ic, -ical and -ity pull the stress onto the syllable just before them: susTAINable → sustainaBILity, HYdro → hyDROLogy → hydroLOGical, ANalyse → aNALysis → anaLYTical.",
      "Nominalisation makes you use more of these long nouns, so learn the stress with the word. A wrongly stressed word may still be understood, but the listener has to work harder, and that is exactly what the Pronunciation criterion measures.",
    ],
    drill: [
      "irRIgate · irriGAtion",
      "conTAMinate · contamiNAtion",
      "eVAPorate · evapoRAtion",
      "CLImate · cliMATic",
      "susTAINable · sustainaBILity",
      "ANalyse · aNALysis · anaLYTical",
      "Better irriGAtion could reduce the deMAND for groundwater.",
      "SustainaBILity depends on reliable hydroLOGical data.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Say each word aloud. Choose the version with the main stress in the right place.",
        items: [
          { q: "evaporation", options: ["e-VAP-o-ra-tion", "e-vap-o-RA-tion", "E-vap-o-ra-tion"], answer: 1 },
          { q: "contamination", options: ["con-tam-i-NA-tion", "con-TAM-i-na-tion", "CON-tam-i-na-tion"], answer: 0 },
          { q: "hydrology", options: ["HY-drol-o-gy", "hy-drol-O-gy", "hy-DROL-o-gy"], answer: 2 },
          { q: "hydrological", options: ["hy-dro-LOG-i-cal", "hy-DROL-o-gi-cal", "HY-dro-log-i-cal"], answer: 0 },
          { q: "sustainability", options: ["sus-TAIN-a-bil-i-ty", "sus-tain-a-BIL-i-ty", "sus-tain-A-bil-i-ty"], answer: 1 },
          { q: "climatic", options: ["CLI-mat-ic", "cli-ma-TIC", "cli-MAT-ic"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "How much water do you think you use in a normal day?",
      "Do you prefer swimming in the sea, in a lake or in a pool? Why?",
      "Has there ever been a water shortage where you live?",
      "Do you think people in your city waste water? In what ways?",
    ],
    card: {
      cue: "Describe a river, lake or stretch of coast that is important to you.",
      points: ["where it is", "how often you go there", "what people do there"],
      explain:
        "and explain why it is important to you. At Band 8 the examiner listens for range and precision, so in your minute write one note per point plus ONE specific detail you can develop (a memory, a change you have seen). Plan your last point first: the 'explain' part is where you can show less common vocabulary and a real opinion, so do not leave it for the final ten seconds.",
    },
    notes: [
      "West Lake, ten minutes from home; a lap by bike: nearly an hour",
      "2–3 mornings a week, before work",
      "tai chi, joggers, the same fishermen for years",
      "grandfather taught me to ride a bike there: continuity",
      "murky green water after a heatwave → wake-up call; clean-ups since",
    ],
    model: {
      band: "around Band 8",
      text:
        "The place I'd like to talk about is West Lake in Hà Nội, which is only about ten minutes from where I live. It's the largest lake in the city, and the road around it is long enough that a full lap on a bike takes the best part of an hour.\n\nI go there two or three times a week, usually early in the morning before work. What strikes me most about the lake at that time of day is the sheer variety of people using it. You get elderly people doing tai chi on the bank, office workers squeezing in a quick run, and fishermen who've been sitting in exactly the same spot, as far as I can tell, for about twenty years.\n\nAs for why it matters to me, I'd say it's partly personal and partly something bigger. On a personal level, it's where my grandfather taught me to ride a bike, so there's a real sense of continuity whenever I go back. But it's also made me far more aware of how fragile urban water actually is. A few summers ago, after a long spell of hot weather, the water turned a sort of murky green and there was a pretty unpleasant smell for weeks. It was a real wake-up call for a lot of people, me included, because we'd always taken the lake for granted.\n\nSince then, there's been a noticeable improvement in the way it's looked after, with regular clean-ups and much stricter controls on waste water from the restaurants around the edge. It's not so much that the problem has been solved as that people have started paying attention. And for me, that change in attitude is probably what makes the place feel genuinely important rather than just pretty.",
    },
    part3: [
      "Why do people in cities tend to use more water than people in the countryside?",
      "Should water be cheaper for families on low incomes? Why or why not?",
      "Who should be responsible for keeping rivers and lakes clean: governments, businesses or individuals?",
      "How might a warmer climate affect the supply of fresh water in the future?",
    ],
    phrases: [
      "What strikes me most about … is …",
      "the sheer variety of …",
      "As for why it matters to me, …",
      "There's a real sense of … whenever …",
      "It was a real wake-up call for …",
      "We'd always taken … for granted.",
      "It's not so much that … as that …",
      "… is probably what makes … feel genuinely …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Natural process",
        task: 1,
        prompt:
          "The diagram shows how rainwater in a hilly region recharges an underground aquifer and how this water eventually returns to the sea (practice data). The diagram has no picture here, so read the stages carefully: rain falls on upland hills; part of it runs off the slopes into streams; the rest soaks into the soil, where some is taken up by plant roots and returns to the air through the leaves; the remaining water seeps down through porous sandstone until it reaches a layer of impermeable clay; it collects in the sandstone above the clay, forming an aquifer, and flows slowly downhill towards the coast over several years; at the foot of the hills some of it comes out at springs and some is pumped up through wells; finally, groundwater and stream water flow into the sea, where evaporation forms clouds and the cycle begins again. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "How rainwater recharges an aquifer and returns to the sea (practice data)",
          head: ["Stage", "Where", "What happens"],
          rows: [
            ["1", "Upland hills", "Rain falls on the hills."],
            ["2", "Hill slopes", "Part of the rain runs off the surface into streams."],
            ["3", "Soil layer", "The rest soaks into the soil; some is taken up by plant roots and returns to the air through the leaves."],
            ["4", "Porous sandstone", "The remaining water seeps down through the sandstone until it reaches a layer of impermeable clay."],
            ["5", "Aquifer (sandstone above the clay)", "Water collects and flows slowly downhill towards the coast, taking several years."],
            ["6", "Foot of the hills", "Some groundwater comes out at springs; some is pumped up through wells."],
            ["7", "Coast and sea", "Groundwater and stream water flow into the sea; evaporation forms clouds and the cycle begins again."],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase what the diagram shows", develop: ["shows how rainwater recharges → illustrates how rainfall … replenishes", "do not copy the stage labels word for word"] },
          { role: "Overview", idea: "The shape of the whole process", develop: ["a natural cycle of seven stages, from rainfall on the hills to evaporation from the sea", "two routes: a fast one across the surface and a slow one underground"] },
          { role: "Body 1", idea: "Stages 1–4: from rain to the clay layer", develop: ["runoff into streams vs soaking into the soil", "uptake by roots, return to the air through leaves", "seepage through porous sandstone, stopped by impermeable clay"] },
          { role: "Body 2", idea: "Stages 5–7: the aquifer and the return to the sea", develop: ["water accumulates, flows downhill for several years", "springs and wells at the foot of the hills", "discharge into the sea, evaporation, cycle restarts"] },
        ],
        model:
          "The diagram illustrates how rainfall in a hilly region replenishes an underground aquifer and how this water ultimately makes its way back to the sea.\n\nOverall, the process is a natural cycle of seven stages, beginning with rainfall over the hills and ending with evaporation from the sea. Rainwater follows two main routes: a fast one across the surface and a much slower one underground.\n\nOnce rain has fallen on the upland area, part of it runs off the slopes and flows directly into streams. The remainder soaks into the soil, where some is taken up by plant roots and returned to the air through the leaves. The water that is not absorbed in this way seeps down through porous sandstone until its progress is blocked by a layer of impermeable clay.\n\nAt this point, the water collects in the sandstone, forming an aquifer, and moves slowly downhill towards the coast, a journey that takes several years. At the foot of the hills, some of it emerges at springs, while some is pumped up through wells. The remaining groundwater, together with the stream water, eventually flows into the sea, where evaporation forms clouds and the cycle begins again.",
        trap:
          "In a NATURAL process nobody is doing the action, so you do not need the passive in every sentence, as you would in a manufacturing process. Mix intransitive verbs (water seeps, flows, emerges) with a few passives (is taken up, is pumped up) and noun phrases (the remainder, its progress). Your overview must state where the cycle starts and ends and that it repeats. Do not add causes or facts that are not in the diagram, such as how deep the aquifer is.",
      },
      {
        label: "Writing Task 2 · Discuss both views and give your opinion",
        task: 2,
        prompt:
          "Some people believe that water should be supplied free of charge because it is a basic human need. Others argue that charging for water is the only effective way to prevent it from being wasted. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro + position", idea: "Paraphrase both views; a clear position between them", develop: ["a basic amount should be free; heavier use should be charged"] },
          { role: "Body 1 and Body 2", idea: "Each view at its strongest", develop: ["free: water is a precondition for health; charges hurt the poorest", "charging: people save what they pay for; revenue funds treatment and pipes"] },
          { role: "Body 3 + conclusion", idea: "Develop the opinion with a concrete mechanism", develop: ["tiered pricing: free basic allowance, rising rates for heavy use", "restate: fairest and most sustainable"] },
        ],
        model:
          "Access to clean water is widely recognised as essential to human life, and this has led some people to argue that it should be supplied free of charge. Others maintain that only by charging for water can societies stop it from being wasted. In my view, the most sensible approach lies between these positions: a basic amount should be free, but consumption beyond that should be priced.\n\nThose who favour free water make a powerful moral case. Water is not a luxury but a precondition for health, hygiene and the preparation of food, and making people pay for it places the heaviest burden on those least able to afford it. In poorer districts, families faced with high bills may cut back on washing or turn to unsafe sources, with obvious consequences for public health.\n\nOn the other hand, there is strong evidence that people use resources more carefully when they bear the cost. When water is free, there is little incentive to repair a leaking pipe, install an efficient shower or avoid watering a garden at midday. Revenue from charges also pays for the treatment plants and pipe networks without which a safe supply would be impossible, so free water can, paradoxically, lead to worse water.\n\nI believe that these arguments can be reconciled through a tiered system of pricing. Each household could receive enough water for drinking, cooking and basic hygiene at no cost, while higher levels of use would be charged at progressively higher rates. This would protect the poorest families from hardship while ensuring that those who fill private pools or wash their cars daily pay for the strain they place on a scarce resource.\n\nIn conclusion, both sides raise valid concerns, but treating water as either entirely free or an ordinary commodity would be a mistake. A free basic allowance combined with rising prices for heavy use offers the fairest and most sustainable solution.",
      },
    ],
  },

  study: {
    grammar: [
      ["verb → noun + of", "the expansion of coffee farming has transformed the region's economy", "an action becomes the subject, so the sentence can say what it caused"],
      ["a long noun phrase as subject", "The consequences of this depletion extend well beyond the cost of drilling.", "one noun phrase sums up the whole previous paragraph"],
      ["head noun + post-modifier", "the amount that can be withdrawn each year without causing long-term decline", "a whole definition packed into one noun phrase"],
      ["nominalisation in a process report", "evaporation forms clouds and the cycle begins again", "a noun for a natural action; no passive needed"],
    ],
    vocab: [
      ["aquifer", "an underground layer of rock or sand that holds water"],
      ["depletion", "a serious reduction in the amount available"],
      ["subsidence", "the gradual sinking of land"],
      ["saline intrusion", "salt water moving into fresh water"],
      ["sustainable yield", "the amount you can use each year without long-term decline"],
      ["recharge", "water entering an aquifer from the surface"],
      ["runoff", "rainwater flowing over the surface"],
      ["scarcity", "not having enough of something"],
    ],
    phrases: [
      "out of sight",
      "run dry",
      "a falling water table",
      "extend well beyond",
      "notoriously difficult to measure",
      "measurable but modest",
      "soak into the ground",
      "make the invisible visible",
    ],
    sentences: [
      "Each new well is a private decision; the falling water table is a shared consequence.",
      "Recharge can only narrow the gap if extraction is also controlled, and at present there is no practical limit on how much water an individual farmer may pump.",
      "People don't respond very well to absolute numbers, but they respond quite strongly to being told they're doing worse than average.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "There has been a sharp increase [[in]] the demand for water.",
        "The [[extraction]] of groundwater is now faster than its recharge.",
        "When an aquifer is over-used, the land above it can sink, a process called [[subsidence]].",
        "Near the coast, [[saline intrusion]] can leave wells unusable for decades.",
        "Recharge is [[notoriously]] difficult to measure.",
        "The [[depletion]] of aquifers in many regions is a serious concern.",
        "Infiltration pits allow rainwater to [[soak]] into the ground.",
        "Two villages agreed to [[stagger]] their pumping.",
        "Water [[scarcity]] is likely to worsen as the climate warms.",
      ],
    },
  ],

  vnTip:
    "Với dạng Matching information, câu hỏi mô tả LOẠI thông tin (một ví dụ, một lý do, một phép so sánh), không phải chủ đề, nên đừng chọn đoạn chỉ vì có từ giống câu hỏi. Trước khi đọc, gạch chân chữ \"an example\", \"a reason\", \"a comparison\" trong câu hỏi rồi tìm đoạn làm đúng chức năng đó; một đoạn có thể dùng nhiều lần. Khi viết, thí sinh Band 7 hay viết \"the increasing of\" hoặc \"an increase of demand\": hãy dùng danh từ thật (the increase in demand, the use of water) và cho động từ hòa hợp với danh từ chính của cụm.",
};
