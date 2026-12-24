/** Academic IELTS Band 8+, Unit 4, "The ethics of innovation". Original material. All places, studies, trials, people and data are invented. */
import type { CourseUnit } from "../types";

export const I8_04: CourseUnit = {
  level: "I8",
  no: 4,
  code: "I8-04",
  title: "The ethics of innovation",
  theme: "Science and ethics",
  topic: "science",
  ielts: "Reading argument and YNNG · Listening Part 3 · Task 2 discuss both views and give an opinion · Speaking Part 3",
  goals: [
    "follow a complex argument and identify exactly how far the writer agrees with each position",
    "follow a Part 3 seminar and match opinions to speakers, even when speakers half-agree",
    "hedge and state a position with the precise degree of certainty an expert would use",
    "write a Band 9 answer to a 'discuss both views and give your opinion' question with a qualified position",
    "use intonation to show attitude: certainty, reservation, concession and interest",
    "discuss responsibility and risk in Part 3 with nuance, while still arriving at a clear view",
  ],

  warmup: {
    intro: "Discuss these questions in pairs. Avoid 'always' and 'never': say how far you agree, and under what conditions.",
    questions: [
      "Should a new medicine be available to patients before its long-term effects are known?",
      "If an invention is misused, how far is the inventor responsible?",
      "Who should decide whether a risky new technology is allowed: scientists, governments or ordinary people?",
    ],
  },

  reading: {
    title: "Too early or too late? The ethics of new technology",
    lead: "Every powerful innovation forces a choice about when to set limits. The hardest part is that the choice must be made before the evidence is in.",
    paras: [
      "Every powerful new technology presents its regulators with the same awkward problem. When it first appears, its effects are largely unknown, and any attempt to restrict it must rely on speculation. By the time those effects have become clear, the technology is often so entrenched in industries, habits and infrastructure that changing course has become prohibitively expensive. This timing problem is real, and nobody has found a way to dissolve it. It has, however, too often served as an excuse for doing nothing until doing something becomes impossible, and it deserves a more considered response than either alarm or resignation.",
      "Two broad philosophies have dominated the debate. The first, usually called the precautionary principle, holds that where an activity threatens serious harm, a lack of full scientific certainty should not be used as a reason to delay protective measures; in its stronger versions, it places the burden of proof on innovators to demonstrate that a product is safe. Its critics object that absolute safety can never be demonstrated, and that a strict application would have blocked many technologies whose benefits proved immense. The opposing view, sometimes called permissionless innovation, would allow new products unless and until harm is shown. Its weakness is that harm is then discovered after the fact, and is often borne by people who never chose to take the risk. What both positions share, and what arguably limits them both, is the assumption that the decision is a single one: yes or no, now or never.",
      "History is frequently enlisted on the side of caution. A fire-retardant chemical added to household furniture for some forty years was eventually found to accumulate in human tissue, and removing it from homes and landfill sites has cost many times what earlier restrictions would have. Scientists had raised concerns decades before, but their evidence was incomplete and was dismissed on those grounds. It would be naive, though, to draw from such cases the lesson that every warning should be heeded. Hindsight makes the ignored warnings memorable and lets the others fade: for every alarm that was wrongly dismissed, it is easy to find several that proved groundless, and a society that acted on all of them would have forgone a great deal of genuine progress.",
      "A more useful question, I would suggest, is not simply how risky a technology is, but how reversible its consequences are. A medicine that turns out to have harmful side effects can be withdrawn; a faulty software update can be rolled back within hours. Where mistakes can be corrected in this way, society can afford to learn by doing, provided that it monitors the results closely. Where they cannot, as with changes released into the natural world that spread and persist of their own accord, the standard of evidence required before going ahead ought to be far higher, and the decision ought not to rest with developers alone.",
      "The case of genetically altered mosquitoes illustrates how this principle might work in practice. Researchers working in the Serrano Islands, where a mosquito-borne fever causes thousands of hospital admissions each year, developed insects carrying a gene that reduces female fertility and is passed on to almost all of their offspring, so that it could, in principle, spread through an entire wild population. Supporters pointed to the suffering the fever causes; opponents warned of knock-on effects on the birds and fish that feed on mosquito larvae, and noted that a gene spreading in the wild could not be recalled. The developers responded by proposing a staged approach: a self-limiting version of the insect, designed to die out within a few generations, would be tested first, and a self-spreading version would be considered only once several years of field data were available. Whether or not the plan goes ahead, its design builds reversibility into the decision.",
      "Regulators have experimented with similar ideas for less dramatic technologies. Under so-called sandbox arrangements, companies are permitted to trial a product under temporary, closely monitored conditions before permanent rules are written. When one city allowed delivery robots onto the pavements of two districts for eighteen months, on condition that the operator shared its data, the trial produced detailed rules on speed limits and on the minimum width of pavements the robots could use. The risk is that a temporary exemption becomes a permanent loophole. Firms that have invested heavily during a trial have every incentive to lobby for its conditions to continue, and a regulator that has allowed a product into daily life may find it politically difficult to remove.",
      "Then there is the question of who should decide. Technical experts can estimate risks, but the judgement of which risks are acceptable, and in exchange for what benefits, is a political one. Some public bodies have convened citizens' panels to deliberate on such questions. In one city, forty residents chosen at random met over four weekends to consider whether the police should use facial recognition in public spaces. Their recommendations were more nuanced than either campaigners or the police had predicted: the technology should be permitted when searching for missing or vulnerable people, but not for the routine monitoring of crowds. Panels of this kind are slow and expensive, and their conclusions should inform rather than replace the decisions of elected bodies. They do, however, lend those decisions a legitimacy that expert committees alone rarely achieve.",
      "Finally, there is the responsibility of innovators themselves. Scientists and engineers have long maintained that their task is to expand what is possible, while society decides what is permissible. There is some truth in this: no researcher can foresee every use to which a discovery might be put. Yet those who understand a technology best are usually also best placed to anticipate how it might be misused, and to design safeguards before a product reaches the market rather than after. A division of labour that leaves all ethical judgement to others is convenient, but it is not entirely defensible.",
      "None of these approaches dissolves the timing problem. Taken together, though, they suggest that it can be managed: by distinguishing reversible from irreversible risks, by releasing powerful technologies in stages, by monitoring them openly, and by involving those who will live with the consequences. The question 'is this technology good or bad?' rarely has a useful answer. The questions 'how would we know?' and 'could we change course if we were wrong?' almost always do.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. In an argument text the writer often reports a view, partly accepts it and then limits it (There is some truth in this … Yet …). Decide what the writer finally commits to, and check the strength of the statement: 'should have the final say' is not the same as 'should be consulted'.",
        items: [
          { q: "The difficulty of deciding when to regulate a new technology has often been used to justify inaction.", answer: "YES" },
          { q: "Most warnings about the dangers of new technologies have later proved justified.", answer: "NO" },
          { q: "Technologies whose effects can easily be undone should require as much evidence before release as those whose effects cannot.", answer: "NO" },
          { q: "The self-limiting mosquitoes have already been released in the Serrano Islands.", answer: "NOT GIVEN" },
          { q: "Temporary trial arrangements may turn into lasting exemptions from regulation.", answer: "YES" },
          { q: "Citizens' panels should have the final say on whether a new technology is used.", answer: "NO" },
          { q: "Engineers are generally more willing than scientists to consider how their work might be misused.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          {
            q: "Why does the writer mention the fire-retardant chemical in paragraph C?",
            options: [
              "to show that early warnings should always be acted on",
              "to illustrate the cost of dismissing incomplete evidence, before warning against drawing too simple a lesson from it",
              "to argue that chemicals are regulated less strictly than medicines",
            ],
            answer: 1,
          },
          {
            q: "According to paragraph G, the citizens' panel recommended that facial recognition should",
            options: ["be banned in all public spaces", "be used for the routine monitoring of crowds", "be allowed when searching for missing or vulnerable people only"],
            answer: 2,
          },
          {
            q: "What is the writer's view of the claim that innovators should leave ethical decisions to society?",
            options: ["It is partly true but cannot be fully justified.", "It is entirely reasonable.", "It is a recent and unusual idea."],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose ONE WORD ONLY from the passage for each answer.",
        items: [
          "The writer suggests asking how [[reversible]] the consequences of a technology are.",
          "The delivery robot trial led to rules on speed and on the minimum [[width]] of pavements.",
          "Forty residents, chosen at [[random]], met over four weekends to discuss facial recognition.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["entrenched", "adj", "so firmly established that it is very difficult to change", "Cash payments are still entrenched in many small markets."],
      ["precautionary", "adj", "done to prevent possible harm before it happens", "As a precautionary measure, the factory was closed during the inspection."],
      ["burden of proof", "noun", "the duty to show that something is true", "In this case, the burden of proof lies with the company, not the residents."],
      ["hindsight", "noun", "understanding an event only after it has happened", "With hindsight, the warning signs were obvious."],
      ["groundless", "adj", "not based on any good reason or evidence", "Fears that the new bridge would collapse proved groundless."],
      ["forgo", "verb", "decide not to have or do something useful or enjoyable", "Many patients would rather forgo the new treatment than travel abroad for it."],
      ["irreversible", "adj", "impossible to change back to how it was before", "Draining the wetland caused irreversible damage to the bird population."],
      ["knock-on effect", "noun", "an indirect result of an action, affecting other things", "Higher fuel prices had a knock-on effect on the cost of food."],
      ["loophole", "noun", "a weakness in a rule that allows people to avoid it legally", "The company used a loophole to avoid paying the new tax."],
      ["lobby", "verb", "try to persuade politicians or officials to support your interests", "Farmers lobbied the ministry to delay the ban."],
      ["legitimacy", "noun", "the quality of being fair, lawful and accepted by people", "A decision made in secret lacks legitimacy, even if it is correct."],
      ["deliberate (on)", "verb", "think about or discuss something carefully before deciding", "The committee deliberated for three days before giving its verdict."],
      ["foresee", "verb", "know or expect that something will happen in the future", "Nobody foresaw how quickly the app would spread."],
      ["accountable", "adj", "responsible for your decisions and expected to explain them", "Hospital managers must be accountable for the systems they buy."],
      ["trade-off", "noun", "a balance between two things you cannot have fully at the same time", "There is always a trade-off between speed and accuracy."],
      ["mitigate", "verb", "make something harmful less serious", "Planting trees along the road helps mitigate the effects of the heat."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list. Change the form if you need to.",
        items: [
          "Once a technology is [[entrenched]] in daily life, removing it is slow and expensive.",
          "With [[hindsight]], the early warnings look obvious, but at the time the evidence was weak.",
          "The company used a [[loophole]] in the trial rules to keep its robots on the streets.",
          "Some dangers cannot be removed completely, only [[mitigated]].",
          "Releasing the insects could have [[knock-on]] effects on the birds that feed on them.",
          "Several firms [[lobbied]] the council to extend the trial.",
          "Rumours that the new water supply was unsafe proved [[groundless]].",
          "If a software error harms a patient, who should be held [[accountable]]?",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is precise and correct in each sentence.",
        items: [
          { q: "In court, the ___ of proof lies with the prosecution.", options: ["weight", "load", "burden"], answer: 2 },
          { q: "The damage to the coral reef may be ___.", options: ["irreversible", "unreversed", "irreversibly"], answer: 0 },
          { q: "The panel's decision had more ___ because ordinary residents took part.", options: ["legitimate", "legitimacy", "legitimately"], answer: 1 },
          { q: "Nobody could have ___ that the app would be used in this way.", options: ["foreseen", "foreseeing", "forgone"], answer: 0 },
          { q: "Choosing a lower alert threshold involves a ___ between safety and staff workload.", options: ["trade-in", "trade-off", "trade-up"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Hedging and stance at expert level",
    notice:
      "Find these in the passage and the seminar: what arguably limits them both / A more useful question, I would suggest, is … / There is some truth in this … Yet … / it is not entirely defensible / There's a real possibility that it's less accurate for older patients. Which one shows the writer's own view politely? Which ones limit how strongly a claim is made? Band 7 candidates either overclaim (definitely, everyone knows) or hedge everything; Band 9 candidates choose the exact strength the evidence supports, and still commit to a position.",
    rules: [
      ["degree of likelihood: may / might / could → is likely to → will; there is a real possibility that", "There's a real possibility that it's less accurate for older patients", "match the strength of the verb to the strength of the evidence; one hedge per claim is enough"],
      ["stance adverb: arguably, admittedly, presumably, undoubtedly", "what arguably limits them both", "shows how far the writer commits; place it next to the word or clause it qualifies"],
      ["the writer's own tentative voice: I would suggest, it seems to me", "A more useful question, I would suggest, is not simply how risky a technology is, but how reversible its consequences are", "a clear personal position that still sounds measured; ideal for Task 2 and Part 3"],
      ["concession, then counter-claim: There is some truth in this … Yet …", "There is some truth in this: no researcher can foresee every use to which a discovery might be put. Yet those who understand a technology best", "accept the strong part of the other view before limiting it; the counter-claim carries your position"],
      ["calibrated judgement: not entirely, far from, rarely, almost always", "it is not entirely defensible", "a qualified judgement is more convincing than an absolute one (totally wrong, always)"],
    ],
    signals: {
      head: ["Strength", "Useful forms"],
      rows: [
        ["certain", "clearly, there is little doubt that, undoubtedly, will"],
        ["probable", "is likely to, in all likelihood, probably, tends to"],
        ["possible", "may, might, could, there is a real possibility that"],
        ["your own measured view", "I would suggest, arguably, it seems to me, on balance"],
      ],
    },
    trap: [
      { wrong: "It is undeniable that this technology will definitely destroy millions of jobs.", right: "This technology is likely to reduce the number of jobs in some sectors.", why: "Overclaiming. Undeniable and definitely promise more than any evidence can support; Band 9 means precise strength, not maximum strength." },
      { wrong: "Perhaps it may possibly cause some problems.", right: "It may cause problems. (or: It could cause serious problems.)", why: "Stacked hedges sound unsure rather than precise. Use one hedge, chosen for its exact strength." },
      { wrong: "As we all know, scientists must be responsible for every consequence of their inventions.", right: "Arguably, scientists bear some responsibility for the foreseeable misuse of their inventions.", why: "As we all know presents a debatable view as common knowledge, and every makes the claim impossible to defend. Qualify the claim instead." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The right strength",
        instruction: "Choose the option that an expert writer would use.",
        items: [
          { q: "The trial was short, so the results ___ be treated with caution.", options: ["must certainly", "should", "will"], answer: 1 },
          { q: "___, the system was reasonably accurate; the problem lay elsewhere.", options: ["As we all know", "Admittedly", "Undeniably totally"], answer: 1 },
          { q: "Releasing the gene into the wild ___ effects that cannot be reversed.", options: ["could have", "will definitely have", "has always had"], answer: 0 },
          { q: "The panel's conclusions should ___ the decision, not replace it.", options: ["inform", "informing", "be informed"], answer: 0 },
          { q: "There is ___ evidence that sandboxes reduce harm, so we cannot be sure.", options: ["no doubt", "little", "a lot of"], answer: 1 },
          { q: "The argument is not ___ convincing: it ignores the cost of delay.", options: ["entirely", "entire", "totally not"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Adjust the strength",
        instruction: "Rewrite each claim with the strength in brackets. Write only the missing words.",
        items: [
          "This technology will cause unemployment. (probable) → This technology [[is likely to cause]] unemployment.",
          "The data is biased. (possible) → The data [[may be|might be|could be]] biased.",
          "The trial proves that the system works. (weaker evidence) → The trial [[suggests that]] the system works.",
          "The argument is completely wrong. (calibrated) → The argument is [[not entirely|far from|not wholly]] convincing.",
          "I think the main issue is reversibility. (your view, measured) → The main issue, [[I would suggest]], is reversibility.",
          "No one can foresee every misuse, but scientists can anticipate the obvious ones. (concession word first) → [[Admittedly]], no one can foresee every misuse, but scientists can anticipate the obvious ones.",
        ],
      },
      {
        kind: "open",
        title: "C. Edit the candidate's sentences",
        instruction: "Each sentence comes from a Band 7.5 answer. Rewrite it with precise, controlled stance.",
        items: [
          { q: "It is undeniable that gene editing will definitely lead to disaster.", answer: "Gene editing could have serious and possibly irreversible consequences." },
          { q: "As we all know, new technology always brings more harm than good.", answer: "New technology can bring harm as well as benefits, and the balance depends on how it is used." },
          { q: "Perhaps it may possibly be dangerous for children.", answer: "It may be dangerous for children." },
          { q: "In my opinion, I think that the trial was too short.", answer: "In my view, the trial was too short. (or: I think the trial was too short.)" },
          { q: "The results of the trial is likely to be inaccurate.", answer: "The results of the trial are likely to be inaccurate." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 3: A seminar on a hospital trial",
    context:
      "You will hear two students, Sophie and Oliver, discussing their presentation with their tutor, Dr Harris. Their case study is a hospital trial of software that predicts which patients are likely to become more seriously ill. In Part 3, speakers often agree in part ('I'd probably agree, with the condition that …'): for the matching questions, decide who actually states each opinion.",
    speakers: {
      "Dr Harris": "female, British, university tutor in science and technology studies, warm but probing",
      Sophie: "female, Australian, undergraduate student, quick and confident",
      Oliver: "male, British accent, undergraduate student, thoughtful",
    },
    script: [
      ["Dr Harris", "Come in, both of you. So, you're presenting on Thursday, and you wanted to talk through your case study. Remind me which one you went for in the end?"],
      ["Sophie", "We chose the hospital early-warning system, the one that was trialled on four wards. We nearly did the delivery drones, but there's already a huge amount written about those, and we felt the hospital case raised more interesting questions about responsibility."],
      ["Oliver", "And it's closer to something people actually experience. Most of us have been in hospital, or had a relative there."],
      ["Dr Harris", "Fair enough. Remind me what the system does."],
      ["Oliver", "It reads the routine measurements nurses already take, so heart rate, blood pressure, oxygen levels and so on, and it estimates which patients are likely to get worse in the next twenty-four hours. If the risk goes above a certain level, it sends an alert to the nurse in charge."],
      ["Dr Harris", "And the results?"],
      ["Sophie", "That's the part that surprised me, actually. I'd assumed the main finding would be about accuracy, and the system was reasonably accurate. But the clearest effect was on how quickly staff responded at night. Response times to patients who were getting worse fell by about a third on night shifts, but hardly changed during the day."],
      ["Dr Harris", "Interesting. Why do you think that was?"],
      ["Sophie", "Probably because there are fewer senior staff around at night, so the alert works as a kind of second opinion. Though I'd be cautious about reading too much into it. The trial only ran for six months, on four wards, so I don't think it can tell us much about the long-term benefits."],
      ["Oliver", "What worries me more, though, is accountability. If the system misses a patient and they become seriously ill, who's responsible? The nurse, the hospital, the company that built it? At the moment the answer seems to be that it's always the nurse, and I'm not sure that's reasonable if the hospital is encouraging staff to rely on the alerts."],
      ["Dr Harris", "That's a genuine tension. Though you could turn it round: if the nurse is accountable, then the nurse must be able to overrule the system."],
      ["Oliver", "Yes, and I'd go further. I think nurses should be free to override it in both directions: to ignore an alert, or to act without one."],
      ["Dr Harris", "I'd probably agree with that, with the condition that whenever someone overrules the system, the reason is written down. Otherwise nobody learns anything. What about the data the system was trained on?"],
      ["Sophie", "That was going to be our third section. The system was developed using records from a large city hospital, where most patients were relatively young. There's a real possibility that it's less accurate for older patients, whose normal readings are different. So it might, quite unintentionally, disadvantage exactly the people who are most at risk."],
      ["Dr Harris", "Did the trial look at that?"],
      ["Sophie", "Not as far as we can tell. That's one of the gaps we want to point out."],
      ["Oliver", "There's also the problem of too many alerts. In the first month the system sent something like forty alerts a day on one ward. Sorry, fourteen. Even so, staff said they'd started to treat them as background noise."],
      ["Dr Harris", "Alarm fatigue. It's well documented, and it's a classic trade-off: set the threshold low and you catch more patients but overwhelm the staff; set it high and you miss people. There's no setting that avoids the dilemma entirely. You can only mitigate it."],
      ["Sophie", "Should we talk about responsible innovation in the introduction? It's in all the reading."],
      ["Dr Harris", "You can, but I'd treat the term with some caution. It's used so widely now that it's in danger of becoming a slogan. If you use it, define it precisely: anticipating harm, involving stakeholders, and being prepared to change course. Then show where this trial did or didn't do those things."],
      ["Oliver", "That's useful. We could use those three parts as our structure instead of the one we had."],
      ["Dr Harris", "Good. And one last thing: what did patients think?"],
      ["Sophie", "Nobody asked them, as far as we know. Which is odd, because I'd say patients have a right to know when software is influencing decisions about their care."],
      ["Dr Harris", "Then perhaps that's your conclusion. Right, I look forward to Thursday."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "Why did the students choose the hospital case rather than delivery drones?", options: ["It raised more interesting questions about responsibility.", "More research had been published about it.", "Their tutor had recommended it."], answer: 0 },
          { q: "What does the system do?", options: ["It takes measurements that nurses used to take by hand.", "It predicts which patients may become worse within a day.", "It decides which patients should see a senior doctor."], answer: 1 },
          { q: "What was the clearest effect of the system in the trial?", options: ["It was more accurate than experienced nurses.", "Staff responded faster at night.", "Staff responded faster during the day."], answer: 1 },
          { q: "According to Sophie, why did the system make more difference at night?", options: ["Fewer senior staff are on duty then.", "More patients become ill at night.", "Night staff take fewer measurements."], answer: 0 },
          { q: "What worries Oliver most about the system?", options: ["how much it costs the hospital", "who is to blame if it misses a patient", "whether nurses will trust the alerts"], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 3: Matching opinions",
        instruction: "Who expresses each opinion? Choose Dr Harris, Oliver or Sophie. Agreeing with someone is not the same as expressing the opinion.",
        items: [
          { q: "Nurses should be free to ignore an alert or to act without one.", options: ["Dr Harris", "Oliver", "Sophie"], answer: 1 },
          { q: "Any decision to overrule the system should be recorded.", options: ["Dr Harris", "Oliver", "Sophie"], answer: 0 },
          { q: "The system may work less well for the patients most at risk.", options: ["Dr Harris", "Oliver", "Sophie"], answer: 2 },
          { q: "A popular term is at risk of losing its meaning.", options: ["Dr Harris", "Oliver", "Sophie"], answer: 0 },
          { q: "Patients should be told when software affects their care.", options: ["Dr Harris", "Oliver", "Sophie"], answer: 2 },
        ],
      },
    ],
    pause: 10,
  },

  pron: {
    title: "Tone and attitude",
    explain: [
      "Intonation shows your attitude as clearly as your words. A clear fall on the key word sounds certain and complete: That's the REAL problem↘. A fall-rise (↘↗) signals reservation or an unfinished thought: It's ACcurate↘↗ … but it's not the whole story.",
      "A rise-fall (↗↘) on an important word sounds impressed or strongly committed: That's reMARKable↗↘. A low, flat tone sounds bored or uninterested, and an examiner may hear it as a lack of engagement, even when your words are good.",
      "In Part 3, use the fall-rise for concessions (Admittedly↘↗ …) and a clear fall for your own position. Vietnamese is a tonal language, so pitch changes on every syllable; in English, the pitch moves mainly on the stressed syllable of the key word, and the words around it stay level.",
    ],
    drill: [
      "It's ACcurate ↘↗ | but it's not the whole STOry ↘.",
      "Admittedly ↘↗ | the trial was SHORT ↘.",
      "That's the REAL problem ↘.",
      "In PRINciple ↘↗ | it's a good idea.",
      "I'm not against the TECHnology ↘↗ | I'm against the SEcrecy ↘.",
      "That's reMARKable ↗↘.",
      "Well ↘↗ | it DEpends.",
    ],
    practice: [
      {
        kind: "choice",
        title: "What does the tone tell you?",
        instruction: "Say each line with the tone shown. Choose the attitude or the tone that fits.",
        items: [
          { q: "It's useful ↘↗ (then a pause)", options: ["complete agreement", "agreement with a reservation", "strong disagreement"], answer: 1 },
          { q: "That's fascinating ↗↘", options: ["genuine interest", "boredom", "doubt"], answer: 0 },
          { q: "Yes. (said low and flat)", options: ["enthusiasm", "lack of interest", "surprise"], answer: 1 },
          { q: "Which tone suits a concession: 'Admittedly, …'?", options: ["a sharp rise", "a fall-rise", "a flat tone"], answer: 1 },
          { q: "Which tone suits a firm conclusion: '… so I'd say the risk is too great.'", options: ["a fall-rise", "a rise", "a clear fall"], answer: 2 },
          { q: "In principle ↘↗ (then a pause)", options: ["The speaker has a 'but' coming.", "The speaker has finished.", "The speaker is asking a question."], answer: 0 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you enjoy trying out new gadgets?",
      "Is there a piece of technology you couldn't do without?",
      "Do you read the terms and conditions before you start using a new app?",
      "Have you ever changed your mind about a new technology after using it?",
    ],
    card: {
      cue: "Describe a new technology or invention that you have mixed feelings about.",
      points: ["what it is", "how you first came across it", "what you like about it"],
      explain:
        "and explain what worries you about it. Mixed feelings are the point of the task: plan one clear benefit and one precise concern, and decide on your overall stance before you start speaking. Let your tone do some of the work: a fall-rise on the concession, a clear fall on your conclusion. In Part 3 the examiner will push you to generalise; hedge precisely rather than vaguely, and always arrive at a position.",
    },
    notes: [
      "smart speaker bought for grandparents; grandfather's eyesight",
      "benefits: medicine reminders, weather, calls by saying a name",
      "grandmother now calls almost every day; phone buttons were fiddly",
      "concern: always listening; recordings on company servers; nobody read the settings",
      "glad they have it; switched off what isn't needed; real issue = consent",
    ],
    model: {
      band: "Band 9",
      text:
        "The technology I have mixed feelings about is the smart speaker, the kind you talk to, that my family bought for my grandparents a couple of years ago. They live on their own in a small town outside Hà Nội, and my grandfather's eyesight isn't what it was, so the idea was that he could just ask it things rather than having to read a screen.\n\nIn practical terms, it's been more useful than I expected. It reminds them when to take their medicine, it reads out the weather forecast, and, perhaps most importantly, my grandmother can call any of us just by saying our name. Before, she'd sometimes go a week without phoning because she found the buttons on her mobile fiddly. Now we hear from them almost every day, which has genuinely changed things.\n\nWhat makes me uneasy is the other side of that convenience. The device is, by design, always listening for the word that wakes it up, and the recordings are processed on the company's servers. My grandparents certainly didn't read the privacy settings; to be honest, neither did I, until much later. I don't imagine anyone is particularly interested in their conversations about the price of vegetables, but I'm not comfortable with the idea that a company I know very little about holds a record of what goes on in their kitchen.\n\nI suppose what I find most troubling is that the people who benefit most from this kind of technology, older people living alone, are also the least able to judge the trade-off. So, on balance, I'm glad they have it, but I've since gone through the settings and switched off everything that isn't strictly necessary. My view, I think, is that the device itself is fine; what concerns me is how much we're expected to accept without really being asked.",
    },
    part3: [
      "Who should be responsible when a new technology causes harm: the inventor, the company or the government?",
      "Should new technologies be tested for many years before ordinary people are allowed to use them?",
      "Do you think the public knows enough to have a say in decisions about science and technology?",
      "Can a technology ever be neutral, neither good nor bad in itself?",
    ],
    phrases: [
      "I'd be inclined to say that …",
      "There's a case for …, but …",
      "Admittedly, …; even so, …",
      "It's not so much … as …",
      "To some extent, yes, but only if …",
      "I'm not convinced that …",
      "On balance, I'd come down on the side of …",
      "It would be naive to assume that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Discuss both views and give your opinion",
        task: 2,
        prompt:
          "Some people believe that new technologies should only be made available to the public once their long-term effects are fully understood. Others argue that this would hold back progress that could improve or save lives. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Frame the issue and give a qualified position at once", develop: ["neither view works as a general rule", "the right level of caution depends on whether the effects could be reversed"] },
          { role: "Body 1", idea: "The first view at its strongest", develop: ["harm falls on people who never chose the risk", "some technologies become embedded and cannot be recalled: a building material, a persistent chemical"] },
          { role: "Body 2", idea: "The second view at its strongest", develop: ["long-term effects can only be known after long use, so the rule would stop almost all innovation", "a treatment for a fatal disease matters most to patients who are ill now: delay has its own victims"] },
          { role: "Conclusion", idea: "Restate the qualified position as a principle", develop: ["reversible → release with monitoring; irreversible → far stronger evidence first", "full understanding impossible; proportionate caution is not"] },
        ],
        model:
          "New technologies rarely arrive with a complete account of their consequences, so societies must decide how much uncertainty they are prepared to tolerate. Some argue that nothing should reach the public until its long-term effects are fully understood, while others insist that such caution would sacrifice benefits that are both real and urgent. In my view, neither position works as a general rule; the appropriate degree of caution depends largely on whether the effects of a technology could be reversed if they proved harmful.\n\nThose who favour extensive testing point out that harm, once it emerges, tends to fall on people who never chose to take the risk, and that some technologies become so embedded in daily life that withdrawing them later is extremely difficult. A material used in buildings for decades, or a chemical that persists in the environment, cannot simply be recalled. From this perspective, the cost of delay is modest compared with the cost of an irreversible mistake.\n\nThe opposing argument is, in many cases, equally compelling. The long-term effects of anything new can only be fully understood once it has been in use for many years, so a strict requirement of this kind would, in effect, prevent almost all innovation. A new treatment for a fatal disease, for instance, is of greatest value to patients who are ill now, not to those who might benefit after a further decade of trials. Delay, in other words, has its own victims, even if they are less visible.\n\nOn balance, I believe the sensible course is to match the level of caution to the reversibility of the risk. Where a product can be withdrawn and its effects corrected, it should be released under careful monitoring; where it cannot, the evidence demanded beforehand should be correspondingly higher. Full understanding is an impossible standard, but informed and proportionate caution is not.",
        trap: "A complex 'discuss both views' question tempts Band 7–8 candidates into two balanced paragraphs and a conclusion that says 'both have a point'. A Band 9 answer presents each view at its strongest, states a precise position in the introduction (here: it depends on reversibility), and makes the conclusion apply that principle. Hedge each claim once, at the right strength; do not hedge your position itself into nothing.",
      },
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The bar chart below shows the percentage of adults in two age groups who said they would be comfortable using five new technologies, according to a national survey in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Adults who would be comfortable using each technology, by age group, 2025 (%) (bar chart data)",
          head: ["Technology", "Aged 18–34", "Aged 55 and over"],
          rows: [
            ["Delivery drones", "63", "29"],
            ["AI-assisted medical diagnosis", "58", "47"],
            ["Genetic testing for disease risk", "55", "52"],
            ["Facial recognition for payments", "49", "18"],
            ["Self-driving taxis", "41", "12"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Intro + overview", idea: "Younger adults more comfortable with every technology; gap widest for everyday consumer technologies, narrowest for health", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "The younger group, ranked", develop: ["drones 63, AI diagnosis 58, genetic testing 55", "under half: facial recognition 49, self-driving taxis 41"] },
          { role: "Body 2", idea: "The older group and the contrast", develop: ["consumer: drones 29, facial recognition 18, taxis 12 (least popular in both groups)", "health: genetic testing 52, AI diagnosis 47, close to the younger group"] },
        ],
        model:
          "The bar chart shows the proportion of adults in two age groups who said they would be comfortable using five new technologies, according to a national survey carried out in 2025.\n\nOverall, younger respondents were more willing than older ones to use every technology listed, but the size of the gap varied considerably: it was widest for consumer technologies and narrowest for those related to health.\n\nAmong 18- to 34-year-olds, delivery drones were the most widely accepted, at 63 per cent, followed by AI-assisted medical diagnosis (58 per cent) and genetic testing for disease risk (55 per cent). Fewer than half of this group, however, were comfortable with facial recognition for payments (49 per cent) or self-driving taxis (41 per cent).\n\nRespondents aged 55 and over were far more cautious about consumer technologies. Only 29 per cent accepted delivery drones and 18 per cent facial recognition, while just 12 per cent would use self-driving taxis, the least popular option in both age groups. By contrast, their views on health technologies were close to those of younger adults, with 52 per cent comfortable with genetic testing and 47 per cent with AI-assisted diagnosis.",
      },
    ],
  },

  study: {
    grammar: [
      ["degree of likelihood", "There's a real possibility that it's less accurate for older patients", "a precise strength of claim, chosen to match the evidence"],
      ["stance adverb", "what arguably limits them both", "shows how far the writer commits"],
      ["writer's own tentative voice", "A more useful question, I would suggest, is not simply how risky a technology is, but how reversible its consequences are", "a clear position that still sounds measured"],
      ["calibrated judgement", "but it is not entirely defensible", "qualified rather than absolute"],
    ],
    vocab: [
      ["entrenched", "firmly established and hard to change"],
      ["hindsight", "understanding something only after it has happened"],
      ["groundless", "not based on good evidence"],
      ["irreversible", "impossible to undo"],
      ["loophole", "a weakness in a rule that lets people avoid it"],
      ["legitimacy", "being fair and accepted by people"],
      ["accountable", "responsible and expected to explain your decisions"],
      ["mitigate", "make something harmful less serious"],
    ],
    phrases: [
      "served as an excuse for doing nothing",
      "places the burden of proof on innovators",
      "borne by people who never chose to take the risk",
      "enlisted on the side of caution",
      "learn by doing",
      "builds reversibility into the decision",
      "lend those decisions a legitimacy",
      "a division of labour",
    ],
    sentences: [
      "Hindsight makes the ignored warnings memorable and lets the others fade",
      "The question 'is this technology good or bad?' rarely has a useful answer.",
      "Full understanding is an impossible standard, but informed and proportionate caution is not.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one to three words in each gap.",
      items: [
        "The software [[may|might|could]] be less reliable for older patients, but the trial did not test this.",
        "[[Admittedly]], the trial was short; even so, its findings are useful.",
        "The argument is not [[entirely]] convincing, because it ignores the cost of delay.",
        "The main issue, I would [[suggest]], is whether the effects can be reversed.",
        "Once a technology is [[entrenched]] in daily life, it is hard to remove.",
        "With [[hindsight]], the early warnings look obvious.",
        "Temporary exemptions can become permanent [[loopholes]].",
        "Who should be held [[accountable]] when the system makes a mistake?",
        "Every alert threshold involves a [[trade-off]] between catching more patients and overwhelming staff.",
      ],
    },
  ],

  vnTip:
    "Thí sinh Việt Nam ở Band 7.5–8 thường mắc một trong hai lỗi về lập trường: khẳng định quá mạnh (\"definitely\", \"as we all know\", \"everyone agrees\") hoặc rào đón quá nhiều đến mức không còn quan điểm (\"perhaps it may possibly\"). Band 9 nghĩa là chọn đúng mức độ chắc chắn cho từng ý (may, is likely to, will) và mỗi nhận định chỉ cần một từ rào đón. Với dạng \"discuss both views and give your opinion\", hãy nêu quan điểm có điều kiện ngay ở mở bài (ví dụ: \"tùy vào việc tác động có thể đảo ngược hay không\") và giữ đúng quan điểm đó đến kết bài. Khi nói, đừng giữ giọng đều đều: hạ giọng dứt khoát ở kết luận, và dùng ngữ điệu xuống-lên cho ý nhượng bộ.",
};
