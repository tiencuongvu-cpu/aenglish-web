/** Academic IELTS Band 8+, Unit 10, "Energy transitions". Original material. The Kessa plant, the people and all data are invented ("practice data"). */
import type { CourseUnit } from "../types";

export const I8_10: CourseUnit = {
  level: "I8",
  no: 10,
  code: "I8-10",
  title: "Energy transitions",
  theme: "Energy",
  topic: "environment",
  ielts: "Reading diagram and short answers · Listening Part 4 · Task 1 table and line graph · Speaking Part 2",
  goals: [
    "label a diagram described only in words and answer short-answer questions within the word limit",
    "express comparison and degree with precision: multiples, fractions, far / markedly / marginally, nowhere near as",
    "follow a technical Part 4 lecture, catch corrected figures and separate similar numbers",
    "use contrastive stress to make comparisons clear when you speak",
    "give a fluent, precise Part 2 talk that compares two things in detail",
    "write a Band 9 report on a table and a line graph together, and a causes-and-solutions essay",
  ],

  warmup: {
    intro: "Work in pairs. Answer each question, then compare your answers with another pair.",
    questions: [
      "Where does the electricity in your home come from? How sure are you of your answer?",
      "Which uses more energy in your household: cooling, cooking, transport or something else?",
      "Would you pay more each month for electricity that came only from wind or solar power? Why or why not?",
    ],
  },

  reading: {
    title: "Keeping the lights on when the wind drops",
    lead: "As wind and solar power replace fossil fuels, the hardest problem is no longer producing clean electricity. It is storing it.",
    paras: [
      "For most of the twentieth century, electricity grids were run on a simple principle: supply followed demand. When millions of kettles were switched on at the end of a popular television programme, operators brought more coal or gas capacity online within minutes. Wind and solar power have turned that principle on its head. Their output is intermittent, set by the weather rather than by the operator, and it bears no particular relation to when people want to use it. The transition to clean energy is therefore not only a matter of building turbines and panels. It is, to a degree that few people outside the industry appreciate, a matter of storage.",
      "The mismatch is easy to underestimate. On a still winter evening, when demand is close to its peak, a grid that relies heavily on wind may receive barely a tenth of its usual wind output. On a bright, breezy spring afternoon, by contrast, the same grid may produce considerably more electricity than anyone can use, and operators are sometimes obliged to pay wind farms to switch off, a practice known as curtailment. Operators have always had to manage small swings in demand; what is new is the size of the swings on the supply side. Every unit of curtailed power is clean energy wasted, and in some regions curtailment has risen faster than new capacity has been installed.",
      "The oldest large-scale solution is pumped hydro storage, in which surplus electricity drives water uphill into a reservoir, to be released through turbines when power is needed. It remains by far the largest form of grid storage in the world and returns roughly three-quarters of the energy put into it. Its drawback is geography. It requires two bodies of water at markedly different heights, and suitable sites are scarce, slow to develop and frequently controversial. Even where the landscape is ideal, a single scheme can take more than a decade to move from proposal to operation, and it may flood a valley that local people would rather keep.",
      "Lithium-ion batteries, whose cost has fallen by around ninety per cent in little more than a decade, have filled part of the gap. They respond within milliseconds and are now routinely used to steady the frequency of the grid. They are, however, poorly suited to storing energy for days rather than hours. Their capacity is expensive to extend, and they gradually lose performance with each cycle of charging and discharging. The metals they contain, moreover, are mined in a handful of countries, which leaves supply exposed to sudden shortages. For the long, windless spells that occur several times each winter, something cheaper and longer-lasting is needed.",
      "One candidate is surprisingly low-tech. Much of the energy that homes and factories consume is ultimately used as heat, and heat can be stored far more cheaply than electricity. At Kessa, a small industrial town in a northern river valley, an engineering firm has spent three years testing a thermal store built beside a paper mill. Its core is a steel silo, twelve metres tall, filled with crushed basalt rather than the sand used in some earlier designs, because the engineers found that basalt cracked less after repeated heating.",
      "The system works as follows. When wind farms in the region produce more power than the grid can absorb, the surplus electricity is fed into resistance heaters at the base of the silo, which warm a stream of air to around 600 degrees Celsius. A fan drives this air upwards through a network of perforated pipes buried in the stone, so that its heat passes into the rock. A layer of insulation almost a metre thick surrounds the silo, and the engineers report that the stone loses only about one per cent of its heat per day. When heat is needed, the fan is reversed: cooler air is drawn down through the hot rock, emerges at the base at up to 450 degrees, and passes through a heat exchanger, where it turns water into steam for the paper mill. Any heat left over is piped to a district heating network that serves some 2,000 homes in the town.",
      "Judged by the standard of electricity in and electricity out, the system would look poor: converting the stored heat back into power would return barely a third of the original energy. But that, its designers argue, is the wrong comparison. Because the mill and the homes need heat rather than electricity, roughly 85 per cent of the energy fed into the store is eventually put to use. The relevant question is not how efficiently a store returns electricity, but how efficiently it meets the demand that actually exists.",
      "Cost is the more stubborn obstacle. The Kessa store is cheap to build per unit of capacity, perhaps a tenth of the cost of an equivalent lithium installation, but it earns money only when cheap surplus power coincides with a need for heat. In its first year it was fully charged on fewer days than projected, largely because a mild winter reduced the mill's demand. Its backers insist that the economics will improve as more wind capacity is connected and surplus power becomes more frequent. Sceptics note that this is a forecast, not yet a finding. A second store of the same design, planned for a food-processing plant further down the valley, has been postponed until the first has completed five full years of operation.",
      "What the Kessa experiment illustrates is that there is unlikely to be a single answer to the storage problem. Batteries will smooth the grid from second to second, pumped hydro will shift power from hour to hour where the landscape allows it, and cheaper, cruder stores of heat may carry energy across the still days of winter. The transition, in other words, will be achieved not by one technology but by a carefully matched combination of several, and by grids designed to make use of each one's particular strengths.",
    ],
    words: 0,
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Reading: Diagram label completion",
        instruction:
          "The diagram (described here in words) shows a cross-section of the thermal store at Kessa: a tall silo with a thick outer layer (1); the material that fills it (2); pipes running up through that material (3); equipment at the base that heats the air (4); and, to the right, the unit where hot air from the silo turns water into steam (5). Label the diagram. Choose NO MORE THAN TWO WORDS from the passage for each answer. The labels follow the order of the description in the passage, so first find the paragraph that explains how the system works, then follow the air as it moves.",
        items: [
          "1 Outer layer, almost a metre thick: [[insulation]]",
          "2 Material inside the silo: crushed [[basalt]]",
          "3 Network of [[perforated]] pipes carrying hot air through the stone",
          "4 At the base: resistance [[heaters]] that warm the air to about 600 °C",
          "5 Unit where the hot air turns water into steam: [[heat exchanger]]",
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Short-answer questions",
        instruction:
          "Answer the questions. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer. Copy the words exactly; an answer over the word limit is marked wrong even if it contains the right information.",
        items: [
          "What is the practice of paying wind farms to switch off called? [[curtailment]]",
          "Approximately what proportion of the energy put into pumped hydro storage is returned? [[three-quarters|roughly three-quarters]]",
          "How much of its heat does the stone in the Kessa silo lose each day? [[about one per cent|one per cent]]",
          "What reduced the paper mill's demand for heat in the store's first year? [[a mild winter|mild winter]]",
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction: "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "No other type of grid storage in the world comes close to pumped hydro in size.", answer: "TRUE" },
          { q: "Lithium-ion batteries keep their original performance throughout their working life.", answer: "FALSE" },
          { q: "Crushed basalt costs more than the sand used in earlier designs.", answer: "NOT GIVEN" },
          { q: "If the stored heat at Kessa were turned back into electricity, more than half of the original energy would be lost.", answer: "TRUE" },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["turn something on its head", "idiom", "change something completely, so that it is the opposite of what it was", "Online learning has turned the traditional timetable on its head."],
      ["intermittent", "adj", "stopping and starting, not continuous", "The village has only intermittent mobile coverage."],
      ["bear no relation to", "phrase", "have no connection with something", "The prices in the advert bore no relation to what we were charged."],
      ["mismatch", "noun", "a situation in which two things do not fit or match each other", "There is a mismatch between the skills graduates have and the skills employers need."],
      ["curtailment", "noun", "the act of reducing or limiting something, here the output of a power plant", "The curtailment of night trains made the journey far more difficult."],
      ["surplus", "noun / adj", "an amount that is more than is needed", "The farm sells its surplus vegetables at the weekend market."],
      ["markedly", "adv", "in a way that is clear and noticeable", "Air quality has improved markedly since the factory closed."],
      ["steady", "verb", "make something stable and stop it from changing suddenly", "The central bank acted to steady the currency."],
      ["absorb", "verb", "take in and deal with something, such as extra power, people or costs", "Smaller hospitals could not absorb the rise in patient numbers."],
      ["coincide", "verb", "happen at the same time as something else", "The heatwave coincided with the busiest week of the tourist season."],
      ["stubborn", "adj", "difficult to change, remove or solve", "Youth unemployment has proved a stubborn problem in the region."],
      ["sceptic", "noun", "a person who doubts that a claim is true", "Sceptics argue that the new tax will raise far less than promised."],
      ["crude", "adj", "simple and not carefully developed, but often effective", "Even a crude estimate shows that the plan is unaffordable."],
      ["run flat out", "phrase", "operate at maximum speed or output", "The factory has been running flat out to meet the new orders."],
      ["dispatchable", "adj", "(of power) able to be switched on or increased whenever it is needed", "Hydro power is valuable because it is dispatchable."],
      ["nowhere near", "phrase", "not at all; far from", "The new metro line is nowhere near as busy as planners predicted."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Solar output is [[intermittent]], so it must be combined with storage or other sources.",
          "The new timetable [[coincided]] with the start of the school year, causing chaos at the stations.",
          "Despite years of investment, traffic congestion remains a [[stubborn]] problem in the city centre.",
          "In a wet year, the reservoirs hold a [[surplus]] that can be released during the dry season.",
          "Even a [[crude]] calculation shows that the old boiler wastes most of its fuel.",
          "Older grids were not designed to [[absorb]] large amounts of power from thousands of small producers.",
          "Gas and hydro plants are [[dispatchable]]; wind and solar farms are not.",
          "The price you pay at the pump [[bears]] no relation to the real environmental cost of the fuel.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is accurate and natural at Band 9.",
        items: [
          { q: "There is a growing ___ between when solar power is produced and when it is needed.", options: ["mismatch", "mistake", "misfit"], answer: 0 },
          { q: "Energy prices have risen ___ since the start of the year.", options: ["marked", "markedly", "remarkable"], answer: 1 },
          { q: "During the heatwave, every power station in the country was running ___.", options: ["flat out", "full out", "all out"], answer: 0 },
          { q: "Large batteries are used to ___ the frequency of the grid.", options: ["settle", "steady", "still"], answer: 1 },
          { q: "Many ___ doubt that the targets can be met by 2035.", options: ["sceptical", "scepticism", "sceptics"], answer: 2 },
        ],
      },
    ],
  },

  grammar: {
    title: "Precise comparison and degree",
    notice:
      "Find these in the passage and the lecture: considerably more electricity than anyone can use / curtailment has risen faster than new capacity has been installed / by far the largest form of grid storage in the world / perhaps a tenth of the cost of an equivalent lithium installation / a gigawatt of solar is nowhere near a gigawatt of coal. Which words tell you HOW MUCH bigger, faster or cheaper? Why would \"more electricity\" or \"the largest\" alone be less useful to a reader?",
    rules: [
      ["degree word + comparative: far / considerably / markedly / slightly / marginally + -er / more", "the same grid may produce considerably more electricity than anyone can use", "A bare comparative (more, cheaper) tells the reader the direction but not the size. Band 9 Task 1 reports choose the degree word that matches the data: marginally for 1–2%, far or considerably for large gaps."],
      ["fractions and multiples: a tenth of, half as much as, twice as … as, three times higher than", "perhaps a tenth of the cost of an equivalent lithium installation", "The most precise way to compare two figures. Use a fraction + of + the noun, or a multiple + as … as. Check the arithmetic: 95 → 42 has more than halved; 310 → 38 is roughly an eighth."],
      ["by far / easily / much + superlative; the second-largest; one of the least", "It remains by far the largest form of grid storage in the world", "Qualify a superlative so that it says how clear the lead is. by far = no close competitor; the second-largest = exact rank."],
      ["comparing changes: rise faster than, fall more steeply than, the more …, the …", "curtailment has risen faster than new capacity has been installed", "Compare the speed or size of two changes, not just two figures. Essential in Task 1 when a line graph shows trends."],
      ["negative and limited comparison: nowhere near as, not nearly as, barely, only marginally", "a gigawatt of solar is nowhere near a gigawatt of coal in terms of the energy it delivers over a year", "Shows a large gap in the negative direction, and sounds natural in Speaking (nowhere near as tiring)."],
    ],
    signals: {
      head: ["Size of the difference", "Precise language"],
      rows: [
        ["very small (about 1–3%)", "marginally / slightly higher; almost identical; a fraction lower"],
        ["clear (about 10–40%)", "noticeably / considerably / markedly higher; well above"],
        ["very large", "far / substantially higher; twice as high as; a tenth of; nowhere near as"],
      ],
    },
    trap: [
      { wrong: "Solar power became more cheaper than coal.", right: "Solar power became much cheaper than coal.", why: "Never use more with an -er comparative. Use much, far, considerably or slightly to show the degree." },
      { wrong: "The cost of solar power was three times more lower than in 2005.", right: "Solar power cost roughly an eighth of what it had cost in 2005.", why: "Multiples work with as … as or with higher / more; for a fall, use a fraction (a third of, an eighth of). \"Three times lower\" is common but imprecise; Band 9 writers avoid it." },
      { wrong: "The cost of wind power was cheaper than coal.", right: "The cost of wind power was lower than that of coal. / Wind power was cheaper than coal.", why: "A cost or a price is high or low, not cheap or expensive. And compare like with like: the cost of wind with the cost (that) of coal." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The precise comparison",
        instruction: "Look at the figures in brackets and choose the most accurate phrase.",
        items: [
          { q: "In 2025, wind produced 31% of the country's electricity and solar 19%. Solar produced ___ wind. (19 vs 31)", options: ["slightly less electricity than", "considerably less electricity than", "nowhere near as little electricity as"], answer: 1 },
          { q: "In 2005, coal produced 58% of electricity and wind 3%. Coal was ___ source. (58 vs 3)", options: ["by far the largest", "marginally the largest", "the largest by some"], answer: 0 },
          { q: "The store cost $2 million; a lithium system would cost $20 million. The store was built for ___ the lithium system.", options: ["ten times less than", "a tenth of the cost of", "ten times lower as"], answer: 1 },
          { q: "Wind cost $95 per MWh in 2005 and $42 in 2025. The cost ___.", options: ["fell by half", "more than halved", "fell by twice"], answer: 1 },
          { q: "Household A used 4,100 kWh; household B used 4,000 kWh. A used ___ B.", options: ["considerably more than", "marginally more than", "far more than"], answer: 1 },
          { q: "The heat pump delivered three units of heat per unit of electricity; the heater delivered one. The heat pump was ___ the heater.", options: ["three times as efficient as", "three times efficient than", "three times more efficient as"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the report sentences",
        instruction: "Complete each sentence with ONE word.",
        items: [
          "Solar generation in 2025 was nearly [[twice]] as high as in 2020 (19% compared with 10%).",
          "Coal's share in 2025 was [[less]] than a quarter of its share in 2005 (14% compared with 58%).",
          "Pumped hydro is by [[far]] the largest form of grid storage.",
          "The [[more]] wind capacity is connected, the more often surplus power will be available.",
          "An electric car is nowhere [[near]] as wasteful as a petrol car.",
          "In 2025, wind generated more than [[twice]] as much electricity as coal (31% compared with 14%).",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's sentences",
        instruction: "These sentences come from Task 1 reports and Part 2 answers. Each has one mistake in comparison or degree. Write the correct sentence.",
        items: [
          { q: "The share of wind power was more higher than solar in every year.", answer: "The share of wind power was higher than that of solar in every year." },
          { q: "In 2025, coal was the most smallest of the three sources.", answer: "In 2025, coal was the smallest of the three sources." },
          { q: "The price of solar electricity became much cheaper.", answer: "The price of solar electricity became much lower. / Solar electricity became much cheaper." },
          { q: "My new flat uses electricity two times less than my old one.", answer: "My new flat uses half as much electricity as my old one." },
          { q: "Coal fell sharply, but solar rose more faster than wind.", answer: "Coal fell sharply, but solar rose faster than wind." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: Comparing energy sources fairly",
    context: "You will hear part of a lecture on energy economics given to first-year university students. First you have some time to look at the notes and questions.",
    speakers: {
      "Dr Ellis": "female, Australian, university lecturer in energy economics, clear and lively",
    },
    script: [
      ["Dr Ellis", "Good morning, everyone. Today I want to look at something that sounds rather dull but causes an extraordinary amount of confusion, and that's how we compare one energy source with another. You'll all have seen headlines along the lines of 'Solar capacity overtakes coal'. They're usually accurate, and they're very often misleading. So let's work out why."],
      ["Dr Ellis", "We'll start with two terms that are constantly confused: capacity and generation. Capacity is the maximum output a power plant can produce at any one moment, measured in watts, or for big plants, gigawatts. Generation is the energy it actually produces over a period, usually a year. And the link between the two is the capacity factor: the actual output, expressed as a percentage of what the plant would have produced if it had run flat out all year."],
      ["Dr Ellis", "Now, capacity factors differ enormously. A modern offshore wind farm in windy coastal waters might manage around forty-five per cent. Solar panels in a cloudy northern country achieve something like eleven per cent; in a desert, perhaps twice that. And coal? You might expect a figure close to a hundred, but in many countries it's now below fifty. That's not because coal plants have become unreliable. It's because they're switched on far less often than they used to be, precisely because cheaper wind and solar power get used first."],
      ["Dr Ellis", "So when a headline tells you that a country's solar capacity has overtaken its coal capacity, remember that a gigawatt of solar is nowhere near a gigawatt of coal in terms of the energy it delivers over a year. In the practice data for your assignment, solar capacity overtook coal capacity in 2022, and yet solar generated only about a fifth as much electricity as coal that year."],
      ["Dr Ellis", "The second confusion runs the other way, and it actually makes the transition look harder than it is. It concerns what's called primary energy, meaning the energy contained in fuels before they're used. Burning fuel is remarkably wasteful. A petrol car turns only about a quarter of the energy in its fuel into movement; the rest is lost, mostly as heat. An electric car, by contrast, gets around ninety per cent. Sorry, let me be more careful: it gets roughly eighty per cent of the energy stored in its battery to the wheels. So if you replace a petrol car with an electric one, you don't need to replace all the energy that was in the petrol. You need to replace roughly a third of it."],
      ["Dr Ellis", "Heat pumps make the point even more strongly. A heat pump doesn't create heat; it moves heat from the outside air into a building, and for each unit of electricity it uses, it typically delivers about three units of heat. On a very cold day, admittedly, that falls to nearer two, but even then it's twice as efficient as an ordinary electric heater."],
      ["Dr Ellis", "Which brings me to the third question, and it's the one that matters most in the later stages of a transition: when does the energy arrive? A unit of electricity at three o'clock on a windy Sunday afternoon is worth far less than the same unit at six on a still winter evening. Engineers distinguish between variable sources, like wind and solar, and dispatchable ones, which can be switched on whenever they're needed: gas, hydro and, increasingly, storage. A grid needs both, and as the share of variable power rises, the value of dispatchable capacity rises with it."],
      ["Dr Ellis", "So, for your assignment, I'd like you to compare sources by asking three questions, in this order. First, how much energy does it actually produce over a year? Second, how much of that energy ends up doing something useful? And third, when does it arrive? In other words, compare like with like. A headline that answers only one of those questions, and most answer none, is telling you a story rather than giving you an analysis. Right, let's look at the data."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Numbers come thick and fast in Part 4: write what you hear in figures, and change your answer if the speaker corrects herself.",
        items: [
          "Capacity: the [[maximum]] output of a plant at any one moment",
          "Capacity factor, offshore wind: about [[forty-five|45]] per cent",
          "Capacity factor, solar in a cloudy northern country: about [[eleven|11]] per cent",
          "Electric car: roughly [[eighty|80]] per cent of battery energy reaches the wheels",
          "Heat pump on a very cold day: nearer [[two|2]] units of heat per unit of electricity",
          "Sources that can be switched on whenever needed: [[dispatchable]]",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 4: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why do many coal plants now have low capacity factors?", options: ["Cheaper sources are used first, so coal plants run less often.", "They have become less reliable as they have aged.", "Many have been converted to burn other fuels."], answer: 0 },
          { q: "In the practice data for 2022, solar power", options: ["generated more electricity than coal for the first time.", "had more capacity than coal but generated far less electricity.", "had a higher capacity factor than coal."], answer: 1 },
          { q: "What is the lecturer's main point about primary energy?", options: ["Electric cars use more primary energy than petrol cars.", "Replacing fossil fuels needs much less electricity than their energy content suggests.", "Heat pumps lose most of their advantage in cold weather."], answer: 1 },
          { q: "What does the lecturer say about the timing of electricity?", options: ["It matters only in countries with little wind.", "It is less important than the cost of generation.", "Its value depends on when it is produced."], answer: 2 },
        ],
      },
    ],
  },

  pron: {
    title: "Contrastive stress in comparisons",
    explain: [
      "When you compare two things, the words that carry the contrast take the main stress, and the words they share are said lightly: \"It's not CAPacity that matters, | it's GENeration.\" If every word is stressed equally, the listener cannot hear what you are comparing.",
      "In a comparison of degree, stress the degree word and the figure, not the comparative: \"It uses roughly HALF as much electricity.\" \"It's NOWhere near as TIRing.\" Contrastive stress often moves stress away from where it normally falls: \"I said FIFteen, not FIFty.\"",
      "Accurate contrastive stress is one of the clearest features of a Band 9 speaker on the Pronunciation criterion, because it carries meaning, not just sound.",
    ],
    drill: [
      "It's not CAPacity that matters, | it's GENeration.",
      "A gigawatt of SOlar | is nowhere near a gigawatt of COAL.",
      "It uses roughly HALF as much electricity | as the OLD library.",
      "Not NINEty per cent, | EIGHTy.",
      "The new one is WARMer, | but it's far less TIRing.",
      "Wind cost MORE in 2005, | but LESS in 2025.",
      "I said FIFteen per cent, | not FIFty.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word carries the contrast?",
        instruction: "Say each sentence aloud. Choose the word that should carry the strongest stress.",
        items: [
          { q: "The problem isn't producing clean power. It's storing it.", options: ["power", "storing", "problem"], answer: 1 },
          { q: "Solar is cheaper now, but wind is cheaper at night.", options: ["night", "cheaper", "is"], answer: 0 },
          { q: "It isn't the cost of the panels that's high. It's the cost of connecting them.", options: ["cost", "high", "connecting"], answer: 2 },
          { q: "I didn't say it was useless. I said it was expensive.", options: ["expensive", "said", "was"], answer: 0 },
          { q: "Coal fell by half, and solar rose by a third.", options: ["by", "half", "and"], answer: 1 },
          { q: "This building uses less energy, not more.", options: ["energy", "building", "less"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you try to save energy at home? How?",
      "Is the weather where you live usually hot, cold or mild?",
      "How do you usually travel to work or to your place of study?",
      "Have you ever been somewhere without electricity for a long time?",
    ],
    card: {
      cue: "Describe a building you know that uses energy in a clever or unusual way.",
      points: ["where it is and what it looks like", "how it uses or saves energy", "how it compares with similar buildings"],
      explain:
        "and explain what impressed you about it. In your minute, write the two things you will compare and two or three precise points of difference (a figure, a feeling, a design detail). Comparison gives you natural chances to show degree language (roughly half as much, nowhere near as, far more), but use it to make real points, not to decorate. Finish by saying why it matters, which leads you naturally into Part 3.",
    },
    notes: [
      "new university library, Hà Nội, opened three years ago",
      "deep roofs, perforated brick, courtyard, cross-breeze",
      "old library: sealed concrete, air conditioning all day",
      "notice: roughly half the electricity per m²; feels better",
      "lesson: stop it heating up, not just cool it",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to describe the new library at my university in Hà Nội, which opened about three years ago and which, to my mind, is one of the cleverest buildings in the city, not because it looks spectacular, but because of how little energy it needs.\n\nFrom the outside it's fairly modest: a long, low building with very deep overhanging roofs and walls made largely of perforated brick. Inside, the reading rooms are arranged around a central courtyard planted with trees, and the windows on opposite sides line up, so whenever there's a breeze it passes straight through the building.\n\nWhat makes it interesting is the comparison with the old library it replaced. That was a sealed concrete block with small windows, and the air conditioning ran from morning to night for most of the year. In the new building, the air conditioning goes on only in the hottest months, and even then only in a few rooms. According to a notice by the entrance, it uses roughly half as much electricity per square metre as the old library did, and in spring and autumn the figure is far lower than that.\n\nI first noticed the difference not from the figures, though, but from how it felt. The old library was cold enough to need a jacket and yet somehow stuffy at the same time. The new one is a degree or two warmer, admittedly, but nowhere near as tiring to work in, because the air is always moving and there's natural light everywhere.\n\nI think it impressed me because it challenged an assumption I'd always had, which was that comfort in a hot climate simply means more air conditioning. The architects seem to have started from a different question: not how to cool the building, but how to stop it heating up in the first place. It's a far less glamorous idea than covering the roof in solar panels, but in a city like Hà Nội I suspect it saves considerably more energy.",
    },
    part3: [
      "Why do many people find it difficult to reduce the energy they use at home?",
      "Should new buildings be required by law to meet strict energy standards?",
      "Which do you think will change more in the next twenty years: how we produce energy or how much we use?",
      "Is it fair to ask poorer countries to give up cheap fossil fuels?",
    ],
    phrases: [
      "to my mind, …",
      "What makes it interesting is the comparison with …",
      "roughly half as much … as …",
      "far lower than that",
      "nowhere near as … as …",
      "It challenged an assumption I'd always had, which was that …",
      "not how to …, but how to …",
      "I suspect it … considerably more …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Table and line graph",
        task: 1,
        prompt:
          "The line graph shows the share of electricity generated from coal, wind and solar power in one country between 2005 and 2025. The table shows the average cost of generating electricity from each source in 2005 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Line graph: share of electricity generated (%), 2005–2025 · Table: average generating cost ($ per MWh)",
          head: ["Source", "2005 (%)", "2010 (%)", "2015 (%)", "2020 (%)", "2025 (%)", "Cost 2005 ($/MWh)", "Cost 2025 ($/MWh)"],
          rows: [
            ["Coal", "58", "52", "41", "27", "14", "55", "78"],
            ["Wind", "3", "7", "15", "24", "31", "95", "42"],
            ["Solar", "0.5", "1", "4", "10", "19", "310", "38"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase both visuals in one sentence each", develop: ["share of electricity generated → how much of the country's electricity came from …", "cost per MWh → the cost of producing electricity"] },
          { role: "Overview", idea: "Link the two visuals", develop: ["coal: from dominant to minor; wind and solar expanded", "costs moved the opposite way: coal up, renewables sharply down"] },
          { role: "Body 1", idea: "The line graph: key points, not every number", develop: ["coal 58 → 27 → 14", "wind overtook coal between 2020 and 2025, 31", "solar 1% or less until 2010 → 19"] },
          { role: "Body 2", idea: "The table, linked to the trend", develop: ["coal $55 → $78", "wind $95 → $42 (more than halved)", "solar $310 → $38, cheapest in 2025"] },
        ],
        model:
          "The line graph shows how the shares of one country's electricity generated from coal, wind and solar power changed between 2005 and 2025, while the table compares the cost of producing electricity from each source at the beginning and end of the period.\n\nOverall, coal declined from the dominant source to a minor one as wind and solar expanded, and this shift was mirrored in costs: coal became more expensive, whereas both renewable sources became dramatically cheaper.\n\nIn 2005, coal produced 58% of the country's electricity, compared with just 3% for wind and 0.5% for solar. Coal's share then fell in every period, to 27% in 2020 and only 14% in 2025. Wind overtook coal between 2020 and 2025, reaching 31%, while solar, after remaining at 1% or less until 2010, rose sharply to 19%.\n\nThe cost figures help to explain this pattern. Generating a megawatt hour from coal cost $55 in 2005 but $78 in 2025. Over the same period, the cost of wind power more than halved, from $95 to $42, and solar fell from $310 to $38, making it the cheapest of the three sources by the end of the period.",
        trap: "With two visuals, the overview must connect them (here: the shift in generation and the change in costs moved together). Do not describe the graph and the table as two separate reports. Keep the units apart (% of electricity, $ per MWh), and report the link without claiming that costs caused the change: \"help to explain\" and \"mirrored\" are as far as the data allows.",
      },
      {
        label: "Writing Task 2 · Causes and solutions",
        task: 2,
        prompt:
          "In many countries, the move from fossil fuels to renewable energy is happening more slowly than experts say is necessary. Why is this the case, and what measures could speed up the transition? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "The cause lies in systems, not technology", develop: ["renewables cheap, but fossil fuels still supply most energy"] },
          { role: "Causes", idea: "Long-lived plants, slow grid connections, variable output", develop: ["owners expect to recover investment; transmission lines take years; storage still costly"] },
          { role: "Solutions", idea: "Match each solution to a cause", develop: ["faster planning for the grid; pay for storage and flexible demand; a fixed timetable for closing old plants"] },
        ],
        model:
          "Although wind and solar power are now among the cheapest sources of new electricity, fossil fuels still supply most of the energy used in many countries. The reasons for this slow progress lie less in the technology itself than in the systems that surround it, and it is those systems that governments need to change.\n\nThe first obstacle is that energy infrastructure lasts for decades. A coal plant built fifteen years ago represents an investment its owners expect to recover, and closing it early means either compensating them or persuading them to accept a loss. A second, less visible problem is the grid. Wind and solar farms are often best located far from cities, but connecting them requires new transmission lines, which can take a decade to approve and build. Finally, renewable output is variable, and until storage becomes far cheaper than it is today, grids will continue to depend on fuels that can be switched on at will.\n\nThe most effective response would be to treat the grid itself as a priority. Planning rules for transmission lines could be simplified, with fixed deadlines for decisions, so that projects are no longer held up by years of procedure. Governments could also pay directly for storage and flexible demand, for instance by rewarding factories that shift their energy use to windy or sunny periods, which would reduce the need for back-up fossil fuel plants. As for ageing coal and gas plants, a predictable timetable for their closure, agreed well in advance, would allow owners and workers to plan for it rather than resist it.\n\nIn short, the transition is being slowed not by a shortage of clean power but by the difficulty of connecting, storing and managing it. Governments that concentrate on these unglamorous problems are likely to achieve far more than those that simply announce ever more ambitious targets.",
      },
    ],
  },

  study: {
    grammar: [
      ["degree word + comparative", "considerably more electricity than anyone can use", "shows the size of a difference, not just its direction"],
      ["fraction + of", "perhaps a tenth of the cost of an equivalent lithium installation", "the most precise way to compare two figures"],
      ["by far + superlative", "by far the largest form of grid storage in the world", "a superlative with no close competitor"],
      ["nowhere near as … as", "nowhere near as tiring to work in", "a large negative difference, natural in Speaking"],
    ],
    vocab: [
      ["intermittent", "stopping and starting"],
      ["mismatch", "two things that do not fit each other"],
      ["surplus", "more than is needed"],
      ["markedly", "clearly and noticeably"],
      ["coincide", "happen at the same time"],
      ["stubborn", "difficult to change or solve"],
      ["sceptic", "a person who doubts a claim"],
      ["dispatchable", "able to be switched on when needed"],
    ],
    phrases: [
      "turned that principle on its head",
      "bears no particular relation to",
      "at markedly different heights",
      "the more stubborn obstacle",
      "a forecast, not yet a finding",
      "run flat out all year",
      "compare like with like",
      "roughly half as much electricity per square metre",
    ],
    sentences: [
      "Every unit of curtailed power is clean energy wasted",
      "The relevant question is not how efficiently a store returns electricity, but how efficiently it meets the demand that actually exists.",
      "In short, the transition is being slowed not by a shortage of clean power but by the difficulty of connecting, storing and managing it.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use ONE word in each gap.",
      items: [
        "Pumped hydro is by [[far]] the largest form of grid storage.",
        "The thermal store cost roughly a [[tenth]] of an equivalent lithium battery.",
        "In 2025, solar power was [[much|far|considerably]] cheaper than it had been in 2005.",
        "The new library uses roughly half as [[much]] electricity as the old one.",
        "A gigawatt of solar is nowhere [[near]] a gigawatt of coal in annual output.",
        "Wind and solar output is [[intermittent]], so grids also need dispatchable power.",
        "The heatwave [[coincided]] with a week of very little wind.",
        "Grid connection has proved the most [[stubborn]] obstacle to new wind farms.",
        "When demand is low, operators may pay wind farms to switch off; this is called [[curtailment]].",
        "Smartphones have turned the way we buy train tickets on its [[head]].",
      ],
    },
  ],

  vnTip:
    "Thí sinh Việt Nam ở Band 8 thường so sánh đúng hướng nhưng sai mức độ: viết \"increased more\" mà không nói nhiều hơn bao nhiêu, hoặc dịch \"rẻ hơn ba lần\" thành \"three times cheaper\". Hãy dùng phân số và bội số chính xác (a tenth of, more than halved, twice as high as) và chọn trạng từ khớp với số liệu (marginally cho chênh lệch rất nhỏ, considerably cho chênh lệch lớn). Nhớ rằng cost và price thì high hoặc low, không phải cheap hay expensive. Khi nói, hãy nhấn mạnh vào từ mang ý đối lập (not CAPacity, GENeration) để giám khảo nghe rõ bạn đang so sánh điều gì.",
};
