/** Academic IELTS Band 7–8, Unit 12, "Ready for Band 8". The course's final full-practice unit. Original material. The cities, schemes, research and all data are invented. */
import type { CourseUnit } from "../types";

export const I7_12: CourseUnit = {
  level: "I7",
  no: 12,
  code: "I7-12",
  title: "Ready for Band 8",
  theme: "Society and public priorities",
  topic: "society",
  ielts: "Full practice: Reading Passage 3, Listening Part 4, Task 1 and Task 2, Speaking Parts 1–3",
  goals: [
    "complete a timed Passage 3 with Yes / No / Not Given, summary completion and multiple choice questions in 20 minutes",
    "complete a full set of Listening Part 4 notes on a lecture without a break",
    "remove the errors that keep good Band 7 writing below Band 8: comma splices, fragments and misplaced commas",
    "speak fluently through a full Speaking test, correcting small slips quickly and naturally",
    "write a Task 1 report on two pie charts in 20 minutes and a Task 2 opinion essay in 40 minutes",
    "use a personal checklist from the whole course to plan the final weeks before the test",
  ],

  warmup: {
    intro: "This unit is a full practice test at Band 8 level, with strategy notes that pull the course together. Before you start, discuss these questions with a partner.",
    questions: [
      "Which part of the test has improved most for you during this course? What made the difference?",
      "Which question type or task still costs you the most marks?",
      "If you were in charge of your city's budget for a year, what would you spend more on, and what would you spend less on?",
    ],
  },

  reading: {
    title: "A say in the spending",
    lead: "A growing number of cities let residents decide directly how part of the public budget is spent. The writer asks what these schemes achieve, and what they cannot do.",
    paras: [
      "Every public budget is, in the end, a list of priorities. Money spent on a new bridge cannot also be spent on a clinic, and an hour of a council's time devoted to parking is an hour not devoted to schools. Because public funds are finite, every allocation involves a trade-off, and for most of modern history those trade-offs have been made by elected representatives and the officials who advise them. Over the past three decades, however, a growing number of cities around the world have experimented with a different arrangement, known as participatory budgeting, in which residents decide directly how a portion of public money is spent. Its supporters describe it as a cure for public distrust. The reality, I shall argue, is more modest, but also more interesting.",
      "The details vary, but most schemes follow a similar cycle. Residents first propose projects at neighbourhood meetings or online. Volunteers then work with council staff to turn the most popular ideas into costed proposals, and engineers assess their feasibility. Finally, residents vote, and the winning projects are funded from a fixed sum, typically between one and five per cent of the city's capital budget, until the money runs out. In Kestrel Bay, a coastal city of about 300,000 people that adopted the model in 2016, the first round attracted over 900 proposals, ranging from a skate park to solar lighting for a fishing harbour.",
      "The benefits most often claimed concern trust. In Kestrel Bay, the proportion of residents who agreed that the council 'spends public money sensibly' rose from 31 per cent before the scheme to 48 per cent five years later. Supporters also point to a kind of practical knowledge that residents possess and officials lack: the people who walk a street every night know better than any consultant which corner needs a light. Many of the projects chosen are, in consequence, small and tangible, and they are usually completed quickly, which allows residents to see the results of their votes within a year.",
      "Turnout, however, is the first difficulty; in most schemes, fewer than one adult in ten takes part. Those who do are rarely a cross-section of the population. In Kestrel Bay, homeowners over fifty-five made up a third of voters but less than a fifth of residents, while young people renting their homes, and those working evening shifts, were barely represented at all. Because the people who vote decide the outcome, the results can be skewed towards the concerns of the already well organised: in the scheme's second year, three car parks were funded, while a proposal for later bus services, popular in surveys of younger residents, failed to win enough votes.",
      "A second, subtler problem is that voting favours the visible over the necessary. A new playground can be photographed and opened with a ribbon; the replacement of a corroded water main cannot, even though the consequences of neglecting it may be far more serious. As one engineer remarked, nobody votes for a pipe. Several cities have responded by ring-fencing maintenance so that it is not on the ballot at all, which seems sensible but raises an awkward question. If the most important spending decisions must be protected from the residents' vote, what exactly is the vote for?",
      "Neither problem is necessarily fatal. In one district of a large Vietnamese city, organisers who were concerned about low participation among young people introduced voting by phone, set up evening polling stations at markets and outside factory gates, and reserved a quarter of the budget for projects proposed by residents under thirty. Over three years, turnout among people in their twenties rose from four per cent to seventeen per cent. The district also invited a randomly selected panel of residents to spend two weekends examining the long-term repair needs of local schools, and the panel's recommendations were added to the ballot alongside the residents' own ideas. Careful design, in other words, can correct some of the distortions that simple voting creates.",
      "Even so, it would be unwise to expect participatory budgeting to replace the ordinary machinery of government. The largest trade-offs a city faces, between a new hospital and a metro line, for example, or between lower taxes and better services, involve sums and timescales far beyond what a neighbourhood vote can handle, and they require the kind of public scrutiny that only elected bodies, accountable at the next election, can provide. Where the schemes do have real value is less obvious. In surveys conducted after each round, participants who had been asked to rank competing projects within a fixed budget became markedly more understanding of the council's own decisions. Deliberation, it seems, teaches what no public information campaign can: that every choice to fund one thing is also a choice not to fund another.",
      "This suggests that the success of participatory budgeting should be judged not only by what it builds but by what it teaches. A scheme that funds a handful of playgrounds while leaving its participants with a clearer grasp of why the city cannot afford everything may do more for the legitimacy of local government than one that simply spends more money. As a supplement to representative decision-making, it has much to offer. As a substitute, it would fail the very people who have least time to attend a meeting.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "Full practice · Reading Passage 3: Yes / No / Not Given",
        instruction:
          "Timed practice: allow 20 minutes for the whole passage and all 13 questions. Skim it first (2–3 minutes) for the writer's argument: the first and last paragraphs usually state it. Then answer: do the statements agree with the views of the writer? Write YES, NO or NOT GIVEN. Questions follow the order of the passage. Remember the course rule: NO needs a clear contradiction of the writer's view; NOT GIVEN means the writer says nothing on that exact point.",
        items: [
          { q: "Participatory budgeting has been shown to cure public distrust of local government.", answer: "NO" },
          { q: "Protecting maintenance from the residents' vote creates a difficulty for the idea of the vote itself.", answer: "YES" },
          { q: "The scheme in the Vietnamese district was later copied by other districts in the same city.", answer: "NOT GIVEN" },
          { q: "Neighbourhood votes are not a suitable way to choose between very large projects such as hospitals and metro lines.", answer: "YES" },
          { q: "Public information campaigns explain the need for trade-offs better than participatory budgeting does.", answer: "NO" },
        ],
      },
      {
        kind: "gaps",
        title: "Full practice · Reading Passage 3: Summary completion",
        instruction:
          "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer. Find the paragraph the summary comes from, then predict the type of word each gap needs before you look; copy the words exactly, with the same spelling.",
        items: [
          "Volunteers and council staff turn the most popular ideas into [[costed proposals]].",
          "Engineers then check the [[feasibility]] of each proposal.",
          "Winning projects are paid for from a fixed part of the city's [[capital budget]].",
          "In one Vietnamese district, a quarter of the budget was reserved for projects proposed by residents under [[thirty|30]].",
        ],
      },
      {
        kind: "choice",
        title: "Full practice · Reading Passage 3: Multiple choice",
        instruction:
          "Choose the correct letter, A, B or C. Eliminate options that are true in the world but not stated, and options that use the passage's words with a different meaning. If time is short, guess: there is no penalty for a wrong answer.",
        items: [
          { q: "What does the example of the bus services proposal illustrate?", options: ["Younger residents' preferences can lose out when they do not vote.", "Most residents prefer car parks to public transport.", "Surveys are a poor guide to what residents want."], answer: 0 },
          { q: "What does the writer mean by 'nobody votes for a pipe'?", options: ["Residents do not understand engineering.", "Essential but invisible work rarely attracts votes.", "Water supply should be left to engineers."], answer: 1 },
          { q: "The measures taken in the Vietnamese district show that", options: ["low participation cannot be solved.", "panels of residents are better than votes.", "good design can reduce some weaknesses of simple voting."], answer: 2 },
          { q: "What is the writer's overall view of participatory budgeting?", options: ["It should gradually take over most spending decisions.", "It is a useful addition to representative government but not a replacement for it.", "It costs more than it achieves."], answer: 1 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["finite", "adj", "limited; existing only in a certain amount", "Clean water is a finite resource, so it must be managed carefully."],
      ["allocation", "noun", "the act of giving an amount of money or resources for a particular purpose", "The allocation of funds to rural schools has doubled."],
      ["trade-off", "noun", "a balance between two things you cannot have at the same time", "There is always a trade-off between low fares and frequent services."],
      ["feasibility", "noun", "the degree to which something can be done in practice", "A feasibility study showed that the bridge could not be built for that price."],
      ["tangible", "adj", "real and easy to see or measure", "Residents want tangible improvements, not more promises."],
      ["turnout", "noun", "the number of people who vote or attend an event", "Turnout at the meeting was lower than expected because of the rain."],
      ["skew", "verb", "change something so that it is no longer accurate or fair", "A small sample of wealthy respondents skewed the results of the survey."],
      ["ring-fence", "verb", "protect money so that it can only be used for one purpose", "The government has ring-fenced funding for mental health services."],
      ["scrutiny", "noun", "careful and detailed examination", "Large contracts should be open to public scrutiny."],
      ["accountable", "adj", "responsible for your decisions and expected to explain them", "Officials must be accountable for how public money is spent."],
      ["deliberation", "noun", "careful discussion before a decision is made", "After long deliberation, the panel recommended repairing the old school."],
      ["legitimacy", "noun", "the quality of being fair, accepted and based on the right to make decisions", "Transparent elections give a council greater legitimacy."],
      ["overrun", "noun", "an amount of money or time that is more than was planned", "The museum's cost overrun forced the city to delay other projects."],
      ["contingency", "noun", "an amount kept for problems that may happen", "Always include a contingency in a building budget."],
      ["safeguard", "noun", "something that protects against harm or loss", "Independent audits are an important safeguard against waste."],
      ["prioritise", "verb", "decide which things are most important and deal with them first", "With a small budget, the ward had to prioritise drainage over new pavements."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Because public money is [[finite]], every new project means less money for something else.",
          "Engineers carried out a [[feasibility]] study before the vote.",
          "[[Turnout]] was highest among retired homeowners.",
          "The results were [[skewed]] towards the views of older residents.",
          "The council [[ring-fenced]] the maintenance budget so that it could not be cut.",
          "The project ran into a cost [[overrun]] of almost forty per cent.",
          "Elected officials are [[accountable]] to voters at the next election.",
          "In a crisis, governments must [[prioritise]] the most urgent needs.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "Large contracts should be subject to public ___.", options: ["scrutiny", "scrutinise", "scrutinising"], answer: 0 },
          { q: "Every budget decision involves a difficult ___.", options: ["trade-in", "trade-off", "trade-up"], answer: 1 },
          { q: "The scheme has given local government greater ___ in the eyes of residents.", options: ["legitimate", "legitimately", "legitimacy"], answer: 2 },
          { q: "Wise planners always build a ___ into the budget.", options: ["contingency", "contingent", "contingently"], answer: 0 },
          { q: "Residents prefer projects with ___ results, such as new lights.", options: ["tangled", "tangible", "tangent"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Accuracy at Band 8: commas, fragments and run-ons",
    notice:
      "At Band 8, most of your sentences should be completely free of errors, and punctuation errors count against you. Find these sentences in the passage and say what the punctuation does in each: Turnout, however, is the first difficulty; in most schemes, fewer than one adult in ten takes part. / In Kestrel Bay, a coastal city of about 300,000 people that adopted the model in 2016, the first round attracted over 900 proposals. / Because the people who vote decide the outcome, the results can be skewed towards the concerns of the already well organised. / If the most important spending decisions must be protected from the residents' vote, what exactly is the vote for?",
    rules: [
      ["two full sentences: full stop, semicolon or conjunction, never a comma alone", "Turnout, however, is the first difficulty; in most schemes, fewer than one adult in ten takes part.", "A comma between two independent clauses is a run-on (a comma splice). Use a semicolon when the ideas are closely linked, or join them with and, but, so, while or whereas."],
      ["however, therefore, moreover are adverbs, not conjunctions", "Many cities use the scheme; however, turnout is low.", "After a comma, however cannot join two clauses. Put a semicolon or full stop before it, or move it inside the clause: Turnout, however, is low."],
      ["a subordinate clause cannot stand alone (fragment)", "Because the people who vote decide the outcome, the results can be skewed towards the concerns of the already well organised.", "Because …, Although …, While …, Which … and Such as … need a main clause. Put a comma after an introductory clause or a long introductory phrase."],
      ["commas round extra (non-defining) information, none round defining information", "In Kestrel Bay, a coastal city of about 300,000 people that adopted the model in 2016, the first round attracted over 900 proposals.", "The commas mark information that could be removed. A clause that tells you WHICH one (the projects that residents choose) has no commas."],
      ["no comma between a subject and its verb, or before a that-clause", "The main difficulty is that few people vote.", "Wrong: The main difficulty, is that … / Research shows, that … However long the subject is, no comma separates it from its verb."],
    ],
    trap: [
      { wrong: "Participatory budgeting is popular, however, turnout is often low.", right: "Participatory budgeting is popular; however, turnout is often low.", why: "however cannot join two clauses with commas. This comma splice is one of the commonest errors in Band 7 essays." },
      { wrong: "Many projects are small. Such as playgrounds and street lights.", right: "Many projects are small, such as playgrounds and street lights.", why: "Such as … has no verb, so it is a fragment. Join it to the sentence before." },
      { wrong: "The money that is lost to overruns, could be spent on clinics.", right: "The money that is lost to overruns could be spent on clinics.", why: "A long subject still takes no comma before its verb. Vietnamese writers often add a comma where they would pause in speech." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Correct, run-on or fragment?",
        instruction: "Read each sentence from a candidate's essay. Is it correct, a run-on (two clauses joined wrongly) or a fragment (not a full sentence)?",
        items: [
          { q: "Turnout was low, most voters were over fifty-five.", options: ["correct", "run-on", "fragment"], answer: 1 },
          { q: "Which means that young people are under-represented.", options: ["correct", "run-on", "fragment"], answer: 2 },
          { q: "Although the scheme is popular, it reaches few people.", options: ["correct", "run-on", "fragment"], answer: 0 },
          { q: "The council funded three car parks; the bus proposal failed.", options: ["correct", "run-on", "fragment"], answer: 0 },
          { q: "For example, the replacement of old water pipes.", options: ["correct", "run-on", "fragment"], answer: 2 },
          { q: "The tunnel finished on budget this is almost unheard of.", options: ["correct", "run-on", "fragment"], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "B. Which sentence is punctuated correctly?",
        instruction: "Choose the correctly punctuated sentence, A, B or C.",
        items: [
          { q: "Sentence 1", options: ["Kestrel Bay, which adopted the model in 2016, received 900 proposals.", "Kestrel Bay which adopted the model in 2016, received 900 proposals.", "Kestrel Bay, which adopted the model in 2016 received 900 proposals."], answer: 0 },
          { q: "Sentence 2", options: ["The projects, that residents choose, are usually small.", "The projects that residents choose are usually small.", "The projects that residents choose, are usually small."], answer: 1 },
          { q: "Sentence 3", options: ["Research shows, that most projects go over budget.", "Research shows that, most projects go over budget.", "Research shows that most projects go over budget."], answer: 2 },
          { q: "Sentence 4", options: ["When residents rank projects they become, more understanding.", "When residents rank projects, they become more understanding.", "When residents rank projects they become more understanding, of the council."], answer: 1 },
          { q: "Sentence 5", options: ["The scheme is cheap; moreover, it is quick to run.", "The scheme is cheap, moreover, it is quick to run.", "The scheme is cheap moreover it is quick to run."], answer: 0 },
          { q: "Sentence 6", options: ["Cities have a choice, they can raise taxes or cut services.", "Cities have a choice they can raise taxes or cut services.", "Cities have a choice: they can raise taxes or cut services."], answer: 2 },
        ],
      },
      {
        kind: "open",
        title: "C. Edit the candidate's sentences",
        instruction: "These sentences come from Band 7 essays. Each has one punctuation or sentence-structure error. Rewrite it correctly.",
        items: [
          { q: "Governments have limited budgets, therefore they must set priorities.", answer: "Governments have limited budgets; therefore, they must set priorities. (or: …budgets, so they must set priorities.)" },
          { q: "Because most voters are older homeowners. Their concerns dominate.", answer: "Because most voters are older homeowners, their concerns dominate." },
          { q: "The main reason why projects cost more than planned, is optimism.", answer: "The main reason why projects cost more than planned is optimism." },
          { q: "Public money is finite, it must be spent carefully.", answer: "Public money is finite, so it must be spent carefully. (or: Public money is finite; it must be spent carefully.)" },
          { q: "Many people support the scheme. While others think it is a waste of time.", answer: "Many people support the scheme, while others think it is a waste of time." },
          { q: "Hà Nội which is the capital has many large public projects.", answer: "Hà Nội, which is the capital, has many large public projects." },
        ],
      },
    ],
  },

  listening: {
    title: "Full practice · IELTS Listening Part 4: why big projects cost more than planned",
    context: "You will hear the final lecture of a public policy module, on why large public projects so often go over budget. There is no break in Part 4. First you have some time to look at questions 1 to 10.",
    speakers: {
      Lecturer: "female, Australian, university lecturer in public policy, clear and lively",
    },
    script: [
      ["Lecturer", "Good afternoon. In this final lecture of the module, I want to look at a problem that affects public priorities in almost every country, and that's the tendency of large public projects to cost far more than planned. Metro lines, bridges, stadiums, hospitals: the pattern is remarkably consistent."],
      ["Lecturer", "Let me start with some figures. Our research group examined two hundred and fifty projects completed in twenty countries over the past thirty years. When we began, we expected that perhaps six in ten would turn out to have gone over budget. In fact, the final figure was eight in ten, and the average cost overrun was around forty per cent. Interestingly, the worst category wasn't bridges or roads, as many people assume. It was computer systems, things like national databases and online tax services, where the average overrun was closer to seventy per cent."],
      ["Lecturer", "So why does this keep happening? The research identifies three main explanations. The first is optimism bias. Planners, like the rest of us, tend to imagine the best case: that the weather will be kind, the suppliers will deliver on time and nothing unexpected will be found in the ground. Crucially, they sincerely believe their estimates. Nobody is lying."],
      ["Lecturer", "The second explanation is less comfortable. It's what researchers call strategic misrepresentation. Here, costs are kept deliberately low, because a cheaper-looking project is more likely to win approval from a ministry or a council. Once construction has begun, of course, it's very hard to stop, so the true cost only emerges when it's too late to change course."],
      ["Lecturer", "The third is sometimes called uniqueness bias. Planners often see their project as one of a kind, and so they ignore the experience of similar projects elsewhere. Every metro line is different, they argue, so what happened in another city doesn't apply."],
      ["Lecturer", "The result is that each project team learns its lessons alone. When the project ends, the team breaks up, and the next team starts again from the beginning, with the same hopeful assumptions and, very often, the same mistakes."],
      ["Lecturer", "What can be done? The most promising remedy tackles that third problem directly. It's called reference class forecasting. Instead of building the estimate up from the bottom, you start by asking what actually happened to a large group of similar past projects, and you adjust your budget accordingly. In one city we studied, the engineers wanted to add a contingency of twenty per cent to the budget for a new road tunnel. The review team, looking at comparable tunnels, insisted on thirty per cent. The tunnel finished on budget, which, for a tunnel, is almost unheard of."],
      ["Lecturer", "A second remedy is to build in modules rather than as one giant project. A regional school-building programme we looked at used a single design, repeated across dozens of sites. Because the builders learned something from each school, the cost per classroom fell by about a quarter between the first schools and the last."],
      ["Lecturer", "And third, contracts can be written so that builders share the risk, rather than passing every extra cost back to the public. That gives them a real incentive to keep to the budget, and it's a useful safeguard against strategic misrepresentation in particular."],
      ["Lecturer", "None of these remedies is new, by the way. What is new is the quantity of data we now have on past projects, which makes it much harder for anyone to claim that their project is the exception."],
      ["Lecturer", "Let me finish by bringing this back to priorities. It's tempting to see cost overruns as a technical matter for engineers and accountants. But every dollar lost to an overrun is a dollar that can't be spent on a clinic, a classroom or a bus route. In other words, each overrun quietly takes money from other priorities, and usually without any public debate at all. That's why I'd argue that governments must prioritise realistic budgets, even when realistic budgets are harder to get approved."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "Full practice · IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Use the reading time to underline the headings and predict each answer. The lecturer will say several numbers and several categories, so wait for the one that matches the note exactly. If you miss an answer, leave it and move on to the next heading: never let one gap cost you three.",
        items: [
          "Study of 250 projects: [[eight|8]] in ten went over budget",
          "Category with the largest average overrun: [[computer]] systems",
          "Optimism bias: planners sincerely believe their [[estimates]]",
          "Strategic misrepresentation: costs kept low to win [[approval]]",
          "Uniqueness bias: planners ignore the [[experience]] of similar projects",
          "Reference class forecasting: road tunnel given a contingency of [[thirty|30]] per cent",
          "Modules: one [[design]] repeated across many school sites",
          "Result: cost per classroom fell by about a [[quarter]]",
          "Contracts: builders share the [[risk]]",
          "Each overrun takes money from other [[priorities]], usually without public debate",
        ],
      },
    ],
  },

  pron: {
    title: "Fluency and self-correction",
    explain: [
      "The Band 8 descriptor for Fluency allows occasional repetition and self-correction. What lowers the score is hesitating in the middle of a phrase and restarting whole sentences. Pause at the end of a thought group (after a clause or a phrase), not inside it.",
      "When you make a slip, correct only the wrong word, quickly, with a short marker, and stress the new word: It started in twenty SIXteen, sorry, twenty FIFteen. 'Or rather' and 'I mean' are natural; a long apology or starting the sentence again is not.",
      "When you need time to think in Part 3, use a short phrase that means something (Well, that's a difficult one; I suppose it depends on …) instead of silence or 'ừm', and use each phrase only once or twice in the whole test.",
    ],
    drill: [
      "It started in twenty SIXteen, | sorry, | twenty FIFteen.",
      "About a third, | or rather a QUARter, | of the voters were over fifty-five.",
      "They built three car parks, | I mean | three PLAYgrounds.",
      "Well, | that's a difficult one. | I suppose it depends on the city.",
      "The main problem | is that most people | never take part.",
      "What I'm trying to say is | that every choice | has a cost.",
      "It's less about the money, | if that makes sense, | and more about trust.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Fluent or not?",
        instruction: "Read each option aloud. Choose the most fluent and natural answer.",
        items: [
          { q: "Which self-correction sounds most natural?", options: ["It cost forty million, sorry, fifty million.", "It cost forty million. Sorry, sorry, I made a mistake, let me start again. It cost fifty million.", "It cost forty, fifty, forty million."], answer: 0 },
          { q: "Where is the most natural place to pause?", options: ["The main problem | with the scheme is that very few people vote.", "The main problem with the scheme | is that very few people vote.", "The main | problem with the scheme is that very few | people vote."], answer: 1 },
          { q: "Which is the best way to gain thinking time in Part 3?", options: ["staying silent for five seconds", "Um, um, um, I think, um …", "That's an interesting question. I suppose it depends on …"], answer: 2 },
          { q: "In 'three car parks, I mean three playgrounds', which word carries the main stress?", options: ["mean", "playgrounds", "three"], answer: 1 },
          { q: "Which correction of a wrong word is most natural?", options: ["The council, or rather the district, paid for it.", "The council, no, no, no, the district paid for it.", "The council paid, the, the district paid for it."], answer: 0 },
          { q: "Which is NOT a good fluency habit?", options: ["pausing at the end of a clause", "restarting every sentence after a small mistake", "using a short thinking phrase once or twice"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Let's talk about where you live. What do you like most about your neighbourhood?",
      "Is there anything you would like to change about it?",
      "Do you often use public places such as libraries or parks?",
      "How do you usually find out what is happening in your local area?",
    ],
    card: {
      cue: "Describe a change that would improve the area where you live.",
      points: ["what the change is", "who would benefit from it", "how it could be paid for or organised"],
      explain:
        "and explain why it matters to you. Full test: Part 1 (4–5 minutes): answer, give a reason and add a detail in two or three sentences; do not prepare speeches. Part 2 (3–4 minutes): in your minute, write four key words, one per point plus one for the ending, and plan a reflection to finish; keep talking until the examiner stops you. Part 3 (4–5 minutes): give a view, explain it, add an example, then qualify it. Throughout, if you make a slip, correct the word and move on: one quick self-correction shows control, not weakness.",
    },
    notes: [
      "riverside path: no lights, broken paving",
      "repair + solar lights + benches → walking and cycling route",
      "benefit: older residents, students, night-shift workers",
      "pay: small share of ward budget; residents vote on the design; volunteers",
      "matters: mother's evening walk; a place looked after → people look after it",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to talk about something fairly small, but I think it would make a real difference to my neighbourhood, and that's turning the path along the river near my home into a proper walking and cycling route.\n\nAt the moment it's, well, it's a bit of a missed opportunity. There's a strip of land about two kilometres long between the river and the road, and it's actually quite green, but the paving is broken in several places and, more importantly, there are no lights, so after about six o'clock almost nobody uses it. What I'd like to see is fairly simple: the paving repaired, a line of solar-powered lights, and perhaps a few benches every few hundred metres.\n\nThe people who'd benefit most, I think, are older residents, who need somewhere safe and flat to walk, and students like my younger brother, who currently cycles to school along a very busy road. There's also a garment factory nearby, and a lot of the workers finish their shifts at ten, sorry, at nine in the evening, so a lit route would make their journey home much safer.\n\nAs for paying for it, I don't think it would be very expensive, compared with, say, a new road. The ward could set aside a small part of its budget, and I'd actually like residents to vote on the design, because they're the ones who'll use it. Local volunteers could help with planting and keeping it clean, too.\n\nWhy does it matter to me? Partly because my mother walks there every evening, and I worry about her in the dark. But it's also about how people feel about where they live. When a place is looked after, people tend to look after it too, and I think a small project like this would make the whole neighbourhood feel a bit more cared for.",
    },
    part3: [
      "How should a government decide what to spend public money on?",
      "Should ordinary citizens have a direct say in how public money is spent?",
      "Is it better for governments to spend money on preventing problems or on solving them when they appear?",
      "Why do you think large public projects so often cost more than planned?",
    ],
    phrases: [
      "At the moment it's a bit of a missed opportunity.",
      "What I'd like to see is …",
      "…, sorry, I mean …",
      "As for paying for it, …",
      "compared with, say, …",
      "Partly because …, but it's also about …",
      "Well, that's a difficult one. I suppose it depends on …",
      "I'd argue that …, although …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 1 · Two pie charts",
        task: 1,
        prompt:
          "Timed practice: 20 minutes. The two pie charts below show how one city's budget was divided among seven areas of spending in 2005 and 2025. The total budget was US$420 million in 2005 and US$1,150 million in 2025 (practice data; the figures from the charts are given in the table). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Share of a city's budget by area (%); total budget US$420 million (2005) and US$1,150 million (2025)",
          head: ["Area of spending", "2005", "2025"],
          rows: [
            ["Education", "24", "27"],
            ["Health", "18", "22"],
            ["Transport", "21", "15"],
            ["Housing", "12", "9"],
            ["Public safety", "10", "8"],
            ["Administration", "9", "7"],
            ["Environment and water", "6", "12"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase, and give the totals (they change the meaning of the shares)", develop: ["divided among seven areas", "total rose from US$420 million to US$1,150 million"] },
          { role: "Overview", idea: "Winners and losers in share; the largest area", develop: ["education, health, environment and water up; the other four down", "education largest in both years"] },
          { role: "Body 1", idea: "Areas whose share rose", develop: ["education 24% → 27%; health 18% → 22%, overtaking transport", "environment and water doubled, 6% → 12%"] },
          { role: "Body 2", idea: "Areas whose share fell, then the point about absolute amounts", develop: ["transport 21% → 15%; housing 12% → 9%", "public safety and administration down 2 points each, to 8% and 7%", "total almost tripled, so every area received more money"] },
        ],
        model:
          "The pie charts show how a city's budget was divided among seven areas of spending in 2005 and 2025, a period in which the total budget rose from US$420 million to US$1,150 million.\n\nOverall, education, health, and environment and water took a larger share of spending in 2025 than in 2005, while the other four areas received proportionally less. Education remained the largest single area in both years.\n\nIn 2005, education accounted for 24% of the budget, followed by transport at 21% and health at 18%. Twenty years later, education's share had risen to 27%, and health had overtaken transport, increasing to 22%. The most dramatic change, however, was in environment and water, whose share doubled from 6% to 12%.\n\nBy contrast, transport's share fell sharply, from 21% to 15%, and housing declined from 12% to 9%. Public safety and administration also lost ground, falling by two percentage points each, to 8% and 7% respectively. Nevertheless, because the total budget almost tripled, every area received more money in absolute terms in 2025 than in 2005.",
        trap:
          "Two traps from this course meet here. First, a share is not an amount: transport's share fell, but because the total budget almost tripled, the city spent more on transport in 2025, not less. A Band 8 report says which it means. Second, percentages change by percentage points (from 10% to 8% is a fall of two percentage points, not 2%). Then use your last three minutes to check for the Band 8 killers in this unit: comma splices, fragments and a comma between a subject and its verb.",
      },
      {
        label: "Writing Task 2 · Opinion",
        task: 2,
        prompt:
          "Timed practice: 40 minutes. Some people think that governments should spend more on preventing problems, such as illness and traffic accidents, than on dealing with them after they happen. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase; clear position: strongly agree, but not at the expense of those who need help now", develop: ["5 minutes of planning before you write"] },
          { role: "Body 1 + Body 2 + Body 3", idea: "Why prevention pays; why it is underfunded; the limit of the argument", develop: ["vaccination, safe junctions: cheaper and spare suffering", "invisible successes, delayed benefits → protect preventive budgets", "concession: the ill and injured have an urgent claim; shift gradually"] },
          { role: "Conclusion", idea: "Restate the qualified position, then check", develop: ["cheaper and more humane in the long run", "last 3–4 minutes: verbs, articles, plurals, punctuation"] },
        ],
        model:
          "Governments face more demands than their budgets can meet, and money spent on prevention often competes directly with money for urgent treatment and repair. I strongly agree that prevention deserves a larger share of public spending, although it cannot come at the expense of those who already need help.\n\nThe economic case for prevention is compelling. Vaccinating a child costs a fraction of treating a serious infection, and a well-designed junction, with proper lighting and a safe crossing, may prevent dozens of injuries over its lifetime for less than the cost of a single long stay in intensive care. Prevention also spares people suffering that no hospital can fully repair: a family that avoids a road accident has gained something that money spent afterwards could never buy back.\n\nYet prevention is chronically underfunded, and the reason is largely political. Its successes are invisible: nobody holds a ceremony for the heart attack that did not happen, whereas a new hospital wing can be opened in front of cameras. Moreover, the benefits of prevention often arrive years later, long after the politicians who paid for them have left office. Because of this bias towards the visible and the immediate, governments need to protect preventive budgets deliberately, for example by ring-fencing them so that they are not the first to be cut when money is short.\n\nThis does not mean that treatment should be neglected. People who are already ill or injured have an urgent claim on public resources, and a government that moved money suddenly from hospitals into long-term programmes would rightly lose public trust. The aim should be a gradual shift in the balance, not an abrupt transfer.\n\nIn conclusion, spending more on prevention is both cheaper and more humane in the long run, provided that the change is managed without abandoning those who need care today.",
      },
    ],
  },

  study: {
    grammar: [
      ["semicolon between two linked clauses", "Turnout, however, is the first difficulty; in most schemes, fewer than one adult in ten takes part", "never a comma alone between two full sentences"],
      ["introductory clause + comma + main clause", "Because the people who vote decide the outcome, the results can be skewed towards the concerns of the already well organised", "a because-clause needs a main clause, never a full stop"],
      ["commas round non-defining information", "In Kestrel Bay, a coastal city of about 300,000 people that adopted the model in 2016, the first round attracted over 900 proposals", "the information between the commas could be removed"],
      ["introductory adverb + comma", "Crucially, they sincerely believe their estimates.", "a comma after a sentence adverb at the start"],
    ],
    vocab: [
      ["finite", "limited in amount"],
      ["trade-off", "a balance between two things you cannot both have"],
      ["feasibility", "whether something can be done in practice"],
      ["turnout", "the number of people who vote"],
      ["skew", "make results no longer accurate or fair"],
      ["ring-fence", "protect money for one purpose"],
      ["scrutiny", "careful, detailed examination"],
      ["legitimacy", "the quality of being accepted as fair and rightful"],
    ],
    phrases: [
      "every allocation involves a trade-off",
      "costed proposals",
      "small and tangible",
      "a cross-section of the population",
      "skewed towards the concerns of",
      "favour the visible over the necessary",
      "public scrutiny",
      "a useful safeguard against",
    ],
    sentences: [
      "Deliberation, it seems, teaches what no public information campaign can: that every choice to fund one thing is also a choice not to fund another.",
      "In other words, each overrun quietly takes money from other priorities, and usually without any public debate at all.",
      "When a place is looked after, people tend to look after it too, and I think a small project like this would make the whole neighbourhood feel a bit more cared for.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Course review: language for Band 8",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "The scheme is popular; [[however]], turnout is low.",
        "[[Because]] older residents vote more, their concerns dominate.",
        "Kestrel Bay, [[which]] adopted the model in 2016, received 900 proposals.",
        "Because public funds are [[finite]], every project has a cost elsewhere.",
        "Engineers checked the [[feasibility]] of each proposal.",
        "Several cities [[ring-fence]] maintenance so that it is not on the ballot.",
        "Elected bodies are [[accountable]] to voters at the next election.",
        "The tunnel was given a [[contingency]] of thirty per cent.",
        "By 2040, professional services [[will]] have overtaken agriculture.",
        "It is unclear [[whether]] the change will last.",
      ],
    },
  ],

  vnTip:
    "Lỗi dấu câu là lý do phổ biến khiến bài viết Band 7 không lên được Band 8. Tiếng Việt cho phép nối hai mệnh đề bằng dấu phẩy, tiếng Anh thì không: viết \"…popular; however, turnout is low\" hoặc tách thành hai câu. Đừng để \"Because…\" hay \"Such as…\" đứng một mình thành câu, và đừng đặt dấu phẩy giữa chủ ngữ dài và động từ. Trong phòng thi: Reading khoảng 20 phút mỗi bài, Task 1 tối đa 20 phút, Task 2 khoảng 40 phút và luôn dành 3–4 phút cuối để soát động từ, mạo từ, số nhiều và dấu câu. Ở Speaking, nếu nói nhầm, chỉ sửa đúng từ đó (\"sorry, I mean…\") rồi nói tiếp.",
};
