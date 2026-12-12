import type { Task2Prompt } from "../types";

export const TASK2_OPINION_D: Task2Prompt[] = [
  {
    id: "t2-opinion-20",
    task: 2,
    type: "opinion",
    topic: "technology",
    title: "Banning animal testing for medicines",
    prompt: "Some people think that testing new medicines on animals should be banned, because it is cruel and unnecessary.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Two separate claims: testing is CRUEL and it is UNNECESSARY. A good essay judges each one.",
        "The 'unnecessary' claim is the weaker one for medicines today: regulators still require some animal data. Accuracy matters here: do not invent facts.",
        "A strong position: reduce and replace animal tests as fast as alternatives allow, but an immediate ban would put patients at risk.",
      ],
      thesis: "Animal testing causes real suffering and should be reduced as quickly as alternatives allow, but banning it now would endanger the patients who take new medicines.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; partly agree (cruel: yes; unnecessary today: no).", develop: [] },
        { role: "Body 1", idea: "Why it is not yet unnecessary: safety of whole living systems.", develop: ["Explain: a drug affects many organs; cell tests and computer models cannot yet show everything.", "Example: side effects on the heart or liver.", "Result: a sudden ban moves the risk to the first human volunteers."] },
        { role: "Body 2", idea: "The cruelty is real, so the goal should be the '3Rs': replace, reduce, refine.", develop: ["Example: organ-on-a-chip, computer models, fewer animals, pain relief.", "Result: laws that require alternatives where they exist."] },
        { role: "Conclusion", idea: "Restate: phase out, do not ban overnight.", develop: [] },
      ],
      language: ["side effects", "clinical trials", "human volunteers", "a living organism", "viable alternatives", "phase out", "minimise suffering"],
    },
    samples: [
      {
        approach: "Partly agree: phase it out, do not ban it now",
        text: `Before a new medicine reaches patients, it is usually tested on animals such as mice and rats, and many people believe that this practice is both cruel and unnecessary and should be banned. I agree that animal testing causes genuine suffering and should be reduced as quickly as possible, but I do not believe it is yet unnecessary, so an immediate ban would be a mistake.

The main reason a ban would be premature is that a medicine does not act on a single cell but on a whole living body. A drug designed to treat a lung disease may also affect the heart, the liver or the brain, and some of these effects only appear when all the body's systems interact. Laboratory tests on human cells and computer models are improving rapidly, but they cannot yet reproduce this complexity reliably. If animal tests were banned tomorrow, the first complete living systems to receive many new medicines would be human volunteers in clinical trials, who would then face risks that are currently detected earlier. A ban intended to prevent suffering could therefore simply move that suffering from animals to people.

At the same time, the cruelty involved should not be dismissed. Laboratory animals may experience pain, fear and long periods of confinement, and not every test is essential. The right response is to replace animal tests wherever reliable alternatives exist, to reduce the number of animals used in each study, and to refine procedures so that animals suffer as little as possible. Governments can speed up this process by funding research into alternatives, such as miniature human organs grown on chips, and by requiring companies to use these methods once they have been shown to work.

In conclusion, although testing medicines on animals is far from ideal, I believe it should be phased out gradually as alternatives prove themselves rather than banned at once, since patients' safety still depends on it.`,
        notes: {
          ta: "Judges both parts of the claim separately (cruel: accepted; unnecessary: rejected for now), giving a precise, consistent position. Body 1 develops one idea deeply with an accurate explanation and a powerful consequence; Body 2 turns the concession into a practical policy. Fully relevant.",
          cc: "Logical progression: why a ban is premature → what follows if it happens → but cruelty is real → what should be done. Linking is subtle ('At the same time', 'therefore', 'this process'), and each paragraph has a clear central idea.",
          lr: "Precise scientific vocabulary used naturally: 'premature', 'interact', 'reproduce this complexity reliably', 'clinical trials', 'confinement', 'refine procedures', 'miniature human organs grown on chips'.",
          gra: "Varied, accurate structures: second conditional with a passive ('If animal tests were banned tomorrow…'), relative clauses ('who would then face risks that…'), purpose clause ('so that animals suffer as little as possible'), parallel infinitives. Error-free.",
        },
        study: {
          grammar: [
            ["Second conditional + relative clause to show a hidden consequence", "If animal tests were banned tomorrow, the first complete living systems to receive many new medicines would be human volunteers in clinical trials", "Shows that a well-meant policy has a cost the reader may not have considered."],
            ["Parallel infinitives for a three-part solution", "to replace animal tests wherever reliable alternatives exist, to reduce the number of animals used in each study, and to refine procedures", "Repeating 'to + verb' gives a clear, memorable structure."],
            ["Passive with 'should not be dismissed'", "the cruelty involved should not be dismissed", "A formal way to admit the other side's strongest point."],
          ],
          vocab: [
            ["premature", "happening too early"],
            ["complexity", "the state of having many connected parts"],
            ["confinement", "being kept in a small, closed space"],
            ["refine", "improve something by making small changes"],
            ["miniature", "very small"],
          ],
          phrases: ["causes genuine suffering", "act on a single cell", "clinical trials", "should not be dismissed", "speed up this process", "phased out gradually"],
          sentences: ["A ban intended to prevent suffering could therefore simply move that suffering from animals to people.", "At the same time, the cruelty involved should not be dismissed."],
        },
      },
      {
        approach: "Agree: set a deadline for a ban",
        text: `Each year, millions of animals are used to test the safety of new medicines, and there is growing pressure to end this practice. I agree that animal testing should be banned, because it causes serious suffering while predicting human reactions surprisingly poorly, and a clear legal deadline is the most effective way to accelerate better methods.

The first problem is that animals are often poor models of human beings. A mouse differs from a person in size, lifespan, metabolism and genetics, so a drug that is safe for one species can be harmful to another, and the reverse is also true. Many medicines that pass animal tests later fail in human trials because they are ineffective or cause side effects that the animals never showed. In other words, animal tests offer a sense of safety that is less reliable than it appears, while costing a great deal of time, money and animal life.

The second problem is that, without pressure, the industry has little reason to change. Alternative methods already exist and are improving quickly: scientists can grow small samples of human tissue, build 'organs on chips' that imitate how a human lung or liver responds to a drug, and use computer models trained on large amounts of human data. However, developing and approving these methods requires investment, and companies naturally continue with familiar procedures as long as they are legally accepted. History suggests that firm deadlines drive innovation; when cosmetic testing on animals was banned in Europe, companies developed alternative safety tests in order to keep selling their products. A similar deadline for medicines, announced several years in advance, would focus research and funding on methods that are both more humane and more relevant to people.

In conclusion, because animal testing is cruel and only partly reliable, I believe it should be banned, with a fixed timetable that gives scientists and companies a strong incentive to adopt better alternatives.`,
        notes: {
          ta: "A fully agreeing position with a sensible policy (a deadline), consistent throughout. Two distinct reasons are fully extended: scientific weakness of animal models, and the need for legal pressure to drive alternatives, supported by a relevant historical example (the EU cosmetics ban).",
          cc: "'The first problem…' / 'The second problem…' give clear structure, while internal progression is logical (claim → explanation → evidence → summary 'In other words'). The counter-pressure argument flows naturally into the historical example.",
          lr: "Accurate, sophisticated vocabulary: 'poor models of human beings', 'metabolism', 'ineffective', 'imitate', 'drive innovation', 'humane', 'a strong incentive to adopt'. Collocations are natural and precise.",
          gra: "Complex sentences are fully controlled: 'the reverse is also true', 'as long as they are legally accepted', participle phrase ('announced several years in advance'), comparatives ('less reliable than it appears'). Error-free.",
        },
        study: {
          grammar: [
            ["'In other words' to sum up and sharpen a point", "In other words, animal tests offer a sense of safety that is less reliable than it appears", "Restates the evidence as a clear judgement at the end of a paragraph."],
            ["Past participle phrase after a noun", "A similar deadline for medicines, announced several years in advance, would focus research and funding", "Adds key detail about your proposal without a new sentence."],
            ["'as long as' for a condition", "companies naturally continue with familiar procedures as long as they are legally accepted", "Explains what keeps a situation going."],
          ],
          vocab: [
            ["metabolism", "the chemical processes in the body that use food and energy"],
            ["ineffective", "not producing the result you want"],
            ["imitate", "copy the way something works or behaves"],
            ["humane", "kind; causing as little suffering as possible"],
            ["incentive", "something that encourages you to act"],
            ["accelerate", "make something happen faster"],
          ],
          phrases: ["poor models of human beings", "the reverse is also true", "drive innovation", "announced several years in advance", "a strong incentive to adopt"],
          sentences: ["History suggests that firm deadlines drive innovation", "In other words, animal tests offer a sense of safety that is less reliable than it appears, while costing a great deal of time, money and animal life."],
        },
      },
    ],
  },
  {
    id: "t2-opinion-21",
    task: 2,
    type: "opinion",
    topic: "cities",
    title: "Will online shopping kill high street shops?",
    prompt: "Some people believe that online shopping will soon cause most traditional shops in town centres to close.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "This is a PREDICTION ('will soon cause most… to close'). Judge how likely it is, and for which kinds of shops.",
        "Separate shops that sell standard products (books, electronics) from places that offer experience, service or immediacy (cafés, hairdressers, pharmacies).",
        "Avoid simply listing advantages of online shopping; your argument must be about the future of town-centre shops.",
      ],
      thesis: "Online shopping will close many shops selling standard goods, but town centres will survive by turning towards services and experiences, so 'most shops' is an overstatement.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase the prediction; partly agree.", develop: [] },
        { role: "Body 1", idea: "Which shops are at risk and why (price, choice, convenience).", develop: ["Example: electronics and book stores closing.", "Result: fewer chain stores on main streets."] },
        { role: "Body 2", idea: "Why town centres will adapt rather than die.", develop: ["Services that cannot be delivered (haircuts, food, health), immediacy, touch and try.", "Result: the high street changes its role."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["town centres", "standardised products", "compete on price", "physical stores", "footfall", "an experience rather than a transaction", "reinvent themselves"],
    },
    samples: [
      {
        approach: "Partly agree: shops will change, not disappear",
        text: `As more people order everything from clothes to groceries on their phones, some predict that most traditional shops in town centres will soon have to close. I agree that online shopping will force many shops out of business, but I believe town centres will survive by changing what they offer, so the prediction that most shops will disappear is exaggerated.

There is no doubt that shops selling standardised products are in serious danger. When customers know exactly which book, phone or pair of trainers they want, an online retailer can usually offer a lower price, a wider choice and delivery to the door, because it does not have to pay high rents for a building on the main street. Many chain stores selling electronics, books and fashion have already closed branches for exactly this reason, and as more people grow comfortable with online payment, this trend is likely to continue. For these types of shops, a physical store increasingly costs more than it earns.

However, a town centre is not simply a collection of places to buy goods. A growing share of the businesses on successful main streets provide something that cannot be delivered: haircuts, meals, coffee with friends, medical advice from a pharmacist or a fitness class. Even many retailers can compete when they offer what the internet cannot, such as expert advice, the chance to try clothes on or the immediacy of taking a product home the same day. In many cities, empty shops are already being turned into cafés, clinics and small workshops, so the high street is becoming a place people visit for experiences and services rather than for routine purchases.

In conclusion, although online shopping will continue to close shops that compete only on price, I do not believe it will empty town centres, because they are reinventing themselves around services and experiences that cannot be bought online.`,
        notes: {
          ta: "Responds directly to a prediction, which many candidates misread, with a precise position: many shops will close, but 'most' is exaggerated. Each body paragraph develops one idea: which shops are vulnerable and why; how town centres adapt. The conclusion repeats the same position.",
          cc: "Body 1 moves from cause to evidence to projection; Body 2 opens with a reframing sentence ('a town centre is not simply…') that signals the turn. Cohesion is achieved through summary phrases ('for exactly this reason', 'For these types of shops').",
          lr: "Precise commercial vocabulary: 'standardised products', 'online retailer', 'closed branches', 'immediacy', 'routine purchases', 'reinventing themselves'. Topic language is varied and natural.",
          gra: "Accurate range: present progressive passive ('are already being turned into'), comparative clauses ('costs more than it earns'), relative clauses, and concession in the conclusion. No errors.",
        },
        study: {
          grammar: [
            ["Present progressive passive for an ongoing change", "empty shops are already being turned into cafés, clinics and small workshops", "Shows a change that is happening now, with the focus on the shops, not who changes them."],
            ["'not simply … ' to reframe a topic", "a town centre is not simply a collection of places to buy goods", "Opens a counter-argument by redefining the key idea in the question."],
            ["'When …, …' for a typical situation", "When customers know exactly which book, phone or pair of trainers they want, an online retailer can usually offer a lower price", "Describes a general pattern before you draw a conclusion."],
          ],
          vocab: [
            ["exaggerated", "made to seem bigger or more serious than it really is"],
            ["standardised", "made the same everywhere"],
            ["retailer", "a business that sells goods to the public"],
            ["immediacy", "being available now, without waiting"],
            ["reinventing", "changing something so completely that it seems new"],
          ],
          phrases: ["force many shops out of business", "delivery to the door", "closed branches", "costs more than it earns", "routine purchases", "compete only on price"],
          idioms: [["out of business", "closed because it cannot make money"]],
          sentences: ["However, a town centre is not simply a collection of places to buy goods.", "For these types of shops, a physical store increasingly costs more than it earns."],
        },
      },
      {
        approach: "Agree: most shops will go",
        text: `Online retailers now sell almost everything that a traditional shop can, often more cheaply and with delivery within a day. I agree that this will lead to the closure of most shops in town centres in the coming years, because physical stores cannot match online prices and convenience, and the habits of younger shoppers make the shift difficult to reverse.

The most fundamental problem for traditional shops is cost. A shop on a main street must pay rent, business taxes, heating and enough staff to serve customers throughout the day, and these costs are added to the price of every item it sells. An online company, by contrast, can store goods in a huge warehouse outside the city and serve customers across the whole country with relatively few employees. As a result, the same product is frequently cheaper online, and price-comparison websites make the difference obvious within seconds. Shops can survive a temporary disadvantage, but they cannot survive one that is built into the way they operate.

Changes in consumer behaviour will make this process faster. Young adults have grown up buying games, music, clothes and even food through apps, and for many of them a trip to the shops is no longer the normal way to buy things. Once people are used to reading reviews, comparing prices and receiving parcels at home, they rarely return to old habits. Meanwhile, every closure makes a town centre less attractive: when a few large stores leave, the smaller shops lose the passing customers that those stores used to attract, and more of them close in turn. Some cafés and services will remain, but they will not fill the hundreds of empty shop units that many town centres already contain.

In conclusion, I believe online shopping will lead to the closure of most traditional town-centre shops, because it is cheaper and more convenient and because shopping habits are changing in a way that is unlikely to reverse.`,
        notes: {
          ta: "A clear, fully agreeing position on the prediction, maintained throughout. Two strong reasons (structural cost disadvantage; changing habits and a 'downward spiral'), each logically extended. The writer anticipates the obvious objection (cafés and services) and answers it briefly.",
          cc: "Cause-and-effect chains are very clear ('these costs are added to…', 'As a result…', 'Meanwhile, every closure…'). The final sentence of Body 1 is a strong summarising point. Paragraphing and topic sentences are ideal.",
          lr: "Precise and natural: 'cannot match online prices', 'warehouse', 'price-comparison websites', 'built into the way they operate', 'passing customers', 'empty shop units'.",
          gra: "Accurate, varied structures: contrasting clauses ('can survive… but they cannot survive one that…'), 'Once people are used to…', 'used to attract', 'in turn'. Fully controlled.",
        },
        study: {
          grammar: [
            ["Contrast through repetition", "Shops can survive a temporary disadvantage, but they cannot survive one that is built into the way they operate", "Repeating the verb ('survive') with a contrast makes a sharp, memorable point."],
            ["'Once' + present for a lasting change", "Once people are used to reading reviews, comparing prices and receiving parcels at home, they rarely return to old habits", "'Once' = after this happens. Great for explaining why a trend is permanent."],
            ["'used to' for past habits", "the smaller shops lose the passing customers that those stores used to attract", "Describes something that happened regularly in the past but no longer does."],
          ],
          vocab: [
            ["fundamental", "most basic and important"],
            ["warehouse", "a large building for storing goods"],
            ["reverse", "change something back to how it was"],
            ["consumer", "a person who buys goods or services"],
            ["units", "single shops or spaces in a larger building or street"],
          ],
          phrases: ["cannot match online prices", "built into the way they operate", "passing customers", "close in turn", "empty shop units", "difficult to reverse"],
          sentences: ["Shops can survive a temporary disadvantage, but they cannot survive one that is built into the way they operate.", "Meanwhile, every closure makes a town centre less attractive"],
        },
      },
    ],
  },
  {
    id: "t2-opinion-22",
    task: 2,
    type: "opinion",
    topic: "health",
    title: "Cooking as a school subject",
    prompt: "Some people believe that cooking should be a compulsory subject in all secondary schools.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key words: 'compulsory', 'all secondary schools'. Why should cooking be required, and what would it replace?",
        "Strong reasons are specific: health (diet-related illness), money (cheap home cooking), independence. Avoid vague 'it is a useful skill'.",
        "Address the cost: kitchens, teachers, timetable time.",
      ],
      thesis: "Cooking should be compulsory, at least in the early years of secondary school, because it protects young people's health and finances in a way few other lessons do.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree.", develop: [] },
        { role: "Body 1", idea: "Health: knowing how to cook is the best defence against processed food.", develop: ["Example: a teenager who can make a simple stir-fry vs instant noodles.", "Result: habits for life."] },
        { role: "Body 2", idea: "Practical objection (time, cost) and answer.", develop: ["One lesson a week for two years; simple equipment.", "Result: small cost, large benefit; also links to maths and science."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["processed food", "a balanced diet", "a life skill", "on a tight budget", "the timetable", "lifelong habits"],
    },
    samples: [
      {
        approach: "Agree: health and independence",
        text: `In many countries, young people leave school able to solve equations but unable to prepare a simple meal. For this reason, some people argue that cooking should be a compulsory subject in every secondary school, and I strongly agree, because it is one of the few lessons that directly protects students' health and helps them live independently.

The most important benefit of cooking lessons is their effect on diet. Teenagers who cannot cook depend on whatever is quick and ready to eat, which usually means instant noodles, takeaways and processed snacks that are high in salt, sugar and fat. A student who has learned to make a few simple dishes, such as a vegetable stir-fry or an omelette, has a realistic alternative that takes fifteen minutes and costs less than a takeaway. Because eating habits formed in adolescence often last for decades, these lessons could help to prevent diet-related illnesses such as obesity and diabetes, which place an enormous burden on families and health services.

Cooking also prepares young people for independent life. Within a few years of leaving school, most will be living away from home as students or workers, often on a tight budget. Knowing how to plan meals, buy ingredients that can be used in several dishes and store leftovers safely can save a significant amount of money every month. Some critics argue that there is no room in a crowded timetable for a practical subject, but cooking need not take much time: one lesson a week for the first two or three years would be enough to teach the basics. It can also reinforce other subjects, since measuring ingredients involves mathematics and understanding why bread rises involves science.

In conclusion, I believe cooking should be compulsory in secondary schools, because a small amount of teaching time can give every young person a lifelong defence against poor diet and the practical skills they will need to live on their own.`,
        notes: {
          ta: "A strong, consistent agreeing position with two distinct, well-developed reasons (health; independence and money). The main objection (timetable) is addressed with a concrete proposal and an extra benefit. Every sentence serves the argument.",
          cc: "Each paragraph has a clear focus announced in its first sentence. Ideas are linked by cause and consequence ('Because eating habits…', 'Within a few years…'). The objection is integrated smoothly rather than as a separate list.",
          lr: "Precise and natural: 'processed snacks', 'a realistic alternative', 'adolescence', 'place an enormous burden on', 'on a tight budget', 'store leftovers safely', 'reinforce other subjects', 'a lifelong defence'.",
          gra: "Wide range used accurately: relative clauses ('which usually means…', 'which place an enormous burden…'), 'need not take', gerund subjects ('Knowing how to plan meals… can save'), cause clauses. No errors.",
        },
        study: {
          grammar: [
            ["Gerund phrase as subject", "Knowing how to plan meals, buy ingredients that can be used in several dishes and store leftovers safely can save a significant amount of money every month", "A long '-ing' subject packs a whole skill into one idea."],
            ["Modal 'need not' (formal)", "cooking need not take much time", "'need not' = it is not necessary. More formal than 'doesn't need to'."],
            ["Contrast of 'able to … but unable to …'", "young people leave school able to solve equations but unable to prepare a simple meal", "A striking opening that shows the problem in one balanced sentence."],
          ],
          vocab: [
            ["processed", "changed by industrial methods, often with added salt, sugar or fat"],
            ["adolescence", "the period when a child is becoming an adult"],
            ["leftovers", "food not eaten at a meal and kept for later"],
            ["reinforce", "make stronger or support"],
            ["burden", "a heavy load or responsibility"],
          ],
          phrases: ["a realistic alternative", "diet-related illnesses", "place an enormous burden on", "on a tight budget", "a crowded timetable", "a lifelong defence against"],
          sentences: ["In many countries, young people leave school able to solve equations but unable to prepare a simple meal.", "Because eating habits formed in adolescence often last for decades, these lessons could help to prevent diet-related illnesses"],
        },
      },
      {
        approach: "Disagree: better taught elsewhere",
        text: `Poor diets among young people have led some to propose that cooking should be a compulsory subject in all secondary schools. Although I accept that cooking is a valuable skill, I disagree that it should be compulsory, because schools often lack the resources to teach it well and because the main obstacles to healthy eating lie outside the classroom.

The first difficulty is practical. Teaching cooking properly requires fully equipped kitchens, regular supplies of fresh ingredients and specially trained teachers, all of which are expensive. Many schools, particularly in poorer areas, already struggle to afford enough books and science equipment. If cooking were made compulsory without additional funding, the likely result would be lessons in which thirty students share a few hotplates, watch a teacher demonstrate and rarely cook anything themselves. Such lessons would take time away from other subjects while teaching very little, and they could even make cooking seem like a boring school task.

The second difficulty is that ignorance is not usually the main reason young people eat badly. Most teenagers know that fruit and vegetables are healthier than crisps and fizzy drinks; the problem is that unhealthy food is cheaper, more heavily advertised and more easily available. A student who learns to make soup at school may still choose fast food on the way home if a burger costs less than a bag of vegetables. Measures that change this environment, such as healthy school lunches, limits on junk-food advertising and taxes on sugary drinks, would therefore do more for young people's health. Families and community centres, meanwhile, can teach cooking in the setting where it is actually used: a home kitchen.

In conclusion, while learning to cook is certainly useful, I believe it should be offered as an option rather than made compulsory, as schools rarely have the resources to teach it effectively and healthier eating depends more on changing the food environment.`,
        notes: {
          ta: "A clear disagreeing position, consistent throughout, with two distinct and logical reasons: practical resources, and the fact that knowledge is not the main barrier to healthy eating. The writer proposes better alternatives, which strengthens the argument.",
          cc: "'The first difficulty…' / 'The second difficulty…' create a clear structure. Each paragraph moves from claim to explanation to a realistic picture or example to a conclusion. Linking is varied and accurate ('therefore', 'meanwhile', 'Such lessons').",
          lr: "Precise vocabulary: 'fully equipped kitchens', 'hotplates', 'demonstrate', 'ignorance', 'more heavily advertised', 'junk-food advertising', 'the food environment'.",
          gra: "Accurate complex structures: passive second conditional ('If cooking were made compulsory…'), 'all of which are expensive', relative clause with 'in which', comparatives ('cheaper, more heavily advertised and more easily available').",
        },
        study: {
          grammar: [
            ["'all of which' to refer back to a list", "fully equipped kitchens, regular supplies of fresh ingredients and specially trained teachers, all of which are expensive", "Comments on every item in a list in one short clause."],
            ["Passive second conditional", "If cooking were made compulsory without additional funding, the likely result would be lessons in which thirty students share a few hotplates", "Predicts the realistic outcome of the proposal."],
            ["Semicolon to move from belief to the real problem", "Most teenagers know that fruit and vegetables are healthier than crisps and fizzy drinks; the problem is that unhealthy food is cheaper", "A clear way to reject the assumption behind a proposal."],
          ],
          vocab: [
            ["obstacle", "something that blocks progress"],
            ["demonstrate", "show how to do something"],
            ["ignorance", "lack of knowledge"],
            ["fizzy", "containing gas bubbles"],
            ["environment", "the conditions around people that affect their choices"],
          ],
          phrases: ["fully equipped kitchens", "struggle to afford", "take time away from", "more heavily advertised", "junk-food advertising", "offered as an option rather than made compulsory"],
          sentences: ["The second difficulty is that ignorance is not usually the main reason young people eat badly.", "A student who learns to make soup at school may still choose fast food on the way home if a burger costs less than a bag of vegetables."],
        },
      },
    ],
  },
  {
    id: "t2-opinion-23",
    task: 2,
    type: "opinion",
    topic: "globalisation",
    title: "Should rich countries give more aid?",
    prompt: "Some people think that wealthy countries should give much more financial aid to poorer countries.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key words: 'MUCH MORE financial aid'. The issue is not only whether aid is good, but whether more money is the answer.",
        "A thoughtful answer considers HOW aid is used: health and education aid often works; aid that is stolen or creates dependence does not.",
        "Decide a clear line: more aid, but targeted; or better aid, not more; or trade and fair rules matter more.",
      ],
      thesis: "Wealthy countries should give more, but only to programmes with proven results, because the quality of aid matters as much as the quantity.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree with a condition.", develop: [] },
        { role: "Body 1", idea: "Why more aid is justified: proven, low-cost programmes save lives.", develop: ["Example: vaccines, bed nets, girls' education.", "Result: small sums, large effects; moral responsibility."] },
        { role: "Body 2", idea: "Why amount alone is not enough: corruption and dependence.", develop: ["Answer: fund results, local organisations, transparency.", "Result: more aid in the right form."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["financial aid", "developing countries", "proven results", "corruption", "dependence", "transparency", "a moral obligation"],
    },
    samples: [
      {
        approach: "Agree, if aid is targeted",
        text: `The gap between the richest and poorest countries remains enormous, and some people believe that wealthy nations should greatly increase the financial aid they provide. I agree with this view, but only if the additional money is directed towards programmes that have been shown to work, since the effectiveness of aid depends on how it is spent as much as on how much is given.

The strongest argument for more aid is that some forms of it save lives at a remarkably low cost. Vaccination campaigns, mosquito nets that prevent malaria and programmes that keep girls in school have been studied carefully, and they consistently produce large benefits for small sums of money. A child protected from a deadly disease can grow up, attend school and eventually support a family, so the effects of such spending continue for decades. For countries that spend a tiny fraction of their national income on aid, increasing this contribution would cost each citizen very little while transforming millions of lives elsewhere.

However, simply sending more money is not enough. In the past, some aid has been wasted on large projects that local people did not need, or lost through corruption before it reached its intended recipients. Aid can also create dependence if it replaces, rather than supports, a country's own efforts to build schools, hospitals and businesses. These problems are not reasons to give less; they are reasons to give more intelligently. Donor countries can fund programmes with measurable results, work through trusted local organisations that understand community needs, and publish exactly where every payment goes, so that both taxpayers and the citizens of receiving countries can hold everyone accountable.

In conclusion, I believe wealthy countries should give considerably more aid to poorer nations, provided that it is targeted at proven programmes and managed transparently, because well-used aid is one of the most effective ways to reduce human suffering.`,
        notes: {
          ta: "Responds to 'much more' with a precise, conditional agreement that is maintained throughout. Body 1 gives concrete, accurate examples of effective aid; Body 2 answers the strongest objections and explains how to make more aid work. The argument is fully relevant and well-reasoned.",
          cc: "Logical flow from the case for more aid to the conditions for using it well. The pivotal sentence 'These problems are not reasons to give less; they are reasons to give more intelligently' links the objection to the solution elegantly.",
          lr: "Accurate, sophisticated vocabulary: 'directed towards', 'consistently produce large benefits', 'a tiny fraction of their national income', 'intended recipients', 'donor countries', 'measurable results', 'hold everyone accountable'.",
          gra: "Varied, error-free grammar: passive perfect ('have been shown to work'), parallel structures ('as much as on how much'), 'rather than', purpose clause ('so that both… can…'), and conditional linking 'provided that'.",
        },
        study: {
          grammar: [
            ["Parallel 'not reasons to … ; they are reasons to …'", "These problems are not reasons to give less; they are reasons to give more intelligently", "Turns the opponent's evidence into support for your view."],
            ["'as much as' to compare two factors", "the effectiveness of aid depends on how it is spent as much as on how much is given", "Shows that two things are equally important."],
            ["'rather than' in the middle of a clause", "if it replaces, rather than supports, a country's own efforts", "A precise way to say which of two actions you mean."],
          ],
          vocab: [
            ["effectiveness", "how well something works"],
            ["recipients", "people who receive something"],
            ["dependence", "needing someone else's help in order to survive or work"],
            ["donor", "a person or country that gives money or help"],
            ["accountable", "responsible and expected to explain your actions"],
          ],
          phrases: ["directed towards programmes that have been shown to work", "at a remarkably low cost", "a tiny fraction of their national income", "lost through corruption", "measurable results", "hold everyone accountable"],
          idioms: [["hold everyone accountable", "hold someone accountable = make someone explain and take responsibility for what they do"]],
          sentences: ["These problems are not reasons to give less; they are reasons to give more intelligently.", "A child protected from a deadly disease can grow up, attend school and eventually support a family, so the effects of such spending continue for decades."],
        },
      },
      {
        approach: "Disagree: trade and fair rules matter more",
        text: `It is often argued that the best way for wealthy countries to help poorer ones is to give them much more financial aid. While I agree that aid has an important role in emergencies and in areas such as health, I disagree that a large increase is the answer, because long-term prosperity depends far more on trade, investment and fair international rules.

My main reason is that no country has become prosperous primarily through aid. The nations that have lifted the largest numbers of people out of poverty in recent decades, such as South Korea, China and Vietnam, did so mainly by building industries, exporting goods and attracting investment. Jobs in factories, farms and service businesses gave millions of families a regular income, which in turn paid for schools, hospitals and roads through taxes. Aid can support this process, but it cannot replace it, and when large sums arrive without a strong local economy to absorb them, they may be wasted or encourage governments to rely on foreign money rather than on their own citizens.

Wealthy countries could therefore help more by changing their own policies. Many still protect their farmers with subsidies and import taxes, which make it difficult for producers in poorer countries to sell their crops abroad at a fair price. Others allow companies to move profits to tax havens, depriving developing countries of revenue that could fund public services. Opening markets, supporting fair tax rules and encouraging responsible investment would cost wealthy nations little in direct spending, yet could generate far more income for poorer countries than aid ever could. Aid should continue to be given for disasters and life-saving programmes, but it should not be seen as the main solution.

In conclusion, I do not believe a large increase in financial aid is the best way to help poorer nations; reforming trade and tax rules would do more to create lasting prosperity.`,
        notes: {
          ta: "A clearly disagreeing position with a sensible limit (aid for emergencies and health), consistent throughout. Body 1 uses well-known, accurate examples to show how prosperity is created; Body 2 offers specific alternative policies. The argument answers 'much more aid' directly rather than discussing aid in general.",
          cc: "Clear logic: how countries become rich → where aid fits → what rich countries should do instead. 'in turn', 'therefore' and 'yet' show precise relationships between ideas. Each paragraph has a strong topic sentence.",
          lr: "Precise economic vocabulary: 'prosperity', 'lifted… out of poverty', 'attracting investment', 'absorb', 'subsidies', 'import taxes', 'tax havens', 'depriving… of revenue'.",
          gra: "Complex structures accurately used: 'no country has become…', 'which in turn paid for…', 'when large sums arrive without… to absorb them', participle clause ('depriving developing countries of revenue'), comparison ('than aid ever could').",
        },
        study: {
          grammar: [
            ["'which in turn' to show a chain of results", "gave millions of families a regular income, which in turn paid for schools, hospitals and roads through taxes", "Shows that one result causes the next."],
            ["Participle clause for a result", "Others allow companies to move profits to tax havens, depriving developing countries of revenue", "The '-ing' clause shows the effect of the action in the same sentence."],
            ["Comparison with 'ever'", "could generate far more income for poorer countries than aid ever could", "'than … ever could' strengthens a comparison."],
          ],
          vocab: [
            ["prosperity", "being rich and successful"],
            ["absorb", "take in and use effectively"],
            ["subsidies", "money a government pays to help an industry"],
            ["tax havens", "places where companies pay very low tax"],
            ["depriving", "taking away something that someone needs"],
          ],
          phrases: ["lifted the largest numbers of people out of poverty", "attracting investment", "rely on foreign money", "at a fair price", "move profits to tax havens", "lasting prosperity"],
          sentences: ["My main reason is that no country has become prosperous primarily through aid.", "Aid can support this process, but it cannot replace it"],
        },
      },
    ],
  },
  {
    id: "t2-opinion-24",
    task: 2,
    type: "opinion",
    topic: "education",
    title: "Are exams a fair test of ability?",
    prompt: "Some people believe that examinations are not a good way to assess students' abilities and should be replaced by other forms of assessment.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Two parts: exams are not a GOOD way to assess ability; they should be REPLACED. You can agree with the first in part and reject the second.",
        "Name the alternatives (coursework, projects, continuous assessment, portfolios) and their weaknesses (cheating, AI, teacher bias).",
        "A strong answer explains what exams measure well (fairness, independent work) and what they miss (teamwork, long projects).",
      ],
      thesis: "Exams measure only part of a student's ability, but they should be combined with coursework rather than replaced, because they remain the fairest check on independent work.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; partly agree.", develop: [] },
        { role: "Body 1", idea: "What exams miss: skills like research, teamwork, long projects; pressure and memorisation.", develop: ["Example: a strong researcher who panics in a three-hour test."] },
        { role: "Body 2", idea: "Why not replace them: fairness and reliability.", develop: ["Coursework can be done by parents, tutors or AI; exams check independent work under equal conditions.", "Result: a mixed system."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["assess", "under pressure", "rote learning", "coursework", "continuous assessment", "a level playing field", "independent work"],
    },
    samples: [
      {
        approach: "Partly agree: combine, do not replace",
        text: `In most education systems, a few hours in an examination hall can decide a student's future, and some people argue that exams should be replaced by other forms of assessment. I agree that exams capture only part of what students can do, but I believe they should be combined with other methods rather than abolished, because they remain the fairest way to check what students can do on their own.

There is no doubt that traditional exams have serious limitations. They reward students who can recall information quickly and write fast under pressure, but many valuable abilities cannot be shown in three hours at a desk. A student may be excellent at researching a topic over several weeks, designing an experiment or working in a team, yet none of these skills appears on a typical exam paper. Exams also encourage rote learning: students memorise model answers, reproduce them on the day and forget much of the material soon afterwards. For anxious students, the pressure of a single high-stakes test can mean that their result reflects their nerves rather than their knowledge.

Nevertheless, replacing exams entirely would create problems of its own. Coursework and projects are completed over long periods outside the classroom, so it is difficult to know how much of the work is the student's own. Wealthy families can pay tutors to guide or even rewrite assignments, and artificial intelligence now makes it easy to produce a polished essay in seconds. An exam, by contrast, takes place under the same conditions for everyone, with the same time limit and no outside help, which makes it the most reliable way to compare students fairly. The sensible solution is a mixed system, in which projects and coursework assess research and creativity while exams confirm that students have genuinely mastered the core knowledge themselves.

In conclusion, although exams are an incomplete measure of ability, I believe they should be kept alongside other forms of assessment, since they provide a level playing field that alternatives alone cannot guarantee.`,
        notes: {
          ta: "Responds to both parts of the question with a clear, consistent position: exams are incomplete (agree in part) but should not be replaced (disagree). Each body paragraph develops one idea with specific detail, and the conclusion proposes a well-justified mixed system.",
          cc: "Clear organisation: limitations of exams → why replacement fails → solution. Each paragraph's last sentence completes its argument. Cohesion through contrast markers ('Nevertheless', 'by contrast') and reference ('these skills', 'problems of its own').",
          lr: "Accurate, topic-specific vocabulary: 'recall information', 'rote learning', 'model answers', 'high-stakes test', 'polished essay', 'core knowledge', 'a level playing field'.",
          gra: "Range and accuracy: 'none of these skills appears', relative clause with 'in which', 'which makes it the most reliable way to…', and contrast within sentences. No errors.",
        },
        study: {
          grammar: [
            ["'none of' + plural noun + singular verb", "none of these skills appears on a typical exam paper", "In formal writing, 'none of' often takes a singular verb."],
            ["Relative clause with 'in which' to describe a system", "a mixed system, in which projects and coursework assess research and creativity while exams confirm that…", "Ideal for explaining how your proposed solution works."],
            ["'reflects … rather than …'", "their result reflects their nerves rather than their knowledge", "A sharp way to say what a measurement really shows."],
          ],
          vocab: [
            ["capture", "show or record accurately"],
            ["abolished", "officially ended"],
            ["rote learning", "learning by repetition without understanding"],
            ["high-stakes", "with very important results depending on it"],
            ["polished", "well finished and of high quality"],
          ],
          phrases: ["write fast under pressure", "rote learning", "reproduce them on the day", "problems of its own", "the same conditions for everyone", "a level playing field"],
          idioms: [["a level playing field", "a situation that is fair, where everyone has the same chance"]],
          sentences: ["Nevertheless, replacing exams entirely would create problems of its own.", "An exam, by contrast, takes place under the same conditions for everyone, with the same time limit and no outside help"],
        },
      },
      {
        approach: "Agree: assess real skills over time",
        text: `For generations, students' futures have depended largely on their performance in final examinations. I agree with those who believe that exams are a poor measure of ability and should be replaced, because they test a narrow set of skills under artificial conditions and push teaching towards memorisation rather than understanding.

The central weakness of exams is that they measure performance on one day rather than ability over time. A student who is ill, anxious or simply having a bad morning may perform far below their usual level, while another may do well because they have practised similar questions many times. In either case, the result says little about what the student can actually do. In real life, very few jobs require people to answer questions from memory in silence within a strict time limit; far more require them to investigate problems, use resources, consult colleagues and improve their work in response to feedback. An assessment system that ignores these abilities is preparing students for a situation they will rarely face again.

Exams also shape what happens in classrooms long before the test itself. When a single exam decides a student's future, teachers feel pressure to spend months practising exam techniques and predicting likely questions, which leaves little time for discussion, experimentation or creative projects. Continuous assessment would change this. If students were assessed through a portfolio of work produced throughout the year, including presentations, research projects and supervised tasks in class, teachers could focus on developing understanding, and students would be rewarded for steady effort. Concerns about cheating can be managed by having some of this work completed in class and asking students to explain their projects orally, which quickly reveals whether they understand what they have submitted.

In conclusion, I believe exams should be replaced by continuous assessment, as it gives a fairer picture of students' abilities and encourages the kind of learning that matters beyond school.`,
        notes: {
          ta: "A fully agreeing position, maintained throughout, with two distinct reasons (exams measure one day and a narrow skill set; they distort teaching). The writer anticipates the cheating objection and answers it with practical safeguards. Every idea is fully extended.",
          cc: "Clear progression in each paragraph: weakness → explanation → comparison with real life → consequence; effect on teaching → alternative → how to make it work. Linking is precise ('In either case', 'long before the test itself', 'Continuous assessment would change this').",
          lr: "Natural, precise vocabulary: 'artificial conditions', 'perform far below their usual level', 'consult colleagues', 'in response to feedback', 'a portfolio of work', 'steady effort', 'explain their projects orally'.",
          gra: "Range and accuracy: second conditional ('If students were assessed…, teachers could focus…'), gerund after preposition ('by having some of this work completed'), relative clauses, and comparatives. Error-free.",
        },
        study: {
          grammar: [
            ["Causative 'have something done'", "by having some of this work completed in class", "'have + object + past participle' = arrange for something to be done."],
            ["Second conditional for a proposed system", "If students were assessed through a portfolio of work produced throughout the year…, teachers could focus on developing understanding", "Describes the benefits of your alternative."],
            ["Contrast 'very few … ; far more …'", "very few jobs require people to answer questions from memory in silence within a strict time limit; far more require them to investigate problems", "Uses a semicolon to compare exam skills with real-life skills."],
          ],
          vocab: [
            ["artificial", "not natural or real"],
            ["consult", "ask someone for advice or information"],
            ["portfolio", "a collection of a student's work"],
            ["continuous assessment", "judging students' work regularly during a course"],
            ["orally", "by speaking, not writing"],
          ],
          phrases: ["under artificial conditions", "perform far below their usual level", "in response to feedback", "a portfolio of work", "steady effort", "a fairer picture of"],
          sentences: ["The central weakness of exams is that they measure performance on one day rather than ability over time.", "An assessment system that ignores these abilities is preparing students for a situation they will rarely face again."],
        },
      },
    ],
  },
];
