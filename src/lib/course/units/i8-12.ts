/** Academic IELTS Band 8+, Unit 12, "Band 9 under exam conditions". Original material. The city of Selbourne, the people, the studies and all data are invented ("practice data"). */
import type { CourseUnit } from "../types";

export const I8_12: CourseUnit = {
  level: "I8",
  no: 12,
  code: "I8-12",
  title: "Band 9 under exam conditions",
  theme: "Government and public spending",
  topic: "society",
  ielts: "Full practice at Band 9: Reading, Listening, Task 1, Task 2, Speaking Parts 1–3",
  goals: [
    "complete a full Passage 3 in 20 minutes, using the strategies for TFNG, headings and completion from the whole course",
    "follow a Part 4 lecture under test conditions, catching corrections and paraphrase",
    "write Task 1 in 20 minutes and Task 2 in 40 minutes, keeping 3 to 5 minutes to edit",
    "find and fix the fragments, run-ons and small slips that cost Band 9 in Writing and Speaking",
    "speak through a full test fluently, correcting yourself quickly and naturally when you need to",
    "discuss public spending and priorities with precise, natural vocabulary in all three Speaking parts",
  ],

  warmup: {
    intro: "This is the last unit of the course. Before you start the full practice, discuss these questions with a partner.",
    questions: [
      "If you could decide how your city spent one extra billion đồng, what would you spend it on, and why?",
      "Which part of the test do you now feel most confident about, and which part still costs you marks?",
      "What is the one mistake you most often make under time pressure? How will you check for it on test day?",
    ],
  },

  reading: {
    title: "The arithmetic of priorities",
    lead: "Every public budget is a list of choices about what matters most. How those choices are made, and how they might be made better, is a harder question than it looks.",
    paras: [
      "Every year, governments publish budgets that run to hundreds of pages, and every year most citizens read none of them. This is understandable, but it is also a pity, because a budget is the most honest statement a government makes about its priorities. Speeches can promise everything; a budget must choose. Money given to hospitals is not available for schools, and a tax cut today is, sooner or later, a cut in spending or an increase in borrowing. The question of how those choices are made, and whether they could be made better, has occupied economists for decades without producing a settled answer.",
      "The most influential attempt to bring order to the process is cost-benefit analysis. In its simplest form, the method estimates the costs of a proposed policy, assigns a monetary value to its benefits and recommends going ahead only if the second figure exceeds the first. Its appeal is obvious: it forces officials to state their assumptions, it allows very different projects to be compared on a common scale, and it makes it harder to justify spending simply because a project is popular or prestigious. A new road and a new vaccination programme, which otherwise seem impossible to compare, can at least be placed side by side.",
      "The difficulties begin when benefits resist being expressed in money. How much is a year of healthy life worth, or a quieter street, or a landscape that people value but rarely visit? Economists have developed ingenious techniques for answering such questions, from asking people what they would be willing to pay to inferring values from the wages people demand for dangerous work. The answers, however, vary widely with the method used, and critics argue that the apparent precision of the final figure conceals judgements that ought to be made openly. A calculation that reports a benefit to the nearest dollar may rest on an assumption that could reasonably have been doubled or halved.",
      "A subtler problem lies in the way people respond to different kinds of benefit. A trapped miner or a sick child with a name and a face can attract resources on a scale that would never be granted to a programme preventing a larger number of anonymous deaths. Psychologists call this the identifiable victim effect, and it is not simply irrational: a society that refused to rescue a visible person in danger, on the grounds that the money would save more lives elsewhere, would arguably lose something important, since the willingness to rescue is part of what makes people trust public institutions at all. Yet the effect systematically favours rescue over prevention, and budgets reflect it.",
      "Preventive spending faces a further handicap, which is that its successes are invisible. A flood barrier that works produces no flood, and therefore no headlines; a vaccination programme that succeeds is eventually judged by a public that has never seen the disease it prevented. Spending of this kind is consequently among the easiest to cut, because the costs of cutting it are delayed and diffuse while the savings are immediate and visible. Several studies of public budgets have found that maintenance and prevention are the first items to be reduced in a downturn and among the last to be restored when conditions improve.",
      "Some cities have responded by giving residents a direct say over part of the budget. In the port city of Selbourne, for example, about four per cent of the capital budget has for the past eight years been allocated through neighbourhood assemblies, in which residents propose projects, debate them and finally vote. Turnout has never been high, peaking at around eleven per cent of adults, but the projects chosen differ noticeably from those that officials had previously favoured: more pavements and street lighting, fewer large prestige schemes. Officials who had expected residents to demand expensive landmarks were, by their own account, surprised by how modest most proposals turned out to be. An independent evaluation also found that residents who had taken part were markedly more willing to accept tax rises, provided that they could see where the money went.",
      "Participation is not, however, a substitute for expertise. Residents are well placed to judge which streets feel unsafe after dark; they are less well placed to judge whether a sewer laid in the 1960s will fail in the next decade. In Selbourne, the evaluation noted, almost no assembly ever voted for drainage, even though drainage accounted for a large share of the city's most expensive emergency repairs. The danger is that participatory schemes reproduce, at a local level, the same bias against the invisible that afflicts national budgets.",
      "The most promising approaches therefore combine the two. Some governments now publish what might be called a maintenance ledger: an annual statement of the condition of public assets and the estimated cost of the repairs being postponed. The figure does not oblige anyone to spend the money, but it makes the cost of not spending it visible, and in doing so it gives prevention something of the presence that a named victim gives to rescue. Early evidence suggests that such ledgers modestly reduce the tendency to cut maintenance first. In one region that adopted a ledger, the share of the infrastructure budget spent on routine upkeep rose from roughly a quarter to a third over six years, although other changes during that period make it difficult to attribute the whole increase to the ledger.",
      "None of these tools removes the need for judgement. A budget will always reflect values as well as evidence, and arguments about whether to build a hospital or a school cannot be settled by arithmetic alone. What better methods can do is make the trade-offs explicit, so that a decision to neglect the invisible is at least made knowingly rather than by default. That is a modest ambition, but given how many budgets are still decided by the loudest voice in the room, it would be a considerable improvement.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "Full practice · Reading: True / False / Not Given",
        instruction:
          "Allow 20 minutes for the whole passage: 2 minutes to skim the title, lead and paragraph openings, about 6 minutes for each question set, and 1 minute at the end to transfer and check. Write TRUE, FALSE or NOT GIVEN. Remember the traps from this course: check every qualifier (most, all, never, each year), match meaning rather than words, and choose FALSE only when the passage says the opposite.",
        items: [
          { q: "Most citizens study their country's budget closely.", answer: "FALSE" },
          { q: "Cost-benefit analysis allows projects of very different kinds to be compared.", answer: "TRUE" },
          { q: "Different methods of valuing benefits usually produce similar results.", answer: "FALSE" },
          { q: "The identifiable victim effect has been observed in every country where it has been studied.", answer: "NOT GIVEN" },
          { q: "Selbourne's neighbourhood assemblies were introduced after a period of public protest.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "headings",
        title: "Full practice · Reading: Matching headings",
        instruction:
          "Choose the correct heading for paragraphs C, E, G and H from the list. There are more headings than paragraphs. In a dense Passage 3, the main idea is not always in the first sentence: read the whole paragraph, and reject headings that repeat a word from the text but not its main point.",
        headings: [
          "i Why a precise-looking figure may be less exact than it seems",
          "ii The public's preference for smaller, cheaper projects",
          "iii Why money spent on avoiding problems is easy to remove",
          "iv Local decision-making that repeats a national weakness",
          "v Making the cost of delay impossible to ignore",
          "vi How cost-benefit analysis was first developed",
          "vii A rescue that cost far more than expected",
        ],
        items: [
          { para: "Paragraph C", answer: 0 },
          { para: "Paragraph E", answer: 2 },
          { para: "Paragraph G", answer: 3 },
          { para: "Paragraph H", answer: 4 },
        ],
      },
      {
        kind: "gaps",
        title: "Full practice · Reading: Sentence completion",
        instruction:
          "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer. Check that each completed sentence is grammatical and that the spelling is copied exactly.",
        items: [
          "Cost-benefit analysis makes it harder to justify a project only because it is popular or [[prestigious]].",
          "Economists can infer the value people place on safety from the [[wages]] they demand for dangerous work.",
          "In Selbourne, residents who took part became more willing to accept [[tax rises]].",
          "A maintenance ledger states the estimated cost of the [[repairs]] that are being postponed.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["prestigious", "adj", "admired and respected, often because it is impressive or expensive", "The city chose a prestigious new stadium over repairs to its schools."],
      ["ingenious", "adj", "clever, original and effective", "The engineers found an ingenious way to reuse the old pipes."],
      ["infer", "verb", "reach a conclusion from evidence rather than from a direct statement", "We can infer from the data that demand fell during the summer."],
      ["conceal", "verb", "hide something, or prevent it from being noticed", "The neat totals in the report conceal large differences between regions."],
      ["systematically", "adv", "in a regular, consistent way, not by chance", "The survey systematically underestimated the number of older residents."],
      ["handicap", "noun", "a disadvantage that makes success more difficult", "Its remote location is a serious handicap for the new university."],
      ["diffuse", "adj", "spread over a wide area or many people, and so hard to notice", "The benefits of clean air are diffuse, while the costs of new rules are obvious."],
      ["downturn", "noun", "a period when economic activity falls", "Many small firms closed during the downturn."],
      ["afflict", "verb", "cause serious and lasting problems for someone or something", "Delays have afflicted the project since it began."],
      ["trade-off", "noun", "a balance between two things you cannot have at the same time", "There is a trade-off between lower taxes and better public services."],
      ["ledger", "noun", "a formal record of money paid, owed or spent", "Every payment is recorded in the department's ledger."],
      ["by default", "phrase", "because no active decision was made to do anything else", "The old system stayed in place by default, not because anyone defended it."],
      ["ring-fence", "verb", "protect an amount of money so that it can only be used for one purpose", "The ministry has ring-fenced funding for school meals."],
      ["earmark", "verb", "decide that money will be used for a particular purpose", "Part of the new tax has been earmarked for public transport."],
      ["fiscal", "adj", "connected with government money, especially taxes and spending", "The government announced a period of fiscal tightening."],
      ["lapse", "verb", "(of a right or agreement) end because it is not renewed", "If you do not renew your membership, it will lapse at the end of the year."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Funding for the scheme was [[ring-fenced]], so it could not be cut even when other budgets fell.",
          "A third of the tax on plastic bags is [[earmarked]] for cleaning the city's rivers.",
          "Maintenance budgets are usually the first to be cut in an economic [[downturn]].",
          "Every policy involves a [[trade-off]]: lower fares may mean fewer new bus routes.",
          "The temporary tax will [[lapse]] in 2030 unless the government votes to extend it.",
          "A single total for the region can [[conceal]] serious problems in particular districts.",
          "Because nobody asked for a review, the old rules remained in force by [[default]].",
          "The same budget problems have [[afflicted]] the city's water company for twenty years.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is accurate and natural at Band 9.",
        items: [
          { q: "The minister announced a period of ___ tightening.", options: ["financial", "fiscal", "taxing"], answer: 1 },
          { q: "The benefits of the scheme are ___ and slow to appear.", options: ["diffuse", "diffused", "diffusing"], answer: 0 },
          { q: "From the figures, we can ___ that demand is falling.", options: ["imply", "infer", "inference"], answer: 1 },
          { q: "Older residents were ___ excluded from the online consultation.", options: ["systematic", "system", "systematically"], answer: 2 },
          { q: "The architects came up with an ___ solution to the lack of space.", options: ["ingenious", "ingenuous", "ingenuity"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Editing for Band 9: fragments, run-ons and small slips",
    notice:
      "Find these in the passage: Speeches can promise everything; a budget must choose. / Spending of this kind is consequently among the easiest to cut, because the costs of cutting it are delayed and diffuse while the savings are immediate and visible. / The question of how those choices are made, and whether they could be made better, has occupied economists for decades / it forces officials to state their assumptions, it allows very different projects to be compared on a common scale, and it makes it harder to justify spending. How does each sentence avoid a fragment, a run-on or an agreement error? This is the checklist you will use on your own writing in the last 3 to 5 minutes of each task.",
    rules: [
      ["Fragment: a clause beginning with because, although, which or for example cannot stand alone", "Spending of this kind is consequently among the easiest to cut, because the costs of cutting it are delayed and diffuse while the savings are immediate and visible.", "Attach the clause to a main clause. Check every sentence that starts with Because, Although, Which, While or For example: is there a main verb with its own subject?"],
      ["Run-on and comma splice: two complete sentences need a full stop, a semicolon or a conjunction", "Speeches can promise everything; a budget must choose.", "A comma alone cannot join two sentences. However, therefore and moreover are adverbs, not conjunctions, so they need a semicolon or a full stop before them."],
      ["Agreement across a long subject", "The question of how those choices are made, and whether they could be made better, has occupied economists for decades", "Find the head noun (the question, the number, the cost) and make the verb agree with it, however long the subject is."],
      ["Parallel structure in lists", "it forces officials to state their assumptions, it allows very different projects to be compared on a common scale, and it makes it harder to justify spending", "Every item in a list must have the same grammatical form. A broken list is one of the slips examiners notice most often at Band 8."],
      ["Small slips: articles, plurals, word forms and prepositions", "a tax cut today is, sooner or later, a cut in spending or an increase in borrowing", "Check uncountable nouns (infrastructure, research, evidence), the before general plurals (spending on schools, not the spending on the schools) and fixed prepositions (invest in, an increase in)."],
    ],
    signals: {
      head: ["Edit in this order (3–5 minutes)", "What to look for"],
      rows: [
        ["1 Sentence boundaries", "every sentence has a main subject and verb; no commas joining sentences"],
        ["2 Agreement", "find the head noun of every long subject; check -s on verbs"],
        ["3 Small slips", "articles, plurals, uncountable nouns, prepositions, spelling of key words"],
        ["4 Task 1 figures", "every number and unit against the chart or table"],
      ],
    },
    trap: [
      { wrong: "Maintenance spending is often cut first. Which means that repairs later cost far more.", right: "Maintenance spending is often cut first, which means that repairs later cost far more.", why: "A which clause that comments on the whole previous sentence must be joined to it with a comma. Alone, it is a fragment, even if it sounds natural in speech." },
      { wrong: "Public money is limited, governments therefore have to set priorities.", right: "Public money is limited; governments therefore have to set priorities.", why: "Therefore is not a conjunction. Two complete clauses joined only by a comma are a comma splice, and examiners count it as an error at every band." },
      { wrong: "The government should invest more money on the public transport.", right: "The government should invest more money in public transport.", why: "Small slips like this do not block communication, but a script with several of them cannot reach Band 9 for Grammatical Range and Accuracy. Invest in; no the before an uncountable noun used in a general sense." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Diagnose the error",
        instruction: "What is wrong with each sentence? Choose the best description.",
        items: [
          { q: "Because maintenance is invisible. It is often cut first.", options: ["a fragment", "a run-on (comma splice)", "a small slip", "no error"], answer: 0 },
          { q: "Budgets are limited, governments have to choose.", options: ["a fragment", "a run-on (comma splice)", "a small slip", "no error"], answer: 1 },
          { q: "The cost of these repairs have risen sharply.", options: ["a fragment", "a run-on (comma splice)", "a small slip", "no error"], answer: 2 },
          { q: "Spending on schools rose, whereas spending on roads fell.", options: ["a fragment", "a run-on (comma splice)", "a small slip", "no error"], answer: 3 },
          { q: "Which means that residents rarely vote for drainage.", options: ["a fragment", "a run-on (comma splice)", "a small slip", "no error"], answer: 0 },
          { q: "The council should invest on better street lighting.", options: ["a fragment", "a run-on (comma splice)", "a small slip", "no error"], answer: 2 },
        ],
      },
      {
        kind: "open",
        title: "B. Fix the sentence boundaries",
        instruction: "Each item contains a fragment or a run-on from a candidate's essay. Rewrite it correctly with as few changes as possible.",
        items: [
          { q: "Many cities have introduced participatory budgeting. Although turnout is often low.", answer: "Many cities have introduced participatory budgeting, although turnout is often low." },
          { q: "Maintenance is often cut first, it is less visible than new construction.", answer: "Maintenance is often cut first because it is less visible than new construction. (or: … first; it is less visible …)" },
          { q: "Governments must reduce borrowing they must also protect essential services.", answer: "Governments must reduce borrowing, but they must also protect essential services." },
          { q: "For example, the new bridge in my city. It cost twice the original estimate.", answer: "For example, the new bridge in my city cost twice the original estimate." },
          { q: "The evaluation was positive, however some residents complained.", answer: "The evaluation was positive; however, some residents complained." },
          { q: "Spending on health rose sharply. Which put pressure on other departments.", answer: "Spending on health rose sharply, which put pressure on other departments." },
        ],
      },
      {
        kind: "open",
        title: "C. Find the small slip",
        instruction: "These sentences come from Band 8 scripts. Each has ONE small slip. Write the corrected sentence.",
        items: [
          { q: "The government spend a large proportion of its budget on pensions.", answer: "The government spends a large proportion of its budget on pensions." },
          { q: "This policy has had a significant affect on local services.", answer: "This policy has had a significant effect on local services." },
          { q: "Most of citizens never read the national budget.", answer: "Most citizens never read the national budget. (or: Most of the citizens …)" },
          { q: "Spending on infrastructures rose by 5% between 2015 and 2020.", answer: "Spending on infrastructure rose by 5% between 2015 and 2020." },
          { q: "The number of residents who voted were very low.", answer: "The number of residents who voted was very low." },
          { q: "In 2025, the spending on maintenance reached its highest level.", answer: "In 2025, spending on maintenance reached its highest level." },
        ],
      },
    ],
  },

  listening: {
    title: "Full practice · Listening Part 4: Protecting public budgets",
    context: "You will hear part of a lecture in a course on public finance. You will hear the recording once only. First you have some time to look at questions 1 to 10.",
    speakers: {
      Lecturer: "male, British, university lecturer in public finance, clear and dryly humorous",
    },
    script: [
      ["Lecturer", "Good afternoon. In the last session we looked at how budgets are drawn up. Today I want to look at a tool that governments use to protect particular kinds of spending from the annual battle over money, and that's ring-fencing. I'll also talk about its close relative, earmarking, and then I'll suggest a compromise that I think deserves more attention than it gets."],
      ["Lecturer", "Let's be clear about terms first. A ring-fenced budget is one that the government has promised not to cut, or at least not to cut below a certain level, whatever happens to spending elsewhere. Earmarking is slightly different. When money is earmarked, the revenue from a particular tax is linked to a particular purpose: a tax on tobacco, say, that goes straight to the health service, or a fuel tax that pays for road maintenance."],
      ["Lecturer", "Why do governments do this? The first argument is predictability. Many public services can only be run well if managers know what money they'll have several years ahead. You can't train a nurse in a year, and you can't run a ten-year programme of school building if the money might vanish in a bad budget round. The second argument is about trust. People tend to accept a tax more readily if they can see exactly what it pays for, which is something you'll remember from the reading on participatory budgeting."],
      ["Lecturer", "So far, so good. The difficulty is what economists call rigidity. A budget is a fixed amount of money, so if you protect one part of it, any cuts have to fall on the rest, and they fall harder. Let me give you an example from our practice data. In one country, the government protected health and pensions during a five-year period of fiscal tightening. Those two areas made up just over half of all spending. The other departments, everything from the courts to libraries to road repair, saw their budgets fall by an average of eighteen per cent. No, let me check my notes. It was twenty-two per cent over the five years, and some of the smaller ones lost nearly a third."],
      ["Lecturer", "And here's the irony. Some of what was cut, road maintenance for example, ended up creating costs for the protected areas. Poorly maintained roads mean more accidents, and more accidents mean more hospital admissions. So protecting health may, at the margin, have increased the demands on health."],
      ["Lecturer", "Earmarked taxes have a different weakness, and it's rather an elegant one. Many of them are designed to change behaviour. A tax on tobacco is meant to make people smoke less. But if it works, revenue falls as behaviour changes, and so the service that depends on that revenue loses money, without anyone ever having decided that it needs less. Put simply: the more successful the tax, the less money it raises."],
      ["Lecturer", "So is there a middle way? I think there is, and it's an old idea borrowed from law: the sunset clause. Protection for a budget is granted, but only for a fixed period, typically five years, after which it lapses automatically unless the legislature actively votes to renew it. That forces a regular, public review of whether the priority still makes sense, without exposing the service to the uncertainty of an annual fight."],
      ["Lecturer", "It isn't a perfect solution. Renewal votes can become a ritual, and a well-organised interest group will usually win them. But it does change the default. Instead of protection lasting forever because nobody gets round to removing it, it lasts only as long as someone is willing to stand up and argue for it. For next week, I'd like you to find one example of an earmarked tax and work out what would happen to the service it funds if the tax achieved its aim completely."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "Full practice · Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. You hear the lecture once. Use the 30 seconds before you listen to predict the type of word for each gap, follow the headings in the notes, and if you miss an answer, move on at once: the next answer is already coming.",
        items: [
          "Ring-fencing: a promise to protect a budget from [[cuts]]",
          "Earmarking: revenue from a particular [[tax]] is linked to a particular purpose",
          "Second argument in favour: people's [[trust]] in what a tax pays for",
          "Unprotected departments: budgets fell by an average of [[twenty-two|22]] per cent over five years",
          "Weakness of earmarked taxes: revenue falls as [[behaviour]] changes",
          "Proposed compromise: a [[sunset]] clause",
        ],
      },
      {
        kind: "choice",
        title: "Full practice · Listening Part 4: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          { q: "Why does the lecturer mention training a nurse?", options: ["to show that some services need to know their funding years in advance", "to argue that health spending should always be protected", "to explain why health budgets are so large"], answer: 0 },
          { q: "What point does the lecturer make about road maintenance?", options: ["It was the only area that was not cut.", "Cutting it may have added to the pressure on a protected service.", "It should be funded entirely by a fuel tax."], answer: 1 },
          { q: "What does the lecturer find ironic about successful earmarked taxes?", options: ["They are more popular than other taxes.", "They are expensive to collect.", "They reduce the funding of the service they support."], answer: 2 },
          { q: "What is the lecturer's view of sunset clauses?", options: ["They are certain to be defeated by interest groups.", "They are an imperfect but useful compromise.", "They should replace ring-fencing for every service."], answer: 1 },
        ],
      },
    ],
  },

  pron: {
    title: "Final fluency check",
    explain: [
      "Fluency at Band 9 does not mean speaking fast. It means speaking at a steady pace, without long searches for words, with pauses that fall at the boundaries of ideas rather than in the middle of a phrase.",
      "Even Band 9 speakers correct themselves, but they do it quickly and naturally: \"six days a week, or rather five and a half\". Avoid \"Sorry, sorry, I made a mistake\": it stops the flow and draws attention to the error. Never go back to correct a small slip that did not affect the meaning.",
      "If you need a moment to think, use a short natural phrase (That's an interesting one. / Let me think about that for a second.) once, not before every answer. Record a full practice test, listen once for long pauses and once for repeated fillers, and fix only those.",
    ],
    drill: [
      "It's open six days a week, | or rather five and a half.",
      "It was eighteen per cent. | No, | twenty-two.",
      "That's an interesting one. | I'd say it depends on the service.",
      "The short answer is yes. | The longer answer is more complicated.",
      "If I were deciding, | I wouldn't ask for anything dramatic.",
      "pound for pound, | or I suppose dong for dong, | it would do more good.",
      "What I mean is | that prevention never looks urgent.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which sounds most fluent?",
        instruction: "Read the options aloud. Choose the one a Band 9 speaker would be most likely to say.",
        items: [
          { q: "Correcting a fact", options: ["It's open six days. No, no, sorry, sorry, uh, five and a half days.", "It's open six days a week, or rather five and a half.", "It's open six days a week. Sorry. I made a mistake. It is five and a half days."], answer: 1 },
          { q: "Starting a difficult Part 3 answer", options: ["Uh, uh, um, yes.", "That is a very good question and I have never thought about it before in my life.", "That's an interesting one. I'd say it depends on what kind of spending we mean."], answer: 2 },
          { q: "Finding a word you have forgotten", options: ["the thing that stops flooding, the barrier, I mean", "the, the, the, um, I forget the word", "the flood, flood, flood, flood wall"], answer: 0 },
          { q: "A small slip that did not affect meaning", options: ["Carry on without correcting it.", "Stop and repeat the whole sentence correctly.", "Apologise and explain the grammar rule."], answer: 0 },
          { q: "Where should the pause fall?", options: ["The biggest | problem is that prevention never looks urgent.", "The biggest problem | is that prevention never looks urgent.", "The biggest problem is that | prevention never | looks urgent."], answer: 1 },
          { q: "Ending a long turn", options: ["So, that's all. Finish.", "So that's why I think it deserves more money.", "That is the end of my talk, thank you for listening to me."], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Where do you live at the moment, and how long have you lived there?",
      "Do you use public transport often? Why or why not?",
      "Is there anything you would like to change about your local area?",
      "Do you think you will live in the same area in ten years' time?",
    ],
    card: {
      cue: "Describe a public service or facility in your area that you think deserves more money.",
      points: ["what it is and where it is", "how you know about it", "what its problems are"],
      explain:
        "and explain why you think it should receive more money. Full test conditions: Part 1 takes 4 to 5 minutes, so give two or three natural sentences per answer, not speeches. In your Part 2 minute, write five short notes in the order you will use them, and plan your last sentence so you finish clearly. In Part 3, show what you have practised in this course: a direct answer, a reason, an example, a qualification, and precise vocabulary used naturally. If you make a small slip, keep going; if you say something wrong, correct it in a few words and move on.",
    },
    notes: [
      "ward health station, five minutes away; grandmother monthly",
      "routine work: vaccinations, blood pressure, advice",
      "one doctor, two nurses, forty in the queue, old equipment",
      "prevention cheaper than cure; central hospitals overcrowded",
      "ask: second doctor, evening hours, modern equipment",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about the health station in my ward, which is a small public clinic about five minutes' walk from my flat, and which I think deserves considerably more money than it gets.\n\nIt's a fairly modest two-storey building, open six days a week, or rather five and a half, since it closes at midday on Saturdays. It doesn't treat serious illnesses. What it does is the routine work: children's vaccinations, blood pressure checks for older residents, advice for new parents, that kind of thing. My grandmother goes there every month to have her blood pressure measured, and that's how I've got to know it quite well.\n\nThe problem is that it's badly stretched. When I took her last time, there was one doctor and two nurses for a queue of perhaps forty people, and some of the equipment looked older than I am. The waiting area has a few plastic chairs and no air conditioning, which in July is quite an ordeal for someone in her eighties.\n\nWhy do I think it should get more money? Mainly because it's where prevention happens, and prevention is almost always cheaper than cure. If a ward clinic picks up high blood pressure early, that's one fewer stroke patient arriving at a central hospital a few years later, and the big hospitals in Hà Nội are already overcrowded. The trouble is that you can't see a stroke that didn't happen, so this kind of spending never looks urgent.\n\nIf I were deciding, I wouldn't ask for anything dramatic: a second doctor, longer opening hours in the evening so that working people can come, and some up-to-date equipment. It's not glamorous, and nobody would ever cut a ribbon to open it, but I suspect that pound for pound, or I suppose dong for dong, it would do more good than most of the new buildings going up around the city.",
    },
    part3: [
      "How should governments decide which public services to spend money on?",
      "Is it better for public money to be spent on new projects or on maintaining what already exists?",
      "Should ordinary citizens have more say in how public money is spent?",
      "Why do people often support public spending in general but dislike paying taxes?",
    ],
    phrases: [
      "… deserves considerably more money than it gets.",
      "What it does is …",
      "The problem is that it's badly stretched.",
      "Mainly because …",
      "The trouble is that you can't see …",
      "If I were deciding, I wouldn't …",
      "It's not glamorous, but I suspect that …",
      "pound for pound, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Line graph (timed: 20 minutes)",
        task: 1,
        prompt:
          "The line graph shows public spending on three types of infrastructure work in one country between 2000 and 2025, in billions of dollars (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Public spending on infrastructure ($ billion)",
          head: ["Type of work", "2000", "2005", "2010", "2015", "2020", "2025"],
          rows: [
            ["New construction", "18", "22", "26", "21", "24", "27"],
            ["Routine maintenance", "12", "13", "9", "8", "10", "14"],
            ["Emergency repairs", "2", "2.5", "4", "6.5", "6", "4"],
          ],
        },
        target: "180–200 words in 20 minutes (at least 150 in the test)",
        plan: [
          { role: "Minutes 0–3: plan", idea: "Find the overview before you write a word", develop: ["new construction always largest", "after 2005: maintenance and emergency repairs move in opposite directions"] },
          { role: "Introduction and overview", idea: "Paraphrase; two main features, no figures", develop: ["three types of infrastructure work → new construction, routine maintenance and emergency repairs"] },
          { role: "Body 1", idea: "New construction", develop: ["18 → 26 (2010), dip to 21 (2015), peak 27 (2025)"] },
          { role: "Body 2 and minutes 17–20: edit", idea: "The other two lines together, then check every figure", develop: ["maintenance 12, 13 → 9 → low of 8 (2015) → 10 → 14", "emergency 2 → peak 6.5 (2015), more than tripled → 6 → 4", "edit: sentence boundaries, agreement, slips, figures"] },
        ],
        model:
          "The line graph shows how much one country spent on three types of public infrastructure work, namely new construction, routine maintenance and emergency repairs, at five-year intervals between 2000 and 2025.\n\nOverall, new construction was consistently the largest category of spending. The most notable feature, however, is that after 2005 the other two categories moved in broadly opposite directions: emergency repairs rose while maintenance was being cut, and fell once maintenance recovered.\n\nSpending on new construction increased from $18 billion in 2000 to $26 billion in 2010, dipped to $21 billion in 2015 and then climbed to a peak of $27 billion in 2025.\n\nMaintenance spending, which stood at $12 billion in 2000 and $13 billion in 2005, was cut to $9 billion in 2010 and reached a low of $8 billion five years later. Meanwhile, the cost of emergency repairs more than tripled between 2000 and 2015, from $2 billion to a peak of $6.5 billion. Over the final decade, this trend reversed: maintenance spending recovered to $10 billion in 2020 and $14 billion in 2025, its highest level in the period, while emergency repairs fell back to $6 billion and then $4 billion.",
        trap: "Under time pressure, candidates at Band 8 lose marks in two ways: they explain causes the graph does not show (\"because the government cut maintenance, repairs rose\"), and they copy one figure wrongly. Report the relationship (\"moved in opposite directions\") without claiming a cause, and keep the last 3 minutes to check every figure and unit against the data, then sentence boundaries, agreement and small slips.",
      },
      {
        label: "Writing Task 2 · Advantages and disadvantages (timed: 40 minutes)",
        task: 2,
        prompt:
          "In some cities, residents are allowed to vote directly on how a small part of the local government budget is spent. Do the advantages of this approach outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words in 40 minutes (at least 250 in the test)",
        plan: [
          { role: "Minutes 0–5: position and plan", idea: "Advantages clearly outweigh the disadvantages, on two conditions", develop: ["share stays small; some decisions stay with experts"] },
          { role: "Minutes 5–35: write", idea: "Advantages, then disadvantages shown to be manageable", develop: ["local knowledge; trust in public spending", "low turnout; invisible needs such as pipes → solved by design"] },
          { role: "Minutes 35–40: edit", idea: "Check the position is the same in every paragraph, then edit", develop: ["fragments, run-ons, agreement, articles, prepositions"] },
        ],
        model:
          "In a growing number of cities, residents are invited to decide directly how a small share of the local budget is spent, usually by proposing and voting on neighbourhood projects. Although the approach has genuine weaknesses, I believe its advantages clearly outweigh them, provided that the share involved remains modest and that certain decisions are left to experts.\n\nThe most obvious benefit is that residents know their own streets. Officials working from a central office may be unaware that a particular junction is dangerous after dark or that a footpath floods every rainy season; the people who use them every day are not. Projects chosen by residents therefore tend to be small, practical and well used. A second, less obvious advantage concerns trust. When people can see a pavement or a playground that exists because their neighbourhood voted for it, the connection between the taxes they pay and the services they receive becomes concrete, and they are more likely to accept the case for public spending in general.\n\nThe disadvantages are real but manageable. Turnout at such votes is often low, which means that the outcome may reflect the preferences of a committed minority rather than those of the whole community. More seriously, residents are poorly placed to judge needs they cannot see, such as the condition of underground pipes, and a scheme that relied entirely on local votes would neglect precisely the maintenance that prevents expensive failures later. Neither problem, however, is an argument against participation as such. Both can be addressed by limiting direct votes to a small proportion of the budget and by keeping essential infrastructure under professional control.\n\nOn balance, then, letting residents decide part of the budget is well worth doing. Its drawbacks are largely matters of design, whereas its benefits, a better use of local knowledge and a stronger sense that public money belongs to the public, are difficult to achieve in any other way.",
        trap: "\"Do the advantages outweigh the disadvantages?\" needs a verdict, not two balanced lists. Give it in the introduction, show why the disadvantages are smaller or manageable, and repeat the same verdict in the conclusion. In the last five minutes, edit in a fixed order: sentence boundaries, agreement, articles and prepositions.",
      },
    ],
  },

  study: {
    grammar: [
      ["semicolon instead of a comma splice", "Speeches can promise everything; a budget must choose.", "two complete clauses, closely linked"],
      ["because clause attached to a main clause", "Spending of this kind is consequently among the easiest to cut, because the costs of cutting it are delayed and diffuse while the savings are immediate and visible.", "a because clause never stands alone"],
      ["agreement across a long subject", "The question of how those choices are made, and whether they could be made better, has occupied economists for decades", "the head noun (question) decides the verb (has)"],
      ["which clause joined with a comma", "Turnout at such votes is often low, which means that the outcome may reflect the preferences of a committed minority", "a comment on the whole clause, attached, not a fragment"],
    ],
    vocab: [
      ["prestigious", "admired because it is impressive"],
      ["conceal", "hide"],
      ["diffuse", "spread out and hard to notice"],
      ["downturn", "a period when the economy falls"],
      ["trade-off", "a balance between two things you cannot both have"],
      ["by default", "because nobody decided otherwise"],
      ["ring-fence", "protect money for one purpose"],
      ["earmark", "set money aside for a particular use"],
    ],
    phrases: [
      "the most honest statement a government makes about its priorities",
      "bring order to the process",
      "on a common scale",
      "delayed and diffuse",
      "at the margin",
      "made knowingly rather than by default",
      "the loudest voice in the room",
      "pound for pound",
    ],
    sentences: [
      "A flood barrier that works produces no flood, and therefore no headlines",
      "Put simply: the more successful the tax, the less money it raises.",
      "The trouble is that you can't see a stroke that didn't happen, so this kind of spending never looks urgent.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use ONE word in each gap.",
      items: [
        "Maintenance is often cut first, [[which]] means that repairs later cost far more.",
        "Budgets are limited; [[therefore|consequently|thus]], governments have to set priorities.",
        "The number of residents who voted [[was]] lower than expected.",
        "The council plans to invest more [[in]] street lighting.",
        "Funding for school meals has been [[ring-fenced]], so it cannot be cut.",
        "Part of the fuel tax is [[earmarked]] for road repairs.",
        "Spending on prevention is often cut in an economic [[downturn]].",
        "Every budget involves a [[trade-off]] between competing priorities.",
        "The protection will [[lapse]] after five years unless it is renewed.",
        "The final figure may [[conceal]] judgements that ought to be made openly.",
      ],
    },
  ],

  vnTip:
    "Đây là bài cuối của khóa học. Vào ngày thi, hãy làm theo một kế hoạch cố định: Reading 20 phút cho mỗi bài đọc, không dừng quá 90 giây ở một câu; Listening đọc trước câu hỏi và bỏ qua ngay câu đã lỡ; Writing Task 1 trong 20 phút, Task 2 trong 40 phút, luôn chừa 3–5 phút để tự sửa theo thứ tự: ranh giới câu (câu cụt, câu nối bằng dấu phẩy), hòa hợp chủ ngữ và động từ, mạo từ, số nhiều và giới từ. Ở Band 9, giám khảo không tìm những từ \"đao to búa lớn\" mà tìm sự chính xác và tự nhiên. Khi nói, nếu lỡ sai một lỗi nhỏ, hãy tiếp tục; nếu nói sai thông tin, sửa ngắn gọn (\"or rather…\") rồi nói tiếp.",
};
