/** C2 Unit 11, "Fair shares". Original material, written to the CEFR. All people, models and data are invented. */
import type { CourseUnit } from "../types";

export const C2_11: CourseUnit = {
  level: "C2",
  no: 11,
  code: "C2-11",
  title: "Fair shares",
  theme: "Environment and justice",
  topic: "environment",
  ielts: "Writing Task 2: Band 9 coherence across paragraphs; Reading: writer's views (Yes / No / Not Given), multiple choice and summary completion",
  goals: [
    "follow the argument of an extended essay on climate justice and identify the writer's evaluations",
    "hedge and evaluate claims at expert level, matching the strength of your language to the strength of the evidence",
    "follow a lecture on the design of a carbon tax and note the lecturer's degree of certainty",
    "use stress and tone to show attitude: confident, reserved, sceptical or critical",
    "speak for two minutes about an environmental problem that affects people unequally",
    "write a Band 9 Task 1 report, a tightly connected Task 2 essay and the introduction to an extended essay",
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
        title: "IELTS Reading: Multiple choice (writer's purpose and opinion)",
        instruction: "Choose the correct answer, A, B or C.",
        items: [
          { q: "What is the writer's main purpose in the essay?", options: ["to show that the polluter-pays principle is the fairest", "to argue that no single principle for sharing the costs is sufficient on its own", "to explain how carbon taxes are calculated"], answer: 1 },
          { q: "What does the writer suggest about the ability-to-pay principle?", options: ["It cannot be applied in practice.", "It is the same as the polluter-pays principle.", "It may treat countries that have already acted well unfairly."], answer: 2 },
          { q: "Why does the writer mention a smartphone in paragraph D?", options: ["to show why the benefits of emissions are hard to trace", "to criticise countries that import electronic goods", "to suggest that consumers ignore climate change"], answer: 0 },
          { q: "What is the writer's view of carbon taxes?", options: ["They are unavoidably unfair to poorer households.", "Whether they are fair depends mainly on how they are designed.", "They are less efficient than most other tools."], answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "People who produced emissions long ago could have foreseen the harm they were causing.", answer: "NO" },
          { q: "Present wealth is easier to measure than past emissions.", answer: "YES" },
          { q: "Wealthy countries have deliberately moved factories abroad in order to lower their recorded emissions.", answer: "NOT GIVEN" },
          { q: "Production-based and consumption-based accounting generally give the same picture of which countries are doing well.", answer: "NO" },
          { q: "Returning carbon tax revenue as an equal payment per person would leave most low-income households better off.", answer: "YES" },
          { q: "International negotiations on sharing climate costs have become more successful in recent years.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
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
      { wrong: "Carbon taxes always hurt poor people.", right: "Carbon taxes tend to fall more heavily on low-income households unless the revenue is returned to them.", why: "Absolute words (always, never, all) are rarely true of policy. Band 9 writers limit the claim and state the condition." },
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
        title: "C. Rewrite at Band 9",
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
        title: "IELTS Listening Section 4: Multiple choice",
        instruction: "Choose the correct answer, A, B or C.",
        items: [
          { q: "Which question does the lecturer describe as more neglected?", options: ["whether to put a price on carbon at all", "how to spend the money a carbon price raises", "how to measure household energy use"], answer: 1 },
          { q: "Why did the income tax option perform badly?", options: ["Many low-income households pay little or no income tax.", "It reduced people's incentive to work.", "It was too expensive to run."], answer: 0 },
          { q: "How does the lecturer regard the figure of seventy per cent?", options: ["as precise and fully reliable", "as an exaggeration by other researchers", "as uncertain, although the general direction is reliable"], answer: 2 },
          { q: "What does the lecturer say about the third option?", options: ["It was fairer than the dividend in the short term.", "It may be the better choice over a longer period.", "It is the option most people would vote for."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening Section 4: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Lowest income group: spent about [[eleven|11]] per cent of income on energy",
          "Option 1: revenue used to cut [[income]] tax",
          "Option 2 (carbon dividend): every resident gets the same [[cash]] payment",
          "Option 2: about [[seventy|70]] per cent of households better off",
          "Option 3: half to targeted support, half to public [[investment]]",
          "Next week: read the chapter on public [[acceptance]]",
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
    part1: [
      "Has the weather in your hometown changed since you were a child?",
      "How do you keep cool in the summer?",
      "Do you think individuals can do much to protect the environment?",
      "Do you pay attention to news about the climate? Why or why not?",
    ],
    card: {
      cue: "Describe an environmental problem in your area that affects some people more than others.",
      points: ["what the problem is", "who is most affected", "what, if anything, is being done about it"],
      explain: "and explain what you think should be done.",
    },
    notes: [
      "Hà Nội summer heat: 40°C+ in June, hot at night",
      "worst hit: riders, vendors, builders; tiny rented rooms",
      "my aunt: corn stall, only a plastic sheet",
      "cafés: free iced tea for riders; trees on new streets (modest)",
      "should: shaded rest points, limits in hottest hours, cool rooms",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about the summer heat in Hà Nội, which, I think it's fair to say, has become noticeably more severe over the last few years. In June, temperatures of over forty degrees are no longer unusual, and the city stays hot well into the night.\n\nWhat strikes me most is how unevenly that heat is felt. For someone like me, who studies in an air-conditioned library, a heatwave is, frankly, an inconvenience. But for the people who keep the city running outdoors, delivery riders, street vendors, construction workers, it's a genuine health risk. My aunt, for example, runs a small stall selling grilled corn near a busy junction, and on the worst days she has nowhere to shelter except under a plastic sheet. And then there are people renting tiny rooms with a single fan and a metal roof, where it barely cools down at all after dark.\n\nAs for what's being done, there are some encouraging signs, though I wouldn't want to overstate them. A few cafés have started offering free iced tea to delivery riders, and the newer streets are being planted with trees, which will help, eventually. But these are fairly modest, piecemeal measures, and they depend largely on goodwill.\n\nWhat I'd argue is needed is something more systematic. Shaded rest points with drinking water along the main roads would be relatively cheap and would make an immediate difference. Beyond that, I think there's a reasonable case for limiting outdoor work during the hottest hours, as some construction firms already do voluntarily. And it would seem sensible to open public buildings as cool rooms during heatwaves. None of this would solve the underlying problem, of course, but it would at least mean that the people who've done least to cause it aren't left to bear the brunt of it alone.",
    },
    part3: [
      "Is it fair to ask poorer countries to limit their emissions in the same way as richer ones?",
      "Who should pay to protect people from extreme weather: governments, employers or individuals?",
      "Do you think future generations will judge us harshly for the way we have dealt with climate change?",
    ],
    phrases: [
      "I think it's fair to say that …",
      "…, though I wouldn't want to overstate it.",
      "There's a reasonable case for …",
      "It would seem sensible to …",
      "None of this would solve …, of course, but …",
      "… bear the brunt of it",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the modelled effect of a carbon tax, combined with an equal dividend paid to every resident, on households in five income groups in an imaginary economy (practice data). All figures are percentages of household income. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Modelled effect of a carbon tax with an equal dividend, by household income group (% of household income)",
          head: ["Income group", "Energy spending before the tax", "Carbon tax paid", "Dividend received", "Net gain (+) or loss (-)"],
          rows: [
            ["Lowest fifth", "11.2", "2.4", "3.6", "+1.2"],
            ["Second fifth", "8.6", "1.9", "2.5", "+0.6"],
            ["Middle fifth", "6.9", "1.5", "1.7", "+0.2"],
            ["Fourth fifth", "5.1", "1.1", "1.0", "-0.1"],
            ["Highest fifth", "3.4", "0.7", "0.4", "-0.3"],
          ],
        },
        target: "170–200 words (Band 9: explain the relationship between the columns)",
        plan: [
          { role: "Intro", idea: "Paraphrase: what was modelled, and the unit", develop: ["carbon tax + equal dividend", "all figures = % of household income"] },
          { role: "Overview", idea: "The key relationship", develop: ["energy and tax weigh more on poorer households", "dividend more than offsets the tax for the three lowest groups; top two slightly worse off"] },
          { role: "Body 1", idea: "Energy spending and tax", develop: ["11.2% vs 3.4%: more than three times", "tax 2.4% vs 0.7%"] },
          { role: "Body 2", idea: "Dividend and net result", develop: ["dividend 3.6% → 0.4%", "net: +1.2, +0.6, +0.2 vs -0.1, -0.3"] },
        ],
        model:
          "The table presents modelled data on how a carbon tax, combined with an equal dividend paid to every resident, would affect households in five income groups in an imaginary economy, with all figures expressed as a percentage of household income.\n\nOverall, both energy spending and the tax itself weighed far more heavily on poorer households, yet the dividend more than offset the tax for the three lowest income groups, leaving only the two highest groups slightly worse off.\n\nBefore the tax, the poorest fifth of households devoted 11.2% of their income to energy, more than three times the figure for the richest fifth (3.4%), with the intermediate groups falling steadily between the two. The tax mirrored this pattern, absorbing 2.4% of income in the lowest group but only 0.7% in the highest.\n\nThe dividend, however, was even more steeply weighted towards lower incomes, ranging from 3.6% of income for the poorest households to just 0.4% for the wealthiest. As a result, the lowest group gained 1.2% of income overall, while the second and middle groups gained 0.6% and 0.2% respectively. The fourth and highest groups, by contrast, recorded small net losses of 0.1% and 0.3%.",
        trap: "Every figure here is a percentage of income, not an amount of money. Write \"absorbed 2.4% of income\", not \"paid 2.4%\" or \"paid more money\": in fact richer households pay more tax in total, which is exactly why an equal dividend helps poorer ones.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion, Band 9 coherence)",
        task: 2,
        prompt:
          "Since wealthy countries have produced most of the emissions that cause climate change, they should pay most of the cost of dealing with it. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words",
        plan: [
          { role: "Introduction", idea: "Restate the logic; agree, but for wider reasons and with a qualification", develop: ["those who caused a problem should fix it", "agree largely; capacity and benefit; the meaning of \"most\""] },
          { role: "Body 1", idea: "Concede: responsibility alone is weak", develop: ["earlier emitters could not have known", "link forward: \"If historical emissions were the only basis …\""] },
          { role: "Body 2", idea: "Strengthen: capacity and benefit", develop: ["link back: \"That case becomes considerably stronger …\"", "resources vs schools and hospitals; continuing benefit"] },
          { role: "Body 3 and conclusion", idea: "Qualify \"most\"; conclude", develop: ["growing economies are now major emitters", "contribution in proportion to circumstances"] },
        ],
        model:
          "The claim that wealthy countries should bear most of the cost of climate action rests on an appealing moral logic: those who caused a problem should pay to fix it. I largely agree with this conclusion, but for reasons that go beyond historical blame, and with one important qualification.\n\nThe argument from responsibility is, on its own, less secure than it first appears. Much of the carbon now in the atmosphere was released by people who could not have known the consequences, and it seems unreasonable to judge them by knowledge they did not possess. If historical emissions were the only basis for allocating costs, the case would therefore be open to serious objection.\n\nThat case becomes considerably stronger, however, once two further considerations are added. The first is capacity. Wealthy countries have the financial and technical resources to invest in clean energy without sacrificing their citizens' basic needs, whereas for poorer nations the same investment may compete directly with schools and hospitals. The second is benefit. Even if today's populations did not produce past emissions themselves, they continue to enjoy the infrastructure and prosperity that cheap fossil energy made possible. Taken together, responsibility, capacity and benefit point firmly in the same direction.\n\nThe qualification concerns the meaning of \"most\". Accepting that wealthy countries should pay the larger share does not imply that others should pay nothing. Rapidly growing economies are now significant emitters in their own right, and their choices over the next two decades will largely determine whether global targets are met. A fair arrangement would therefore ask every country to contribute in proportion to its circumstances, while ensuring that the heaviest burden falls on those best able to carry it.\n\nIn conclusion, I agree that wealthy nations should meet most of the cost, not simply because of their past, but because of their present advantages. Fairness, however, requires contribution from all.",
        trap: "Band 9 coherence lives at the joins between paragraphs. Look at how each paragraph opens by picking up the last one: \"the case would therefore be open to serious objection\" → \"That case becomes considerably stronger\"; \"one important qualification\" → \"The qualification concerns …\". Linking words inside paragraphs are not enough on their own.",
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
        trap: "An extended essay needs a map in the introduction, but an IELTS Task 2 essay does not: in 40 minutes, \"Section 1 … Section 2 …\" wastes words. Keep the map for long essays, and keep the hedged thesis for both.",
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
      "Fairness, however, requires contribution from all.",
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
    "Người Việt hay viết \"In my opinion, I think …\" (dịch từ \"Theo tôi, tôi nghĩ\"): chỉ cần một cụm thôi. Khi viết Task 2, hãy tô màu các từ đánh giá trong bài (arguably, would seem to, serious but not fatal, clearly) và tự hỏi: bằng chứng của mình có đủ mạnh cho từ này không? Rồi đọc câu đầu của mỗi đoạn liên tiếp: câu đó có nối lại ý của đoạn trước không? Đó chính là coherence ở Band 9.",
};
