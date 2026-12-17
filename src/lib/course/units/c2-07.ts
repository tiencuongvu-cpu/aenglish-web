/** C2 Unit 7, "Who governs?". Original material, written to the CEFR. All cases, people and data are invented. */
import type { CourseUnit } from "../types";

export const C2_07: CourseUnit = {
  level: "C2",
  no: 7,
  code: "C2-07",
  title: "Who governs?",
  theme: "Global governance",
  topic: "society",
  ielts: "Writing Task 2: presenting and rebutting the opposing view at Band 9",
  goals: [
    "follow a closely argued text about how shared problems are governed and identify the writer's views",
    "present an opposing view fairly, concede a point and rebut it (It is often claimed that …, Far from …, It does not follow that …)",
    "follow a formal debate, including the speakers' rebuttals, and complete detailed notes",
    "use stress to show emphasis and contrast in argument",
    "argue persuasively in speaking about decisions made by groups",
    "write a Task 1 report and a Task 2 essay that rebuts the opposing view convincingly",
  ],

  warmup: {
    intro: "Work in small groups. Think about rules that people in different countries all follow.",
    questions: [
      "A letter posted in Hà Nội can reach a small village on another continent. Who makes that possible?",
      "When a river flows through several countries, who should decide how its water is used?",
      "Is it easier for a group to agree on rules when everyone benefits, or when someone has to give something up?",
    ],
  },

  reading: {
    title: "Order without a ruler",
    lead: "Nobody governs the world, yet letters arrive, aircraft land and ships find their way. How is that possible, and is it enough?",
    paras: [
      "A letter posted in Hà Nội to a mountain village on another continent will, in all likelihood, arrive. An aircraft leaving Nội Bài will cross a dozen national airspaces, talking to controllers in several languages, without incident. A parcel of medicine can be tracked across four borders, and a phone bought in one country works in the next. None of this is enforced by a world government, for the simple reason that there is no such thing. There is no global parliament, no global police force and no global treasury. And yet a remarkable share of the planet's business runs smoothly, governed by a dense web of agreements, standards and institutions that most people never notice until something goes wrong.",
      "It is often claimed that this web is a fair-weather arrangement: effective when little is at stake, but useless when national interests collide. International agreements, sceptics contend, are only as strong as the willingness of the most powerful states to honour them. Since there is no authority above states to punish those who break their promises, cooperation will always collapse at precisely the moment it is most needed. On this view, the only alternatives are anarchy or a world government, and since the latter is neither likely nor desirable, we are left with the former.",
      "This argument has a certain bleak elegance, but it rests on a false dichotomy. Between anarchy and a single world government lies an enormous range of arrangements, and the history of the past century and a half is, in large part, a history of their invention. Far from collapsing whenever interests diverge, many of them have endured for generations precisely because they give every participant more than it gives up. A country that ignored the agreed rules of air navigation would not be punished by anyone; it would simply find that its own aircraft could no longer fly anywhere else. Compliance, in such cases, is not imposed from above but sustained by self-interest.",
      "Admittedly, coordination problems of this kind are the easy cases. Everyone wants aircraft to land safely, and no state gains by adopting a radio frequency that nobody else uses. The harder cases are those in which each country benefits from cheating while the others cooperate: overfishing a shared sea, for instance, or polluting a river that flows into a neighbour's territory. Here the sceptics' argument is considerably stronger, and it would be naive to pretend otherwise. In such situations, every government can see the collective benefit of restraint and yet calculate, quite rationally, that it will do better if it alone holds back a little less than it promised.",
      "Even in these harder cases, however, the record is more mixed than the pessimists allow. Consider a hypothetical but realistic case: four countries sharing a large river basin, each tempted to build dams and draw off water upstream. For two decades, negotiations go nowhere. What eventually changes the situation is not the arrival of a higher authority but the creation of a joint monitoring commission, with sensors at 140 points along the river publishing water levels and quality every hour. Once each government can see exactly what the others are doing, and knows that its own citizens can see it too, the incentive to cheat diminishes sharply. Within eight years, the number of disputed withdrawals falls by roughly two thirds.",
      "A second, subtler objection concerns legitimacy rather than effectiveness. International bodies, critics argue, are run by officials whom no voter elected and few could name, yet they take decisions that shape the lives of millions. This concern deserves to be taken seriously, although many international bodies do answer, at least indirectly, to elected national governments, which appoint their officials and approve their budgets. Yet it does not follow that decisions taken nationally are automatically more legitimate. When the pollution that poisons a river is produced in one country and suffered in another, a purely national decision excludes precisely the people most affected. In such cases, it is arguably the absence of international governance, not its presence, that creates a democratic deficit.",
      "None of this is to say that the present arrangements are adequate. They are slow, because agreement among dozens of governments is slow. They are uneven, favouring countries with the resources to send expert negotiators to every meeting; a small island state may have three officials covering issues that a large economy staffs with three hundred. Smaller states are not merely outnumbered at the table; they are often absent from the informal conversations in corridors and side rooms where much of the real bargaining is done. And they are fragile in any crisis that demands rapid, coordinated action, when the time needed to build consensus is time that the problem itself does not allow.",
      "The more productive question, then, is not whether the world should be governed but how its existing governance might be improved. Three reforms are frequently proposed. The first is transparency: publishing data, as the river commission did, so that commitments can be checked by anyone. The second is capacity: funding smaller states so that they can take part on equal terms. The third is subsidiarity, the principle that decisions should be taken at the lowest level capable of taking them effectively, which reserves international bodies for problems that genuinely cross borders.",
      "The sceptics are right that no one rules the world. They are wrong to conclude that no one governs it. Governance, in the sense that matters, is the capacity to make collective decisions and see them carried out, and that capacity exists, imperfectly and unevenly, in thousands of agreements negotiated by people most of us will never meet. The challenge for the coming century is not to replace that patchwork with a single throne, but to make it faster, fairer and more open to the people whose lives it shapes.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct answer, A, B or C.",
        items: [
          {
            q: "In paragraph A, the writer mentions letters and aircraft in order to",
            options: [
              "show that technology has made governments unnecessary.",
              "illustrate how much international cooperation goes unnoticed.",
              "criticise the absence of a global police force.",
            ],
            answer: 1,
          },
          {
            q: "According to the writer, the sceptics' argument in paragraph B is flawed because it",
            options: [
              "ignores the many arrangements that lie between anarchy and world government.",
              "overestimates the power of the largest states.",
              "relies on outdated examples from the past century.",
            ],
            answer: 0,
          },
          {
            q: "In the river basin case in paragraph E, what reduced cheating?",
            options: [
              "a higher authority with the power to punish",
              "new dams built jointly by the four countries",
              "public, frequently updated information about each country's actions",
            ],
            answer: 2,
          },
          {
            q: "What is the writer's main purpose in the final paragraph?",
            options: [
              "to argue that a world government is now unavoidable",
              "to admit that the sceptics were right after all",
              "to separate ruling from governing and call for improvement rather than replacement",
            ],
            answer: 2,
          },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "International agreements work only when the most powerful countries choose to respect them.", answer: "NO" },
          { q: "Situations in which countries gain from cheating are harder to manage than simple coordination problems.", answer: "YES" },
          { q: "The river commission should have been given the power to fine countries.", answer: "NOT GIVEN" },
          { q: "Decisions made by national governments are always more legitimate than international ones.", answer: "NO" },
          { q: "Countries with fewer resources are at a disadvantage in international negotiations.", answer: "YES" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary of paragraph H. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Three reforms are often suggested. The first, [[transparency]], involves publishing data so that anyone can check commitments.",
          "The second, [[capacity]], means funding smaller states so that they can take part on equal terms.",
          "The third is the principle known as [[subsidiarity]].",
          "According to this principle, decisions should be taken at the [[lowest level]] capable of taking them effectively.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["fair-weather", "adj", "useful or loyal only when things are easy", "He turned out to be a fair-weather friend who disappeared when I needed help."],
      ["honour", "verb", "do what you have promised or agreed to do", "The company honoured its promise to refund every customer."],
      ["dichotomy", "noun", "a division into two completely opposite things", "The old dichotomy between work and play makes little sense to many young people."],
      ["diverge", "verb", "become different or move apart", "The two reports agree on the causes but diverge sharply on the solutions."],
      ["endure", "verb", "continue to exist for a long time", "Friendships formed at university often endure for a lifetime."],
      ["compliance", "noun", "the act of obeying a rule or agreement", "Regular inspections have improved compliance with food safety rules."],
      ["naive", "adj", "too ready to believe that things are simple or that people are good", "It would be naive to expect a new law to change habits overnight."],
      ["incentive", "noun", "something that encourages a person to do something", "Lower fares are an incentive for commuters to leave their motorbikes at home."],
      ["diminish", "verb", "become or make smaller or less important", "The pain diminished gradually over the next few days."],
      ["legitimacy", "noun", "the quality of being fair, lawful and accepted by people", "The club's new rules lacked legitimacy because members were never consulted."],
      ["deficit", "noun", "a lack of something that is needed", "The school has a serious deficit of qualified science teachers."],
      ["consensus", "noun", "general agreement among a group", "After a long meeting, the committee finally reached a consensus."],
      ["transparency", "noun", "openness, so that people can see how decisions are made", "Publishing the budget online has increased transparency."],
      ["patchwork", "noun", "a mixture of many different parts that do not form a single system", "The city's bus network is a patchwork of routes run by six different companies."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "The two friends' career plans began to [[diverge]] in their final year at university.",
          "A good tax system gives people an [[incentive]] to save, not to hide their income.",
          "Without regular checks, [[compliance]] with the new safety rules is likely to fall.",
          "It is a false [[dichotomy]] to say that we must choose between growth and the environment.",
          "The landlord refused to [[honour]] the agreement and raised the rent again.",
          "Rules made without asking local people often lack [[legitimacy]].",
        ],
      },
    ],
  },

  grammar: {
    title: "Argument: refutation and counter-argument",
    notice:
      "Find these sentences in the text. In each one, which words introduce someone else's view, which words admit that the other side has a point, and which words reject it? It is often claimed that this web is a fair-weather arrangement … / This argument has a certain bleak elegance, but it rests on a false dichotomy. / Far from collapsing whenever interests diverge, … / Admittedly, coordination problems of this kind are the easy cases. / Yet it does not follow that …",
    rules: [
      ["It is often claimed / argued that … ; Critics contend that …", "It is often claimed that this web is a fair-weather arrangement", "Presents the opposing view fairly and makes clear that it is not yours. Use reporting verbs: claim, contend, argue, maintain."],
      ["This argument rests on / overlooks …", "This argument has a certain bleak elegance, but it rests on a false dichotomy.", "Identifies the weak point in the other side's reasoning, not just its conclusion."],
      ["Far from + -ing / noun, + the opposite", "Far from collapsing whenever interests diverge, many of them have endured for generations", "Rejects a claim and asserts the opposite in one move. 'Far from' is followed by -ing or a noun, never a base verb."],
      ["Admittedly, … / It is true that …, but …", "Admittedly, coordination problems of this kind are the easy cases.", "Concedes part of the other side's case. A fair concession makes the rebuttal that follows more convincing."],
      ["(Even if …,) it does not follow that …", "Yet it does not follow that decisions taken nationally are automatically more legitimate.", "Accepts the facts but rejects the conclusion drawn from them."],
    ],
    signals: {
      head: ["Present the other view", "Concede", "Rebut"],
      rows: [
        ["It is often claimed that …", "Admittedly, …", "However, this overlooks …"],
        ["Critics contend that …", "It is true that …, but …", "This argument rests on the assumption that …"],
        ["On this view, …", "There is some truth in this.", "Far from …, …"],
        ["Sceptics argue that …", "Granted, …", "It does not follow that …"],
      ],
    },
    trap: [
      { wrong: "Although international bodies are slow, but they are necessary.", right: "Although international bodies are slow, they are necessary.", why: "In Vietnamese, 'tuy … nhưng' go together, but in English 'although' and 'but' cannot join the same two clauses. Use one or the other." },
      { wrong: "Far from solve the problem, the new rule made it worse.", right: "Far from solving the problem, the new rule made it worse.", why: "'Far from' is a preposition phrase, so it takes -ing or a noun." },
      { wrong: "Despite of the delays, the agreement was signed. / Despite the talks failed, …", right: "Despite the delays, the agreement was signed. / Although the talks failed, …", why: "'Despite' takes no 'of' and is followed by a noun or -ing, not a full clause. Use 'although' before a clause." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct option",
        instruction: "Choose the option that is grammatically correct and fits the argument.",
        items: [
          { q: "___ weakening national control, the agreement actually strengthened it.", options: ["Far from", "Despite of", "Even though"], answer: 0 },
          { q: "Critics ___ that international bodies are unaccountable.", options: ["contend", "admit to", "refute"], answer: 0 },
          { q: "___, the treaty has not solved every problem. But it has reduced disputes.", options: ["However", "Admittedly", "Far from"], answer: 1 },
          { q: "Even if the process is slow, it does not ___ that it is useless.", options: ["follow", "mean to", "result"], answer: 0 },
          { q: "This argument ___ the assumption that countries never cooperate without force.", options: ["rests in", "rests on", "rests with"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the rebuttal",
        instruction: "Write ONE word in each gap.",
        items: [
          "It is often [[claimed|argued|said]] that small countries have no influence. However, this overlooks their role in forming alliances.",
          "Far [[from]] being a waste of money, the monitoring system paid for itself within three years.",
          "It is true that the commission is slow, [[but|yet]] speed is not the only measure of success.",
          "Granted, some agreements fail. It does not [[follow]] that all agreements are worthless.",
          "[[Although|Though]] the talks took a decade, the result has lasted for fifty years.",
        ],
      },
      {
        kind: "open",
        title: "C. Concede and rebut",
        instruction: "Use the frame in brackets to concede the first idea and rebut it with the second.",
        items: [
          { q: "International meetings are expensive. / They prevent far more expensive conflicts. (Admittedly, …)", answer: "Admittedly, international meetings are expensive, but they prevent far more expensive conflicts." },
          { q: "Some countries break agreements. / Agreements are pointless. (it does not follow that …)", answer: "Although some countries break agreements, it does not follow that agreements are pointless." },
          { q: "Critics say the rules damage local fishing communities. / The rules have protected their fish stocks. (Far from …)", answer: "Far from damaging local fishing communities, the rules have protected their fish stocks." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "Although the plan was popular, but it was never put into practice.", answer: "Although the plan was popular, it was never put into practice. (or: The plan was popular, but it was never put into practice.)" },
          { q: "Despite of strong opposition, the reform went ahead.", answer: "Despite strong opposition, the reform went ahead." },
          { q: "Far from reduce pollution, the new factory increased it.", answer: "Far from reducing pollution, the new factory increased it." },
        ],
      },
    ],
  },

  listening: {
    title: "Student debate: who should decide how many fish we catch?",
    context: "You will hear a university debate on a shared sea where fish stocks are falling. The motion is: 'This house would give a regional fisheries body the power to set binding catch limits.' (The sea and the figures are invented.)",
    speakers: {
      Chair: "female, British, debate society chair, crisp and neutral",
      Linh: "female, Vietnamese, student proposing the motion, confident and fast, fluent English",
      Daniel: "male, Australian, student opposing the motion, relaxed and persuasive",
    },
    script: [
      ["Chair", "Good evening, and welcome to tonight's debate. The motion is: 'This house would give a regional fisheries body the power to set binding catch limits.' Before we began, fifty-five per cent of you supported the motion. Linh will propose, and Daniel will oppose. After the speeches, each of them will have one minute to respond, and then we'll vote again. Linh, three minutes, please."],
      ["Linh", "Thank you. Let's start with the facts, because I don't think they're in dispute. In the last fifteen years, fish stocks in the Eastern Gulf have fallen by almost forty per cent. Every country around the Gulf knows this. Every country has signed voluntary agreements to catch less. And every year, almost every country has caught more. Why? Because if my fleet holds back and yours doesn't, I lose the income and you take the fish. That's not a failure of goodwill. It's a failure of design. And let me be clear: this isn't about punishing fishing crews. The fishing families of the Gulf are the first victims of empty nets."],
      ["Linh", "So what do we propose? A regional body, with every country represented, that sets limits that are actually binding. And, crucially, limits that can be checked. Today, satellite tracking can show where every large boat is, hour by hour. A country whose fleet exceeds its share would pay a fine into a common fund, which would then be used to support fishing communities. Voluntary limits have had fifteen years. It's time to try something that works."],
      ["Chair", "Thank you, Linh. Daniel."],
      ["Daniel", "Thanks. Well, I agree with Linh on one thing, and I want to say it clearly: the problem is real, and it's serious. Where we disagree is on the cure. Binding limits set by a regional body sound tidy. But who sits on that body? Officials in capital cities, hundreds of kilometres from the coast, most of whom have never spent a night on a fishing boat. And when rules are imposed from outside, people don't feel they own them. They feel they're being watched."],
      ["Daniel", "The people who actually know these waters are the fishing families themselves. And there's an alternative that's been shown to work: co-management. Let local cooperatives set closed seasons and protected areas, with scientists advising them. In one village I visited, the cooperative closed its own bay for three months a year, and catches recovered within four years. Nobody fined anyone. People obeyed the rules because they'd made them."],
      ["Chair", "Thank you. Now, one minute each for rebuttal. Linh."],
      ["Linh", "Daniel's village is a lovely story, and I mean that. But a village cooperative can close a bay. It can't stop a foreign trawler forty kilometres offshore. Far from ignoring local communities, our body would include them, and the fines would go back to them. Local knowledge, yes. Local power alone, no. It simply doesn't reach far enough. And the fish, I'd remind Daniel, don't stay in his village's bay either."],
      ["Chair", "Daniel."],
      ["Daniel", "Linh says satellites solve the enforcement problem. They don't. Satellites see boats. They don't see nets. They can't tell you whether a boat is catching young fish that should have been left to grow. And even if we accept that a regional body could enforce its limits, it doesn't follow that people would see them as fair. Rules that people don't accept tend to be broken quietly, and that's the hardest kind of cheating to catch."],
      ["Chair", "Thank you both. That was a genuinely close contest. So, the vote. Before the debate, fifty-five per cent of you supported the motion. After the debate, the figure is forty-seven per cent. The motion falls. Congratulations, Daniel, and thank you, Linh, for an excellent opening."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "Listen for the main ideas",
        instruction: "Choose the correct answer, A, B or C.",
        items: [
          { q: "On which point do both speakers agree?", options: ["Satellites can solve the enforcement problem.", "Fines should go to a common fund.", "The decline in fish stocks is a serious problem."], answer: 2 },
          { q: "Why does Daniel oppose binding limits set by a regional body?", options: ["They would be decided by people far from the fishing communities.", "The fines would be too low to change behaviour.", "Fish stocks are already recovering."], answer: 0 },
          { q: "What was the result of the debate?", options: ["Support for the motion rose and it was carried.", "Support for the motion fell and it was defeated.", "The audience was split exactly in half."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Fall in fish stocks in fifteen years: almost [[forty|40]] per cent",
          "Linh's proposed way of checking limits: [[satellite]] tracking of large boats",
          "Fines paid into a common [[fund]] to support fishing communities",
          "Daniel's alternative: [[co-management]] by local cooperatives",
          "In one village, catches recovered within [[four|4]] years",
          "Linh's rebuttal: a cooperative cannot stop a foreign [[trawler]]",
          "Final vote: [[forty-seven|47]] per cent in favour of the motion",
        ],
      },
    ],
  },

  pron: {
    title: "Emphasis and contrast",
    explain: [
      "In argument, we stress the word that carries the contrast, even if it is a small word: 'I didn't say they ARE fair. I said they're SEEN as fair.' Moving the stress changes the meaning, so stress the word you are correcting or contrasting.",
      "Paired ideas are stressed on both sides of the contrast: 'Local KNOWLEDGE, yes. Local POWER alone, no.' / 'no one RULES the world; no one GOVERNS it.'",
      "To insist that something is true when someone doubts it, stress the auxiliary or add do / does / did: 'It DOES work.' 'The limits ARE binding.' This is common in rebuttals.",
    ],
    drill: [
      "Satellites see BOATS. They don't see NETS.",
      "Local KNOWLEDGE, yes. Local POWER alone, no.",
      "The sceptics are right that no one RULES the world. They are wrong to conclude that no one GOVERNS it.",
      "It's not a failure of GOODWILL. It's a failure of DESIGN.",
      "Voluntary limits HAVE been tried. They DIDN'T work.",
      "I agree with Linh on ONE thing.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Read the exchange aloud. Choose the word that carries the main stress in B's reply.",
        items: [
          { q: "A: You think the limits should be voluntary. B: No, I think they should be BINDING.", options: ["think", "should", "binding"], answer: 2 },
          { q: "A: So you want officials to decide. B: I want FISHING families to decide.", options: ["want", "fishing", "decide"], answer: 1 },
          { q: "A: Agreements never work. B: Some agreements DO work.", options: ["Some", "do", "work"], answer: 1 },
          { q: "A: The fines would go to governments. B: The fines would go to COMMUNITIES.", options: ["fines", "go", "communities"], answer: 2 },
          { q: "A: The problem is cheating. B: The problem is QUIET cheating.", options: ["problem", "quiet", "cheating"], answer: 1 },
          { q: "'It's not a failure of goodwill. It's a failure of design.' Which pair of words is stressed?", options: ["not / it's", "failure / failure", "goodwill / design"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you prefer working alone or in a team? Why?",
      "When your friends make plans together, who usually makes the final decision?",
      "Are there any rules at your school or workplace that you think should be changed?",
      "Do you find it easy to change your mind when someone disagrees with you?",
    ],
    card: {
      cue: "Describe a time when you persuaded a group of people to change a decision.",
      points: ["what the decision was", "who the people were", "how you persuaded them"],
      explain: "and explain how you felt about the outcome.",
    },
    notes: [
      "class graduation trip, final year",
      "class committee: beach resort, expensive",
      "problem: 8–9 classmates couldn't afford it",
      "argued: admitted resort fun, but trip for everyone; costed homestay in Mai Châu",
      "vote 31 to 6; everyone came; proud, learnt to listen first",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about something that happened in my final year of high school, when our class was planning a graduation trip.\n\nThe class committee, which was five of my classmates, had more or less decided on a beach resort in Phú Quốc. It looked fantastic in the photos, admittedly, but it was going to cost about six million đồng per person, and I knew for a fact that at least eight or nine people in our class simply couldn't afford that. Some of them had quietly told me they'd probably just say they were busy.\n\nSo I asked for ten minutes at the next class meeting. What I didn't want to do was attack the committee, because they'd put a lot of work in. So I started by conceding the obvious: yes, the resort would be wonderful. But then I asked a fairly simple question: is this trip for the class, or for the part of the class that can pay? Far from being a minor detail, I said, the cost was the whole point, because a graduation trip that leaves people behind isn't really a class trip at all.\n\nThe crucial thing, though, was that I didn't just complain. I'd done my homework. I'd costed an alternative, a homestay in Mai Châu, with cycling, a bonfire and a cooking class, for well under half the price. And I'd checked it with two of the committee members beforehand, so it didn't feel like an ambush.\n\nIn the end, we voted thirty-one to six for Mai Châu, and every single person came. Looking back, I felt proud, obviously, but also slightly relieved, because it could easily have turned into an argument. I think what I learnt was that people are much more willing to change their minds when you take their view seriously first, rather than just telling them they're wrong.",
    },
    part3: [
      "Is it better for important decisions to be made by one leader or by a group? Why?",
      "Why do countries often find it difficult to cooperate on shared problems such as pollution?",
      "Should international organisations have the power to punish countries that break agreements?",
    ],
    phrases: [
      "Admittedly, … but …",
      "I started by conceding the obvious: …",
      "Far from being a minor detail, …",
      "The crucial thing, though, was that …",
      "Looking back, I felt …, but also …",
      "people are much more willing to … when …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (table)",
        task: 1,
        prompt:
          "The table below shows the number of agreements negotiated by a regional organisation of ten countries, by subject, in three ten-year periods (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Agreements negotiated by a regional organisation, by subject (practice data)",
          head: ["Subject", "1995–2004", "2005–2014", "2015–2024"],
          rows: [
            ["Trade", "46", "38", "21"],
            ["Environment", "8", "19", "34"],
            ["Public health", "5", "11", "27"],
            ["Transport", "22", "25", "24"],
            ["Digital communications", "0", "6", "18"],
            ["Total", "81", "99", "124"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the table", develop: ["agreements … by subject over three decades"] },
          { role: "Overview", idea: "Total rose; a shift away from trade", develop: ["trade: from most common to fourth", "environment and health: largest increases", "transport: stable"] },
          { role: "Body 1", idea: "Growth areas", develop: ["environment 8 → 19 → 34 (more than fourfold)", "health 5 → 27 (more than fivefold)", "digital 0 → 6 → 18"] },
          { role: "Body 2", idea: "Decline and stability; total", develop: ["trade 46 → 38 → 21, more than halved", "transport 22, 25, 24", "total 81 → 99 → 124"] },
        ],
        model:
          "The table shows how many agreements a regional organisation of ten countries negotiated in five subject areas during three consecutive ten-year periods.\n\nOverall, the total number of agreements rose steadily, but their focus shifted markedly. Trade, which accounted for the largest number in the first decade, declined continuously, whereas environmental and public health agreements increased dramatically. Transport, by contrast, remained broadly stable.\n\nThe most striking growth was in environmental agreements, which rose from just 8 in the first period to 19 and then 34, more than a fourfold increase, making the environment the most common subject by 2015–2024. Public health agreements grew even faster in relative terms, from 5 to 27. Digital communications, which did not feature at all in the first decade, accounted for 6 agreements in the second and 18 in the third.\n\nTrade agreements, meanwhile, more than halved, falling from 46 to 38 and then to 21, so that trade dropped from first place to fourth. Transport agreements fluctuated only slightly, at 22, 25 and 24 respectively.\n\nAs a result of these changes, the overall total increased from 81 to 99 and reached 124 in the final period.",
        trap: "A 'Total' row is data, not a conclusion. Mention it, but build your overview on the pattern (the shift from trade towards environment and health), not only on the total.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (opinion, with rebuttal)",
        task: 2,
        prompt:
          "Some people argue that international organisations are slow and ineffective, and that countries should deal with their problems independently. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–330 words",
        plan: [
          { role: "Introduction", idea: "Paraphrase; clear position", develop: ["disagree: the criticism has some truth, but the conclusion does not follow"] },
          { role: "Body 1", idea: "Present the opposing view fairly, then concede", develop: ["slow, costly, unelected officials", "Admittedly, …"] },
          { role: "Body 2", idea: "Rebut: many problems cross borders", develop: ["a river, a disease, a fish stock ignores borders", "far from protecting control, going alone leaves a country exposed"] },
          { role: "Body 3 / conclusion", idea: "Reform, not abandonment", develop: ["transparency, capacity, subsidiarity", "slow cooperation is better than none"] },
        ],
        model:
          "It is sometimes argued that international organisations are too slow and inefficient to be of real value, and that nations would be better off tackling their problems alone. Although this criticism contains an element of truth, I largely disagree with the conclusion drawn from it.\n\nCritics of international bodies make several reasonable points. Negotiations among dozens of governments can take years, the officials involved are rarely elected, and agreements are sometimes ignored by the very countries that signed them. Admittedly, a government acting alone can move faster and answer more directly to its own citizens. On this view, independence offers both efficiency and accountability.\n\nHowever, this argument rests on the assumption that problems respect national borders, and the most serious ones plainly do not. A river polluted upstream damages farms downstream; an infectious disease can cross a continent in days; fish stocks in a shared sea collapse if every country takes as much as it can. In such cases, a country that insists on acting alone does not regain control. Far from protecting its interests, it leaves them exposed to the decisions of neighbours over whom it has no influence at all. Cooperation, however slow, is the only means of shaping those decisions.\n\nNor does it follow from the weaknesses of international organisations that they should be abandoned. The sensible response to a slow institution is to reform it: by publishing data so that compliance can be checked, by helping smaller states to participate fully, and by limiting international bodies to problems that genuinely require them. National decisions, meanwhile, remain the right level for issues that affect only one country.\n\nIn conclusion, while the frustrations with international organisations are understandable, the case for going it alone collapses once we recognise how many problems are shared. Imperfect cooperation is far preferable to the illusion of independence.",
        trap: "A rebuttal is not a list of the other side's points followed by 'I disagree'. Present the view fairly, concede what is true, then attack its reasoning (here: the hidden assumption that problems stay inside borders).",
      },
    ],
  },

  study: {
    grammar: [
      ["It is often claimed that …", "It is often claimed that this web is a fair-weather arrangement", "presents a view that is not yours"],
      ["Far from + -ing", "Far from collapsing whenever interests diverge, many of them have endured for generations", "rejects a claim and asserts the opposite"],
      ["Admittedly, … (concession)", "Admittedly, coordination problems of this kind are the easy cases.", "gives the other side its due before rebutting"],
      ["it does not follow that …", "Yet it does not follow that decisions taken nationally are automatically more legitimate.", "accepts the facts, rejects the conclusion"],
    ],
    vocab: [
      ["fair-weather", "useful only when things are easy"],
      ["dichotomy", "a division into two opposites"],
      ["compliance", "obeying a rule or agreement"],
      ["incentive", "something that encourages an action"],
      ["legitimacy", "being fair and accepted"],
      ["consensus", "general agreement"],
    ],
    phrases: [
      "a false dichotomy",
      "rests on the assumption that",
      "it would be naive to pretend otherwise",
      "more mixed than the pessimists allow",
      "deserves to be taken seriously",
      "on equal terms",
      "a democratic deficit",
      "going it alone",
    ],
    sentences: [
      "The sceptics are right that no one rules the world. They are wrong to conclude that no one governs it.",
      "Compliance, in such cases, is not imposed from above but sustained by self-interest.",
      "Imperfect cooperation is far preferable to the illusion of independence.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Far from [[solving]] the problem, the new rules made it worse.",
        "[[Admittedly|Granted]], the process is slow, but it has prevented many disputes.",
        "Even if some countries cheat, it does not [[follow]] that the agreement is useless.",
        "Publishing the data every hour reduced the [[incentive]] to cheat.",
        "After two years of talks, the ten countries finally reached a [[consensus]].",
        "[[Although|Though]] the commission has no power to punish, most countries obey its rules.",
      ],
    },
  ],

  vnTip:
    "Bài Task 2 đạt Band 9 không chỉ nói \"tôi không đồng ý\". Hãy trình bày quan điểm đối lập một cách công bằng (It is often claimed that…), thừa nhận phần đúng (Admittedly…), rồi chỉ ra chỗ yếu trong lập luận (This argument rests on the assumption that…). Nhớ: không dùng \"Although… but…\" trong cùng một câu, dù tiếng Việt nói \"tuy… nhưng…\".",
};
