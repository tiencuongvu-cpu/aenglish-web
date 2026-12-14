/** Vocabulary book, Chapter 11: The environment (sample chapter, written in full). */
import type { LangChapterBody } from "../types";

export const ENVIRONMENT: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "The environment is one of the most common IELTS topics. It appears in Task 1 charts about emissions, waste and recycling, in Task 2 essays about plastic, climate change and wildlife, and in Speaking questions about the weather, nature and what you do to help.",
    "This chapter teaches the words and word partnerships that the Band 9 models in Academic IELTS Writing & Speaking use for the topic. Unit V-33 covers the problems, V-34 the solutions and who is responsible for them, and V-35 shows how to talk about the same ideas naturally in the Speaking test.",
  ],
  covers: [
    "About 60 key words and phrases, each with its word class, a simple meaning and an example.",
    "Collocations: the verbs and adjectives that go with **emissions**, **waste**, **habitats**, **a ban** and **awareness**.",
    "Word families such as pollute, pollution, pollutant and polluter, so you can change the word class when you paraphrase.",
    "Near-synonyms that learners often confuse: waste, rubbish and litter; ban, restrict and regulate; protect, conserve and restore.",
    "How the same ideas sound in Speaking, where formal written words can sound stiff.",
    "The mistakes that most often keep Vietnamese learners at Band 6 on this topic, and how to fix them.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-11", "T2-12", "T2-35", "T2-68", "T2-69", "T2-70", "T2-88"] },
    { label: "Writing Task 1", codes: ["T1-05", "T1-23", "T1-44", "T1-70"] },
    { label: "Speaking Part 1", codes: ["P1-46"] },
    { label: "Speaking Parts 2 and 3", codes: ["P2-49", "P2-50"] },
  ],
  units: [
    // ------------------------------------------------------------------------------------------
    {
      code: "V-33",
      title: "Environmental problems: pollution, waste and climate",
      kicker: "Topic vocabulary · Writing Task 1 and Task 2",
      topic: "Environment",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Cover the page. In two minutes, write down as many words as you can for environmental problems. Then improve this Band 6 sentence. Compare your version with the models in this unit." },
            { k: "p", text: "**“The environment is more and more polluted because people throw away too many rubbishes and the weather is hotter.”**" },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words: pollution, waste and climate",
          body: [
            {
              k: "words",
              rows: [
                ["emissions", "noun, plural", "gases such as carbon dioxide that are sent into the air", "Most countries have promised to cut their [[emissions]] by half."],
                ["greenhouse gases", "noun, plural", "gases that trap heat around the Earth", "Cattle farming releases large amounts of [[greenhouse gases]]."],
                ["fossil fuels", "noun, plural", "coal, oil and gas, formed from ancient plants and animals", "Burning [[fossil fuels]] is the main cause of rising temperatures."],
                ["pollutant", "noun, countable", "a substance that makes air, water or soil dirty or harmful", "Car exhaust contains several dangerous [[pollutants]]."],
                ["contaminate", "verb", "to make something dirty or poisonous by adding a harmful substance", "Chemicals from the factory had [[contaminated]] the river."],
                ["disposable / single-use", "adjective", "made to be used once and then thrown away", "Many cafés no longer offer [[single-use]] cups."],
                ["landfill", "noun, uncountable or countable", "a place where rubbish is buried in the ground; the rubbish itself", "Almost a third of the city's waste still goes to [[landfill]]."],
                ["scarce", "adjective", "not enough; difficult to find", "Clean drinking water is becoming [[scarce]] in many regions."],
                ["drought", "noun, countable", "a long period with little or no rain", "Repeated [[droughts]] have ruined harvests in the south."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words: nature under pressure",
          body: [
            {
              k: "words",
              rows: [
                ["habitat", "noun, countable", "the natural home of an animal or plant", "Draining wetlands destroys the [[habitat]] of many birds."],
                ["deforestation", "noun, uncountable", "cutting down forests over a large area", "[[Deforestation]] has accelerated as farms expand."],
                ["biodiversity", "noun, uncountable", "the variety of plants and animals in a place", "Planting a single crop over huge areas reduces [[biodiversity]]."],
                ["endangered", "adjective", "at risk of disappearing completely", "The pangolin is one of the most [[endangered]] mammals in Asia."],
                ["extinction", "noun, uncountable", "the death of every member of a species", "Without protection, the species could face [[extinction]]."],
                ["a steep decline", "noun phrase", "a large and fast fall in number", "Scientists have recorded [[a steep decline]] in insect numbers."],
                ["consumption", "noun, uncountable", "the amount of something that people use or buy", "Meat [[consumption]] has doubled in thirty years."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          sub: "The key words at work. Read the whole answer to see them in context.",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T2-70",
                  where: "A",
                  quote: "This loss is driven mainly by the destruction of natural habitats and the heavy use of chemicals in farming, although climate change and hunting also play a part.",
                  mark: ["is driven mainly by", "the destruction of natural habitats", "play a part"],
                  note: "**is driven mainly by** names the main cause; **also play a part** adds smaller causes without making them sound equal.",
                },
                {
                  code: "T2-70",
                  where: "B",
                  quote: "Around the world, the number of wild animals, birds and insects is falling at an alarming rate, a trend that threatens not only biodiversity but also the natural systems that humans depend on.",
                  mark: ["at an alarming rate", "threatens", "biodiversity"],
                  note: "**at an alarming rate** shows speed and worry in four words; **a trend that…** adds a comment on the whole clause.",
                },
                {
                  code: "T2-11",
                  where: "B",
                  quote: "Plastic bags, bottles and straws are often used for only a few minutes before being thrown away, yet they can pollute the natural world for centuries.",
                  mark: ["thrown away", "pollute the natural world"],
                  note: "The contrast between minutes and centuries makes the problem clear without any emotional words.",
                },
                {
                  code: "T2-69",
                  where: "A",
                  quote: "As a result, rivers shrink and underground water reserves are pumped out faster than rain can refill them.",
                  mark: ["underground water reserves", "pumped out", "refill"],
                  note: "Precise verbs (**shrink**, **pump out**, **refill**) explain the problem step by step instead of saying “water is lacking”.",
                },
                {
                  code: "T2-88",
                  where: "A",
                  quote: "Because most cheap garments are made from synthetic materials, they also release tiny plastic fibres when washed, and when they are thrown away they can take decades to break down in landfill.",
                  mark: ["synthetic materials", "release", "break down in landfill"],
                },
                {
                  code: "T1-23",
                  where: "A",
                  quote: "Overall, per capita emissions fell in the four industrialised nations but rose markedly in China and India.",
                  mark: ["per capita emissions"],
                  note: "In Task 1, **emissions per person**, **per capita emissions** and **emissions per head** (T1-23 · Model B) are three ways to say the same thing.",
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Word families",
          sub: "Change the word class to paraphrase the question.",
          body: [
            {
              k: "family",
              head: ["Verb", "Noun (thing or process)", "Noun (person or cause)", "Adjective"],
              rows: [
                ["pollute", "pollution", "pollutant (substance), polluter (person, company)", "polluted, polluting"],
                ["emit", "emission(s)", "emitter (country, factory)", "–"],
                ["waste", "waste", "–", "wasteful, waste (land, water)"],
                ["contaminate", "contamination", "contaminant", "contaminated"],
                ["destroy", "destruction", "–", "destructive"],
                ["consume", "consumption", "consumer", "–"],
                ["–", "scarcity", "–", "scarce"],
                ["–", "extinction", "–", "extinct, endangered"],
              ],
            },
            { k: "p", text: "Paraphrase in action: the question says “**pollution** is increasing”, so your introduction can say “the air and rivers are becoming more **polluted**” or “factories continue to **pollute** rivers”." },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Collocations",
          sub: "Learn the word with its partners. Words on the left come before; words on the right come after.",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["cut / reduce", "release / produce", "carbon / greenhouse gas"], word: "emissions", after: ["per person / per capita", "from transport", "targets"] },
                { before: ["air / water / plastic", "cause / reduce", "levels of"], word: "pollution", after: ["levels", "control", "falls on society"] },
                { before: ["food / plastic / household", "reduce / dispose of", "be sent to landfill as"], word: "waste", after: ["disposal", "collection", "management"] },
                { before: ["destroy / protect", "natural / wildlife", "the loss of"], word: "habitats", after: ["are cleared", "are destroyed", "disappear"] },
                { before: ["tackle / address", "the effects of", "the fight against"], word: "climate change", after: ["is making … worse", "threatens …", "adds to these pressures"] },
                { before: ["endangered / rare", "wild / native", "protect"], word: "species", after: ["face extinction", "recover", "adapt"] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Choosing the right word",
          body: [
            {
              k: "compare",
              head: ["Word", "Use it for", "Example"],
              rows: [
                ["waste", "the general, formal word for anything thrown away; uncountable", "Household [[waste]] has doubled since 2000."],
                ["rubbish (UK) / trash (US)", "everyday word for waste from homes; fine in Speaking", "We only put out one bag of [[rubbish]] a week."],
                ["litter", "rubbish dropped in public places", "The beach was covered in [[litter]] after the festival."],
                ["pollution", "the general problem in air, water or land", "Air [[pollution]] shortens lives."],
                ["contamination", "a specific harmful substance getting into water, soil or food", "The [[contamination]] of rivers by farm chemicals."],
                ["the environment", "the natural world as a system: always **the**", "Plastic harms [[the environment]]."],
                ["nature", "plants, animals and landscapes: **no** article", "Children need time in [[nature]]."],
                ["weather / climate", "weather = day to day; climate = the pattern over many years", "The [[climate]] is warming, so extreme [[weather]] is more common."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["The environment is more and more polluted.", "Air and water pollution are rising. / Pollution levels are rising steadily.", "“More and more” is vague and informal; name what is polluted and how fast."],
                ["Environment pollution is serious.", "Environmental pollution is serious.", "Use the adjective before a noun."],
                ["People should protect environment.", "People should protect the environment.", "“The environment” always takes the."],
                ["People throw away too many rubbishes / wastes.", "People throw away too much rubbish / waste.", "Rubbish and waste are uncountable."],
                ["Factories make the river polluted.", "Factories pollute the river.", "Use the verb directly."],
                ["The climate change is a big problem.", "Climate change is one of the greatest challenges of our time.", "No article before climate change; replace “big problem” with a precise phrase."],
                ["Many animals are extinct, so we should protect them.", "Many animals are endangered, so we should protect them.", "Extinct = already gone; endangered = at risk."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "11.1",
              title: "Complete the sentences",
              instr: "Use each word from the box once. Change the form if necessary.",
              bank: ["emissions", "scarce", "habitat", "landfill", "contaminate", "extinction", "disposable", "consumption"],
              items: [
                "Over half of the plastic collected on the beach was __ packaging such as cups and straws.",
                "As forests are cleared for farmland, many animals lose their natural __.",
                "Several rare frogs now face __ because their wetlands have been drained.",
                "Rising meat __ requires more land for grazing and animal feed.",
                "Carbon __ from road transport have risen every year since 2010.",
                "Chemicals from the mine had __ the drinking water of three villages.",
                "In dry years, water becomes so __ that farmers cannot irrigate their fields.",
                "Much of the waste that ends up in __ could have been recycled or composted.",
              ],
              answers: ["disposable", "habitat(s)", "extinction", "consumption", "emissions", "contaminated", "scarce", "landfill"],
            },
            {
              k: "exercise",
              id: "11.2",
              title: "Word forms",
              instr: "Complete each sentence with the correct form of the word in brackets.",
              items: [
                "Large companies are the biggest __ in most countries. (pollute)",
                "The __ of rainforests has accelerated in the last decade. (destroy)",
                "Water __ is now a serious problem in the region. (scarce)",
                "Throwing away edible food is extremely __. (waste)",
                "Factories __ large quantities of carbon dioxide. (emission)",
                "Fish from the lake were found to be __ with mercury. (contamination)",
              ],
              answers: ["polluters", "destruction", "scarcity", "wasteful", "emit", "contaminated"],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "This loss is driven mainly by the destruction of natural habitats and the heavy use of chemicals in farming, although climate change and hunting also play a part.", code: "T2-70 A" },
                { text: "Plastic bags, bottles and straws are often used for only a few minutes before being thrown away, yet they can pollute the natural world for centuries.", code: "T2-11 B" },
              ],
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------------------------------
    {
      code: "V-34",
      title: "Protecting nature: solutions and responsibility",
      kicker: "Topic vocabulary · Writing Task 2",
      topic: "Environment",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Write one sentence that answers this question: **Who should solve the problem of plastic pollution, and how?** Use at least one verb that is more precise than “solve” or “help”. Then check your verbs against the key words below." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words: action and responsibility",
          body: [
            {
              k: "words",
              rows: [
                ["tackle / address", "verb", "to start dealing seriously with a problem", "Governments must [[tackle]] the causes of air pollution, not only its effects."],
                ["ban / prohibit", "verb", "to make something illegal; prohibit is more formal", "The city [[prohibited]] plastic bags in all supermarkets."],
                ["regulate", "verb", "to control something with rules", "Fishing in the bay is strictly [[regulated]]."],
                ["impose (a tax, a fine, a ban)", "verb", "to make people accept a rule or cost", "Several countries [[impose]] a tax on fuel-hungry cars."],
                ["incentive", "noun, countable", "something that encourages people to act", "Cheap water gives farmers little [[incentive]] to save it."],
                ["subsidise", "verb", "to pay part of the cost so that something is cheaper", "The state [[subsidises]] solar panels for homes."],
                ["renewable energy", "noun, uncountable", "energy from sources that do not run out, such as sun and wind", "Investment in [[renewable energy]] has tripled."],
                ["restore / restoration", "verb / noun", "to bring something back to its earlier good condition", "Volunteers helped [[restore]] the damaged mangroves."],
                ["conservation", "noun, uncountable", "the protection of animals, plants and natural places", "The fees are spent on [[conservation]] projects."],
                ["sustainable", "adjective", "able to continue without harming the environment", "Consumers can choose [[sustainable]] products if labels are clear."],
                ["raise awareness (of)", "verb phrase", "to help people know and care about a problem", "The campaign [[raised awareness of]] marine plastic."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T2-35",
                  where: "A",
                  quote: "Only governments can pass laws that close such plants, invest in renewable energy or tax pollution, and only large companies can redesign their production on a scale that changes national emissions.",
                  mark: ["pass laws", "invest in renewable energy", "tax pollution", "on a scale that changes national emissions"],
                  note: "Three precise verbs (**pass**, **invest**, **tax**) show exactly what governments can do. Compare the Band 6 version: “governments can help the environment”.",
                },
                {
                  code: "T2-70",
                  where: "A",
                  quote: "Governments can expand national parks and marine reserves and, just as importantly, create wildlife corridors, such as strips of forest or hedgerows, that link protected areas so that animals can move safely between them.",
                  mark: ["expand national parks and marine reserves", "wildlife corridors", "protected areas"],
                },
                {
                  code: "T2-69",
                  where: "B",
                  quote: "In many countries it is heavily subsidised or even free for farmers and industry, so there is little financial incentive to save it.",
                  mark: ["heavily subsidised", "little financial incentive"],
                  note: "**heavily subsidised** and **financial incentive** turn an everyday idea (“water is cheap, so people waste it”) into precise academic language.",
                },
                {
                  code: "T2-70",
                  where: "B",
                  quote: "Individuals also have a part to play: eating less meat, reducing plastic use and planting wildflowers in gardens and on balconies can all make a difference, especially when millions of people do the same.",
                  mark: ["have a part to play", "make a difference"],
                },
                {
                  code: "T2-35",
                  where: "B",
                  quote: "In conclusion, although individual actions have some value, I believe the main responsibility for tackling climate change lies with governments and large companies, as only they can change the systems that produce most emissions.",
                  mark: ["the main responsibility for tackling climate change lies with"],
                  note: "**The responsibility for (doing) X lies with Y** is the most useful frame for “Who should solve this?” questions.",
                },
                {
                  code: "T2-12",
                  where: "B",
                  quote: "Real conservation depends on protecting habitats: a single national park can safeguard thousands of animals of hundreds of species, along with the forests and rivers they depend on.",
                  mark: ["conservation", "protecting habitats", "safeguard"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "plan",
          title: "Phrases for the jobs in a solution paragraph",
          body: [
            {
              k: "table",
              head: ["Job", "Useful phrases", "From"],
              rows: [
                ["Link the solution to the cause", "Since habitat loss and farming practices are the main causes, solutions should focus on land and agriculture.", "T2-70 · A"],
                ["Say who should act", "the main responsibility for … lies with … / … also have a part to play", "T2-35 · B, T2-70 · B"],
                ["Say what they should do", "pass laws / invest in … / tax … / set strict targets / require companies to …", "T2-35 · A, T2-35 · B"],
                ["Say how", "by + -ing: by replanting forests / through + noun: through stronger border controls", "T2-70 · B, T2-70 · A"],
                ["Show the result", "so that animals can move safely / which would reward careful use", "T2-70 · A, T2-69 · B"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Collocations",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["impose / introduce", "a complete / partial", "lift"], word: "a ban", after: ["on single-use plastic", "on hunting", "comes into force"] },
                { before: ["impose / raise", "a carbon / fuel", "pay"], word: "a tax", after: ["on pollution", "on plastic bags", "revenue"] },
                { before: ["raise / increase", "public", "lack of"], word: "awareness", after: ["of climate change", "campaigns", "among young people"] },
                { before: ["take / avoid / share", "individual / shared", "the main"], word: "responsibility", after: ["for tackling …", "lies with …", "for the damage"] },
                { before: ["take / urgent", "collective / government", "call for"], word: "action", after: ["on climate change", "to protect …", "at every level"] },
                { before: ["live / farm", "produce food", "manage forests"], word: "sustainably", after: ["in the long term", "without harming …", ""] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Choosing the right word",
          body: [
            {
              k: "compare",
              head: ["Word", "How strong is it?", "Example"],
              rows: [
                ["ban / prohibit", "100%: the thing becomes illegal", "The law [[bans]] plastic straws."],
                ["restrict / limit", "partly: allowed, but less or only in some places", "The city [[restricts]] cars in the old quarter."],
                ["regulate", "allowed, but controlled by rules and checks", "Zoos should be strictly [[regulated]] rather than closed."],
                ["discourage", "no law; make it less attractive, e.g. by price", "A tax would [[discourage]] waste."],
                ["protect", "keep safe from harm now", "[[protect]] the most valuable ecosystems"],
                ["conserve", "protect over time and use carefully (energy, water, species)", "[[conserve]] water during the dry season"],
                ["restore", "bring back after damage", "[[restore]] ponds and replant forests"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["We need to solve the environment.", "We need to solve environmental problems. / We need to protect the environment.", "You solve a problem, not the environment."],
                ["Government should ban plastic bags.", "Governments should ban plastic bags. / The government should …", "Government is countable: use a plural or the."],
                ["Recycle is very important.", "Recycling is very important.", "Use the -ing noun as the subject."],
                ["The government should give a fine to polluters.", "The government should impose fines on polluters.", "impose a fine / a tax / a ban on someone."],
                ["We should raise people's awareness about the environment.", "We should raise public awareness of environmental issues.", "awareness of, not about, in formal writing."],
                ["People should plant trees for protecting the environment.", "People should plant trees to protect the environment.", "Use to + verb for purpose."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "11.3",
              title: "Choose the collocation",
              instr: "Choose the word that goes naturally in each sentence.",
              items: [
                "Many cities have (made / imposed / given) a ban on plastic bags.",
                "The main responsibility for cleaning the rivers (lies / stays / puts) with the factories that pollute them.",
                "School campaigns can (lift / raise / grow) awareness of food waste.",
                "Farmers have little (incentive / reason / motive) to save water when it is almost free.",
                "Ordinary people also have a part to (do / make / play).",
                "Governments should (take / do / make) urgent action on air pollution.",
              ],
              answers: ["imposed", "lies", "raise", "incentive", "play", "take"],
            },
            {
              k: "exercise",
              id: "11.4",
              title: "Upgrade the sentence",
              instr: "Rewrite each Band 6 sentence with more precise vocabulary from this unit. Example answers are in the key.",
              lines: true,
              items: [
                "The government should stop people using plastic bags.",
                "Companies should make less bad gas.",
                "Water is very cheap, so farmers waste it.",
                "Everyone can help the environment a little.",
              ],
              answers: [
                "Governments should ban (or prohibit) single-use plastic bags.",
                "Companies should be required to cut their greenhouse gas emissions.",
                "Because water is heavily subsidised, farmers have little financial incentive to save it.",
                "Individuals also have a part to play, and small actions can make a difference when millions of people take them.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "Since habitat loss and farming practices are the main causes, solutions should focus on land and agriculture.", code: "T2-70 A" },
                { text: "Individuals also have a part to play: eating less meat, reducing plastic use and planting wildflowers in gardens and on balconies can all make a difference, especially when millions of people do the same.", code: "T2-70 B" },
              ],
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------------------------------
    {
      code: "V-35",
      title: "Speaking about weather, nature and green habits",
      kicker: "Topic vocabulary · Speaking Parts 1, 2 and 3",
      topic: "Nature & environment",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Record yourself answering this Part 1 question in about 20 seconds: **What is the weather usually like where you live?** Listen back. Did you use any word more precise than hot, cold, rain or nice?" },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words: weather you can describe",
          body: [
            {
              k: "words",
              rows: [
                ["humid", "adjective", "hot with a lot of water in the air", "Summers in Hanoi are hot and [[humid]]."],
                ["chilly / damp", "adjective", "chilly = quite cold; damp = slightly wet", "Winters there are [[chilly]] and [[damp]] rather than freezing."],
                ["drizzly / drizzle", "adjective / noun", "light rain that goes on and on", "It's been grey and [[drizzly]] all week."],
                ["a downpour", "noun", "a sudden, very heavy fall of rain", "There's a [[downpour]] most afternoons in the rainy season."],
                ["a heatwave", "noun", "a period of very hot weather", "During the [[heatwave]], schools closed early."],
                ["a typhoon", "noun", "a very strong tropical storm in East Asia", "The [[typhoon]] brought down hundreds of trees."],
                ["soaked (in sweat / to the skin)", "adjective", "completely wet", "I got [[soaked]] cycling home."],
                ["a power cut", "noun", "a time when the electricity stops", "There were rolling [[power cuts]] across the city."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Phrasal verbs and natural phrases",
          body: [
            {
              k: "words",
              rows: [
                ["cut down on", "phrasal verb", "use or do less of something", "I'm trying to [[cut down on]] plastic."],
                ["throw away", "phrasal verb", "put something in the bin", "We used to [[throw away]] all our food scraps."],
                ["end up (in / -ing)", "phrasal verb", "finally be somewhere, often by accident", "Most of it [[ends up]] in the sea."],
                ["stock up on", "phrasal verb", "buy a lot of something before you need it", "We [[stocked up on]] water and candles before the storm."],
                ["cope (with)", "verb", "deal successfully with a difficulty", "The power network couldn't [[cope]]."],
                ["do your bit", "idiom", "do your share of the work for a shared goal", "I try to [[do my bit]] by cycling to class."],
                ["something else", "idiom", "far more extreme than usual", "Hanoi is always hot, but that summer was [[something else]]."],
                ["won't save the planet", "phrase", "a modest way to admit an action is small", "A rooftop garden [[won't save the planet]], but it's a start."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          sub: "Spoken answers: precise, personal and relaxed",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "P1-46",
                  where: "Q1A",
                  quote: "Summers are hot and humid, often over thirty-five degrees, while winters can be surprisingly chilly and damp, even though it rarely gets below ten degrees.",
                  mark: ["hot and humid", "surprisingly chilly and damp"],
                  note: "Two precise adjective pairs, one figure and a contrast with **while**: a full Band 9 answer in one sentence.",
                },
                {
                  code: "P1-46",
                  where: "Q3A",
                  quote: "When it's been grey and drizzly for a week in February, I find it much harder to motivate myself.",
                  mark: ["grey and drizzly"],
                },
                {
                  code: "P2-50",
                  where: "B",
                  quote: "Stepping outside at noon felt like opening an oven door, and the air was so heavy that walking for five minutes left me soaked in sweat.",
                  mark: ["felt like opening an oven door", "soaked in sweat"],
                  note: "A vivid comparison does more than “very, very hot”. This is what examiners mean by **idiomatic** language: natural, not memorised.",
                },
                {
                  code: "P2-50",
                  where: "A",
                  quote: "My family taped the windows, brought all the plants and chairs inside from the balcony, and stocked up on water, instant noodles and candles.",
                  mark: ["stocked up on"],
                },
                {
                  code: "P2-49",
                  where: "A",
                  quote: "I worked out that I probably avoid around five hundred plastic items a year, which isn't huge, but it's not nothing either.",
                  mark: ["worked out", "it's not nothing either"],
                  note: "Modest, honest phrases like **it's not nothing either** sound natural and show control of tone.",
                },
                {
                  code: "P2-49",
                  where: "B",
                  quote: "I know a rooftop garden won't save the planet, but it's taught us to see waste as a resource, and I think that way of thinking is exactly what we need more of.",
                  mark: ["won't save the planet", "see waste as a resource"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Written to spoken: say it naturally",
          sub: "Formal written words can sound stiff in Speaking. Both columns are correct; choose for the situation.",
          body: [
            {
              k: "register",
              head: ["In a Task 2 essay", "In the Speaking test"],
              rows: [
                ["Disposable plastic is **prohibited**.", "They've **banned** plastic bags."],
                ["Households should **reduce their consumption** of plastic.", "I'm trying to **cut down on** plastic."],
                ["Waste is **disposed of** in landfill.", "Most of it just gets **thrown away**."],
                ["Rainfall has become **less predictable**.", "The weather **feels less predictable than when I was a child**."],
                ["Individuals **have a part to play**.", "Everyone can **do their bit**."],
                ["The electricity network **could not meet demand**.", "The power network **couldn't cope**."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "think",
          title: "Part 3: talking about solutions",
          sub: "Answer, reason, example: the same vocabulary, spoken",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "P2-49",
                  where: "P3Q2A",
                  quote: "Mainly governments, in my opinion, because they can make changes on a large scale through laws, taxes and investment in clean energy.",
                  mark: ["on a large scale", "through laws, taxes and investment in clean energy"],
                  note: "The answer comes first (**Mainly governments**), then the reason, using the same collocations as the essays in V-34, but in a shorter, spoken sentence.",
                },
                {
                  code: "P2-50",
                  where: "P3Q2A",
                  quote: "Early warning systems are essential, so people have time to prepare or evacuate.",
                  mark: ["Early warning systems"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["In my country have four seasons.", "We have four seasons. / There are four seasons.", "Every English sentence needs a subject."],
                ["The weather is very hot and wet.", "It's hot and humid.", "Humid is the precise word for wet air."],
                ["I feel boring on rainy days.", "I feel bored / a bit low on rainy days.", "Boring describes the day; bored describes you."],
                ["It's the rain season.", "It's the rainy season.", "rainy season, dry season."],
                ["It rains very big suddenly.", "There's a sudden downpour.", "A downpour is heavy, sudden rain."],
                ["I protect the environment by I don't use plastic.", "I try to protect the environment by not using plastic.", "by + -ing; not + -ing for the negative."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "11.5",
              title: "Make it natural",
              instr: "Replace the words in bold with a natural spoken word or phrase from this unit.",
              items: [
                "Before the storm we **bought a lot of** rice and bottled water.",
                "I'm trying to **reduce my use of** plastic bottles.",
                "It was raining **lightly and continuously** all morning.",
                "Last summer was **far more extreme than usual**: forty degrees for a week.",
                "The old drains couldn't **deal successfully with** all that rain.",
                "In the afternoon there's usually **a short period of very heavy rain**.",
              ],
              answers: ["stocked up on", "cut down on", "drizzling / drizzly", "something else", "cope with", "a downpour"],
            },
            {
              k: "exercise",
              id: "11.6",
              title: "Your turn: speak",
              instr: "Answer each question in two to four sentences. Use at least two words or phrases from this chapter in each answer, then compare with the example answers in the key.",
              lines: true,
              items: [
                "Part 1: Do you prefer hot or cold weather?",
                "Part 1: Do you do anything to protect the environment?",
                "Part 3: Should products that harm the environment cost more?",
              ],
              answers: [
                "Cold, without a doubt. When it's hot and humid I'm soaked in sweat after five minutes, whereas on a chilly morning I actually feel like studying.",
                "I try to do my bit. I carry a reusable bottle and I've cut down on takeaway food, because most of the boxes just end up in landfill.",
                "I think so, yes. Higher prices change behaviour quickly, as plastic bag charges have shown, and the extra money could be invested in cleaner alternatives.",
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "Stepping outside at noon felt like opening an oven door", code: "P2-50 B" },
                { text: "I know a rooftop garden won't save the planet, but it's taught us to see waste as a resource", code: "P2-49 B" },
              ],
            },
          ],
        },
      ],
    },
  ],
  review: [
    {
      k: "panel",
      tone: "try",
      title: "Chapter review",
      sub: "Mixed practice from all three units",
      body: [
        {
          k: "exercise",
          id: "11.7",
          title: "One word is missing",
          instr: "Each sentence needs one word to make a correct collocation. Write it in the gap.",
          items: [
            "Factories should be required to cut their carbon __.",
            "The country has lost a third of its forests to __ in twenty years.",
            "Several species of turtle now __ extinction.",
            "The responsibility for cleaning the beaches __ with local councils.",
            "The government should __ a tax on single-use plastic.",
            "Wildlife __ link protected areas so that animals can move safely.",
            "Individuals also have a part to __.",
            "The campaign was designed to raise public __ of food waste.",
          ],
          answers: ["emissions", "deforestation", "face", "lies", "impose", "corridors", "play", "awareness"],
        },
        {
          k: "exercise",
          id: "11.8",
          title: "Upgrade a Band 6 paragraph",
          instr: "Rewrite this paragraph using at least eight words or phrases from the chapter. A Band 9 version is in the key.",
          lines: true,
          items: [
            "Nowadays the environment is more and more polluted. Factories make a lot of bad gas and people throw away too many rubbishes. Many animals are extinct because their homes are destroyed. The government should solve this problem and people should help too.",
          ],
          answers: [
            "Pollution has risen steadily in recent decades. Factories continue to release large quantities of greenhouse gases, and households produce far more waste than they did a generation ago, much of which ends up in landfill. At the same time, the destruction of natural habitats has pushed many species to the edge of extinction. The main responsibility for tackling these problems lies with governments, which can impose bans and taxes on the worst polluters and invest in renewable energy, but individuals also have a part to play by cutting down on single-use plastic.",
          ],
        },
      ],
    },
  ],
};
