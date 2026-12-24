/** C2 Unit 11, "Fair shares". Original material, written to the CEFR. All people, models and data are invented. */
import type { CourseUnit } from "../types";

export const C2_11: CourseUnit = {
  level: "C2",
  no: 11,
  code: "C2-11",
  title: "Fair shares",
  theme: "Environment and justice",
  topic: "environment",
  ielts: "C2 Proficiency Writing: essay and letter; C2 Proficiency Speaking: long turn and collaborative task; C2 Proficiency Reading Parts 5 and 7: writer's views; C2 Proficiency Listening Parts 2 and 3",
  goals: [
    "follow the argument of an extended essay on climate justice and identify the writer's evaluations",
    "hedge and evaluate claims at expert level, matching the strength of your language to the strength of the evidence",
    "follow a lecture on the design of a carbon tax and note the lecturer's degree of certainty",
    "use stress and tone to show attitude: confident, reserved, sceptical or critical",
    "discuss questions of fairness with a partner, then speak for two minutes on a question card about who should pay (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay that evaluates two texts on paying for climate change, a letter to a magazine editor and the introduction to an extended essay",
  ],

  warmup: {
    intro: "Work in small groups. Think about the hottest day you can remember in Hà Nội or your hometown.",
    questions: [
      "Who suffered most from the heat that day, and who hardly noticed it?",
      "If a city has to spend money to protect people from extreme weather, who should pay: everyone equally, the richest, or those who caused the most pollution?",
      "Is it possible for a rule to be equal for everyone and still unfair? Think of an example.",
    ],
  },

  reading: {
    title: "Fair shares: who should pay for a changing climate?",
    lead: "An extended essay on why the fairest answer to one of the great questions of our time is unlikely to be the simplest.",
    paras: [
      "Few questions in public life combine moral seriousness and practical difficulty as thoroughly as this one: if the costs of a changing climate must be met, who should meet them? The costs are of two kinds. Mitigation, which means reducing the emissions that cause warming, requires investment in cleaner energy, transport and industry. Adaptation, which means coping with the changes that can no longer be avoided, requires sea walls, drought-resistant crops and cooler cities. Both are expensive, and both will be shared out somehow. The only real choice is whether the sharing is deliberate and defensible or accidental and arbitrary. This essay examines the principles most often proposed and argues that none of them, taken alone, is adequate.",
      "The most intuitive principle is that the polluter should pay. Those who have produced the most emissions, on this view, bear the greatest responsibility for the damage and should therefore carry the largest share of the cost. The principle has an obvious appeal, and it would seem to place a heavy burden on the countries that industrialised first. Yet it is far from straightforward to apply. Much of the historical responsibility belongs to people who are no longer alive, and who could not reasonably have known what their factories and furnaces were doing to the atmosphere. Holding their descendants accountable for harms that were unforeseeable is, at the very least, philosophically contested.",
      "A second principle sidesteps the question of blame altogether and asks instead who is able to pay. Those with the greatest resources, whatever their past behaviour, should contribute the most, in the same way that a progressive income tax asks more of higher earners. This ability-to-pay principle is arguably more practical than the first, since present wealth is easier to measure than past emissions. Its weakness is that it severs the link between cost and cause. A wealthy country that has invested heavily in clean energy would, on this account, pay as much as an equally wealthy one that has not, which seems to reward precisely the wrong behaviour.",
      "A third approach, sometimes called the beneficiary-pays principle, offers a partial answer to the problem of absent polluters. Even if today's citizens did not produce historical emissions, they plausibly benefit from them, in the form of roads, hospitals and accumulated wealth built on cheap fossil energy. Accepting the benefits of an activity, the argument runs, brings with it some obligation to address its costs. The principle is persuasive only insofar as the benefits can be traced, however, and in a world of complex trade the tracing is rarely simple. A smartphone assembled in one country from parts made in five others, and bought in a sixth, carries emissions that no single national account captures.",
      "This last point exposes a difficulty that all three principles share. Emissions are usually counted where they are produced, not where the goods are consumed. When manufacturing moves from a wealthy country to a poorer one, the wealthy country's recorded emissions fall while its consumption may continue to rise. Consumption-based accounting, which assigns emissions to the place where the products end up, tells a noticeably different story, and in some cases it reverses the apparent ranking of who is doing well. Any fair scheme will need to decide which ledger it trusts, and it is not obvious that either is complete on its own.",
      "Questions of fairness do not stop at national borders; they reappear within them. In the Mekong Delta, where rising salinity is already damaging rice harvests, the farmers who bear the heaviest costs of adaptation are among those who have contributed least to the problem. In cities, too, the burden is unevenly distributed. A sustained heatwave is an inconvenience for a household with air conditioning and a serious danger for a street vendor or a delivery rider who works outdoors from morning to night. Climate impacts, in other words, tend to fall disproportionately on those who are already vulnerable, which means that a policy that is neutral on paper may be deeply unequal in practice.",
      "The same is true of the remedies. A tax on carbon is widely regarded by economists as among the most efficient tools for reducing emissions, because it lets prices signal the true cost of pollution. But energy accounts for a larger share of a poor household's budget than of a rich one's, so a carbon levy on its own is regressive: it takes proportionately more from those who have least. This objection is serious but not fatal. If the revenue is returned to citizens as an equal payment per person, most low-income households receive more than they pay, while the incentive to reduce emissions remains intact. Design, rather than the tool itself, determines whether the outcome is fair.",
      "What, then, follows? The most defensible position, I would suggest, is not to choose a single principle but to combine them in a way that allows each to correct the others' weaknesses. Historical responsibility and present capacity together give a reasonable basis for dividing the costs of mitigation between nations. Within nations, the emphasis should fall on protecting those most exposed to harm, whether through targeted adaptation spending or through carefully designed rebates. Such a hybrid lacks the elegance of a single rule, and it will inevitably involve negotiation and compromise. That is not a flaw so much as a recognition of how complex the problem is.",
      "It would be naive to suppose that agreement on principles will settle disputes about money. Nevertheless, principles matter, because they shape what people regard as a reasonable demand and a reasonable refusal. A world that has at least agreed on why some should pay more is better placed to decide how much. Fairness, in this context, is not a luxury to be considered once the technical problems have been solved. It is very likely a precondition for solving them at all, since no arrangement that a large share of humanity regards as unjust is likely to survive for long.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          { q: "What is the writer's main purpose in the essay?", options: ["to show that the polluter-pays principle is the fairest", "to argue that no single principle for sharing the costs is sufficient on its own", "to explain how carbon taxes are calculated", "to defend the record of wealthy countries"], answer: 1 },
          { q: "What does the writer suggest about the ability-to-pay principle?", options: ["It cannot be applied in practice.", "It is the same as the polluter-pays principle.", "It may treat countries that have already acted well unfairly.", "It ignores the needs of future generations."], answer: 2 },
          { q: "Why does the writer mention a smartphone in paragraph D?", options: ["to show why the benefits of emissions are hard to trace", "to criticise countries that import electronic goods", "to suggest that consumers ignore climate change", "to compare the emissions of different products"], answer: 0 },
          { q: "What is the writer's view of carbon taxes?", options: ["They are unavoidably unfair to poorer households.", "Whether they are fair depends mainly on how they are designed.", "They are less efficient than most other tools.", "They should be introduced only in wealthy countries."], answer: 1 },
        ],
      },
      {
        kind: "match",
        title: "C2 Proficiency Reading Part 7: Multiple matching",
        instruction: "For questions 1–9, choose from the paragraphs (A–I). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H", "Paragraph I"],
        items: [
          {
            q: "In which paragraph does the writer identify two kinds of cost?",
            answer: 0,
          },
          {
            q: "describe the principle that those who caused the most damage should pay the most?",
            answer: 1,
          },
          {
            q: "compare one principle with a tax that takes more from those who earn more?",
            answer: 2,
          },
          {
            q: "argue that people today may benefit from emissions they did not produce?",
            answer: 3,
          },
          {
            q: "point out a problem with where emissions are counted?",
            answer: 4,
          },
          {
            q: "give an example of people who suffer most but contributed least?",
            answer: 5,
          },
          {
            q: "explain why an efficient tool may be unfair to poorer households?",
            answer: 6,
          },
          {
            q: "recommend combining several principles?",
            answer: 7,
          },
          {
            q: "argue that principles matter even if they do not settle disputes?",
            answer: 8,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraphs F to H. Choose ONE WORD ONLY from the text for each answer.",
        items: [
          "In the Mekong Delta, rising [[salinity]] is already damaging rice harvests.",
          "Climate impacts tend to fall disproportionately on people who are already [[vulnerable]].",
          "Because energy takes up a larger share of poor households' budgets, a carbon levy on its own is [[regressive]].",
          "The writer recommends a [[hybrid]] that combines several principles, even though it lacks the elegance of a single rule.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["mitigation", "noun (uncountable)", "action to reduce the size or seriousness of a problem; in climate policy, cutting emissions", "Planting mangroves is a form of mitigation as well as protection for the coast."],
      ["adaptation", "noun", "changes made to cope with new conditions", "Raising the floor of the village school was a sensible adaptation to more frequent flooding."],
      ["burden", "noun", "a heavy duty, cost or responsibility", "The cost of the new road should not become a burden on local farmers."],
      ["historical responsibility", "noun phrase", "responsibility for what happened in the past", "The museum accepts a degree of historical responsibility for how the objects were collected."],
      ["contested", "adj", "strongly argued about; not agreed by everyone", "The meaning of the word \"natural\" on food labels is highly contested."],
      ["sever", "verb (formal)", "cut or completely end a link or relationship", "Moving the factory severed the town's last link with the textile industry."],
      ["plausibly", "adv", "in a way that seems reasonable and likely to be true", "The rise in sales can plausibly be explained by the new opening hours."],
      ["ledger", "noun", "a book or record of accounts; figuratively, a way of counting", "On the ledger of public health, the new park has already paid for itself."],
      ["salinity", "noun (uncountable)", "the amount of salt in water or soil", "Farmers in Bến Tre test the salinity of the river before they water their crops."],
      ["disproportionately", "adv", "to a greater degree than is fair or expected", "Rising rents affect young families disproportionately."],
      ["vulnerable", "adj", "easily harmed, physically or financially", "Older people living alone are especially vulnerable during a heatwave."],
      ["levy", "noun / verb", "an official charge or tax; to charge one", "The city introduced a small levy on plastic bags at supermarkets."],
      ["regressive", "adj", "(of a tax) taking a larger share of income from people who earn less", "A flat fee for rubbish collection is regressive, because it costs poorer families a larger share of their income."],
      ["dividend", "noun", "a share of money paid out to people; here, a payment returned to citizens", "Every resident received the same dividend from the scheme at the end of the year."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Rising sea levels have increased the [[salinity]] of the soil in many coastal provinces.",
          "Small island communities are among the most [[vulnerable]] to storms.",
          "Critics say the fuel tax is [[regressive]] because it hits low-income families hardest.",
          "Hot weather affects outdoor workers [[disproportionately]].",
          "The government plans to [[levy]] a charge on single-use plastics.",
          "Whether the policy is fair remains hotly [[contested]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Evaluation and hedging at expert level",
    notice:
      "The writer rarely says simply that something is right or wrong. Find these phrases and decide how strong each evaluation is: \"it would seem to place a heavy burden\" (B); \"at the very least, philosophically contested\" (B); \"arguably more practical\" (C); \"persuasive only insofar as\" (D); \"serious but not fatal\" (G); \"It would be naive to suppose\" (I). Which ones weaken a claim, which ones limit it, and which ones criticise it?",
    rules: [
      ["Calibrated hedges: would seem to, arguably, plausibly", "it would seem to place a heavy burden on the countries that industrialised first", "Weaken a claim by exactly the right amount. would seem to is more tentative than seems to; arguably marks a position you are prepared to defend."],
      ["Limiting the scope of an evaluation", "The principle is persuasive only insofar as the benefits can be traced", "only insofar as, to the extent that, on this account: accept a claim within clear limits rather than accepting or rejecting it entirely."],
      ["Graded criticism", "This objection is serious but not fatal.", "Expert writers grade criticism precisely: superficially attractive, contested, serious but not fatal, difficult to defend, untenable."],
      ["Distancing from a view you reject", "It would be naive to suppose that agreement on principles will settle disputes about money.", "it would be naive to suppose, it is far from straightforward to: reject a position firmly without sounding aggressive."],
      ["Separating what is uncertain from what is robust", "I'd be cautious about the exact number, since it depends heavily on our assumptions, but the direction of the effect is, I think, robust", "Hedge the detail, boost the general finding. Hedging everything sounds evasive; boosting everything sounds naive."],
    ],
    signals: {
      head: ["Strength", "Typical language"],
      rows: [
        ["very tentative", "it is conceivable that, might possibly"],
        ["tentative", "would seem to, plausibly, may well"],
        ["moderate", "arguably, tends to, is likely to"],
        ["confident", "clearly, there is little doubt that, robust"],
        ["critical evaluation", "superficially attractive, contested, serious but not fatal, untenable"],
      ],
    },
    trap: [
      { wrong: "In my opinion, I think rich countries should pay more.", right: "In my view, wealthy countries should pay more. / I would argue that wealthy countries should pay more.", why: "\"Theo tôi, tôi nghĩ\" translated word for word repeats the same idea twice. Use one stance marker only." },
      { wrong: "Carbon taxes always hurt poor people.", right: "Carbon taxes tend to fall more heavily on low-income households unless the revenue is returned to them.", why: "Absolute words (always, never, all) are rarely true of policy. Strong C2 writers limit the claim and state the condition." },
      { wrong: "It may possibly perhaps be true that the policy might help somewhat.", right: "The policy may well help.", why: "Stacking hedges does not make a claim more careful; it makes it empty. Choose one hedge of the right strength." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Match the language to the evidence",
        instruction: "Choose the expression that fits the strength of the evidence best.",
        items: [
          { q: "Twenty independent studies point the same way, so it is ___ that the policy reduces emissions.", options: ["conceivable", "well established", "just possible"], answer: 1 },
          { q: "The idea sounds sensible at first but collapses under scrutiny. It is ___.", options: ["superficially attractive", "entirely convincing", "beyond dispute"], answer: 0 },
          { q: "The argument works, but only for countries with reliable data. It is persuasive only ___ reliable data exist.", options: ["unless", "insofar as", "whereas"], answer: 1 },
          { q: "The objection weakens the proposal but does not destroy it. It is ___.", options: ["untenable", "irrelevant", "serious but not fatal"], answer: 2 },
          { q: "We only have one year of data, so the trend ___ to be downward, but it is too early to be sure.", options: ["is proven", "would appear", "is undeniably"], answer: 1 },
          { q: "Most experts accept the principle, though a small minority reject it. The principle is ___.", options: ["widely accepted", "universally rejected", "entirely untested"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the expression",
        instruction: "Write ONE word in each gap.",
        items: [
          "It would be [[naive]] to suppose that one policy could solve the problem.",
          "The claim is persuasive only [[insofar]] as the figures are accurate.",
          "This is not [[to]] say that the proposal has no merit.",
          "The scheme is, at the very [[least]], open to question.",
          "Design, rather [[than]] the tool itself, determines whether the outcome is fair.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite at C2 level",
        instruction: "Each sentence is too strong, too weak or repetitive. Rewrite it with precise evaluation or hedging.",
        items: [
          { q: "In my opinion, I think the government should help farmers in the Mekong Delta.", answer: "In my view, the government should help farmers in the Mekong Delta. / There is a strong case for government support for farmers in the Mekong Delta." },
          { q: "Planting trees in cities solves the problem of heat.", answer: "Planting trees in cities can reduce street temperatures considerably, although it is unlikely to solve the problem on its own." },
          { q: "It might perhaps possibly be the case that the scheme could help a little.", answer: "The scheme may well help to some extent." },
          { q: "This argument is completely wrong and stupid.", answer: "This argument is difficult to sustain, since it ignores the people who are most exposed to harm. / This argument is untenable, because it ignores the people who are most exposed to harm." },
        ],
      },
    ],
  },

  listening: {
    title: "Lecture: who pays for a carbon price?",
    context: "You will hear part of an economics lecture at a university in Hà Nội. The lecturer describes a modelling exercise on what to do with the money raised by a carbon tax.",
    speakers: {
      Lecturer: "male, Vietnamese, economics lecturer, measured and precise",
    },
    script: [
      ["Lecturer", "Good morning, everyone. Last week we looked at the case for putting a price on carbon. Today I want to turn to a question that's arguably more important, and certainly more neglected: once you've raised the money, what do you do with it? Because, as we'll see, the answer largely determines whether a carbon price is fair, and whether the public will tolerate it at all."],
      ["Lecturer", "Let me start with the basic problem. Energy, by which I mean fuel for cooking, electricity, and petrol for motorbikes and cars, takes up a much larger share of a poor household's budget than a rich one's. In the modelling exercise our department carried out last year, using data for an imaginary mid-sized economy, households in the lowest income group spent around eleven per cent of their income on energy. For the highest group, the figure was under four per cent. So a carbon price, on its own, is regressive. Nobody seriously disputes that."],
      ["Lecturer", "But, and this is the crucial point, a carbon price never really exists on its own. It raises revenue, and that revenue can be used in very different ways. We modelled three options."],
      ["Lecturer", "The first option was to use the money to cut income tax. That appeals to some economists because it's said to improve incentives to work. The difficulty is that many low-income households in our model, like many in the real world, work informally and pay little or no income tax. So they paid the carbon price but received almost nothing back. Of the three options, this one was the least fair by some distance."],
      ["Lecturer", "The second option was what's usually called a carbon dividend: every resident receives the same cash payment, regardless of income. Now, this sounds almost too simple, but the results were striking. Because wealthier households consume far more energy in absolute terms, they pay far more carbon tax in total. So when the revenue is divided equally, roughly seventy per cent of households in our model came out ahead, including almost all of the poorest. I'd be cautious about the exact number, since it depends heavily on our assumptions, but the direction of the effect is, I think, robust."],
      ["Lecturer", "The third option split the money: half went to targeted support for low-income households, and half to public investment, things like electric buses and better insulation in social housing. In the short term, this performed slightly less well than the dividend. But the investment reduced emissions further over ten years, so it's quite possibly the better option in the long run."],
      ["Lecturer", "So which should a government choose? I'm not going to give you a definitive answer, partly because there isn't one, and partly because it depends on what you value. If your priority is visible fairness and public support, the dividend is hard to beat. People can see the money arriving, and that matters enormously. If your priority is long-term emissions, the mixed option has a strong case."],
      ["Lecturer", "What I would say, with some confidence, is that the first option is very hard to defend on grounds of fairness, at least in an economy with a large informal sector. And that's an important lesson for many countries in our region."],
      ["Lecturer", "For next week, please read the chapter on public acceptance, and come prepared to discuss one question: why do people so often oppose policies that would, on paper, leave them better off?"],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C2 Proficiency Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "Which question does the lecturer describe as more neglected?", options: ["whether to put a price on carbon at all", "how to spend the money a carbon price raises", "how to measure household energy use", "which industries should pay the most"], answer: 1 },
          { q: "Why did the income tax option perform badly?", options: ["Many low-income households pay little or no income tax.", "It reduced people's incentive to work.", "It was too expensive to run.", "It was unpopular with voters."], answer: 0 },
          { q: "How does the lecturer regard the figure of seventy per cent?", options: ["as precise and fully reliable", "as an exaggeration by other researchers", "as uncertain, although the general direction is reliable", "as out of date"], answer: 2 },
          { q: "What does the lecturer say about the third option?", options: ["It was fairer than the dividend in the short term.", "It may be the better choice over a longer period.", "It is the option most people would vote for.", "It should be combined with the income tax option."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "The lowest income group spent about [[eleven|11]] per cent of its income on energy.",
          "In the first option, the revenue is used to cut [[income]] tax.",
          "Under the carbon dividend, every resident gets the same [[cash]] payment.",
          "With the dividend, about [[seventy|70]] per cent of households would be better off.",
          "The third option divides the money between targeted support and public [[investment]].",
          "For next week, students should read the chapter on public [[acceptance]].",
        ],
      },
    ],
  },

  pron: {
    title: "Tone and attitude",
    explain: [
      "The same words can sound convinced, doubtful or critical. Attitude is carried mainly by the main stress in the phrase and the tone on it: a fall (↘) sounds certain and complete; a fall-rise (↘↗) sounds reserved, as if a \"but\" is coming.",
      "Hedges and evaluative words are often where the attitude sits. In \"That's an INteresting proposal\" with a fall-rise on INteresting, the speaker is politely sceptical. With a high, firm fall, the speaker is genuinely impressed.",
      "In academic discussion, a measured tone persuades: stress the key evaluative word, keep the pitch steady elsewhere, and avoid exaggerated rises, which can sound uncertain or even rude.",
    ],
    drill: [
      "It's ↘↗ INteresting, but I'm not convinced.",
      "The direction of the effect is, I think, ↘ ROBust.",
      "I'd be ↘↗ CAUtious about the exact number.",
      "That objection is ↘ SERious, but not ↘ FAtal.",
      "In ↘↗ THEory, it sounds fair.",
      "The first option is very ↘ HARD to defend.",
      "Well, it ↘↗ COULD work.",
    ],
    practice: [
      {
        kind: "choice",
        title: "What attitude does the speaker show?",
        instruction: "Say each sentence with the tone shown. Choose the attitude it expresses.",
        items: [
          { q: "It's an ↘↗ INteresting proposal.", options: ["genuinely impressed", "politely doubtful", "angry"], answer: 1 },
          { q: "The results are ↘ ROBust.", options: ["confident", "doubtful", "surprised"], answer: 0 },
          { q: "In ↘↗ THEory, it works.", options: ["The speaker fully supports the idea.", "The speaker suggests it may not work in practice.", "The speaker is asking a question."], answer: 1 },
          { q: "Well, it ↘↗ COULD work.", options: ["certain that it will work", "annoyed that it was suggested", "doubtful but not dismissive"], answer: 2 },
          { q: "That's ↘↗ ONE way of looking at it.", options: ["The speaker agrees completely.", "The speaker is delighted.", "The speaker disagrees politely."], answer: 2 },
          { q: "The first option is very ↘ HARD to defend.", options: ["The speaker is firmly critical.", "The speaker is unsure.", "The speaker is joking."], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C2 Proficiency",
    part1: [
      "Has the weather in your hometown changed since you were a child?",
      "How do you keep cool in the summer?",
      "Do you think individuals can do much to protect the environment?",
      "Do you pay attention to news about the climate? Why or why not?",
    ],
    pictures: [
      "A delivery rider is resting in the shade of a tree on a very hot afternoon, drinking water.",
      "Workers are building a sea wall to protect a coastal town from rising water.",
      "A wealthy family is relaxing in an air-conditioned shopping centre while it is extremely hot outside.",
      "A farmer is standing in a dry, cracked rice field, looking at the sky.",
      "Engineers are installing solar panels on the roofs of houses in a low-income neighbourhood.",
    ],
    collab: {
      first: "Who is most affected by a changing climate in these situations?",
      task: "Now look at all the pictures. Imagine that an environmental organisation is preparing an exhibition called “Who pays?”, about the fairness of climate change, and these pictures show some of the issues it will raise.",
      question: "Talk together about the questions of fairness raised by each situation.",
      decide: "decide which issue visitors should see first.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Who should pay the cost of dealing with climate change?",
      ideas: ["rich and poor countries", "businesses", "individuals"],
      partner: "Is it fair to ask individuals to change their lifestyles?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "I think it's fair to say that the cost should fall mainly on those who have contributed most to the problem and who are best able to pay, though I wouldn't want to suggest that this settles every difficult question.\n\nBetween countries, there's a reasonable case for wealthy nations bearing a larger share. They've been emitting for much longer, and their prosperity was built partly on that. Meanwhile, many poorer countries are bearing the brunt of floods and droughts they did very little to cause. That said, some fast-growing economies now produce a great deal, so the division can't simply be based on history.\n\nBusinesses are an interesting middle case. Large companies, particularly in energy, have made enormous profits from activities whose environmental costs were paid by others. It would seem sensible to make them pay for the damage, through a carbon price, for example, which also gives them a reason to change.\n\nIndividuals are where fairness becomes most contested. Measures like fuel taxes can be regressive, hitting low-income households disproportionately, because a larger share of their income goes on energy and transport. If individuals are asked to contribute, the money ought to be returned in ways that protect the most vulnerable, through cheaper public transport or direct payments.\n\nNone of this would be simple to agree, of course, but the principle seems clear enough: those with the greatest responsibility and the greatest means should carry the heaviest load, and no one should be pushed into hardship by the solution to a problem they did little to create.",
    },
    part4: [
      "Is it fair to ask poorer countries to limit their emissions in the same way as richer ones?",
      "Who should pay to protect people from extreme weather: governments, employers or individuals?",
      "Do you think future generations will judge us harshly for the way we have dealt with climate change?",
    ],
    phrases: [
      "I think it's fair to say that …",
      "though I wouldn't want to suggest that this settles …",
      "There's a reasonable case for …",
      "bearing the brunt of …",
      "It would seem sensible to …",
      "None of this would be simple to agree, of course, but …",
      "How would you respond to the argument that …?",
      "I'm not entirely convinced that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on paying for climate change.",
        texts: [
          {
            title: "The polluter pays",
            text: "The countries that industrialised first have released the great majority of the greenhouse gases now in the atmosphere, and their wealth today rests largely on that history. It is the poorer nations, however, with the fewest resources to adapt, that are suffering most from rising seas, failing harvests and extreme heat. Simple justice requires that those who caused the damage and benefited from it should pay most of the cost of repairing it, both by cutting their own emissions faster and by funding adaptation elsewhere.",
          },
          {
            title: "A shared future, a shared bill",
            text: "Assigning blame for the past is a poor basis for solving a problem that is growing fastest in the present. Several developing economies are now among the largest emitters, and no agreement that exempts them can succeed. Moreover, people living in wealthy countries today are not personally responsible for the actions of their great-grandparents. A workable approach must ask every country to contribute according to its current emissions and its capacity to pay, rather than reopening historical accounts that can never be settled to everyone's satisfaction.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "History versus the present", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["historical emissions, wealth, unequal harm", "morally compelling; less practical"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["current emitters; no inherited guilt; capacity to pay", "pragmatic; 'not personally responsible' sidesteps inherited benefit"] },
          { role: "Own view", idea: "Combine: history, current emissions, capacity", develop: [] },
        ],
        model:
          "Who should bear the cost of climate change is perhaps the most contested question in international environmental policy, and the two texts approach it from fundamentally different starting points.\n\nThe first text grounds its argument in history. It observes that early industrialised nations are responsible for most accumulated emissions and owe much of their present prosperity to them, while poorer countries, least able to adapt, suffer the worst consequences. On the principle that those who caused and profited from harm should remedy it, the writer concludes that wealthy nations should both reduce emissions more rapidly and finance adaptation abroad. The moral case is compelling; the practical question of how such obligations could be enforced, however, is left unaddressed.\n\nThe second text adopts a more pragmatic stance, arguing that a focus on past responsibility distracts from present realities, not least that some developing economies are now major emitters whose participation is essential. It also contends that current citizens of rich countries cannot fairly be blamed for their ancestors' conduct, proposing instead that contributions reflect present emissions and ability to pay. This is a realistic framework, although the point about individual blame arguably misses the mark: the issue is less one of guilt than of benefits that have been inherited.\n\nIn my view, a defensible approach would draw on both texts. Historical responsibility, current emissions and capacity to pay are all relevant, and an agreement that weighed all three would be more likely to be accepted as fair. It would seem reasonable, too, to protect the poorest within every country, rich or poor, from bearing costs they can least afford.",
        trap: "Hedging is precise, not vague. \"Arguably misses the mark\" and \"less one of guilt than of benefits\" qualify a claim exactly; \"maybe it is a bit wrong\" does not.",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (letter)",
        task: 2,
        prompt:
          "A business magazine recently published an article arguing that the fairest way to reduce emissions is a single, high tax on fuel paid equally by everyone. Write a letter to the editor responding to the article. You should explain why you believe such a tax might be unfair, and propose how the cost of reducing emissions could be shared more fairly.\n\nWrite your letter.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Opening", idea: "Dear Editor; refer to the article", develop: [] },
          { role: "Concede", idea: "Price signals work", develop: [] },
          { role: "Unfairness", idea: "Regressive; rural; outdoor workers", develop: [] },
          { role: "Proposal", idea: "Return the revenue", develop: ["dividend, public transport, support for affected trades"] },
          { role: "Close", idea: "Yours faithfully", develop: [] },
        ],
        model:
          "Dear Editor,\n\nYour recent article, “One tax to cut them all”, made a forceful case for a single, high fuel tax as the simplest and fairest way to reduce emissions. I agree with much of the economic reasoning, but I would question whether a tax that falls equally on everyone can properly be described as fair.\n\nThe writer is right that putting a price on pollution works. When fuel becomes more expensive, people and businesses use less of it and invest in alternatives, and markets respond far faster than regulations. I have no quarrel with that principle.\n\nThe difficulty lies in who actually pays. A fuel tax charged at the same rate to everyone takes a much larger share of a low income than of a high one, since poorer households spend proportionately more on transport and energy. It would also hit hardest those with the fewest alternatives: rural families with no bus service, and workers such as delivery riders and market traders, for whom a motorbike is not a lifestyle choice but a necessity. A wealthy commuter might barely notice the increase; for these groups it could mean real hardship. Equal treatment, in other words, would produce markedly unequal outcomes.\n\nThis need not mean abandoning the tax. What matters is what happens to the money it raises. A proportion of the revenue could be returned to every household as an equal annual payment, which would leave most low-income families better off even after paying more for fuel. Further funds could be invested in public transport, particularly outside the major cities, and in temporary support to help those who depend on vehicles for their work switch to electric alternatives.\n\nDesigned in this way, a fuel tax could cut emissions without asking those who can least afford it to carry the heaviest burden.\n\nYours faithfully,\nTrương Thị Ngọc Anh",
      },
      {
        label: "Writing 3 · Extended essay: the introduction",
        task: 2,
        prompt:
          "You are writing an extended essay of about 1,500 words with the title \"Heat in the city: who should pay to protect outdoor workers?\" Write the introduction only. Define your key term, state a carefully hedged position, and map the structure of the essay so that the reader knows what is coming.",
        target: "150–180 words",
        plan: [
          { role: "Context", idea: "Why the question matters now", develop: ["longer, hotter summers", "who works outdoors"] },
          { role: "Definition", idea: "What \"protection\" means in this essay", develop: ["shade, adjusted hours, drinking water", "not compensation after harm"] },
          { role: "Position", idea: "A hedged thesis", develop: ["primarily employers and the city", "individual burden: superficially consistent with freedom, difficult to justify"] },
          { role: "Map", idea: "Signpost the four sections", develop: ["scale; employers; the city; individuals; conclusion"] },
        ],
        model:
          "As summers in Vietnam's major cities grow longer and hotter, the risks faced by people who work outdoors, such as street vendors, construction workers and delivery riders, are becoming increasingly difficult to ignore. In this essay, \"protection\" refers to measures that reduce exposure to dangerous heat, including shaded rest areas, adjusted working hours and access to drinking water, rather than compensation after harm has occurred.\n\nThe essay considers three possible bearers of these costs: employers, city authorities and the workers themselves. It argues that responsibility should rest primarily with employers and the city, and that placing the burden on individual workers, while superficially consistent with personal freedom, is difficult to justify on grounds of fairness.\n\nThe discussion proceeds in four stages. Section 1 outlines the scale of the problem. Section 2 examines the case for employer responsibility, and Section 3 the role of the city. Section 4 evaluates the argument for individual responsibility, before the conclusion proposes a framework for sharing the costs.",
        trap: "An extended essay needs a map in the introduction, but a timed exam essay does not: in 240–280 words, \"Section 1 … Section 2 …\" wastes words. Keep the map for long essays, and keep the hedged thesis for both.",
      },
    ],
  },

  study: {
    grammar: [
      ["would seem to: a cautious claim", "it would seem to place a heavy burden on the countries that industrialised first", "more tentative than seems to or does"],
      ["only insofar as: limiting an evaluation", "The principle is persuasive only insofar as the benefits can be traced", "accepts the claim within stated limits"],
      ["graded criticism", "This objection is serious but not fatal", "precise judgement: neither accepted nor dismissed"],
      ["hedge the detail, boost the trend", "I'd be cautious about the exact number", "shows the speaker knows which parts of the evidence are weak"],
    ],
    vocab: [
      ["mitigation", "reducing emissions or harm"],
      ["adaptation", "coping with changes that cannot be avoided"],
      ["regressive", "taking a larger share from those who have less"],
      ["disproportionately", "more than is fair or expected"],
      ["vulnerable", "easily harmed"],
      ["contested", "strongly argued about"],
    ],
    phrases: [
      "at the very least, philosophically contested",
      "severs the link between cost and cause",
      "reward precisely the wrong behaviour",
      "fall disproportionately on those who are already vulnerable",
      "the incentive to reduce emissions remains intact",
      "a precondition for solving them",
      "bear the brunt of it",
      "in proportion to its circumstances",
    ],
    sentences: [
      "Design, rather than the tool itself, determines whether the outcome is fair.",
      "That is not a flaw so much as a recognition of how complex the problem is.",
      "Equal treatment, in other words, would produce markedly unequal outcomes.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "A flat fee is [[regressive]] because it takes a larger share of a small income.",
        "The argument is convincing only [[insofar]] as the data are reliable.",
        "Floods affect poor farmers [[disproportionately]].",
        "It would be [[naive]] to expect one law to solve the problem.",
        "Building sea walls is a form of [[adaptation]], not mitigation.",
        "This objection is serious but not [[fatal]].",
      ],
    },
  ],

  vnTip:
    "Người Việt hay viết \"In my opinion, I think …\" (dịch từ \"Theo tôi, tôi nghĩ\"): chỉ cần một cụm thôi. Khi viết bài luận, hãy tô màu các từ đánh giá trong bài (arguably, would seem to, serious but not fatal, clearly) và tự hỏi: bằng chứng của mình có đủ mạnh cho từ này không? Rồi đọc câu đầu của mỗi đoạn liên tiếp: câu đó có nối lại ý của đoạn trước không? Đó chính là sự mạch lạc (organisation) ở trình độ C2.",
};
