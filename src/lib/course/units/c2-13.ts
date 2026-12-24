/** C2 Unit 13, "Wild again". Original material, written to the CEFR. All people, places and data are invented. */
import type { CourseUnit } from "../types";

export const C2_13: CourseUnit = {
  level: "C2",
  no: 13,
  code: "C2-13",
  title: "Wild again",
  theme: "Environment and biodiversity",
  topic: "nature",
  ielts: "C2 Proficiency Writing: essay and report; C2 Proficiency Speaking: long turn and collaborative task; C2 Proficiency Reading Parts 5 and 7: writer's views; C2 Proficiency Listening Parts 2 and 3",
  goals: [
    "follow a feature article on rewilding in Britain and identify the different views it reports and the writer's own position",
    "make predictions with precise degrees of probability (be set to, be bound to, is likely to, will have done, will be doing)",
    "follow a guided walk on a rewilding estate and note the figures and changes the warden describes",
    "recognise and use weak forms and linking in fast speech, so that natural speech is easier to follow and to produce",
    "discuss what kind of nature we should restore, then speak for two minutes on a question card about bringing back lost animals (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay on returning farmland to nature, a report for a local council and the conclusion to an extended essay",
  ],

  warmup: {
    intro: "Work in small groups. Think of a park, river or piece of countryside that you know well.",
    questions: [
      "What would it look like if people stopped managing it completely for twenty years?",
      "Would you prefer a tidy, well-kept landscape or a wilder, untidier one? Why?",
      "Which animal that no longer lives in your country, if any, would you like to see return?",
    ],
  },

  reading: {
    title: "Wild again: what kind of nature do we want back?",
    lead: "Across Britain, land that was farmed for centuries is being handed back to nature. The results are surprising ecologists, and dividing everyone else.",
    paras: [
      "Twenty years ago, Harrowfield was an ordinary farm in the south of England: hedged fields of wheat and grazing land, a business that was losing money in most years. Today it is one of the most talked-about pieces of land in the country. Its owners stopped ploughing, took down many of the internal fences and let a small number of cattle, ponies and pigs roam across the estate. Scrub spread across the old fields, ponds formed where drains had once been, and species that had all but vanished from the region began to return. Nightingales, which had been reduced to three singing males, now number around forty pairs, and turtle doves, purple emperor butterflies and several species of bat have followed.",
      "This is rewilding, an approach that has moved in a single generation from the margins of conservation to its centre. Its central idea is deceptively simple: instead of deciding in advance what a landscape should look like and managing it towards that goal, step back and allow natural processes, such as grazing, flooding and decay, to shape the land. The result is rarely the dense forest that many people imagine. More often it is a shifting mosaic of open ground, thorny thicket and young woodland, untidy to the human eye and astonishingly rich in insects, birds and plants. Each kind of habitat supports its own community of species, and the edges where they meet are often the richest of all.",
      "The movement's most visible symbol has been the beaver. Hunted to extinction in Britain several centuries ago, beavers have returned to a number of rivers, some through official programmes and some, it must be said, through unofficial releases. Their dams slow the flow of water, create wetlands and store floodwater in the upper reaches of a river. The ponds behind them, meanwhile, quickly fill with frogs, dragonflies and the herons that feed on them. In one Devon catchment studied over several years, the peak flow after heavy rain was markedly lower below the beavers' dams than above them, which is precisely the kind of evidence likely to win over sceptical planners.",
      "Not everyone is persuaded. Farmers point out that land taken out of production still has to feed people, and that the food not grown in Britain will simply be grown somewhere else, often with fewer environmental protections. Beaver dams that benefit a nature reserve can flood a neighbour's field. And proposals to bring back larger animals, above all the lynx, have met fierce opposition from sheep farmers, who argue, not unreasonably, that those who will bear the cost of any losses are not the people who will enjoy the wildlife. Others simply dislike the look of land that seems abandoned, and see the disappearance of tidy fields as the loss of a way of life.",
      "Behind these practical disputes lies a deeper question: what, exactly, are we trying to restore? Ecologists speak of \"shifting baselines\": each generation takes the countryside of its own childhood as normal, unaware of how much richer it once was. A landscape that looks natural to us may be the product of centuries of farming, while a truly wild Britain, with its wolves, bears and wild cattle, has not existed for thousands of years and could not be recreated even if we wished it to be. Rewilding, in this light, is less a return to the past than an experiment in creating something new.",
      "Its supporters are generally untroubled by this. The aim, they argue, is not to recreate a particular historical moment but to restore the processes that allow ecosystems to look after themselves. Whether a valley ends up as grassland or woodland matters less than whether it is full of life and able to cope with change. Critics reply that this sounds suspiciously like an excuse to let land become unproductive, and that conservation which cannot say what it is aiming for cannot say whether it has succeeded. Some ecologists take a middle position, arguing that clear targets, such as the number of breeding birds or the area of wetland, can be set without fixing in advance what the landscape should look like.",
      "What seems certain is that the debate is set to intensify. The government has committed to protecting a much larger share of land for nature by the end of the decade, and some of that land is bound to come from farms. Meanwhile, the money available to farmers is shifting from payments for production towards payments for environmental benefits, and some landowners are already on the point of following Harrowfield's example simply because the figures make sense.",
      "The likeliest outcome is not a wild Britain but a patchwork: large rewilded areas in places where farming has always struggled, smaller wild corridors running through productive farmland, and a great deal of argument along the boundaries between the two. Corridors of wilder land would allow animals to move between the larger areas, which is likely to matter more and more as the climate changes. By the middle of the century, if current trends continue, a child walking along many British rivers will have seen beavers' dams as an ordinary part of the landscape, much as her grandparents saw tidy hedgerows.",
      "Perhaps that is the real lesson of the rewilding experiment. Nature is not a fixed picture to be preserved behind glass but a process that will carry on, with or without our approval. The question is not whether the countryside will change, because it certainly will, but whether we are prepared to let some of it change in ways we did not plan, and to live with the untidiness that comes with it.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          { q: "What does the writer suggest about the appearance of rewilded land in paragraph B?", options: ["It usually becomes thick forest within a few years.", "It may look disorderly but supports a great variety of life.", "It is carefully designed to look natural.", "It is less attractive to wildlife than farmland."], answer: 1 },
          { q: "Why does the writer mention the Devon catchment?", options: ["to show that beavers were released there illegally", "to give an example of evidence that could change official opinion", "to argue that beavers cause flooding downstream", "to compare beavers with other rewilding methods"], answer: 1 },
          { q: "How does the writer regard the sheep farmers' objection to the lynx?", options: ["as a reasonable point about who pays and who benefits", "as an exaggerated fear with no basis", "as the main reason rewilding will fail", "as an argument that has already been settled"], answer: 0 },
          { q: "What is the writer's main point in paragraph E?", options: ["Britain should try to bring back wolves and bears.", "Farming has always damaged the British countryside.", "Rewilding cannot truly restore a past landscape and creates something new.", "People today have a clear memory of how rich nature once was."], answer: 2 },
        ],
      },
      {
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–9, choose from the paragraphs (A–I). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H", "Paragraph I"],
        items: [
          { q: "In which paragraph does the writer give a figure showing how one bird species recovered?", answer: 0 },
          { q: "explain the basic principle behind an approach to conservation?", answer: 1 },
          { q: "admit that some animals were returned without permission?", answer: 2 },
          { q: "report the argument that food production would simply move abroad?", answer: 3 },
          { q: "explain why people may not realise how much nature has been lost?", answer: 4 },
          { q: "report a criticism that an approach has no way of measuring success?", answer: 5 },
          { q: "explain how financial changes may encourage landowners to act?", answer: 6 },
          { q: "predict that the countryside will be a mixture of different kinds of land?", answer: 7 },
          { q: "suggest that people need to accept change they did not intend?", answer: 8 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraphs B to E. Choose ONE WORD ONLY from the text for each answer.",
        items: [
          "Rewilded land often becomes a shifting [[mosaic]] of open ground, thicket and young woodland.",
          "Beaver dams store [[floodwater]] in the upper reaches of a river.",
          "Sheep farmers have strongly opposed plans to bring back the [[lynx]].",
          "Each generation treats the countryside of its own [[childhood]] as normal.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["rewilding", "noun (uncountable)", "restoring an area of land to a natural state by letting natural processes work, sometimes by returning lost species", "The charity has bought a hill farm for a rewilding project."],
      ["scrub", "noun (uncountable)", "land covered with bushes and small trees", "Within five years the old field had turned to scrub."],
      ["thicket", "noun", "a dense group of bushes or small trees", "The deer disappeared into a thicket of hawthorn."],
      ["mosaic", "noun", "a pattern made of many different small parts; here, a mix of habitats", "The valley is a mosaic of meadow, marsh and woodland."],
      ["habitat", "noun", "the natural home of a plant or animal", "Draining the marsh destroyed the habitat of several rare birds."],
      ["catchment", "noun", "the area of land from which water flows into a particular river", "Heavy rain anywhere in the catchment raises the level of the river in town."],
      ["sceptical", "adj", "doubting that something is true or useful", "Local residents were sceptical about the plan at first."],
      ["deceptively", "adv", "in a way that makes something seem different from how it really is", "The task looks deceptively easy."],
      ["baseline", "noun", "a starting point used for comparison", "The survey in 2005 provides a baseline for measuring change."],
      ["corridor", "noun", "a narrow strip of land that allows wildlife to move between larger areas", "A hedge can act as a corridor for small mammals."],
      ["extinction", "noun", "the situation in which a type of animal or plant no longer exists, in one area or anywhere", "The lynx was hunted to extinction in Britain centuries ago."],
      ["intensify", "verb", "become greater, stronger or more serious", "Competition for land is likely to intensify."],
      ["unproductive", "adj", "not producing food, goods or profit", "Critics say the plan would leave good farmland unproductive."],
      ["graze", "verb", "(of animals) eat grass in a field; (of people) put animals in a field to eat grass", "Ponies graze the meadow from spring to autumn."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "The wetland provides an ideal [[habitat]] for wading birds.",
          "A line of trees along the river acts as a wildlife [[corridor]].",
          "Many farmers remain [[sceptical]] about the benefits of rewilding.",
          "Without cattle to [[graze]] it, the grassland slowly turned to woodland.",
          "The debate about land use is likely to [[intensify]] in the coming years.",
          "The bird was saved from [[extinction]] by a breeding programme.",
        ],
      },
    ],
  },

  grammar: {
    title: "The future for prediction and probability",
    notice:
      "The article makes many predictions, each with a slightly different degree of certainty. Find these phrases and decide how sure the writer is and how soon each event will happen: \"the debate is set to intensify\" (G); \"some of that land is bound to come from farms\" (G); \"some landowners are already on the point of following Harrowfield's example\" (G); \"a child … will have seen beavers' dams as an ordinary part of the landscape\" (H).",
    rules: [
      ["be set to: likely, and already in motion", "the debate is set to intensify", "Common in news and reports: the conditions for the event are already in place. More formal than be going to."],
      ["be bound to / be sure to: near-certain", "some of that land is bound to come from farms", "The speaker is confident because of what they know: it cannot really be avoided."],
      ["be on the point of / be about to: very soon", "some landowners are already on the point of following Harrowfield's example", "Something will happen almost immediately. be on the point of + -ing; be about to + verb. Neither normally takes a time expression like tomorrow."],
      ["will have done: completed by a future time", "By the middle of the century, if current trends continue, a child walking along many British rivers will have seen beavers' dams as an ordinary part of the landscape", "Looks back from a point in the future. Usually with by + time."],
      ["Probability with adjectives and adverbs", "The likeliest outcome is not a wild Britain but a patchwork", "is likely / unlikely to, in all likelihood, the likeliest outcome: precise and formal ways to grade a prediction. Avoid strong forms like will definitely when the evidence is mixed."],
    ],
    signals: {
      head: ["Certainty or timing", "Typical language"],
      rows: [
        ["near-certain", "is bound to, is sure to, will inevitably"],
        ["probable, already in motion", "is set to, is expected to, is likely to"],
        ["possible", "may well, could, there is a chance that"],
        ["unlikely", "is unlikely to, is hardly likely to"],
        ["very soon", "is about to, is on the point of, is on the verge of"],
        ["completed before a future time", "will have done, will have been done (by …)"],
      ],
    },
    trap: [
      { wrong: "Beavers are on the point to return to the river.", right: "Beavers are on the point of returning to the river. / Beavers are about to return to the river.", why: "be on the point of is followed by -ing, not to + verb." },
      { wrong: "By 2050 the valley will become woodland.", right: "By 2050 the valley will have become woodland.", why: "With by + a future time, use the future perfect for a change that is complete before that time." },
      { wrong: "Rewilding will definitely solve the problem of flooding.", right: "Rewilding is likely to reduce flooding in some catchments, though it is unlikely to solve the problem on its own.", why: "At C2, match the strength of a prediction to the evidence. Will definitely is rarely justified about complex systems." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best way to predict",
        instruction: "Choose the option that fits the meaning best.",
        items: [
          { q: "The council has approved the plan and the money is in place, so the wetland ___ open next spring.", options: ["is set to", "might possibly", "is on the point of"], answer: 0 },
          { q: "With this much rain, the river ___ flood the lower fields; it always does.", options: ["is unlikely to", "is bound to", "will have"], answer: 1 },
          { q: "Look, the pony is ___ jump the stream.", options: ["about to", "set to", "bound for"], answer: 0 },
          { q: "By the time the project ends, volunteers ___ more than ten thousand trees.", options: ["will plant", "will have planted", "are planting"], answer: 1 },
          { q: "The evidence is mixed, so the lynx ___ be reintroduced before 2030.", options: ["is bound to", "is unlikely to", "is on the point of"], answer: 1 },
          { q: "This time next year, we ___ the first beaver kits in the new pond, if all goes well.", options: ["will be watching", "will have watched", "are bound to watching"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the predictions",
        instruction: "Write ONE word in each gap.",
        items: [
          "Some landowners are already on the [[point]] of following Harrowfield's example.",
          "Some of that land is [[bound]] to come from farms.",
          "The debate is [[set]] to intensify.",
          "By 2050, the scrub will [[have]] turned into young woodland.",
          "In all [[likelihood]], the project will be extended.",
        ],
      },
      {
        kind: "open",
        title: "C. Make the prediction more precise",
        instruction: "Rewrite each sentence with the word in brackets, so that it expresses the meaning more precisely.",
        items: [
          { q: "The beavers will probably build a dam soon, because they have started cutting trees. (about)", answer: "The beavers are about to build a dam, because they have started cutting trees." },
          { q: "It is certain that the decision will annoy some farmers. (bound)", answer: "The decision is bound to annoy some farmers." },
          { q: "The new rules will come in next year; everything is ready. (set)", answer: "The new rules are set to come in next year." },
          { q: "The trees will grow and be complete as a wood before 2040. (have)", answer: "By 2040, the trees will have grown into a wood." },
        ],
      },
    ],
  },

  listening: {
    title: "A guided walk on a rewilding estate",
    context: "You will hear part of a guided walk on Harrowfield, a rewilding estate in the south of England. The warden is talking to a group of visitors, and one of them asks her questions.",
    speakers: {
      Warden: "female, British estate warden and ecologist, friendly and precise",
      Visitor: "male, British visitor, interested and slightly sceptical",
    },
    script: [
      ["Warden", "Right, if everyone can gather round. We're standing at the highest point of the estate, which gives you a good view of what's happened here. The whole estate covers about fourteen hundred hectares, and when the owners stopped farming in 2004, almost all of what you can see was wheat or grass for sheep."],
      ["Visitor", "So none of these bushes were here at all?"],
      ["Warden", "Hardly any. What you're looking at is mostly sallow and hawthorn scrub, which grew up by itself within about five years of the ploughing stopping. People sometimes expect a rewilded site to turn straight into woodland, but in fact this scrubby stage is where a lot of the richness is. The thorny bushes protect young oak trees from being eaten, so in another thirty years or so, a fair amount of this will have turned into woodland, but not all of it."],
      ["Visitor", "Why not all of it?"],
      ["Warden", "Because of the animals. We've got around a hundred and twenty longhorn cattle, a herd of Exmoor ponies and some pigs, and they move freely across the whole estate. They graze some areas and leave others, the pigs turn over the soil, and that keeps the landscape open in patches. It's the closest thing we can get to the large wild animals that would once have done the same job."],
      ["Visitor", "And do you sell the meat?"],
      ["Warden", "We do. It's not a large income, but it matters, and it's one of the ways we answer the criticism that the land is unproductive. The bigger income these days actually comes from visitors, from our campsite and from payments for the environmental work we do."],
      ["Visitor", "I read that you've had a lot of success with birds."],
      ["Warden", "Yes, and that's what made people take notice. When we began, there were just three nightingales singing here. Last spring we counted around forty pairs. Turtle doves, which have declined dramatically across Britain, are breeding here again too. And the insects have come back on an extraordinary scale, which is really what everything else depends on."],
      ["Visitor", "What about the beavers? Are they here?"],
      ["Warden", "They are, down in the valley you can see on your left. They were released into an enclosed area in 2019, and in that time they've built seven dams. If you walk down there this afternoon, you'll see a whole series of ponds that simply didn't exist before. The water level in the stream below is far more even now; after heavy rain, it rises much more slowly than it used to."],
      ["Visitor", "Don't your neighbours worry about flooding, though?"],
      ["Warden", "It's a fair question, and we've worked hard on it. The beavers are within a fenced area, and we monitor the water levels every week. So far, the effect downstream has actually been to reduce flooding, not increase it. But I'd be the first to admit that what works here wouldn't necessarily work on a river that runs through a town."],
      ["Visitor", "Is this going to spread, do you think? Will other farms follow you?"],
      ["Warden", "I think it's bound to spread to some extent. We get farmers coming here every week, and some of them are on the point of trying it themselves, mainly because the money now favours it. But I don't think the whole country is going to look like this, and nor should it. We need food. The future is likely to be a mixture: some big wild areas, and a lot of farms with wilder edges. Right, let's head down towards the ponds."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "What does the warden say about the scrub on the estate?", options: ["It was planted when farming stopped.", "It will all become woodland within ten years.", "It is an especially rich stage, not just a step towards forest.", "It is kept short by regular cutting."], answer: 2 },
          { q: "Why does the warden mention the sale of meat?", options: ["to show that it is the estate's main income", "to respond to the claim that the land produces nothing", "to explain why the herd is so large", "to encourage the visitors to buy some"], answer: 1 },
          { q: "How does the warden respond to the question about flooding?", options: ["She dismisses the neighbours' concern.", "She admits that the beavers have caused problems.", "She describes the precautions and admits the limits of the evidence.", "She says that the beavers will soon be moved."], answer: 2 },
          { q: "What is the warden's view of the future of rewilding?", options: ["It will spread, but should not cover the whole country.", "It will replace most farming in Britain.", "It is unlikely to spread beyond this estate.", "It will depend mainly on public opinion."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The estate covers about [[fourteen hundred|1,400|1400]] hectares.",
          "The estate has around [[a hundred and twenty|120|one hundred and twenty]] longhorn cattle.",
          "The biggest income now comes from [[visitors]].",
          "When the project began, there were only [[three|3]] nightingales singing on the estate.",
          "The beavers were released into an enclosed area in [[2019]].",
          "Since their release, the beavers have built [[seven|7]] dams.",
        ],
      },
    ],
  },

  pron: {
    title: "Weak forms and linking in fast speech",
    explain: [
      "In natural speech, small grammar words (to, of, and, have, been, for, a, the) are usually unstressed and reduced to a weak form with the vowel /ə/: \"set to\" sounds like /ˈset tə/, \"will have done\" like /wɪləv ˈdʌn/.",
      "Words also link together: a final consonant joins the next vowel (\"turn‿over\", \"a fair‿amount‿of\"), and a /t/ or /d/ between consonants is often barely heard (\"las(t) spring\", \"an(d) pigs\").",
      "Weak forms are not careless. Using them makes the stressed words stand out, so your meaning is clearer. Recognising them is essential for C2 Listening, where speakers talk at a natural, fast pace.",
    ],
    drill: [
      "The debate is set to‿intensify. (/ˈset tə/)",
      "A fair‿amount‿of this will have turned‿into woodland. (/wɪləv/)",
      "The pigs turn‿over the soil.",
      "Las(t) spring we counted‿around forty pairs.",
      "Some‿of them are on the point‿of trying‿it.",
      "It's bound to spread to some‿extent.",
    ],
    practice: [
      {
        kind: "choice",
        title: "What do you hear?",
        instruction: "Say each phrase at natural speed. Choose the words that the fast form represents.",
        items: [
          { q: "/ˈbaʊndə ˈspred/", options: ["bound to spread", "bounded spread", "bound a spread"], answer: 0 },
          { q: "/wɪləv ˈtɜːnd/", options: ["will turned", "will have turned", "we love turned"], answer: 1 },
          { q: "/ˈpɔɪntəv ˈtraɪɪŋ/", options: ["point if trying", "point at trying", "point of trying"], answer: 2 },
          { q: "/ˈset tə ɪnˈtensɪfaɪ/", options: ["set to intensify", "set it intensify", "settle intensify"], answer: 0 },
          { q: "/ə ˈfeərəˈmaʊntəv/", options: ["affair amount if", "a fair amount of", "a fairer mount of"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C2 Proficiency",
    part1: [
      "Do you prefer spending time in the countryside or in a city? Why?",
      "Is there a place near your home where you can see wild animals or birds?",
      "How has the landscape around your hometown changed in your lifetime?",
      "Would you volunteer for a conservation project? Why or why not?",
    ],
    pictures: [
      "A family is watching a beaver dam from a wooden platform beside a pond.",
      "A sheep farmer is checking a fence on a hillside where lynx might be reintroduced.",
      "Volunteers are planting young trees along the edge of a large field of wheat.",
      "A herd of ponies is grazing in an untidy landscape of bushes and long grass.",
      "A city park has left one area unmown, with a sign saying \"Wild area: please do not cut\".",
    ],
    collab: {
      first: "What might each of these people think about the landscape around them?",
      task: "Now look at all the pictures. Imagine that a regional council is preparing a public consultation called “A wilder county?”, about plans to give more land back to nature, and these pictures show some of the issues it will raise.",
      question: "Talk together about the benefits and drawbacks of each situation for the people involved.",
      decide: "decide which issue is likely to cause the most disagreement.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Should we bring back animals that have disappeared from a country?",
      ideas: ["benefits for the environment", "farmers and local people", "tourism"],
      partner: "Who should decide whether an animal is reintroduced?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "This is one of those questions where I find myself agreeing with both sides, so let me try to explain where I'd draw the line.\n\nThe case in favour is stronger than many people assume. Some animals do a job in the landscape that nothing else can do. Beavers are the obvious example: their dams hold back water, create wetlands and can even reduce flooding downstream. Bringing back a species like that isn't sentimental; it's a way of repairing a system that's been missing one of its working parts.\n\nThat said, it's bound to be much harder with large predators. If lynx were reintroduced, the people most likely to lose out would be sheep farmers, while the people who'd enjoy the idea most would probably be visitors who never have to deal with the consequences. I think that imbalance has to be taken seriously, and any scheme that doesn't compensate farmers properly is, in all likelihood, going to fail, however good the science.\n\nTourism is sometimes presented as the answer, and it can certainly help a rural economy. But I'd be cautious about relying on it, because the money tends to go to some businesses and not others.\n\nSo my view is that reintroduction makes most sense when there's clear evidence of an ecological benefit, when local people have been genuinely involved from the start, and when there's a fair way of sharing the costs. Where those conditions are met, I suspect that in twenty years' time we'll have stopped thinking of these animals as unusual at all.",
    },
    part4: [
      "Is it more important to protect wildlife or to produce food?",
      "Do you think people in cities have the right to decide how the countryside is managed?",
      "How might the countryside in your country have changed by the end of the century?",
    ],
    phrases: [
      "This is one of those questions where I find myself agreeing with both sides …",
      "The case in favour is stronger than many people assume.",
      "That said, it's bound to be much harder …",
      "the people most likely to lose out would be …",
      "in all likelihood",
      "I'd be cautious about relying on it, because …",
      "Where those conditions are met, …",
      "in twenty years' time we'll have stopped thinking of …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on returning farmland to nature.",
        texts: [
          {
            title: "Room for the wild",
            text: "Much of our countryside is green but largely empty of life. Intensive farming has removed hedges, drained wetlands and filled fields with chemicals, and the populations of many birds and insects have fallen by more than half within living memory. Handing back even a modest share of farmland to nature, particularly land that has never been very productive, would allow wildlife to recover with remarkable speed, store carbon in soil and trees, and help to protect towns from flooding. It is a rare policy that offers so much for so little.",
          },
          {
            title: "Feeding people comes first",
            text: "It is easy to admire a wild landscape from a comfortable distance. But every field taken out of production means food that must be grown elsewhere, often in countries where forests are being cleared to make way for crops. Rewilding at home may simply export our environmental damage abroad. The better course is to farm the land we have in a way that is kinder to nature, with wider field margins, fewer chemicals and more hedges, rather than abandoning it altogether.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Two answers to the same problem: nature in decline", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["empty countryside; fast recovery; carbon and flooding", "strong on benefits; vague on where the land comes from"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["food grown elsewhere; damage exported; farm more gently instead", "important point; assumes the two approaches are alternatives"] },
          { role: "Own view", idea: "Both, on different kinds of land", develop: ["rewild poor land; farm good land more gently"] },
        ],
        model:
          "Few people dispute that the British countryside has lost much of its wildlife; the disagreement concerns what should be done about it, and the two texts offer sharply contrasting answers.\n\nThe first text argues that setting aside part of our farmland for nature would bring benefits out of all proportion to its cost. It points to the dramatic decline of birds and insects under intensive agriculture and claims that, given space, wildlife would rebound quickly, while also storing carbon and reducing the risk of flooding. The case is persuasive, not least because it focuses on land of little agricultural value. What it does not address, however, is the question of how much food would be lost, even from poorer land.\n\nThis is precisely the concern of the second text. Its writer maintains that land removed from production at home will simply be replaced by land cleared overseas, so that rewilding risks moving environmental damage rather than reducing it. This is a serious objection and one that supporters of rewilding are bound to have to answer. Yet the writer seems to assume that we must choose between wild land and nature-friendly farming, when the two are arguably complementary.\n\nIn my view, the most sensible approach is likely to combine them. Land that has always been difficult to farm could be returned to nature, while productive land is farmed more gently, with the hedges and margins the second text recommends. Such a balance would allow wildlife to recover without asking other countries to pay the price.",
        trap: "Evaluate, don't just summarise. Each paragraph on a text needs a judgement (\"The case is persuasive, not least because …\", \"This is a serious objection …\"); a summary with no evaluation cannot reach the top band.",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (report)",
        task: 2,
        prompt:
          "Your local council is considering turning part of a large town park into a \"wild area\", where the grass will no longer be cut and native plants will be allowed to grow. You have been asked to write a report for the council. In your report, you should describe the likely benefits and drawbacks of the plan, report the views of local residents, and make recommendations.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Introduction", idea: "Purpose of the report and how views were collected", develop: [] },
          { role: "Benefits", idea: "Wildlife, lower costs, cooler in summer", develop: [] },
          { role: "Drawbacks", idea: "Looks untidy; less space for sport; safety concerns", develop: [] },
          { role: "Residents' views", idea: "Mostly in favour, with conditions", develop: [] },
          { role: "Recommendations", idea: "Start small; signs and paths; review after two years", develop: [] },
        ],
        model:
          "Proposed wild area in Westbrook Park\n\nIntroduction\nThe purpose of this report is to assess the proposal to stop mowing part of Westbrook Park and to allow native plants to grow there. It is based on a short survey of 150 park users and on conversations with the park staff.\n\nLikely benefits\nThe most significant benefit is likely to be for wildlife. Long grass and wild flowers provide food and shelter for insects, which in turn support birds and small mammals. The plan is also set to reduce costs, since the area would be cut only once a year rather than every fortnight. In addition, unmown grass stays cooler and holds more water in hot weather.\n\nPossible drawbacks\nSome residents feel that a wild area would look neglected, particularly in winter. There would also be less open space for informal games, and a number of parents raised concerns about visibility and safety in long grass.\n\nResidents' views\nAround two thirds of those surveyed supported the idea in principle. However, many made their support conditional on the area being clearly marked and kept away from the children's playground and the football pitches.\n\nRecommendations\nIn the light of these findings, I would recommend the following:\n• The wild area should initially cover the north-east corner of the park only, well away from the play and sports areas.\n• Mown paths should run through it, and signs should explain its purpose, so that it is clearly managed rather than abandoned.\n• The scheme should be reviewed after two years, by which time the council will have collected enough evidence on wildlife, costs and public opinion to decide whether to extend it.\n\nIf these steps are taken, the scheme is likely to win broad support and to bring real benefits for both wildlife and residents.",
        trap: "A report needs headings and a clear, impersonal style. Keep opinions for the Recommendations section, and support each recommendation with a finding from the report.",
      },
      {
        label: "Writing 3 · Extended essay: the conclusion",
        task: 2,
        prompt:
          "You are writing an extended essay of about 1,500 words with the title \"Rewilding: restoring the past or creating something new?\" The essay has argued that rewilding cannot recreate a historical landscape, but that it can restore natural processes. Write the conclusion only. Restate your position without repeating your introduction, draw the main arguments together, and end with a forward-looking prediction expressed with appropriate caution.",
        target: "150–180 words",
        plan: [
          { role: "Restate", idea: "The answer to the title, in new words", develop: ["not a return to the past"] },
          { role: "Draw together", idea: "Shifting baselines; processes, not pictures", develop: [] },
          { role: "Limits", idea: "Food and fairness remain open questions", develop: [] },
          { role: "Prediction", idea: "A patchwork landscape, hedged", develop: ["is likely to", "will have become"] },
        ],
        model:
          "This essay has argued that the question in its title rests on a false choice. Rewilding cannot return Britain to a past that no one alive has seen, and the idea of a single \"natural\" landscape to which we might return does not survive close examination. What it can do is restore the processes, such as grazing, flooding and natural regeneration, that allow ecosystems to renew themselves. In that sense, it creates something new by reviving something old.\n\nThis does not settle every difficulty. The questions of how much food can be given up, and of who bears the costs of reintroduced species, remain genuinely open, and rewilding is unlikely to command wide support until they are answered fairly.\n\nNevertheless, the direction of travel seems clear. By the middle of the century, Britain will in all likelihood have become a patchwork of farmed and wilder land, and the arguments about rewilding will have shifted from whether to do it to how best to do it well.",
        trap: "A conclusion adds no new arguments. It answers the title, draws the main points together and may look ahead; a prediction here should be hedged (\"in all likelihood\", \"seems clear\"), not absolute.",
      },
    ],
  },

  study: {
    grammar: [
      ["be set to: likely and already in motion", "the debate is set to intensify", "a formal, confident prediction"],
      ["be bound to: near-certain", "some of that land is bound to come from farms", "the speaker sees no real alternative"],
      ["be on the point of + -ing: very soon", "some landowners are already on the point of following Harrowfield's example", "an event that is about to happen"],
      ["will have done: complete by a future time", "a fair amount of this will have turned into woodland", "looks back from the future"],
    ],
    vocab: [
      ["rewilding", "letting natural processes restore land"],
      ["habitat", "the natural home of a plant or animal"],
      ["corridor", "a strip of land that links wild areas"],
      ["sceptical", "doubting that something is true or useful"],
      ["baseline", "a starting point for comparison"],
      ["intensify", "become stronger or more serious"],
    ],
    phrases: [
      "from the margins of conservation to its centre",
      "deceptively simple",
      "a shifting mosaic of open ground, thorny thicket and young woodland",
      "win over sceptical planners",
      "not unreasonably",
      "less a return to the past than an experiment in creating something new",
      "the direction of travel",
      "with or without our approval",
    ],
    sentences: [
      "Nature is not a fixed picture to be preserved behind glass but a process that will carry on, with or without our approval.",
      "Rewilding, in this light, is less a return to the past than an experiment in creating something new.",
      "In that sense, it creates something new by reviving something old.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The debate about land use is [[set]] to intensify.",
        "With so much rain, the river is [[bound]] to flood the lower fields.",
        "By 2050, the young trees will [[have]] become a wood.",
        "The farmers are on the point [[of]] signing the agreement.",
        "A hedge can act as a [[corridor]] for small animals.",
        "Many residents were [[sceptical]] about the plan at first.",
      ],
    },
  ],

  vnTip:
    "Người Việt hay nói \"will definitely\" cho mọi dự đoán. Ở C2, hãy chọn mức chắc chắn: gần như chắc chắn: is bound to; có khả năng và đã bắt đầu: is set to; sắp xảy ra: is about to / is on the point of + V-ing; hoàn tất trước một mốc tương lai: will have done (by 2050). Lỗi hay gặp: \"on the point to return\" (sai), phải là \"on the point of returning\".",
};
