/** Academic IELTS Band 8+, Unit 5, "Climate and responsibility". Original material. The institute, its study, the province, the city, the people and all data are invented. */
import type { CourseUnit } from "../types";

export const I8_05: CourseUnit = {
  level: "I8",
  no: 5,
  code: "I8-05",
  title: "Climate and responsibility",
  theme: "Climate",
  topic: "environment",
  ielts: "Reading matching information · Listening Part 4 · Task 2 problem-solution · Speaking Part 2",
  goals: [
    "locate precise information in a dense research article and match it to the paragraph that contains it",
    "use nominalisation to write compact academic sentences without hiding who does what",
    "follow a Part 4 lecture on causes and solutions and complete notes with the exact words you hear",
    "stress long noun phrases so that the key word stands out and the small words stay light",
    "deliver a fluent Part 2 long turn on an environmental problem and argue who should solve it",
    "write a Band 9 problem-solution essay and a precise Task 1 report on funding data",
  ],

  warmup: {
    intro: "Discuss these questions in pairs. Try to separate the question of who caused a problem from the question of who should solve it.",
    questions: [
      "Which effects of a changing climate can you already see in Hà Nội or in your home province?",
      "If a town floods every year, should its residents be helped to protect it, or helped to move?",
      "Should countries that produced the most emissions in the past pay more to help others adapt today?",
    ],
  },

  reading: {
    title: "The politics of adaptation",
    lead: "Cutting emissions was once the whole of climate policy. Now that some change is unavoidable, a harder question has arrived: who should bear the cost of living with it?",
    paras: [
      "For the first two decades of international climate policy, the dominant goal was mitigation: the reduction of the emissions that drive global warming. Adaptation, by contrast, was treated with some suspicion. To speak of adjusting to a changing climate, many campaigners argued, was to concede defeat before the battle had properly begun, and to hand governments a convenient excuse for inaction. That reluctance has now largely disappeared. The intensification of heatwaves, the increasing frequency of extreme rainfall and the steady rise in sea levels have made adaptation a practical necessity rather than a political choice. The question is no longer whether societies should adapt, but how the burden of doing so should be shared, and by whom.",
      "A study published last year by a team at the Halvorsen Institute, an independent research centre, offers one of the most detailed attempts so far to answer that question. The researchers examined 240 local adaptation projects in 31 countries, completed between 2012 and 2024 and ranging from sea walls and drainage schemes to tree-planting programmes and early-warning systems. Their first finding was unsettling: fewer than a third of the projects had been evaluated at all after completion. Of those that had, a significant number showed signs of what specialists call maladaptation, a measure that reduces risk in one place or for one group while increasing it somewhere else, or that simply stores up problems for the future.",
      "The study's clearest illustration comes from a large river delta in South-East Asia, referred to in the report as Province K. There, a network of high embankments was built to protect rice fields from the annual flood and allow farmers to grow a third crop each year. In the short term, the scheme was a success: harvests rose and incomes followed. Within a decade, however, the costs became apparent. Because the floodwater no longer reached the fields, it no longer deposited the fertile sediment on which the soil had always depended, and farmers grew increasingly reliant on chemical fertiliser. In some areas the land itself began to sink, a process known as subsidence. Meanwhile, the water excluded from the protected fields was diverted onto unprotected land downstream, where flooding became deeper and longer-lasting than before.",
      "Questions of responsibility are most often framed at the level of nations. Countries that industrialised early have produced the greater part of historical emissions, while many of the countries now facing the most severe impacts have contributed least to the problem. On this view, culpability should determine who pays. Critics object that earlier generations could not have known the consequences of burning coal, and that responsibility cannot be inherited like a debt. The Halvorsen researchers sidestep this argument rather than resolve it. Whatever one concludes about the past, they observe, the same pattern is visible within countries today: the households that emit least are frequently those most exposed to harm, and the least able to protect themselves.",
      "Heat provides a striking example. In one large city included in the study, satellite measurements showed that on summer afternoons the surface temperature in the most densely built and least shaded districts was up to 9 degrees higher than in its leafiest suburbs. The hottest districts were also, almost without exception, the poorest. The city had opened air-conditioned cooling centres for use during heatwaves, but attendance was disappointingly low. Interviews revealed why: many elderly residents were unaware that the centres existed, and others had no means of reaching them. A measure that looked equitable on paper had, in practice, benefited those who needed it least.",
      "Similar distortions affect the flow of adaptation finance between countries. Wealthy nations have repeatedly pledged to increase their support, but the study found a persistent gap between the sums promised and those actually spent, with disbursement in some years reaching barely half of what had been committed. A growing share of the money, moreover, arrived as loans rather than grants, adding to the indebtedness of countries already struggling with the cost of recovering from earlier disasters. Perhaps most troubling was the effect of the application process itself. Securing international funding typically requires detailed technical proposals, which favour governments with well-staffed ministries. As one official interviewed for the study put it, those least able to cope are often the least able to apply.",
      "Not all the findings were discouraging. Projects designed with the active participation of local residents were far more likely to survive. Five years after completion, 64% of such projects were still being maintained, compared with 31% of those planned entirely by outside agencies. In one coastal district, mangrove forests replanted with the help of fishing cooperatives were still flourishing a decade later, because the cooperatives had a direct interest in protecting the nursery grounds of the fish they caught. Similar forests planted nearby by contractors, without consultation, had largely disappeared within three years, cut for firewood by residents who had never been asked what they needed.",
      "The most difficult question the study addresses is what happens when protection is no longer possible at any reasonable cost. In some low-lying areas, the expense of defending land against rising seas and repeated flooding will eventually exceed the value of what is being protected. The alternative, which planners call managed retreat, involves the planned relocation of households and sometimes of entire villages. Few policies arouse more resistance. Where relocation had been imposed without consultation, the researchers found widespread resentment and, in several cases, the gradual return of residents to the areas from which they had been moved. Where it succeeded, communities had been moved together, had been given land of comparable quality and had kept access to their existing livelihoods.",
      "The authors conclude that responsibility for adaptation is not a single question but several. Who caused the problem, who can afford to respond to it and who suffers its consequences are separate questions, and they rarely have the same answer. Treating adaptation as a purely technical exercise, they argue, risks entrenching the very inequalities that make some people vulnerable in the first place. Their recommendation is that every major project should be assessed not only on its engineering but on the distribution of its costs and benefits. As the report's final sentence puts it, the true measure of a flood defence is not its height, but who is left standing on the wrong side of it.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Matching information",
        instruction:
          "The passage has nine paragraphs, A–I. Which paragraph contains the following information? Choose the correct letter. The statements describe the KIND of information (an example, a reason, figures), not the topic, so read for function: decide what each paragraph does before you match. NB You may use any letter more than once.",
        items: [
          { q: "1. a reference to an earlier belief that preparing for climate impacts amounted to giving up", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 0 },
          { q: "2. an example of a protective scheme that made conditions worse for people elsewhere", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 2 },
          { q: "3. a comparison between conditions in different parts of one city", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 4 },
          { q: "4. a reason why administrative requirements may disadvantage some countries", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 5 },
          { q: "5. the conditions under which moving people to new land has worked", options: ["A", "B", "C", "D", "E", "F", "G", "H", "I"], answer: 7 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. The right option usually paraphrases the passage; an option that repeats its words may still be wrong.",
        items: [
          {
            q: "6. Why were some campaigners once suspicious of adaptation?",
            options: [
              "They believed the cost of adapting would be greater than the cost of cutting emissions.",
              "They feared it would weaken the will to tackle the causes of the problem.",
              "They doubted that the effects of climate change would be felt for many decades.",
            ],
            answer: 1,
          },
          {
            q: "7. How do the Halvorsen researchers respond to the debate about historical responsibility?",
            options: [
              "They accept that earlier generations could not have known the consequences of their actions.",
              "They argue that culpability should be the main basis for deciding who pays.",
              "They leave it unresolved and point to a similar inequality inside individual countries.",
            ],
            answer: 2,
          },
          {
            q: "8. According to paragraph G, why did the forests planted by contractors disappear?",
            options: [
              "Local people cut them down because their own needs had been ignored.",
              "The fishing cooperatives no longer had an interest in protecting them.",
              "They had been planted in ground that was unsuitable for mangroves.",
            ],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer. Check that each answer fits the grammar of the gap.",
        items: [
          "9. In Province K, embankments allowed farmers to grow a [[third crop]] every year.",
          "10. Because the fields no longer flooded, they stopped receiving fertile [[sediment]].",
          "11. Farmers therefore came to depend on [[chemical fertiliser]].",
          "12. In one city, air-conditioned [[cooling centres]] attracted few of the elderly residents they were meant to help.",
          "13. An increasing proportion of international adaptation money was provided as [[loans]] rather than grants.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["mitigation", "noun", "action to reduce the cause of a problem, especially cutting the emissions that cause climate change", "Protecting existing forests is one of the cheapest forms of mitigation."],
      ["maladaptation", "noun", "a response to a risk that ends up increasing harm for someone else or later on", "Pumping groundwater to survive a drought is a classic case of maladaptation, because the land then sinks."],
      ["resilience", "noun", "the ability of a place, system or person to recover quickly after a shock", "The new drainage network has improved the district's resilience to sudden storms."],
      ["disproportionately", "adv", "to a much greater degree than is fair or expected compared with others", "Outdoor workers are disproportionately affected by extreme heat."],
      ["entrench", "verb", "fix an advantage, idea or problem so firmly that it becomes very hard to change", "Unequal access to insurance can entrench poverty for generations."],
      ["subsidence", "noun", "the gradual sinking of land, often because water has been removed from beneath it", "Subsidence has cracked the walls of several houses near the canal."],
      ["managed retreat", "noun", "the planned movement of people and buildings away from land that can no longer be protected", "Managed retreat is politically difficult because few families want to leave land they have farmed for generations."],
      ["disbursement", "noun", "the actual payment of money from a fund, as opposed to the promise of it", "The disbursement of the reconstruction grant took eighteen months."],
      ["indebtedness", "noun", "the state of owing large amounts of money", "Borrowing after every storm has steadily increased the island's indebtedness."],
      ["culpability", "noun", "responsibility for something wrong or harmful", "The inquiry examined the culpability of the firm that designed the dam."],
      ["equitable", "adj", "fair, especially in giving people what matches their needs", "An equitable plan would give the most help to the households with the fewest resources."],
      ["exacerbate", "verb", "make a problem or a bad situation worse", "Clearing trees along the riverbank exacerbated the erosion."],
      ["stopgap", "noun", "a temporary solution used until a better one can be found", "Sandbags are only a stopgap; the district needs a permanent drainage system."],
      ["burden-sharing", "noun", "dividing the costs or duties of a task fairly between several parties", "The talks broke down over burden-sharing between the richer and poorer provinces."],
      ["displacement", "noun", "the forced movement of people away from their homes", "The typhoon caused the displacement of more than 20,000 people along the coast."],
      ["trade-off", "noun", "a balance between two things you want, where more of one means less of the other", "There is a trade-off between protecting farmland and letting the river flood naturally."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Sandbags are a useful [[stopgap]], but they are no substitute for proper drainage.",
          "Promises cost nothing; the real test is the [[disbursement]] of the money.",
          "Building on wetlands can [[exacerbate]] flooding further downstream.",
          "Children and the elderly are [[disproportionately]] affected by heatwaves.",
          "When a village can no longer be defended at a reasonable cost, [[managed retreat]] may be the only option.",
          "Parts of the old town have sunk by almost a metre as a result of [[subsidence]].",
          "Every flood policy involves a [[trade-off]] between cost and the level of protection.",
          "Aid rules that reward the best-staffed ministries risk [[entrenching]] existing inequalities.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is correct and natural in each sentence.",
        items: [
          { q: "Short-term thinking can ___ inequality for decades.", options: ["entrench", "entrenchment", "entrenched"], answer: 0 },
          { q: "The aim of the scheme is to build ___ to future floods.", options: ["resilient", "resilience", "resiliently"], answer: 1 },
          { q: "The report found no evidence of ___ on the part of the engineers.", options: ["culpably", "culpable", "culpability"], answer: 2 },
          { q: "Talks on ___ between rich and poor nations have made slow progress.", options: ["burden-sharing", "burden-carrying", "burden-dividing"], answer: 0 },
          { q: "Repeated borrowing has pushed the country's ___ to a record level.", options: ["indebted", "indebtedness", "indebt"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Nominalisation for academic style",
    notice:
      "Find these phrases in the passage: the reduction of the emissions that drive global warming / That reluctance has now largely disappeared / The intensification of heatwaves, the increasing frequency of extreme rainfall and the steady rise in sea levels / the active participation of local residents / the planned relocation of households. Which verb or adjective is hidden inside each noun? Which preposition follows rise, and why is it not of?",
    rules: [
      ["verb → noun + of: the + noun + of + noun phrase", "The intensification of heatwaves, the increasing frequency of extreme rainfall and the steady rise in sea levels have made adaptation a practical necessity", "Turns whole clauses (heatwaves have intensified) into the subject of one sentence. In Task 2 this lets you name several causes at once and then say what they lead to."],
      ["the noun chooses its preposition: a rise / increase / fall / reduction IN; an effect ON; demand FOR; a contribution TO", "the steady rise in sea levels", "The preposition belongs to the noun, not to the verb it came from. Use of after rise or increase only for the amount: a rise of 20 centimetres."],
      ["adjective or verb → noun to refer back to a whole idea: this / that + noun", "That reluctance has now largely disappeared.", "A summarising noun links paragraphs without repeating a sentence. Band 9 cohesion often depends on nouns like this failure, these concerns, such measures."],
      ["noun + of + the people who act (keep the agent)", "the active participation of local residents", "Good nominalisation still shows who does what. Add of + agent, or a possessive (the government's failure to act), when the doer matters."],
      ["noun phrase with an adjective in front: the + adjective + noun + of", "the planned relocation of households", "Adjectives from adverbs (planned, steady, active) make the phrase precise. Do not stack more than two of-phrases: if you need three, turn part of the idea back into a verb."],
    ],
    signals: {
      head: ["Verb-based (spoken)", "Nominalised (academic)"],
      rows: [
        ["Heatwaves have become more intense.", "the intensification of heatwaves"],
        ["Much less money was spent than was promised.", "a persistent gap between the sums promised and those actually spent"],
        ["People were moved without being asked.", "relocation imposed without consultation"],
        ["Residents took an active part in the design.", "the active participation of local residents"],
      ],
    },
    trap: [
      { wrong: "The rise of sea levels has threatened many coastal villages.", right: "The rise in sea levels has threatened many coastal villages.", why: "After rise, increase, fall and reduction, use in for the thing that changes; of introduces the amount (a rise of 30 centimetres)." },
      { wrong: "The rising of temperature causes the damage of crops.", right: "The rise in temperature damages crops. / Rising temperatures cause damage to crops.", why: "The noun form of rise is rise, not the rising of; damage as a noun takes to. Many candidates translate word for word and produce -ing + of." },
      { wrong: "The implementation of the reduction of the consumption of energy by households is a necessity.", right: "Households need to consume less energy.", why: "Over-nominalisation hides who acts and sounds memorised. At Band 9, nominalise where it helps cohesion or concision, and use a verb where it makes the meaning clearer." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The right noun and preposition",
        instruction: "Choose the correct option.",
        items: [
          { q: "There has been a sharp ___ the number of nights above 28 degrees.", options: ["increase of", "increase in", "increasing in"], answer: 1 },
          { q: "The ___ of mangrove forests has left the coast exposed to storms.", options: ["destroy", "destructive", "destruction"], answer: 2 },
          { q: "Rising sea levels will have a serious effect ___ rice farming in the delta.", options: ["on", "to", "for"], answer: 0 },
          { q: "Residents objected strongly to their ___ without consultation.", options: ["relocation", "relocate", "relocating of"], answer: 0 },
          { q: "Demand ___ air conditioning rises sharply during heatwaves.", options: ["of", "for", "on"], answer: 1 },
          { q: "The ___ of poorer districts to extreme heat is well documented.", options: ["vulnerable", "vulnerably", "vulnerability"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Rewrite in academic style",
        instruction: "Complete the second sentence with ONE noun so that it means the same as the first.",
        items: [
          "Heatwaves have become more frequent, and this worries planners. → The increasing [[frequency]] of heatwaves worries planners.",
          "Governments failed to evaluate the projects, and they were widely criticised for it. → Governments' [[failure]] to evaluate the projects was widely criticised.",
          "Because the land is sinking, floods are deeper than before. → Land [[subsidence]] has made floods deeper than before.",
          "When residents participate actively, projects last longer. → The active [[participation]] of residents helps projects to last longer.",
          "The money was distributed unfairly, which angered farmers. → The unfair [[distribution]] of the money angered farmers.",
          "Emissions must be reduced urgently. → An urgent [[reduction]] in emissions is needed.",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's sentences",
        instruction: "These sentences come from Band 7.5–8 essays. Each has one mistake with a nominalised form. Write the correct sentence.",
        items: [
          { q: "The increase of temperature in cities is partly due to the lack of the trees.", answer: "The increase in temperature in cities is partly due to the lack of trees." },
          { q: "There was a dramatic reduce in the number of floods after the wall was built.", answer: "There was a dramatic reduction in the number of floods after the wall was built." },
          { q: "The relocate of households must be agreed with the community.", answer: "The relocation of households must be agreed with the community." },
          { q: "The government's responsible for the protection of citizens is clear.", answer: "The government's responsibility for the protection of citizens is clear." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: why societies under-invest in adaptation",
    context: "You will hear part of a lecture in an environmental economics course. The lecturer explains three causes of a problem and then three solutions. Read the notes first and decide which section each answer belongs to.",
    speakers: {
      Lecturer: "female, British, university lecturer in environmental economics, clear and measured",
    },
    script: [
      ["Lecturer", "Good morning, everyone. Last week we looked at the physical science of flood risk. Today I want to ask an economic question that puzzles a lot of people when they first meet it. We know that spending on adaptation usually pays for itself several times over. One frequently cited estimate suggests that every dollar spent on preparation saves somewhere between four and seven dollars in recovery costs. And yet, almost everywhere, governments under-invest. So why? I'm going to suggest three causes, and then look at some possible solutions."],
      ["Lecturer", "The first cause is psychological, and economists call it present bias. We give far more weight to costs we pay today than to benefits we receive in the future. A sea wall costs money now; the disaster it prevents may not come for twenty years. Now, you might expect politicians to correct for this, but in practice the electoral cycle makes it worse, not better. A minister who spends heavily on drainage is unlikely to still be in office when the drainage finally proves its worth."],
      ["Lecturer", "The second cause is what I'd call the invisibility of success. When adaptation works, nothing happens. There's no flood, no headline, no grateful crowd. A disaster that didn't occur is very hard to point to, so successful prevention is rarely rewarded, while recovery spending, which is highly visible, attracts both attention and praise. Several studies have found that voters reward governments for disaster relief, but give them almost no credit for the preparation that made relief unnecessary."],
      ["Lecturer", "The third cause is rather counter-intuitive. It's sometimes called the levee paradox, or the safe development paradox. When a town builds flood defences, people feel safer, so more homes and businesses are built in the protected area. The risk doesn't disappear; it's concentrated. And when an exceptional flood does overtop the defences, which eventually it will, the damage is far greater than it would have been without them. So protection can actually exacerbate exposure. Notice, though, that this isn't an argument against defences. It's an argument against treating them as the whole answer."],
      ["Lecturer", "So what can be done? The first solution is institutional. Several countries have set up independent bodies, rather like central banks, whose job is to assess climate risk over a period of decades rather than the life of a single parliament. Because their members aren't elected, they're insulated, at least partly, from the short-term pressures I've just described. Their influence comes from publishing assessments that governments are legally obliged to respond to."],
      ["Lecturer", "The second solution concerns finance. One promising idea is to give adaptation a price that people can actually see. Some insurers now offer lower premiums to households that invest in resilience, for example by raising electrical sockets above flood level. I should stress that the evidence is still limited. In one pilot scheme, take-up was very low at first, around twelve per cent, and it only rose to just over thirty when the discount was combined with free surveys of each property. So the incentive on its own wasn't enough; people also needed to know what to change."],
      ["Lecturer", "The third solution is about planning. Rather than building a single defence and hoping for the best, planners increasingly favour what's called an adaptive pathway. You decide in advance which signals, a certain rise in sea level, say, will trigger the next stage of action, whether that's raising a barrier, changing building rules or, ultimately, managed retreat. The great advantage is flexibility. You avoid both the stopgap response, where you react to each disaster as if it were a surprise, and the opposite error of over-building for a future that may never arrive."],
      ["Lecturer", "Finally, there's the question of fairness, which brings us back to burden-sharing. Poorer households are disproportionately exposed to climate risk, and to the displacement that follows a disaster, yet they're the least able to pay for protection themselves. So any serious strategy faces a trade-off. Spending that delivers the greatest economic return will tend to protect valuable property, which is mostly owned by the better-off. Spending that reduces the most human suffering may look less efficient on paper. How a society settles that trade-off is, in the end, a political decision rather than a technical one, and it's the subject of next week's seminar."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD ONLY for each answer. In Part 4 the notes follow the order of the lecture, and the headings (Cause 1, Solution 2) tell you where you are; if you miss an answer, move on to the next heading.",
        items: [
          "Cause 1: present [[bias]]: costs paid today outweigh future benefits",
          "The electoral [[cycle]] makes the problem worse.",
          "Cause 2: the invisibility of [[success]]",
          "Voters reward governments for disaster [[relief]], not for preparation.",
          "Cause 3: the levee or safe development [[paradox]]",
          "Risk in protected areas does not disappear but is [[concentrated]].",
          "Solution 2: some insurers offer lower [[premiums]] to households that protect their homes.",
          "Take-up rose only when discounts were combined with free [[surveys]].",
          "Solution 3: an adaptive [[pathway]]: agreed signals trigger the next stage of action.",
          "Main advantage of this approach: [[flexibility]]",
        ],
      },
    ],
  },

  pron: {
    title: "Stress in complex noun phrases",
    explain: [
      "In a compound noun, the main stress usually falls on the FIRST part: SEA wall, FLOOD defences, HEAT stress, DRAINage scheme. Moving the stress to the second part makes it sound like an adjective and a noun.",
      "In a long noun phrase, the strongest stress usually falls on the LAST content word: the planned relocation of HOUSEholds. If the last word is part of a compound, the compound keeps its own pattern: the steady rise in SEA levels.",
      "Keep the small words (the, of, in, a, to) weak and quick. Nominalised academic phrases sound natural only when they are not stressed word by word.",
    ],
    drill: [
      "a SEA wall | and a DRAINage scheme",
      "the planned relocation of HOUSEholds",
      "the steady rise in SEA levels",
      "the intensification of HEATwaves",
      "the distribution of costs and BENefits",
      "the gap between commitment and disBURSEment",
      "an early-WARNing system | for the whole DELta",
      "Adaptation | is a political QUEStion.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word carries the main stress?",
        instruction: "Say each phrase aloud as part of a sentence. Choose the word that carries the strongest stress.",
        items: [
          { q: "flood defences", options: ["flood", "defences"], answer: 0 },
          { q: "the rise in sea levels", options: ["rise", "sea", "levels"], answer: 1 },
          { q: "the relocation of households", options: ["relocation", "households"], answer: 1 },
          { q: "a carbon tax", options: ["carbon", "tax"], answer: 0 },
          { q: "an independent assessment", options: ["independent", "assessment"], answer: 1 },
          { q: "the participation of local residents", options: ["participation", "local", "residents"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you pay attention to weather forecasts? Why or why not?",
      "Has the weather where you live changed since you were a child?",
      "Do you prefer hot weather or cool weather?",
      "What do you usually do to keep cool in summer?",
    ],
    card: {
      cue: "Describe an environmental problem that affects a place you know well.",
      points: ["where the place is", "what the problem is and what causes it", "what has been done about it so far"],
      explain:
        "and explain who you think should be responsible for solving it. In your minute, write two or three key words for the problem, one or two causes, one thing that has been tried and your view. Spend most of the two minutes on causes and responsibility: that is where precise, less common language shows. One concrete moment (a person, a night, a street) makes the talk vivid and keeps you fluent.",
    },
    notes: [
      "parents' district, Hà Nội: summer heat",
      "concrete, few trees, AC units → hot lanes",
      "grandmother: nights above 30, not sleeping",
      "trees on 2 roads, library open late: patchy",
      "city leads; developers pay; neighbours check",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about something that's become a real issue in the part of Hà Nội where my parents live, and that's the heat in summer. Everyone expects Hà Nội to be hot in June and July, of course, but in the last few years it's got to the point where it isn't just uncomfortable; for some people it's genuinely dangerous.\n\nThe causes are fairly easy to identify. The district has been built up very quickly, so what used to be gardens and small ponds is now almost entirely concrete, and there are very few trees left to give any shade. On top of that, nearly every building has air-conditioning units on its outside walls, and they pump hot air straight into the narrow lanes. So you end up with a kind of vicious circle: the hotter it gets, the more people run their air conditioning, which only makes it hotter still.\n\nWhat really brought it home to me was my grandmother. She's in her eighties and she doesn't like air conditioning, and last summer there were several nights when the temperature in her room barely dropped below thirty degrees. She wasn't sleeping, she wasn't eating properly, and it took us a while to realise that the heat was the cause.\n\nAs for what's been done, the honest answer is not enough. The local authority has planted trees along a couple of the main roads, and the library now stays open later on very hot days so people have somewhere cool to sit. But it's all quite patchy, and the people who most need those places often don't know they exist.\n\nSo who's responsible? I'd say the city has to take the lead, because only the city can enforce rules on green space and building design. But I don't think it's purely a government matter. Developers profit from building so densely, so it seems fair that they should contribute, and residents like us could do more just by checking on elderly neighbours during a heatwave. It costs nothing, and it may well save lives.",
    },
    part3: [
      "Should wealthy countries pay to help poorer countries adapt to climate change? Why or why not?",
      "Is preparing for extreme weather mainly the responsibility of individuals or of governments?",
      "Why do people often ignore long-term risks until a disaster actually happens?",
      "Some communities may have to move away from coasts and rivers in future. How should that be managed?",
    ],
    phrases: [
      "it's got to the point where …",
      "The causes are fairly easy to identify.",
      "On top of that, …",
      "you end up with a kind of vicious circle",
      "What really brought it home to me was …",
      "As for what's been done, the honest answer is …",
      "I'd say … has to take the lead, because …",
      "But I don't think it's purely a … matter.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Problem and solution",
        task: 2,
        prompt:
          "In many parts of the world, communities living near rivers and coasts face increasingly frequent flooding as the climate changes. What problems does this cause for these communities, and what measures could be taken to address them? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Frame the issue; preview problems and the three kinds of solution", develop: ["rare floods → regular feature of life", "planning, natural protection, fairer financial support"] },
          { role: "Body 1", idea: "Problems, from most visible to least visible", develop: ["physical destruction drains savings", "livelihoods: a cycle of rebuilding that leaves families poorer", "health and stress: costs that rarely appear in statistics"] },
          { role: "Body 2", idea: "Solutions, each matched to a problem", develop: ["planning: no new housing on floodplains", "natural defences: wetlands and mangroves, stronger over time, support livelihoods", "financial protection: affordable insurance backed by governments for the poorest"] },
          { role: "Conclusion", idea: "A realistic answer, not a promise", develop: ["flooding will not disappear; relocation may be unavoidable in places", "the aim: a setback rather than a catastrophe"] },
        ],
        model:
          "As the climate warms, floods that were once rare are becoming a regular feature of life for millions of people who live beside rivers and coasts. The consequences go well beyond the immediate damage to property, but a combination of better planning, natural protection and fairer financial support could reduce them considerably.\n\nThe most visible problem is physical destruction. Repeated flooding damages homes, roads and schools, and each recovery drains savings that might otherwise have been invested. Less visible, but often more damaging in the long run, is the effect on livelihoods. Farmers lose harvests and topsoil, small businesses lose stock, and when floods recur every year rather than every decade, families can be trapped in a cycle of rebuilding that leaves them poorer each time. Health suffers too: contaminated water spreads disease, and the strain of living with constant uncertainty takes a toll that rarely appears in official statistics.\n\nAddressing these problems requires action at several levels. The first is planning. Local authorities should stop permitting new housing in the areas most at risk, since every home built on a floodplain today is a future rescue operation. Second, natural defences deserve far more investment than they currently receive. Restored wetlands and mangrove forests absorb floodwater and storm surges and, unlike concrete walls, they grow stronger over time while also sustaining fishing and farming. Finally, financial protection must reach the poorest households, who are least able to recover unaided. Affordable insurance schemes backed by governments would allow families to rebuild quickly instead of falling into debt after every flood.\n\nNone of these measures will eliminate flooding, and in some places relocation may ultimately prove unavoidable. If planning, natural protection and targeted financial support are combined, however, these communities can be made far more resilient, so that a flood becomes a setback rather than a catastrophe.",
        trap:
          "A problem-solution question has two parts, and the examiner checks that both are fully developed. At Band 9, each solution answers a problem you have actually named (lost livelihoods → natural defences that also support fishing; inability to recover → insurance for the poorest). A list of all-purpose solutions such as \"raise awareness\" or \"the government should invest more\" could fit any topic, and it keeps Task Response at Band 7.",
      },
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The chart below shows the amount of adaptation funding promised to four regions and the amount actually spent there in 2018 and 2024 (practice data, US$ billion; the figures are given in the table). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Adaptation funding promised and spent, 2018 and 2024 (US$ billion)",
          head: ["Region", "Promised 2018", "Spent 2018", "Promised 2024", "Spent 2024"],
          rows: [
            ["Region A", "6.0", "4.2", "9.5", "5.1"],
            ["Region B", "4.5", "3.8", "6.0", "5.4"],
            ["Region C", "3.0", "1.2", "7.5", "2.4"],
            ["Region D", "2.5", "2.0", "3.0", "2.7"],
            ["All regions", "16.0", "11.2", "26.0", "15.6"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; promises rose much faster than spending, so the gap widened; B and D close to their promises, C far below", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "Totals and the largest region", develop: ["promised 16.0 → 26.0, spent 11.2 → 15.6", "Region A: promised 6.0 → 9.5, spent only 4.2 → 5.1"] },
          { role: "Body 2", idea: "The sharpest contrast and the regions that did well", develop: ["Region C: promised 3.0 → 7.5, spent 2.4 (less than a third)", "B: 5.4 of 6.0; D: 2.7 of 3.0 in 2024"] },
        ],
        model:
          "The chart compares the adaptation funding promised to four regions with the amount actually spent in 2018 and 2024.\n\nOverall, pledges rose substantially over the period, but spending failed to keep pace, so the gap between them widened. Regions B and D received most of what they had been promised in both years, whereas Region C received well under half.\n\nIn total, promised funding increased from US$16.0 billion in 2018 to US$26.0 billion in 2024, yet spending grew only from US$11.2 billion to US$15.6 billion. The largest commitments went to Region A, where pledges rose from 6.0 to 9.5 billion, yet spending there increased only modestly, from 4.2 to 5.1 billion.\n\nThe contrast was sharpest in Region C. Although its promised funding more than doubled, from 3.0 to 7.5 billion, spending reached just 2.4 billion in 2024, less than a third of the amount pledged. Regions B and D, by comparison, saw spending come close to their commitments: in 2024, Region B received 5.4 of the 6.0 billion it had been promised, and Region D 2.7 of 3.0 billion.",
      },
    ],
  },

  study: {
    grammar: [
      ["verb → noun + of, used as the subject", "The intensification of heatwaves", "packs a whole clause into a subject so that you can say what it leads to"],
      ["noun + the preposition it needs", "the steady rise in sea levels", "rise / increase / fall / reduction in; effect on; demand for"],
      ["this / that + noun to refer back", "That reluctance has now largely disappeared.", "a summarising noun links one idea to the next"],
      ["noun + of + the people who act", "the active participation of local residents", "keeps the agent visible in a nominalised phrase"],
    ],
    vocab: [
      ["mitigation", "action that reduces the cause of a problem"],
      ["maladaptation", "a response to risk that increases harm elsewhere or later"],
      ["disbursement", "the actual payment of promised money"],
      ["indebtedness", "the state of owing a lot of money"],
      ["culpability", "responsibility for harm"],
      ["equitable", "fair in a way that matches people's needs"],
      ["managed retreat", "the planned movement of people away from land that cannot be protected"],
      ["exacerbate", "make a problem worse"],
    ],
    phrases: [
      "a practical necessity rather than a political choice",
      "stores up problems for the future",
      "a persistent gap between the sums promised and those actually spent",
      "without consultation",
      "at any reasonable cost",
      "vicious circle",
      "take the lead",
      "takes a toll",
    ],
    sentences: [
      "The question is no longer whether societies should adapt, but how the burden of doing so should be shared, and by whom.",
      "A measure that looked equitable on paper had, in practice, benefited those who needed it least.",
      "Local authorities should stop permitting new housing in the areas most at risk, since every home built on a floodplain today is a future rescue operation.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "There has been a sharp [[rise|increase]] in the number of nights above 28 degrees.",
        "The [[relocation]] of the village was agreed only after two years of consultation.",
        "Cutting emissions is known as [[mitigation]]; preparing for the impacts is adaptation.",
        "A sea wall that pushes floodwater onto a neighbouring village is a clear case of [[maladaptation]].",
        "Loans rather than grants add to the [[indebtedness]] of poorer countries.",
        "Dense concrete and a lack of trees [[exacerbate]] the heat in the poorest districts.",
        "The poorest households are [[disproportionately]] exposed to flooding.",
        "Rising temperatures will have a serious effect [[on]] rice production.",
        "The [[vulnerability]] of elderly residents was overlooked by the planners.",
      ],
    },
  ],

  vnTip:
    "Ở Band 8+, lỗi danh từ hóa phổ biến nhất của thí sinh Việt Nam là dùng sai giới từ đi sau danh từ: increase of temperature (đúng: increase in), effect to (đúng: effect on), demand of (đúng: demand for). Lỗi thứ hai là dịch từng chữ thành chuỗi \"the … of the … of\" khiến câu nặng nề và không rõ ai làm gì. Hãy danh từ hóa khi cần gói một ý thành chủ ngữ hoặc nối đoạn (That reluctance…, Such measures…), còn lại cứ dùng động từ. Khi đọc bài mẫu, ghi lại từng cặp danh từ + giới từ và tự kiểm tra bài viết của mình theo danh sách đó.",
};
