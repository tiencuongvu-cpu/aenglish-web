/** C2 Unit 7, "Who governs?". Original material, written to the CEFR. All cases, people and data are invented. */
import type { CourseUnit } from "../types";

export const C2_07: CourseUnit = {
  level: "C2",
  no: 7,
  code: "C2-07",
  title: "Who governs?",
  theme: "Global governance",
  topic: "society",
  ielts: "C2 Proficiency Writing: essay and letter; C2 Proficiency Speaking: long turn and collaborative task",
  goals: [
    "follow a closely argued text about how shared problems are governed and identify the writer's views",
    "present an opposing view fairly, concede a point and rebut it (It is often claimed that …, Far from …, It does not follow that …)",
    "follow a formal debate, including the speakers' rebuttals, and complete detailed notes",
    "use stress to show emphasis and contrast in argument",
    "argue persuasively with a partner about power and cooperation, then speak for two minutes on a question card (C2 Proficiency Speaking)",
    "write a C2 Proficiency essay that evaluates two texts on international cooperation and a letter that rebuts a council decision convincingly",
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
        title: "C2 Proficiency Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          {
            q: "In paragraph A, the writer mentions letters and aircraft in order to",
            options: [
              "show that technology has made governments unnecessary.",
              "illustrate how much international cooperation goes unnoticed.",
              "criticise the absence of a global police force.",
              "explain why international travel has become safer.",
            ],
            answer: 1,
          },
          {
            q: "According to the writer, the sceptics' argument in paragraph B is flawed because it",
            options: [
              "ignores the many arrangements that lie between anarchy and world government.",
              "overestimates the power of the largest states.",
              "relies on outdated examples from the past century.",
              "confuses cooperation with obedience.",
            ],
            answer: 0,
          },
          {
            q: "In the river basin case in paragraph E, what reduced cheating?",
            options: [
              "a higher authority with the power to punish",
              "new dams built jointly by the four countries",
              "public, frequently updated information about each country's actions",
              "financial help from wealthier neighbours",
            ],
            answer: 2,
          },
          {
            q: "What is the writer's main purpose in the final paragraph?",
            options: [
              "to argue that a world government is now unavoidable",
              "to admit that the sceptics were right after all",
              "to separate ruling from governing and call for improvement rather than replacement",
              "to summarise the history of international agreements",
            ],
            answer: 2,
          },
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
            q: "In which paragraph does the writer give everyday examples of international systems that work smoothly?",
            answer: 0,
          },
          {
            q: "report the view that international agreements fail when national interests clash?",
            answer: 1,
          },
          {
            q: "argue that there are many possibilities between anarchy and world government?",
            answer: 2,
          },
          {
            q: "distinguish easy cases of cooperation from harder ones?",
            answer: 3,
          },
          {
            q: "describe a hypothetical case of countries sharing a river?",
            answer: 4,
          },
          {
            q: "raise the concern that international officials are not elected?",
            answer: 5,
          },
          {
            q: "admit that current arrangements favour countries with more resources?",
            answer: 6,
          },
          {
            q: "list reforms that are often suggested?",
            answer: 7,
          },
          {
            q: "distinguish between ruling and governing?",
            answer: 8,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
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
        title: "C2 Proficiency Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "Fish stocks have fallen by almost [[forty|40]] per cent in fifteen years.",
          "Linh proposes checking limits through [[satellite]] tracking of large boats.",
          "Fines would be paid into a common [[fund]] to support fishing communities.",
          "Daniel's alternative is [[co-management]] by local cooperatives.",
          "In one village, catches recovered within [[four|4]] years.",
          "Linh replies that a cooperative cannot stop a foreign [[trawler]].",
          "In the final vote, [[forty-seven|47]] per cent were in favour of the motion.",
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
    exam: "C2 Proficiency",
    part1: [
      "Do you prefer working alone or in a team? Why?",
      "When your friends make plans together, who usually makes the final decision?",
      "Are there any rules at your school or workplace that you think should be changed?",
      "Do you find it easy to change your mind when someone disagrees with you?",
    ],
    pictures: [
      "Delegates from many countries are sitting around a large circular table at an international conference.",
      "Volunteers are unloading boxes of emergency supplies from a plane after a natural disaster.",
      "Fishing boats from two countries are anchored close together near a disputed island.",
      "Customs officers are checking lorries at a busy border crossing.",
      "Residents are queuing to vote in a local election in a school hall.",
    ],
    collab: {
      first: "What makes cooperation between countries easy or difficult in situations like these?",
      task: "Now look at all the pictures. Imagine that a television channel is making a documentary called “Who decides?”, about how decisions that affect many people are made, and these pictures show possible scenes.",
      question: "Talk together about what each scene reveals about power and cooperation.",
      decide: "decide which scene would make the strongest opening for the documentary.",
    },
    longTurn: {
      task: "Here is a card with a question for you to talk about. You can use the ideas on the card if you like.",
      question: "Can international organisations solve global problems?",
      ideas: ["climate change", "health crises", "national interests"],
      partner: "Should countries give up some of their power to international organisations?",
    },
    model: {
      band: "C2 Proficiency: a strong answer (Grade A)",
      text:
        "I'd argue that international organisations can't solve global problems on their own, but that without them, most of those problems would be considerably worse. So the question is really how much we can reasonably expect of them.\n\nClimate change is the obvious test case, and admittedly the record is disappointing. Decades of negotiation have produced agreements that are frequently ignored, and emissions have kept rising. Critics take this as proof that such bodies are pointless. Far from proving that, though, it shows that they're only as effective as their members allow them to be. An agreement can set a common goal and make it embarrassing to fall short, but it can't force a government to act.\n\nHealth crises are more encouraging. When a new disease appears, organisations that share data, coordinate research and distribute vaccines can save an enormous number of lives, precisely because viruses ignore borders. No country, however wealthy, can protect itself entirely by acting alone.\n\nThe crucial obstacle, in every case, is national interest. Governments tend to cooperate when it costs them little and to withdraw when it becomes inconvenient, which is why so many alliances turn out to be fair-weather ones. That isn't a reason to abandon international institutions, but it is a reason to design them so that cooperation brings clear rewards and non-compliance real costs.\n\nSo, to answer the question, international organisations can't solve global problems single-handedly, but they remain the only framework within which a genuine solution is even conceivable.",
    },
    part4: [
      "Is it better for important decisions to be made by one leader or by a group? Why?",
      "Why do countries often find it difficult to cooperate on shared problems such as pollution?",
      "Should international organisations have the power to punish countries that break agreements?",
    ],
    phrases: [
      "So the question is really …",
      "admittedly the record is disappointing",
      "Far from proving that, it shows that …",
      "they're only as effective as their members allow them to be",
      "The crucial obstacle, in every case, is …",
      "That isn't a reason to …, but it is a reason to …",
      "Granted, but doesn't that overlook …?",
      "If we accept that, then surely …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C2 Proficiency Part 1 (essay)",
        task: 2,
        prompt: "Read the two texts below on international cooperation.",
        texts: [
          {
            title: "Too slow for a fast world",
            text: "International organisations were designed for a slower age. Their decisions require consensus among dozens of governments, each with its own priorities, and the result is often a vague compromise reached years too late. Meanwhile, the bodies themselves have grown expensive and remote from the people they claim to serve. Countries that act decisively on their own, adapting policies to local conditions, frequently achieve more in a year than global negotiations manage in a decade. Sovereignty is not an obstacle to solving problems; it is often the means of doing so.",
          },
          {
            title: "No one is safe alone",
            text: "The problems that matter most today, from pandemics to climate change to financial crises, do not respect national borders. A country that cuts its emissions while its neighbours do not gains little; a vaccine programme that stops at the border leaves everyone exposed. International organisations are undeniably slow and imperfect, but they provide the only forum in which shared rules can be agreed and shared costs distributed. The alternative is not faster action but a race in which every country waits for others to pay first.",
          },
        ],
        instruction:
          "Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.",
        target: "Write your answer in 240–280 words.",
        plan: [
          { role: "Intro", idea: "Effectiveness versus necessity", develop: [] },
          { role: "Text 1", idea: "Summarise and evaluate", develop: ["consensus slow and vague; costly, remote; national action faster", "fair on speed; ignores cross-border problems"] },
          { role: "Text 2", idea: "Summarise and evaluate", develop: ["problems cross borders; only forum for shared rules; free-riding", "stronger; admits flaws"] },
          { role: "Own view", idea: "Reform, not withdrawal", develop: ["smaller coalitions, incentives, refutation of text 1"] },
        ],
        model:
          "Both texts accept that international organisations are slow, but they draw very different conclusions from that fact: one sees it as a reason to rely on national action, the other as a price worth paying.\n\nThe first writer argues that the need for agreement among many governments makes international bodies sluggish, producing diluted compromises that arrive too late, and that these institutions have become costly and detached from ordinary citizens. By contrast, countries acting independently are said to respond more quickly and appropriately to their own circumstances. The criticism of slowness is difficult to refute. However, the argument overlooks a crucial category of problems: those whose causes and effects cross borders, which no single government can resolve however decisively it acts.\n\nIt is precisely these problems that the second text places at the centre of its case. The writer points out that unilateral efforts on issues such as emissions or disease achieve little if neighbouring countries do nothing, and that international bodies, whatever their flaws, are the sole mechanism for agreeing common rules and sharing costs. Without them, it warns, each country would simply wait for others to act. This argument is the more convincing, not least because it acknowledges the weaknesses its opponents emphasise rather than ignoring them.\n\nIn my view, the slowness of international institutions is a reason to reform them rather than to abandon them. Smaller coalitions of willing countries can move faster on specific issues, and agreements can be designed to reward compliance. National action has its place, but on genuinely global problems it is a complement to cooperation, not a substitute for it.",
        trap: "A refutation is fair only if you state the other view accurately first. Concede what is true (\"difficult to refute\") before you show what it overlooks.",
      },
      {
        label: "Writing 2 · C2 Proficiency Part 2 (letter)",
        task: 2,
        prompt:
          "Your town council has announced that it will no longer fund the twinning partnership with a town in another country, describing the exchanges as “an expensive luxury with no practical benefit”. Write a letter to the council, responding to this claim, explaining what the partnership has achieved, and suggesting how it could be continued at lower cost.\n\nWrite your letter.",
        target: "Write your answer in 280–320 words in an appropriate style.",
        plan: [
          { role: "Opening", idea: "Dear Councillors; purpose", develop: [] },
          { role: "Rebut", idea: "Concede cost, refute 'no benefit'", develop: [] },
          { role: "Achievements", idea: "Concrete examples", develop: ["school exchanges, a trade link, flood-warning know-how"] },
          { role: "Lower cost", idea: "Proposals", develop: ["online classes, host families, business sponsors"] },
          { role: "Close", idea: "Request to reconsider; Yours faithfully", develop: [] },
        ],
        model:
          "Dear Councillors,\n\nI am writing in response to your recent decision to withdraw funding from our town's twinning partnership with Lindenfeld, which your statement described as “an expensive luxury with no practical benefit”. I would urge you to reconsider.\n\nI do not dispute that the council is under financial pressure, nor that every item of spending must be justified. However, the claim that the partnership has produced no practical benefit is, I believe, simply mistaken.\n\nOver the past ten years, more than three hundred secondary-school students have taken part in exchange visits. For many, it was their first experience of another country, and several have gone on to study languages or engineering as a direct result. Teachers from both towns now share lesson materials and run joint online projects throughout the year.\n\nThe benefits have not been confined to education. A furniture workshop in our town now exports to two retailers in Lindenfeld, a connection that began at a twinning trade fair. Furthermore, after the floods of 2023, engineers from Lindenfeld visited at their own expense to advise on the early-warning system that their town has used successfully for many years. It would be difficult to describe such advice as a luxury.\n\nI recognise, nevertheless, that the partnership could be run more economically. Much of the current budget is spent on official visits by council delegations, which could largely be replaced by video meetings. Students could stay with host families rather than in hotels, and local businesses that have benefited from the link might reasonably be invited to sponsor the annual exchange.\n\nWith changes of this kind, the cost to the council could be reduced substantially while the most valuable activities are preserved. I would be grateful if you would review the decision in that light.\n\nYours faithfully,\nĐặng Quốc Bảo",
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
      "National action has its place, but on genuinely global problems it is a complement to cooperation, not a substitute for it.",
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
    "Bài luận C2 tốt không chỉ nói \"tôi không đồng ý\". Hãy trình bày quan điểm đối lập một cách công bằng (It is often claimed that…), thừa nhận phần đúng (Admittedly…), rồi chỉ ra chỗ yếu trong lập luận (This argument rests on the assumption that…). Nhớ: không dùng \"Although… but…\" trong cùng một câu, dù tiếng Việt nói \"tuy… nhưng…\".",
};
