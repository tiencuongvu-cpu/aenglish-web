import type { Task2Prompt } from "../types";

export const TASK2_OPINION_B: Task2Prompt[] = [
  {
    id: "t2-opinion-08",
    task: 2,
    type: "opinion",
    topic: "media",
    title: "Ban advertising aimed at children",
    prompt:
      "Advertising aimed at children, such as adverts for toys, snacks and games, should be banned.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Think about WHY children are different from adults as an audience: they cannot easily recognise persuasion.",
        "Body 1: children are vulnerable (cannot judge adverts). Body 2: the effect on families and health (pester power, unhealthy snacks).",
        "An agreeing answer is easiest to develop deeply, but address the main objection (lost revenue for children's TV) briefly.",
      ],
      thesis:
        "Advertising aimed at children should be banned, because young children cannot recognise persuasion and the adverts put unfair pressure on families.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree.", develop: [] },
        { role: "Body 1", idea: "Children cannot judge adverts the way adults can.", develop: ["Explain: young children believe what they see; they do not understand that the aim is to sell.", "Example: a cartoon character promoting a sugary cereal.", "Result: it is manipulation, not information."] },
        { role: "Body 2", idea: "Adverts create pressure on parents and harm health.", develop: ["Explain: 'pester power'; children demand products; parents in conflict.", "Example: snack adverts linked to unhealthy diets.", "Answer objection: children's media can be funded in other ways."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["persuasive techniques", "vulnerable audience", "distinguish between", "pester power", "manipulate", "household budget", "funding"],
    },
    samples: [
      {
        approach: "Agree: children cannot defend themselves",
        text: `Children today are exposed to a constant stream of adverts on television, video platforms and mobile games. Some people believe that advertising targeted at young audiences should be prohibited, and I strongly agree, because children are not able to judge adverts in the way adults can, and the resulting pressure falls unfairly on their parents.

The most important reason for a ban is that young children cannot recognise persuasion. An adult watching an advert understands that its purpose is to sell something and treats its claims with some suspicion. A five-year-old, however, usually cannot distinguish between a story and a sales message, especially when a favourite cartoon character tells them that a particular cereal will make them strong and happy. Because the child trusts the character, they accept the message completely. Advertising of this kind is therefore not a fair exchange of information between a company and a customer; it is a form of manipulation directed at people who are too young to protect themselves.

A ban would also relieve the pressure that such adverts place on families. Companies know that children rarely buy products themselves, so the real aim is to make them demand the products from their parents, a tactic often called 'pester power'. This leads to arguments in shops and at home, and it pushes parents on tight budgets to spend money they cannot afford, often on snacks high in sugar and fat. Some argue that children's programmes depend on advertising income, but they could be funded through subscriptions or adverts aimed at parents instead.

In conclusion, I believe advertising directed at children should be banned, since it takes advantage of their trust and creates unnecessary conflict and expense for their families.`,
        notes: {
          ta: "A strongly agreeing position, clearly maintained. Body 1 explains in depth why children are different (they cannot recognise persuasion), using a concrete example and drawing a strong conclusion ('a form of manipulation'). Body 2 adds a second idea and briefly answers the main objection.",
          cc: "Clear topic sentences ('The most important reason…', 'A ban would also…'). The text uses contrast between adult and child ('An adult… A five-year-old, however,…') to build the logic. 'This leads to…' and 'Advertising of this kind' are effective referencing.",
          lr: "Precise, natural vocabulary: 'a constant stream of adverts', 'treats its claims with some suspicion', 'a fair exchange of information', 'pester power', 'tight budgets', 'takes advantage of their trust'.",
          gra: "A wide range of accurate structures: participle phrase ('An adult watching an advert…'), 'Because the child trusts…', semicolon to join contrasting clauses, passive ('could be funded'). No errors.",
        },
      },
      {
        approach: "Partly agree: ban for young children, rules for teenagers",
        text: `Companies spend large amounts of money advertising toys, snacks and games to children, and some people believe that all such advertising should be banned. I agree that adverts aimed at young children should be prohibited, but I think teenagers are better protected by strict rules than by a complete ban.

Young children, especially those under the age of about eight, are the group that most clearly needs protection. Research on child development suggests that before this age most children cannot understand that an advert is trying to persuade them, so they believe its promises completely. When a television commercial shows smiling children enjoying a brightly coloured snack, a young viewer naturally assumes that the snack will make them equally happy. Since children of this age cannot defend themselves against such techniques, it is reasonable for the law to do it for them, just as it protects them in other areas such as road safety.

Teenagers are in a different position. Most of them understand the purpose of advertising and are able to discuss and question it, particularly if they have been taught media literacy at school. Moreover, they make many of their own spending decisions, and in a few years they will be adults living in a world full of marketing. Banning all adverts aimed at them would therefore leave them less prepared for that world. A better approach would be to regulate these adverts strictly, for instance by forbidding false claims and limiting promotions for unhealthy food, while teaching young people to recognise persuasive techniques.

In conclusion, I support a ban on advertising aimed at young children, who cannot understand it, but I believe that clear regulations and education are a more suitable way to protect older children.`,
        notes: {
          ta: "A nuanced position that distinguishes between age groups. This shows sophisticated thinking: the writer does not just say 'partly agree' but explains exactly where the line is and why. Each body paragraph develops one group in depth.",
          cc: "The paragraphs are organised by group ('Young children…', 'Teenagers are in a different position.'), which makes the comparison very clear. 'Since children of this age…' and 'therefore' build logical links. Referencing ('that world', 'these adverts') is accurate.",
          lr: "Accurate and varied: 'child development', 'brightly coloured snack', 'defend themselves against such techniques', 'media literacy', 'spending decisions', 'regulate strictly', 'persuasive techniques'.",
          gra: "Complex sentences used flexibly: reporting structure ('Research… suggests that…'), 'Since…', comparison ('just as it protects them…'), gerund subject ('Banning all adverts… would…'). Fully accurate.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-09",
    task: 2,
    type: "opinion",
    topic: "culture",
    title: "Does tourism damage local culture?",
    prompt:
      "International tourism has grown rapidly in recent decades. Some people believe that it does more harm than good to the traditional cultures of the places that tourists visit.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "'More harm than good' asks you to weigh harm against benefit and decide which is greater.",
        "Harm: traditions become performances for tourists; prices rise; locals move out. Good: money and interest that keep crafts, festivals and buildings alive.",
        "Choose a side and show WHY one outweighs the other.",
      ],
      thesis:
        "Tourism usually does more good than harm to traditional cultures, because the income and interest it brings keep many traditions alive, provided it is managed carefully.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; disagree (more good than harm).", develop: [] },
        { role: "Body 1", idea: "Concede the real harm: culture turned into a show.", develop: ["Example: a village dance shortened and repeated for tour groups.", "Result: meaning lost if unmanaged."] },
        { role: "Body 2", idea: "Main idea: tourism pays for traditions that would otherwise disappear.", develop: ["Explain: young people stay in crafts because there are buyers.", "Example: silk weaving or pottery villages.", "Result: tourism gives culture an economic reason to survive."] },
        { role: "Conclusion", idea: "Restate with condition (management).", develop: [] },
      ],
      language: ["commercialise", "authentic", "staged for tourists", "traditional crafts", "an economic incentive", "preserve heritage", "outweigh"],
    },
    samples: [
      {
        approach: "Disagree: more good than harm, if managed",
        text: `The rapid growth of international travel means that even remote villages now receive visitors from all over the world. Some people believe that this damages the traditional cultures of these places more than it benefits them. In my view, although tourism can certainly distort local traditions, its overall effect is more positive than negative, provided that it is managed carefully.

It must be acknowledged that tourism can turn culture into a commercial performance. In some popular destinations, a religious dance that was once performed only at an annual festival is now shortened and repeated several times a day for coach parties, who watch for twenty minutes and then leave. When this happens, the dance may survive in form but lose its original meaning for the community. Similarly, traditional markets can fill with cheap souvenirs designed to please foreign visitors rather than to serve local needs.

Nevertheless, these risks are outweighed by the fact that tourism often gives traditions a reason to survive. In many countries, young people are abandoning traditional crafts such as weaving, pottery and woodcarving because these skills no longer provide a living. Tourists who are willing to pay for handmade goods change this situation: a young person in a weaving village can earn more by learning the skills of their grandparents than by moving to a factory in the city. Visitors' interest also encourages governments to restore historic buildings and to support festivals that might otherwise disappear. In this sense, tourism provides both the money and the motivation to preserve cultural heritage.

In conclusion, while tourism can sometimes reduce traditions to entertainment, I believe it does more good than harm, as long as communities keep control over how their culture is presented.`,
        notes: {
          ta: "The answer weighs harm against good, which is what 'more harm than good' requires, and reaches a clear conclusion with a condition. The concession (Body 1) is fully explained before Body 2 shows why the benefit is greater. Every idea relates directly to culture, not to tourism in general.",
          cc: "Structure follows the weighing: harm first, then 'Nevertheless, these risks are outweighed by…'. The colon in Body 2 introduces a precise example. Referencing ('When this happens', 'this situation', 'In this sense') is skilful and natural.",
          lr: "Topic vocabulary is accurate and wide: 'distort local traditions', 'commercial performance', 'coach parties', 'abandoning traditional crafts', 'provide a living', 'restore historic buildings', 'cultural heritage'.",
          gra: "Accurate passive and relative structures ('that was once performed only…', 'designed to please…'), comparatives ('earn more by learning… than by moving…'), 'provided that', 'as long as'. Error-free.",
        },
      },
      {
        approach: "Agree: more harm than good",
        text: `Mass tourism has brought millions of visitors to places that were once rarely seen by outsiders. Some people argue that this has done more harm than good to the cultures of those places, and I agree, because tourism tends to change not only what local people do but also who is able to live in their community at all.

The most serious harm is that tourism can push local people out of their own neighbourhoods. When a historic town becomes popular, property owners can earn far more by renting rooms to visitors than by renting homes to residents. As a result, rents rise, family homes are converted into holiday apartments, and the bakers, tailors and teachers who gave the town its character can no longer afford to live there. Once this happens, the traditions that tourists came to see lose the people who practised them, and what remains is a set of attractive buildings without a living community. A culture cannot survive in an empty stage set, however beautiful it is.

Supporters of tourism point out that it brings money that can be spent on preserving heritage. However, this money is often unevenly shared. Large hotel chains and international tour operators collect much of the profit, while local people receive low-paid service jobs. Furthermore, the culture that is preserved is usually the one that sells best to visitors, so traditions are simplified, shortened or invented to match tourists' expectations. In other words, tourism may preserve the appearance of a culture while changing its substance.

In conclusion, I believe that international tourism does more harm than good to traditional cultures, because it tends to displace the people who carry those traditions and reshape what remains to suit outsiders.`,
        notes: {
          ta: "A clearly agreeing answer with a fresh, insightful main idea (residents are displaced, so traditions lose the people who practise them). The opposing argument is stated and answered directly. The final paragraph summarises the argument precisely.",
          cc: "A cause-and-effect chain makes Body 1 very cohesive ('When… As a result… Once this happens…'). 'Supporters of tourism point out… However,…' structures the counter-argument clearly. 'In other words' sums up accurately.",
          lr: "Sophisticated, precise phrases: 'push local people out', 'converted into holiday apartments', 'an empty stage set', 'unevenly shared', 'the appearance of a culture while changing its substance', 'displace'.",
          gra: "Range and control: 'not only… but also…', comparative 'earn far more by… than by…', passive ('are converted', 'is preserved'), and concessive 'however beautiful it is'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-10",
    task: 2,
    type: "opinion",
    topic: "culture",
    title: "Free entry to museums",
    prompt:
      "Museums and art galleries should be free for everyone to visit.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Who pays if entry is free? (taxpayers). Who benefits? (students, poorer families, the whole society).",
        "A clear agreeing answer: culture is a public good like libraries.",
        "Body 2 answers the cost objection.",
      ],
      thesis:
        "Museums and galleries should be free because they are a public resource for learning, and the cost is small compared with the benefits.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree.", develop: [] },
        { role: "Body 1", idea: "Free entry opens culture to everyone, especially poorer families and students.", develop: ["Explain: even a modest fee stops families with several children.", "Example: a free museum where schoolchildren return many times.", "Result: knowledge and inspiration are shared fairly."] },
        { role: "Body 2", idea: "Cost objection: public funding is justified; other income sources exist.", develop: ["Explain: like libraries and parks.", "Example: donations, shops, cafés, paid special exhibitions.", "Result: affordable for governments."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["admission charges", "a public good", "accessible to all", "low-income families", "voluntary donations", "temporary exhibitions"],
    },
    samples: [
      {
        approach: "Agree: culture as a public resource",
        text: `Many people believe that museums and art galleries should not charge for entry, so that anyone can visit them. I completely agree with this view, because these institutions exist to educate and inspire the whole public, and admission charges prevent many people from enjoying them.

The main argument for free entry is that it makes culture accessible to everyone, regardless of income. For a family with three children, even a fee of a few dollars per person can turn a museum visit into an occasional luxury, so many such families simply never go. When entry is free, the situation changes completely. Parents can take their children for an hour on a rainy afternoon, students can return again and again to study a single painting, and elderly people can visit as part of their daily routine. Over time, these repeated visits are what turn curiosity into real knowledge and, in some cases, into a lifelong interest in history, science or art. A fee, however small, makes this kind of casual, repeated use far less likely.

Some people object that free museums place an unfair burden on taxpayers. However, we already accept that public libraries, parks and schools should be paid for collectively because they benefit society as a whole, and museums belong in the same category. Furthermore, free entry does not mean that museums earn nothing. Many of them raise considerable sums through cafés, shops, voluntary donations and charges for special exhibitions, so the extra cost to governments is often smaller than people expect.

In conclusion, museums and galleries should be free to visit, as their purpose is to share knowledge and culture, and this purpose is best served when nobody is excluded by price.`,
        notes: {
          ta: "A clear, fully agreeing position. Body 1 develops one idea deeply: free entry allows casual, repeated visits, and repeated visits are what create real learning. This goes beyond the obvious 'poor people cannot pay' point. The cost objection is answered with an analogy and evidence.",
          cc: "'When entry is free, the situation changes completely' is a strong cohesive turn. Examples are grouped in one sentence with parallel structure, then summarised ('these repeated visits'). Linking in Body 2 ('However', 'Furthermore', 'so') is accurate and not overused.",
          lr: "Natural and precise: 'an occasional luxury', 'a rainy afternoon', 'turn curiosity into real knowledge', 'a lifelong interest', 'paid for collectively', 'belong in the same category'.",
          gra: "Flexible, accurate structures: 'regardless of income', parallel clauses, cleft-like 'these repeated visits are what turn…', concessive 'however small', passive ('be paid for collectively'). Error-free.",
        },
      },
      {
        approach: "Partly agree: free for residents and children",
        text: `It is sometimes argued that all museums and art galleries should be free for everyone. While I strongly support free entry for children, students and local residents, I believe it is reasonable for museums in popular tourist destinations to charge international visitors.

There is little doubt that free access for local people brings important benefits. Museums hold the history and art of a nation, and every citizen, rich or poor, should be able to learn from them. Free entry is particularly valuable for young people: a school group can visit without parents having to pay, and a teenager who becomes interested in a particular period of history can return as often as they wish. Since local residents already contribute to museums through their taxes, it would also seem unfair to make them pay a second time at the door.

The situation is different for international tourists. In famous cities, foreign visitors may make up the majority of museum-goers, and their numbers create heavy costs for cleaning, security and the protection of valuable objects. These visitors do not pay local taxes, and most of them have already spent a large sum on flights and hotels, so a modest entry fee is unlikely to discourage them. The income from such fees could then be used to keep entry free for residents and to fund educational programmes for schools. In this way, charging tourists would actually support the goal of making culture available to the local public.

In conclusion, I agree that museums should be free for children, students and local people, but I think charging international tourists is a fair way to pay for this free access.`,
        notes: {
          ta: "A precise, partly agreeing position: free for some groups, a fee for international tourists. The position is explained logically (who pays taxes, who creates costs) and the final link shows that the two parts of the position support each other, which is a very mature argument.",
          cc: "Body paragraphs are organised by group, with a clear turning sentence ('The situation is different for international tourists'). Logical connectors ('Since…', 'so…', 'In this way') are used accurately within paragraphs.",
          lr: "Accurate and varied: 'museum-goers', 'the protection of valuable objects', 'a modest entry fee', 'unlikely to discourage them', 'pay a second time at the door'.",
          gra: "Complex sentences are accurate and varied: 'There is little doubt that…', 'it would also seem unfair to…', 'Since…', relative clauses, gerund subject ('charging tourists would actually support…'). No errors.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-11",
    task: 2,
    type: "opinion",
    topic: "cities",
    title: "Ban cars from city centres",
    prompt:
      "Private cars should be banned from the centres of large cities.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Who uses city centres? (residents, workers, shoppers, delivery vehicles, disabled people, emergency services).",
        "Agree: the benefits (clean air, safe streets, better business) are large; exceptions for disabled drivers and deliveries make the ban fair.",
        "One idea per body paragraph: (1) health and safety; (2) the economic fear is wrong.",
      ],
      thesis:
        "Private cars should be banned from large city centres, with exceptions for disabled people and deliveries, because the benefits to health and to the city's economy outweigh the inconvenience.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree with exceptions.", develop: [] },
        { role: "Body 1", idea: "Cleaner air and safer streets.", develop: ["Explain: traffic fumes and accidents concentrated in dense areas.", "Example: children walking or cycling safely.", "Result: health improves."] },
        { role: "Body 2", idea: "Shops and businesses benefit, not suffer.", develop: ["Explain: pedestrians stay longer and spend more.", "Example: pedestrianised streets in many cities.", "Exceptions: disabled drivers, deliveries, emergency vehicles."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["pedestrianised", "air pollution", "traffic fumes", "road accidents", "public transport", "footfall", "exemptions"],
    },
    samples: [
      {
        approach: "Agree, with exemptions",
        text: `Traffic jams, noise and polluted air are now a normal part of life in the centres of most large cities. For this reason, some people believe that private cars should be banned from these areas. I agree with this proposal, provided that exceptions are made for people with disabilities and for essential vehicles.

The strongest argument for a ban is that it would make city centres far healthier and safer. Because so many people live, work and walk in a small area, the fumes from thousands of cars are concentrated exactly where the most people breathe them in. Removing private cars would reduce this pollution almost immediately, which would particularly benefit children and older people with breathing problems. Streets without heavy traffic would also be much safer: parents could let their children walk or cycle to school, and the number of serious accidents involving pedestrians would fall. In a dense urban centre, therefore, the car is not just one form of transport among many but the main threat to residents' health.

Critics fear that a ban would drive shoppers away and damage local businesses. In practice, however, the opposite often happens. When streets are pedestrianised, people tend to walk slowly, look in shop windows and stop at cafés, so they spend more time and money than drivers who are looking for a parking space. Many cities that have closed central streets to cars have seen footfall in shops increase. Of course, the ban would need sensible exemptions for disabled drivers, delivery vans at certain times and emergency services, while frequent public transport would allow everyone else to reach the centre easily.

In conclusion, I believe that banning private cars from city centres would create cleaner, safer and more prosperous places, as long as the needs of disabled people and essential services are protected.`,
        notes: {
          ta: "A clear agreeing position with sensible conditions, stated at the start and the end. Body 1 develops health and safety as one integrated idea (why the centre is special: concentration). Body 2 answers the strongest objection with an explanation of how shoppers behave, then adds the exemptions.",
          cc: "Logical topic sentences link to the thesis. The final sentence of Body 1 ('In a dense urban centre, therefore,…') summarises the paragraph effectively. 'In practice, however, the opposite often happens' is a strong turn in Body 2.",
          lr: "Precise urban vocabulary: 'concentrated exactly where…', 'breathing problems', 'pedestrianised', 'footfall', 'sensible exemptions', 'prosperous'. Collocations are natural.",
          gra: "Range and accuracy: gerund subject ('Removing private cars would…'), 'which would particularly benefit…', comparative clauses, 'provided that', 'as long as', and modal verbs for hypothesis. Error-free.",
        },
      },
      {
        approach: "Disagree: improve alternatives instead",
        text: `Some people argue that the best way to solve traffic problems in large cities is to ban private cars from their central areas altogether. Although I accept that cities need to reduce car use, I disagree with a complete ban, because it would be unfair to many people and would not work unless good alternatives already existed.

My main objection is that a ban would harm the people who depend on cars most. Not everyone can easily walk to a bus stop or ride a bicycle: elderly people, parents with small children and workers who carry heavy tools often have good reasons for driving. Furthermore, in many cities public transport is still crowded, slow or unavailable late at night, so for a nurse finishing a night shift, a car may be the only safe way home. A sudden ban would therefore make daily life much harder for exactly those groups who already find the city difficult to navigate. In effect, the centre would become a place mainly for young, healthy people with flexible jobs.

A more effective approach would be to make driving less attractive while making alternatives better. Cities could introduce charges for entering the centre at busy times, reduce parking spaces gradually and use the income to build cycle lanes and increase the frequency of buses and trains. As these alternatives improve, many people will choose to leave their cars at home without being forced to. This gradual method reduces traffic while still allowing those who genuinely need a car to use one, and it is far more likely to be accepted by the public.

In conclusion, while car use in city centres should certainly be reduced, I believe that improving alternatives and charging drivers is fairer and more realistic than an outright ban.`,
        notes: {
          ta: "A clear disagreeing position that still accepts the underlying problem, which shows balanced thinking. Body 1 develops one idea (people who depend on cars) with precise examples and an insightful conclusion. Body 2 proposes a specific alternative, explaining how and why it works.",
          cc: "'My main objection is that…' and 'A more effective approach would be…' make the structure transparent. Linking inside paragraphs is varied and accurate ('Furthermore', 'therefore', 'In effect', 'As these alternatives improve').",
          lr: "Accurate and natural: 'carry heavy tools', 'finishing a night shift', 'difficult to navigate', 'flexible jobs', 'charges for entering the centre', 'increase the frequency of buses', 'an outright ban'.",
          gra: "Accurate complex sentences: conditional 'would not work unless good alternatives already existed', relative clauses ('those groups who…'), passive ('without being forced to'). No errors.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-12",
    task: 2,
    type: "opinion",
    topic: "energy",
    title: "Is nuclear power the answer?",
    prompt:
      "Some people believe that nuclear power is the only realistic way to provide enough clean energy for the world's growing needs.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key word: 'the ONLY realistic way'. This is an extreme claim, so a careful answer can accept that nuclear power is useful while rejecting 'only'.",
        "Body 1: what nuclear does well (constant, low-carbon power).",
        "Body 2: why it is not the only way (renewables are cheaper and faster to build; storage improving; nuclear is slow and expensive).",
      ],
      thesis:
        "Nuclear power can be part of a clean energy system, but it is not the only realistic option, because renewable energy is now cheaper and quicker to build.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; disagree with 'only'.", develop: [] },
        { role: "Body 1", idea: "Nuclear's strength: reliable low-carbon power day and night.", develop: ["Example: solar does not work at night, wind varies."] },
        { role: "Body 2", idea: "Not the only way: renewables + storage are faster and cheaper.", develop: ["Explain: nuclear plants take 10+ years; costs rise.", "Example: solar farms built in months.", "Result: a mix is more realistic."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["low-carbon", "a reliable supply", "intermittent", "battery storage", "construction delays", "an energy mix", "radioactive waste"],
    },
    samples: [
      {
        approach: "Disagree with 'only': part of a mix",
        text: `As the world tries to reduce its dependence on coal and gas, some people claim that nuclear power is the only realistic way to produce enough clean energy. Although I believe nuclear energy can play a useful role, I disagree that it is the only option, because renewable sources are now cheaper and much faster to build.

It is true that nuclear power has one important advantage over most renewable sources. A nuclear power station produces a large and steady supply of electricity day and night, whatever the weather, and it emits almost no carbon dioxide while doing so. Solar panels, by contrast, produce nothing after dark, and wind turbines stop when the wind drops. For a country that needs a constant base of electricity for hospitals, factories and public transport, nuclear power can therefore provide a dependable foundation that other clean sources cannot yet guarantee.

However, the claim that it is the only realistic solution ignores the practical problems of building nuclear plants and the rapid progress of alternatives. New nuclear stations often take more than ten years to complete and frequently cost far more than planned, whereas a large solar farm or wind farm can be built in a year or two. The cost of solar panels has also fallen dramatically, and batteries that store electricity for use at night are becoming cheaper every year. Since the world needs to cut emissions within the next few decades, energy sources that can be installed quickly are arguably more realistic than those that take a decade to start working. A combination of renewables, storage and, where appropriate, some nuclear power is far more likely to meet growing demand.

In conclusion, nuclear energy can contribute to a clean energy future, but it is not the only answer; a balanced mix of sources is both faster and more practical.`,
        notes: {
          ta: "The answer focuses on the word 'only' and builds a precise position: useful, but not the only way. Both body paragraphs are fully developed and each contains ONE clear idea: Body 1 = nuclear's strength (reliability), Body 2 = why 'only' is wrong (time and cost). The argument is logical and relevant throughout.",
          cc: "Body 1 is a concession ('It is true that…') and Body 2 rebuts it ('However, the claim that it is the only realistic solution ignores…'). Contrasts are signalled precisely ('by contrast', 'whereas'). The final sentence of Body 2 draws the paragraph's ideas together.",
          lr: "Specialised but natural vocabulary: 'reduce its dependence on', 'a steady supply', 'emits almost no carbon dioxide', 'a constant base of electricity', 'dependable foundation', 'cut emissions'.",
          gra: "A wide range: 'whatever the weather', 'while doing so', 'whereas', 'Since…', comparative structures and 'where appropriate'. All structures are accurate.",
        },
      },
      {
        approach: "Agree: renewables alone cannot do it",
        text: `Global demand for electricity is rising as populations grow and as cars and heating systems switch from fuel to electric power. Some people believe that only nuclear energy can provide enough clean power to meet this demand. I largely agree with this view, because renewable sources alone cannot yet supply the steady electricity that modern societies require.

The central difficulty with relying on renewable energy is that its output depends on the weather. A country powered mainly by solar and wind may have more electricity than it needs on a sunny, windy afternoon but far too little on a still winter night, when demand for heating and lighting is at its highest. Batteries can bridge short gaps, but storing enough power to last through several cloudy, windless days would require enormous and extremely costly systems. In practice, countries that have invested heavily in renewables still keep coal or gas plants running as a backup, which undermines the aim of cutting emissions. Nuclear power avoids this problem because it produces large amounts of electricity continuously.

Opponents point to the dangers of accidents and radioactive waste. These risks are real, but they need to be compared with the alternatives. Modern reactors are designed with multiple safety systems, and serious accidents have been extremely rare, whereas the air pollution caused by burning coal shortens millions of lives every year. Nuclear waste must be stored securely for a very long time, but its volume is small compared with the waste produced by fossil fuels, much of which is released directly into the air we breathe.

In conclusion, although renewable energy should continue to expand, I believe nuclear power is the only realistic way to guarantee a reliable supply of clean electricity on the scale the world will need.`,
        notes: {
          ta: "A largely agreeing position defended with one deep idea (the intermittency of renewables and the hidden reliance on fossil-fuel backup) and a well-reasoned answer to the main objection. The writer compares risks rather than ignoring them, which shows a fully developed, balanced argument.",
          cc: "The topic sentence 'The central difficulty with relying on renewable energy is…' introduces one idea that is developed step by step. 'These risks are real, but they need to be compared with the alternatives' is an excellent cohesive bridge. Referencing ('this problem', 'its volume') is precise.",
          lr: "Accurate technical vocabulary used naturally: 'output', 'bridge short gaps', 'backup', 'undermines the aim of cutting emissions', 'multiple safety systems', 'radioactive waste', 'fossil fuels'.",
          gra: "Complex structures are accurate: 'more electricity than it needs… but far too little…', 'when demand… is at its highest', relative clause 'much of which is released…', 'whereas'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-13",
    task: 2,
    type: "opinion",
    topic: "education",
    title: "A gap year before university",
    prompt:
      "Some people think that young people should take a year off between finishing school and starting university, to work or travel.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "A gap year can mean work, travel or volunteering. What does it give that school cannot? (maturity, clarity about what to study, money).",
        "Partly agree: valuable if planned; harmful if it becomes an unplanned break.",
        "Body 1 = benefits (one idea: students choose their course more wisely). Body 2 = condition (a plan and a purpose).",
      ],
      thesis:
        "A gap year is valuable for most young people, because it helps them choose their studies more wisely, but only if it has a clear plan.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree with a condition.", develop: [] },
        { role: "Body 1", idea: "Students choose their degree more wisely after real experience.", develop: ["Example: working in a hospital before choosing medicine.", "Result: fewer dropouts and course changes."] },
        { role: "Body 2", idea: "Without a plan, it can waste time.", develop: ["Example: a year at home with no routine.", "Result: loss of study habits; harder to return."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["a gap year", "gain work experience", "maturity", "drop out", "a sense of direction", "lose momentum", "study habits"],
    },
    samples: [
      {
        approach: "Agree, if the year has a purpose",
        text: `In some countries, it is common for school leavers to spend a year working or travelling before they begin university. I believe that this can be extremely valuable for most young people, but only if the year is planned with a clear purpose.

The greatest benefit of a gap year is that it helps students choose their studies more wisely. Many eighteen-year-olds are asked to commit to a subject and a career path before they have ever experienced working life, so they often base their choice on their school grades or their parents' wishes. Spending a year in the real world can change this. A student who works as an assistant in a hospital, for instance, will discover whether she genuinely enjoys caring for patients before she spends six years training to become a doctor. If she does, she will start her degree with a strong sense of direction; if she does not, she will have avoided a costly mistake. In this way, a gap year can reduce the number of students who drop out of university or change course after their first year.

On the other hand, a gap year without a plan can easily become a wasted year. A young person who stays at home with no job, no routine and no goal may lose the study habits they built at school, and returning to the discipline of lectures and assignments can then be difficult. For this reason, students should decide in advance what they want to achieve, whether that is saving money, gaining work experience or learning a language abroad, and set themselves a timetable.

In conclusion, I agree that taking a year off before university can be highly beneficial, provided that it is used to gain experience and clarity rather than simply as a long holiday.`,
        notes: {
          ta: "A clear agreeing position with a condition, maintained throughout. Body 1 develops ONE idea in depth (better course choice), including a two-sided outcome ('If she does… if she does not…') that shows rigorous thinking. Body 2 develops the condition and gives practical advice.",
          cc: "Each paragraph has a clear topic sentence and a concluding link ('In this way…', 'For this reason…'). The hospital example is introduced and then followed through logically. Linking is natural and never mechanical.",
          lr: "Natural, precise collocations: 'commit to a subject', 'a career path', 'a strong sense of direction', 'a costly mistake', 'drop out of university', 'the discipline of lectures and assignments'.",
          gra: "Varied, accurate structures: 'before they have ever experienced…', parallel conditionals ('If she does…; if she does not…'), future perfect ('will have avoided'), 'whether that is… or…'. No errors.",
        },
      },
      {
        approach: "Disagree: start university straight away",
        text: `Taking a year off between school and university has become fashionable, and some people believe that all young people should do it. Although a gap year can be enjoyable, I disagree that it should be the normal path, because for many students it is both expensive and disruptive to their education.

The first problem is that a gap year is not equally available to everyone. Travelling abroad or volunteering overseas often costs thousands of dollars, so the most attractive gap-year experiences are mainly enjoyed by students from wealthy families. Those from poorer backgrounds may instead spend the year in low-paid local jobs that teach them little that is relevant to their future studies. Encouraging every student to take a year off could therefore widen the gap between rich and poor graduates, since the wealthier ones would arrive at university with impressive experiences to put on their CVs while the others would simply have started their careers a year later.

The second problem is the loss of academic momentum. At the end of secondary school, students are in the habit of studying regularly, and their knowledge of subjects such as mathematics and science is fresh. A year away can weaken both. Students who return to education after a long break often find their first semester at university more difficult, because they must rebuild routines and revise forgotten material at the same time as adjusting to a new environment. Many of the benefits of a gap year, such as independence and work experience, can be gained instead through part-time jobs and summer internships during the degree.

In conclusion, I believe young people should usually go straight to university after school, and gain practical experience alongside their studies rather than delaying them.`,
        notes: {
          ta: "A clearly disagreeing position with two well-developed ideas: fairness (cost) and academic momentum. The writer goes beyond the obvious by explaining the social consequence (widening the gap between rich and poor graduates) and offers a realistic alternative.",
          cc: "'The first problem…' / 'The second problem…' give a clear structure. Within paragraphs, sentences link through reference and cause ('A year away can weaken both', 'since the wealthier ones would…'). The conclusion mirrors the alternative suggested in Body 2.",
          lr: "Precise and varied: 'fashionable', 'disruptive', 'widen the gap', 'to put on their CVs', 'academic momentum', 'rebuild routines', 'summer internships'.",
          gra: "Complex structures are flexible and accurate: gerund subject ('Encouraging every student… could…'), 'while the others would simply have started…', 'at the same time as adjusting…'. Fully accurate.",
        },
      },
    ],
  },
  {
    id: "t2-opinion-14",
    task: 2,
    type: "opinion",
    topic: "technology",
    title: "No smartphones for children under 14",
    prompt:
      "Some people believe that children under the age of 14 should not be allowed to own a smartphone.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Think of risks (social media, sleep, attention, online harm) and needs (safety, contact with parents, schoolwork).",
        "A precise position: agree with no smartphone, but a basic phone for safety is reasonable.",
        "Body 1: harm to sleep, attention and mental health. Body 2: the safety argument can be met with a basic phone.",
      ],
      thesis:
        "Children under fourteen should not have their own smartphone, because the risks to their attention and well-being are too great, but a basic phone can meet their safety needs.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree.", develop: [] },
        { role: "Body 1", idea: "Smartphones harm children's attention, sleep and well-being.", develop: ["Explain: apps designed to hold attention; social comparison.", "Example: a 12-year-old scrolling late at night.", "Result: tiredness, poor concentration, anxiety."] },
        { role: "Body 2", idea: "The safety need can be met without a smartphone.", develop: ["Example: a basic phone for calls and messages.", "Result: parents keep contact without the risks."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["designed to be addictive", "social media", "self-esteem", "concentration span", "a basic mobile phone", "keep in touch", "screen time"],
    },
    samples: [
      {
        approach: "Agree: a basic phone is enough",
        text: `More and more children now receive their first smartphone before they become teenagers. Some people argue that children under the age of fourteen should not be allowed to own one, and I agree, because the risks to their concentration and well-being are too great, while their genuine needs can be met in other ways.

The main reason to delay smartphone ownership is that many apps are designed to hold the user's attention for as long as possible. Endless video feeds, notifications and games that reward players for returning every day are difficult enough for adults to resist, and children have far less self-control. A twelve-year-old with a phone in her bedroom may continue scrolling late into the night, arriving at school tired and unable to concentrate. Social media adds a further danger: children constantly compare themselves with the carefully edited lives of others, which can damage their self-esteem at an age when they are especially sensitive to what their peers think. Taken together, these effects can harm both their learning and their mental health.

Parents often say that their child needs a phone for safety, so that they can contact them on the way to and from school. This is a reasonable concern, but it does not require a smartphone. A basic mobile phone that can only make calls and send text messages allows children to keep in touch with their families without giving them access to social media, video platforms and the wider internet. When children reach fourteen, they are more mature and better able to manage their own screen time, and parents can then introduce a smartphone gradually, with clear rules.

In conclusion, I believe children under fourteen should not own smartphones, as a simple phone gives them the safety they need without the risks that come with constant internet access.`,
        notes: {
          ta: "A clearly agreeing position that also anticipates and answers the most common objection (safety). Body 1 develops one main idea (apps designed to capture attention) through explanation, example and result. The suggested solution (a basic phone) makes the position realistic.",
          cc: "Clear progression: the main reason → the further danger → 'Taken together, these effects…'. Body 2 starts by stating the opposing view and answering it ('This is a reasonable concern, but it does not require a smartphone'). Linking is accurate and varied.",
          lr: "Precise, natural phrases: 'hold the user's attention', 'endless video feeds', 'difficult enough for adults to resist', 'carefully edited lives', 'self-esteem', 'keep in touch', 'manage their own screen time'.",
          gra: "A range of complex structures used with control: participle clause ('arriving at school tired…'), 'which can damage…', 'at an age when…', 'so that…', comparative 'more mature and better able to…'. No errors.",
        },
      },
      {
        approach: "Disagree: teach good use instead",
        text: `Many parents worry about the effect of smartphones on children, and some believe that nobody under fourteen should be allowed to own one. Although I share these concerns, I disagree with a strict age limit, because children learn to use technology responsibly through guided experience, not by being kept away from it.

My main argument is that responsible use is a skill that must be practised. Smartphones are central to modern life, and young people will need to manage them independently as adults. If children receive their first phone at fourteen with no previous experience, they will have to learn self-control at exactly the age when the pressure from friends and social media is strongest. In contrast, a ten-year-old who is given a phone with strict limits can learn, with a parent's help, how to switch off notifications, recognise an unsafe message or put the phone away at bedtime. By the time this child reaches adolescence, these habits will already be established, so they will be better prepared than a peer who has never had to manage a device.

There are also practical benefits that a ban would remove. Smartphones allow children to share their location with their parents, use educational apps and stay in contact with family members who live far away. Rather than banning them, parents can use built-in controls to block certain apps, set daily time limits and keep phones out of bedrooms at night. Schools can support this by teaching digital literacy, including the risks of social media.

In conclusion, while children's smartphone use certainly needs careful supervision, I believe that gradual, guided ownership is more effective than a fixed ban until the age of fourteen.`,
        notes: {
          ta: "A clearly disagreeing position that accepts the concern but rejects the solution. Body 1 develops a single, thoughtful idea (self-control is a skill learned through supervised practice) with a contrast between two children. Body 2 adds practical benefits and specific alternatives.",
          cc: "Ideas are logically sequenced, with a clear comparison signalled by 'In contrast'. 'By the time this child reaches adolescence, these habits will already be established' links the example to the conclusion of the paragraph. 'Rather than banning them' creates a smooth transition to solutions.",
          lr: "Accurate topic vocabulary: 'guided experience', 'self-control', 'switch off notifications', 'adolescence', 'built-in controls', 'digital literacy', 'careful supervision'.",
          gra: "Future perfect passive ('will already be established'), conditional with 'If', passive 'who is given a phone', comparison 'better prepared than a peer who has never had to…'. All accurate.",
        },
      },
    ],
  },
];
