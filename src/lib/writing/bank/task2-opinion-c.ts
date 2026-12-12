import type { Task2Prompt } from "../types";

export const TASK2_OPINION_C: Task2Prompt[] = [
  {
    id: "t2-opinion-15",
    task: 2,
    type: "opinion",
    topic: "education",
    title: "No homework in primary school",
    prompt: "Some people believe that primary school children should not be given any homework.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key words: 'primary school children' (about 6–11) and 'not ANY homework'. The question is about a complete ban for young children, not about homework in general.",
        "A strong answer decides what homework is FOR at this age. If it only repeats school exercises, a ban makes sense; if it is reading at home, it is valuable.",
        "One clear idea per body paragraph: (1) why traditional homework does little for young children; (2) the one kind of home learning worth keeping.",
      ],
      thesis: "Written homework should be dropped in primary schools, but a short daily reading habit at home should remain, so I agree only partly with a complete ban.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase and give a partly-agreeing position.", develop: ["not be given any homework → 'free from homework altogether'", "Position: no worksheets, yes to reading."] },
        { role: "Body 1", idea: "Worksheets and exercises give young children little benefit and cost them time for play, sleep and family life.", develop: ["Explain: young children learn through play and talk; tired children learn less the next day.", "Example: a seven-year-old doing maths sheets at 9 pm after extra classes.", "Result: stress, arguments at home, unequal help from parents."] },
        { role: "Body 2", idea: "Reading at home is different and should stay (concession + limit).", develop: ["Explain: reading builds vocabulary and the habit of reading for pleasure.", "Example: fifteen minutes of a picture book with a parent or alone.", "Result: it is short, enjoyable and does not depend on parents' knowledge."] },
        { role: "Conclusion", idea: "Restate: ban written homework, keep reading.", develop: ["Repeat the distinction in new words."] },
      ],
      language: ["free from homework altogether", "learn through play", "a source of stress", "parental support", "reading for pleasure", "widen the gap", "a lifelong habit"],
    },
    samples: [
      {
        approach: "Partly agree: no worksheets, keep reading",
        text: `In many countries, even six-year-olds bring home worksheets every evening, and some people argue that primary school children should be free from homework altogether. I agree that written homework does young children more harm than good, but I believe that a short period of reading at home should remain part of their routine.

The case against traditional homework at this age is a strong one. Young children learn most effectively through play, conversation and hands-on activity, and after six hours of lessons they need time to rest, move and simply be children. When a seven-year-old spends the evening on extra maths exercises, the result is rarely deeper understanding; more often it is a tired child, an impatient parent and an argument at the kitchen table. Homework can also widen the gap between pupils, since a child whose parents have the time and education to help will complete it easily, while another may struggle alone or not do it at all. For these reasons, the hours children spend on worksheets would be better spent on sleep, outdoor play and family life.

Reading, however, is a different matter. Fifteen minutes with a book before bed does not feel like work to most children, especially when they can choose stories they enjoy, and it builds the vocabulary and concentration on which every other subject depends. Unlike a page of sums, it does not require a parent to understand a particular method; a parent can simply listen, or the child can read alone. Above all, it can turn reading into a lifelong habit rather than a school task. A ban on all homework would therefore remove the one form of home learning that clearly benefits young children.

In conclusion, primary schools should stop setting written homework, which adds stress without much benefit, but they should continue to encourage a little reading for pleasure every day.`,
        notes: {
          ta: "The answer addresses the exact wording ('not ANY homework') with a precise, partly-agreeing position that is stated in the introduction, developed in two body paragraphs that each have one idea, and repeated in the conclusion. Each idea is explained, illustrated (the seven-year-old, fifteen minutes before bed) and linked back to the question.",
          cc: "Paragraph 2 builds a clear chain: how young children learn → what homework actually produces → an equality problem → the conclusion 'For these reasons…'. Paragraph 3 opens with a contrast ('Reading, however, is a different matter') that signals the shift. Reference is used well ('this age', 'the one form of home learning').",
          lr: "Precise, natural collocations: 'free from homework altogether', 'hands-on activity', 'widen the gap between pupils', 'a lifelong habit', 'reading for pleasure'. Vocabulary is accurate and never forced.",
          gra: "Wide, accurate range: a semicolon contrast ('rarely deeper understanding; more often…'), relative clauses with prepositions ('on which every other subject depends'), comparison ('Unlike a page of sums…'), and a non-defining relative clause in the conclusion. No errors.",
        },
        study: {
          grammar: [
            ["Contrast with a semicolon", "the result is rarely deeper understanding; more often it is a tired child, an impatient parent and an argument at the kitchen table", "Use a semicolon to set the expected result against the real one. The list of three makes the point vivid."],
            ["Preposition + 'which' in a relative clause", "it builds the vocabulary and concentration on which every other subject depends", "'on which' is more formal than 'which … depends on'. Good for a strong academic tone."],
            ["'Unlike' for a direct comparison", "Unlike a page of sums, it does not require a parent to understand a particular method", "Starts the sentence with the contrast, so the reader sees the difference immediately."],
          ],
          vocab: [
            ["altogether", "completely; in every way"],
            ["hands-on", "learning by doing things, not only listening"],
            ["impatient", "easily annoyed because you do not want to wait"],
            ["routine", "the things you regularly do, in the same order"],
            ["lifelong", "lasting for the whole of your life"],
          ],
          phrases: ["free from homework altogether", "does young children more harm than good", "widen the gap between pupils", "a different matter", "a lifelong habit", "reading for pleasure"],
          idioms: [["more harm than good", "causing more damage than benefit"]],
          sentences: ["Reading, however, is a different matter.", "A ban on all homework would therefore remove the one form of home learning that clearly benefits young children."],
        },
      },
      {
        approach: "Agree: childhood time matters more",
        text: `Homework has long been seen as a normal part of school life, even for very young children. However, I agree with those who believe that primary school pupils should not be given homework, because it takes away time that children need for other kinds of learning and puts unnecessary pressure on families.

The first problem is that homework uses up time that young children need for activities that matter just as much as academic study. A child's evening is short: by the time they have eaten dinner, washed and prepared for bed, only an hour or two remains. If that time is filled with exercises, there is little left for playing outside, talking with family members or simply being bored, which is often when children invent their own games. These activities are not wasted time. Running and climbing develop physical health, and conversations at dinner build the speaking and listening skills that children later use in class. Homework that replaces them is therefore not adding learning but swapping one kind of learning for a narrower one.

The second problem is the pressure homework places on families. Many parents work long hours, and some do not speak the language of instruction or remember the methods their children are taught. For them, helping with homework every night can be stressful, and a child who is struggling may feel that they are letting their parents down. If schools want children to practise a skill, it is fairer to give them time to do it during the school day, with a trained teacher present, than to rely on support at home that varies so much from family to family. Children who enjoy reading or drawing at home can, of course, still do so, but by choice rather than as an obligation.

In conclusion, I believe primary school children should be free from homework, so that their evenings can be used for play, rest and family life, and their learning can take place in school, where every child has the same support.`,
        notes: {
          ta: "A fully agreeing position, consistent from start to finish, with two clearly different reasons (children's time; pressure on families). The second body paragraph also offers an alternative (practice in school time), which shows the writer has thought about how the policy would work. The final sentence of the paragraph prevents the position from seeming extreme ('by choice rather than as an obligation').",
          cc: "'The first problem…' and 'The second problem…' give a clear structure without overusing linkers inside paragraphs. Each paragraph follows claim → explanation → example → consequence. Cohesion through reference: 'These activities', 'Homework that replaces them', 'For them'.",
          lr: "Natural, precise vocabulary: 'uses up time', 'the language of instruction', 'letting their parents down', 'varies so much from family to family', 'an obligation'. The phrase 'swapping one kind of learning for a narrower one' is an elegant, accurate paraphrase.",
          gra: "Complex structures used flexibly and accurately: 'by the time they have eaten…', 'which is often when…', 'it is fairer to … than to …', a cleft-style negative ('is therefore not adding learning but swapping…'). Punctuation and agreement are accurate throughout.",
        },
        study: {
          grammar: [
            ["'By the time' + present perfect", "by the time they have eaten dinner, washed and prepared for bed, only an hour or two remains", "Shows that one thing is finished before another happens. Useful for describing limited time."],
            ["'not … but …' to correct a view", "Homework that replaces them is therefore not adding learning but swapping one kind of learning for a narrower one", "Rejects one interpretation and gives the true one in a single, balanced sentence."],
            ["Comparative of adjectives with 'it is … to … than to …'", "it is fairer to give them time to do it during the school day, with a trained teacher present, than to rely on support at home", "A formal way to compare two policies."],
          ],
          vocab: [
            ["unnecessary", "not needed"],
            ["narrower", "more limited; covering fewer things"],
            ["the language of instruction", "the language used for teaching in a school"],
            ["obligation", "something you must do"],
            ["struggling", "finding something very difficult"],
          ],
          phrases: ["puts unnecessary pressure on families", "uses up time", "letting their parents down", "varies so much from family to family", "by choice rather than as an obligation"],
          idioms: [["letting their parents down", "let someone down = disappoint someone who trusted or depended on you"]],
          sentences: ["These activities are not wasted time.", "Homework that replaces them is therefore not adding learning but swapping one kind of learning for a narrower one."],
        },
      },
    ],
  },
  {
    id: "t2-opinion-16",
    task: 2,
    type: "opinion",
    topic: "environment",
    title: "Should zoos be closed?",
    prompt: "Some people think that zoos are cruel to animals and should be closed.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Two claims: zoos are cruel AND they should be closed. You can accept part of the first and reject the second.",
        "Avoid listing every pro and con. Decide what matters most: the welfare of individual animals, or the survival of species.",
        "Strong essays separate 'bad zoos' from the idea of zoos: the solution to bad zoos may be strict rules, not closure.",
      ],
      thesis: "Many zoos do keep animals in poor conditions, but well-run zoos protect endangered species, so the answer is stricter standards rather than closure.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase and give the position: partly agree it can be cruel, disagree with closing all zoos.", develop: ["cruel → 'cause animals suffering'"] },
        { role: "Body 1", idea: "Concession: some zoos are cruel, especially for large, wide-ranging animals.", develop: ["Example: an elephant or polar bear in a small enclosure, pacing.", "Result: these animals should not be kept at all."] },
        { role: "Body 2", idea: "Main reason: modern zoos save species through breeding and research.", develop: ["Example: species returned to the wild after captive breeding.", "Result: closing all zoos would remove this safety net; regulate instead."] },
        { role: "Conclusion", idea: "Restate: close bad zoos, keep good ones under strict rules.", develop: [] },
      ],
      language: ["in captivity", "endangered species", "breeding programmes", "animal welfare", "a natural habitat", "reintroduce into the wild", "strict standards"],
    },
    samples: [
      {
        approach: "Partly agree: close bad zoos, keep conservation zoos",
        text: `Zoos have attracted growing criticism in recent years, and some people now argue that keeping animals in captivity is cruel and that all zoos should be closed. While I agree that many animals suffer in poorly run zoos, I do not believe closure is the answer, because the best zoos play an important role in protecting endangered species.

There is no doubt that some zoos cause real suffering. Animals that naturally travel long distances, such as elephants and polar bears, cannot be given anything like the space they need, and visitors to small zoos can often see them pacing the same few metres again and again, a sign of serious stress. In zoos that exist mainly to entertain, animals may also be kept in bare concrete enclosures or made to perform tricks. For these species and in these conditions, the critics are right: the animals pay a high price so that people can enjoy a day out.

However, closing every zoo would also destroy the valuable work that the best ones do. Many species now survive only because zoos have bred them in captivity and returned them to protected areas. The Arabian oryx, for example, became extinct in the wild in the 1970s, but animals bred in zoos were later released and now live wild again. Zoos also fund research into animal diseases and support conservation projects in the countries where animals naturally live. If all zoos were closed, these breeding programmes would end, and for some of the rarest species, there would be no safety net left. The logical response to bad zoos, therefore, is to set strict standards for space and care, and to close those that cannot meet them, rather than to close the good ones as well.

In conclusion, although many animals are kept in cruel conditions, I believe zoos should be strictly regulated rather than closed, since well-managed zoos are sometimes the only thing standing between a species and extinction.`,
        notes: {
          ta: "Answers both parts of the claim: it accepts that some zoos are cruel (Body 1) but rejects closure (Body 2), and the position is clear and identical in the introduction and conclusion. The main reason is supported by a specific, accurate example (the Arabian oryx) and leads to a practical alternative (strict standards).",
          cc: "Logical progression from concession to main argument. 'For these species and in these conditions' neatly limits the concession; 'However, closing every zoo would also…' turns the argument. The final sentence of Body 2 draws the logical conclusion ('The logical response…, therefore, is…').",
          lr: "Accurate topic vocabulary used naturally: 'in captivity', 'pacing', 'bare concrete enclosures', 'extinct in the wild', 'breeding programmes', 'a safety net', 'stand between a species and extinction'.",
          gra: "Wide and accurate range: conditional ('If all zoos were closed, … would end'), passive and relative clauses, 'anything like the space they need', and the fronted phrase 'For these species and in these conditions'. Error-free.",
        },
        study: {
          grammar: [
            ["Second conditional for an imagined policy", "If all zoos were closed, these breeding programmes would end", "Use it to show the consequence of the proposal you are rejecting."],
            ["Fronted phrase to limit a concession", "For these species and in these conditions, the critics are right", "Agree, but only within clear limits, which keeps your overall position consistent."],
            ["'rather than' + infinitive to compare solutions", "is to set strict standards for space and care, and to close those that cannot meet them, rather than to close the good ones as well", "Presents your solution and the rejected one in a single, balanced structure."],
          ],
          vocab: [
            ["captivity", "being kept in a cage or enclosure, not free"],
            ["pacing", "walking backwards and forwards repeatedly, often from stress"],
            ["enclosure", "an area with walls or fences where animals are kept"],
            ["extinct", "no longer existing"],
            ["conservation", "protecting animals, plants and nature"],
          ],
          phrases: ["in captivity", "endangered species", "extinct in the wild", "breeding programmes", "safety net", "set strict standards"],
          idioms: [["pay a high price", "suffer a serious cost or loss because of something"]],
          sentences: ["The logical response to bad zoos, therefore, is to set strict standards for space and care, and to close those that cannot meet them, rather than to close the good ones as well.", "well-managed zoos are sometimes the only thing standing between a species and extinction"],
        },
      },
      {
        approach: "Agree: protect animals in the wild instead",
        text: `Every year, millions of people visit zoos to see animals they would never otherwise encounter. Nevertheless, I agree with the view that zoos are cruel and should gradually be closed, because they cannot meet the needs of the animals they keep, and the money they use could protect wildlife far more effectively in the wild.

My main reason is that even a well-funded zoo cannot give most animals the life they are designed for. A tiger in the wild may patrol a territory of many square kilometres, hunting, hiding and choosing where to rest. In a zoo, even a large enclosure is a tiny fraction of this, and every day is the same: food arrives at fixed times and there is nowhere to go. Many zoo animals therefore develop repetitive behaviours, such as swaying or pacing, which scientists recognise as signs of distress. Keeping an intelligent, active animal in such conditions for its entire life, mainly so that humans can look at it, is difficult to justify.

Supporters of zoos argue that they protect endangered species. Yet only a small proportion of animals in zoos belong to species that are actually returned to the wild, and many popular animals, such as lions and giraffes, are kept largely because they attract visitors. Real conservation depends on protecting habitats: a single national park can safeguard thousands of animals of hundreds of species, along with the forests and rivers they depend on. If the money spent on building and running zoos were redirected to anti-poaching patrols and protected areas, far more animals would benefit. For the few species that truly need captive breeding, specialist sanctuaries, closed to the public and designed for the animals rather than for visitors, would be a better solution.

In conclusion, I believe zoos should be phased out, because captivity causes animals lasting harm and the goal of conservation can be achieved more effectively by protecting animals in their natural homes.`,
        notes: {
          ta: "A clear, fully agreeing position ('should gradually be closed') that deals with the strongest counter-argument (conservation) and answers it logically with evidence and an alternative (habitat protection, sanctuaries). Every paragraph returns to the question of cruelty or the case for closing zoos.",
          cc: "The essay moves from the animals' welfare to the conservation argument and its rebuttal. Contrast is managed smoothly ('A tiger in the wild… In a zoo…', 'Yet only a small proportion…'). Cohesive devices are mainly referential ('such conditions', 'this', 'For the few species…').",
          lr: "Precise, topic-specific vocabulary: 'patrol a territory', 'a tiny fraction', 'repetitive behaviours', 'signs of distress', 'safeguard', 'anti-poaching patrols', 'sanctuaries', 'phased out'. Collocations are natural throughout.",
          gra: "Accurate complex sentences: a passive conditional ('If the money… were redirected…, far more animals would benefit'), reduced relative clauses ('closed to the public and designed for…'), and a long subject ('Keeping an intelligent, active animal… is difficult to justify'). No errors.",
        },
        study: {
          grammar: [
            ["Gerund phrase as a long subject", "Keeping an intelligent, active animal in such conditions for its entire life, mainly so that humans can look at it, is difficult to justify", "Put the whole action at the start, then judge it. A powerful way to end a paragraph."],
            ["Passive second conditional", "If the money spent on building and running zoos were redirected to anti-poaching patrols and protected areas, far more animals would benefit", "Suggests a policy change formally without saying who does it."],
            ["Participle phrases inside a noun phrase", "specialist sanctuaries, closed to the public and designed for the animals rather than for visitors", "Adds precise detail without starting a new sentence."],
          ],
          vocab: [
            ["encounter", "meet or see, often by chance"],
            ["territory", "an area an animal treats as its own"],
            ["distress", "great worry, pain or suffering"],
            ["safeguard", "protect from harm"],
            ["poaching", "illegally hunting animals"],
            ["sanctuaries", "safe places where animals are protected (singular: sanctuary)"],
          ],
          phrases: ["a tiny fraction of", "signs of distress", "difficult to justify", "protecting habitats", "anti-poaching patrols", "phased out"],
          sentences: ["Real conservation depends on protecting habitats", "Keeping an intelligent, active animal in such conditions for its entire life, mainly so that humans can look at it, is difficult to justify."],
        },
      },
    ],
  },
  {
    id: "t2-opinion-17",
    task: 2,
    type: "opinion",
    topic: "culture",
    title: "Are top athletes paid too much?",
    prompt: "Professional sportspeople earn far more than people in important jobs such as nurses and teachers. Some people think this is unfair.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "The claim is about FAIRNESS, comparing athletes' pay with 'important jobs'. Do not just describe salaries: decide whether the difference is unfair and why.",
        "A sophisticated answer separates two questions: why athletes are paid so much (the market) and whether nurses and teachers are paid too little (a public choice).",
        "Choose one main line: e.g. the comparison is unfair to nurses, but the solution is to raise their pay, not to cut athletes'.",
      ],
      thesis: "The gap is unfair to nurses and teachers, but the problem is that society undervalues essential work, not that athletes earn what their market will pay.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; position: partly agree.", develop: ["earn far more → 'are paid many times more than'"] },
        { role: "Body 1", idea: "Why athletes earn so much: they generate huge revenue for a short career.", develop: ["TV rights, sponsors; careers of ten years; injury risk.", "Result: their pay is a share of money they bring in, not taken from nurses."] },
        { role: "Body 2", idea: "Yet the low pay of essential workers is genuinely unfair and harmful.", develop: ["Example: teacher shortages, nurses leaving.", "Result: governments should raise their pay; fairness is about valuing them, not cutting athletes."] },
        { role: "Conclusion", idea: "Restate the distinction.", develop: [] },
      ],
      language: ["generate revenue", "broadcasting rights", "a short career", "market forces", "essential workers", "undervalue", "staff shortages"],
    },
    samples: [
      {
        approach: "Partly agree: the market explains it, but essential workers are undervalued",
        text: `A top footballer can earn more in a week than a nurse earns in several years, and many people regard this as deeply unfair. I agree that the gap reflects badly on our priorities, but I believe the real problem is not that athletes are paid too much; it is that the people who teach and care for us are paid too little.

It is important to understand why elite athletes earn such enormous sums. Their salaries are not paid out of public money but out of the vast revenue they generate. Television companies pay billions for the right to broadcast major leagues, and sponsors pay star players to wear their products because millions of fans watch them every week. A player's wages are, in effect, a share of the income their talent attracts. Moreover, a professional career is short and uncertain: most athletes retire in their thirties, and a single serious injury can end their career overnight. Seen in this light, their pay is the result of market forces rather than a reward that has been taken from anyone else.

The pay of nurses and teachers, on the other hand, is largely decided by governments, and this is where the genuine unfairness lies. These professionals do work that society cannot function without, often in difficult conditions and after years of training, yet many struggle to afford housing in the cities where they work. The consequences are serious: in many countries, schools and hospitals face staff shortages because skilled people leave for better-paid jobs. Reducing footballers' salaries would not solve any of this, since the money would simply go to club owners instead. What would make a difference is a political decision to value essential work more highly and to fund it properly.

In conclusion, while the contrast between athletes' and nurses' pay is striking, I believe the unfairness lies in how little we pay essential workers, and the solution is to raise their salaries rather than to resent the earnings of sportspeople.`,
        notes: {
          ta: "A subtle, clearly stated position that answers the 'unfair' question directly: partly agree, because the unfairness is in how essential workers are paid. Both body paragraphs are tightly relevant: one explains athletes' pay (so the comparison is not simply 'unfair'), the other identifies where unfairness really is, with consequences and a solution.",
          cc: "Logical sequencing ('It is important to understand why…' → 'on the other hand… this is where the genuine unfairness lies'). Sentences are linked by reference and summary nouns ('Seen in this light', 'any of this', 'What would make a difference…'). Paragraphing is ideal.",
          lr: "Sophisticated, precise vocabulary: 'reflects badly on our priorities', 'elite athletes', 'vast revenue they generate', 'in effect', 'market forces', 'staff shortages', 'resent the earnings'. No unnatural word choices.",
          gra: "A wide range of complex structures: participle clause ('Seen in this light'), cleft sentences ('this is where the genuine unfairness lies', 'What would make a difference is…'), passive voice, and contrast with a semicolon in the thesis. Fully accurate.",
        },
        study: {
          grammar: [
            ["'not … ; it is …' to reframe the question", "the real problem is not that athletes are paid too much; it is that the people who teach and care for us are paid too little", "A strong thesis pattern: reject the common view and replace it with yours."],
            ["Participle clause 'Seen in this light'", "Seen in this light, their pay is the result of market forces", "Summarises the paragraph's logic before stating the conclusion."],
            ["Cleft sentence with 'What'", "What would make a difference is a political decision to value essential work more highly", "Puts the solution at the end, where it has the most impact."],
          ],
          vocab: [
            ["elite", "the best or most skilled in a group"],
            ["revenue", "money that an organisation receives"],
            ["sponsor", "a company that pays someone to promote its products"],
            ["genuine", "real, not false"],
            ["resent", "feel angry about something you think is unfair"],
          ],
          phrases: ["reflects badly on our priorities", "the vast revenue they generate", "in effect", "market forces", "face staff shortages", "value essential work more highly"],
          idioms: [["overnight", "very suddenly"]],
          sentences: ["Seen in this light, their pay is the result of market forces rather than a reward that has been taken from anyone else.", "Reducing footballers' salaries would not solve any of this, since the money would simply go to club owners instead."],
        },
      },
      {
        approach: "Agree: pay should reflect value to society",
        text: `In most countries, the best-paid footballers, basketball players and tennis stars earn hundreds of times more than nurses, teachers or firefighters. I agree that this situation is unfair, because pay on this scale bears no relation to the value of the work, and it sends young people a damaging message about what society respects.

The central problem is that the difference in pay has nothing to do with how much each job contributes to people's lives. A nurse may save a patient's life during a night shift, and a good teacher can change the direction of a child's future, yet both receive modest salaries. An athlete, however talented, provides entertainment, which is enjoyable but not essential. It is often argued that athletes deserve their pay because they are rare talents who bring in huge sums of money. But the fact that something earns money does not make the reward fair: it simply shows that fans and advertisers are willing to pay for it. A fair society should not judge the worth of work purely by how much income it attracts.

This imbalance also shapes the ambitions of the next generation. When children see that kicking a ball can make someone a millionaire while caring for the sick barely pays the rent, many conclude that fame matters more than service. Thousands of teenagers devote their education to the dream of becoming professional players, although only a tiny number will ever succeed, while professions that the country urgently needs struggle to recruit. Over time, a culture that celebrates celebrity athletes far more than the people who keep it healthy and educated risks running short of the very workers it depends on.

In conclusion, I believe the gap between the earnings of professional sportspeople and those of essential workers is unfair, both because it ignores the real value of different jobs and because it encourages young people to admire the wrong kind of success.`,
        notes: {
          ta: "A fully agreeing position supported by two distinct reasons (pay does not reflect value; it distorts young people's ambitions). The common counter-argument (athletes bring in money) is raised and answered with a clear logical point, so the argument is complete and directly about fairness.",
          cc: "Each paragraph has one controlling idea announced in its first sentence ('The central problem…', 'This imbalance also…'). Within paragraphs, ideas progress logically, and the counter-argument is integrated smoothly ('It is often argued… But…'). Reference ties sentences together ('This imbalance', 'the very workers it depends on').",
          lr: "Precise and idiomatic: 'bears no relation to', 'sends a damaging message', 'modest salaries', 'barely pays the rent', 'struggle to recruit', 'running short of'. Vocabulary is varied without repetition of 'pay'.",
          gra: "Range and control: concessive 'however talented', a clause as subject ('the fact that something earns money does not…'), 'When…, many conclude that…', and a complex final sentence with parallel 'both because… and because…'. Error-free.",
        },
        study: {
          grammar: [
            ["'however' + adjective for concession", "An athlete, however talented, provides entertainment, which is enjoyable but not essential", "A compact way to say 'even if they are very talented'."],
            ["'the fact that' clause as subject", "the fact that something earns money does not make the reward fair", "Lets you turn a whole idea into the subject of your argument."],
            ["Parallel 'both because … and because …'", "both because it ignores the real value of different jobs and because it encourages young people to admire the wrong kind of success", "Summarises two reasons elegantly in the conclusion."],
          ],
          vocab: [
            ["modest", "not large in amount"],
            ["imbalance", "a situation where two things are not equal or fair"],
            ["devote", "give all your time or energy to something"],
            ["recruit", "find new people to join an organisation"],
            ["ambition", "a strong wish to achieve something"],
          ],
          phrases: ["bears no relation to", "sends young people a damaging message", "modest salaries", "barely pays the rent", "struggle to recruit", "running short of"],
          idioms: [["running short of", "run short of = have too little of something that you need"]],
          sentences: ["A fair society should not judge the worth of work purely by how much income it attracts.", "When children see that kicking a ball can make someone a millionaire while caring for the sick barely pays the rent, many conclude that fame matters more than service."],
        },
      },
    ],
  },
  {
    id: "t2-opinion-18",
    task: 2,
    type: "opinion",
    topic: "education",
    title: "Courses outside your main subject",
    prompt: "Some people think that all university students should be required to study some subjects outside their main field, for example science students taking history or literature.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key words: 'ALL students', 'REQUIRED', 'outside their main field'. The debate is breadth versus depth (and time and cost).",
        "Show WHY breadth matters for a specialist (e.g. an engineer needs ethics and communication) or why compulsion wastes time.",
        "Keep one idea per paragraph and stay on university students, not schools.",
      ],
      thesis: "Requiring a small number of courses outside a student's field is worthwhile, because modern problems cross subject boundaries, as long as it does not weaken specialist training.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree, with a limit on how much.", develop: [] },
        { role: "Body 1", idea: "Main reason: real problems need people who think beyond their field.", develop: ["Example: an engineer designing an AI system needs ethics; a doctor needs communication skills.", "Result: better professionals and citizens."] },
        { role: "Body 2", idea: "Objection: time and cost; answer: keep it small and relevant.", develop: ["One course a semester, chosen by the student.", "Result: depth kept, breadth added."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["broaden their perspective", "cross subject boundaries", "specialist knowledge", "critical thinking", "a well-rounded education", "at the expense of"],
    },
    samples: [
      {
        approach: "Agree, with a limit",
        text: `At many universities, students spend three or four years studying a single subject in great depth. Some people believe that every student should also be required to take courses in unrelated fields, and I agree, provided that these courses form only a small part of the degree.

The main argument in favour of this requirement is that the problems graduates will face rarely stay within one discipline. An engineer who designs a facial recognition system, for instance, needs more than technical skill; she must also consider privacy, fairness and the law, questions that are explored in philosophy and social science rather than in engineering. Similarly, a doctor needs to understand people's fears and cultural beliefs in order to persuade a patient to accept treatment. Studying history, literature or ethics trains students to look at an issue from several angles, to read arguments critically and to express their own ideas clearly. These are precisely the abilities that specialists often lack, and their absence can lead to technology or policies that work on paper but fail in real life.

Critics object that such courses waste time and money that could be spent on specialist training, particularly in demanding subjects like medicine. This concern is reasonable, but it is an argument about quantity rather than principle. If students took, say, one course a year outside their field, and were free to choose one that genuinely interested them, the effect on their specialist knowledge would be minimal. In return, they would gain a broader perspective that would make them more thoughtful professionals and better-informed citizens.

In conclusion, I believe universities should require students to study some subjects outside their main field, since a degree that develops only specialist knowledge leaves graduates poorly prepared for problems that cross subject boundaries, but these courses must remain a modest part of the programme.`,
        notes: {
          ta: "A clear agreeing position with a limit ('provided that…'), kept the same throughout. Body 1 explains why breadth matters using two well-chosen professional examples and links the point back to the question. Body 2 answers the strongest objection with a logical distinction (quantity vs principle) and a concrete proposal.",
          cc: "Very clear progression: main argument → examples → general skills → consequence; then objection → evaluation → solution → benefit. Cohesion through summary words ('These are precisely the abilities', 'This concern', 'In return').",
          lr: "Precise academic vocabulary: 'discipline', 'facial recognition system', 'look at an issue from several angles', 'work on paper but fail in real life', 'quantity rather than principle', 'better-informed citizens'.",
          gra: "Varied, accurate structures: appositive noun phrase ('questions that are explored in…'), second conditional with 'say', 'in order to', passive voice, and a complex final sentence with a reason clause and contrast. No errors.",
        },
        study: {
          grammar: [
            ["Noun phrase in apposition after a semicolon", "she must also consider privacy, fairness and the law, questions that are explored in philosophy and social science", "'…, questions that…' renames the list and explains it. Very natural in academic writing."],
            ["Second conditional with 'say' for a concrete proposal", "If students took, say, one course a year outside their field, … the effect on their specialist knowledge would be minimal", "'say' = 'for example', and it makes your proposal sound realistic."],
            ["'precisely' for emphasis", "These are precisely the abilities that specialists often lack", "Stresses that your point exactly matches the problem."],
          ],
          vocab: [
            ["discipline", "a subject of study, such as history or physics"],
            ["requirement", "something that must be done"],
            ["perspective", "a way of looking at or thinking about something"],
            ["minimal", "very small in amount"],
            ["better-informed", "knowing more about a subject or about the world (from well-informed)"],
          ],
          phrases: ["in great depth", "look at an issue from several angles", "work on paper but fail in real life", "an argument about quantity rather than principle", "a broader perspective", "cross subject boundaries"],
          idioms: [["work on paper", "seem good in theory or in a plan, but not necessarily in practice"]],
          sentences: ["This concern is reasonable, but it is an argument about quantity rather than principle.", "These are precisely the abilities that specialists often lack, and their absence can lead to technology or policies that work on paper but fail in real life."],
        },
      },
      {
        approach: "Disagree: let students choose",
        text: `In some education systems, university students must take compulsory courses in subjects unrelated to their degree, and some people believe this should be the rule everywhere. Although learning about other fields can be valuable, I disagree that it should be required of all students, because university study is already costly and the most useful breadth comes from choice rather than compulsion.

My first concern is the cost in time and money. In many countries, students pay high fees or borrow heavily to finance their degrees, and every compulsory course adds to that burden. For students in long, demanding programmes such as medicine or engineering, the timetable is already full of essential content, so a required history or literature course would either extend the degree or reduce the time available for core skills. A future surgeon who must sit a literature exam while learning anatomy is not being educated more broadly; she is simply being given less time to master knowledge on which patients' lives will depend.

My second concern is that compulsion undermines the very benefit the policy aims to achieve. Studying a new subject broadens the mind mainly when a student is curious about it. Students forced into courses they did not choose often do the minimum needed to pass, memorising facts for an exam and forgetting them soon afterwards, which gives them little genuine understanding. By contrast, a physics student who chooses to join a philosophy reading group, or an economics student who attends evening lectures on art history, engages with the subject because they want to. Universities could encourage this kind of exploration by offering free optional courses, public lectures and the chance to take extra modules without additional fees.

In conclusion, while broad learning is undoubtedly worthwhile, I believe it should be encouraged and made easy rather than imposed on every student, since compulsory courses add cost and rarely produce the curiosity that real breadth requires.`,
        notes: {
          ta: "A clear disagreeing position that targets the key word 'required'. Two distinct reasons (cost and time; compulsion defeats the purpose) are each developed with explanation, examples and consequence, and an alternative is offered. The conclusion matches the introduction exactly in meaning.",
          cc: "'My first concern…' / 'My second concern…' organise the argument clearly, while the internal development is varied: example (future surgeon), contrast ('By contrast…'), proposal. Referencing such as 'that burden' and 'this kind of exploration' links ideas smoothly.",
          lr: "Natural, precise collocations: 'borrow heavily', 'add to that burden', 'core skills', 'undermines the very benefit', 'broadens the mind', 'do the minimum needed to pass', 'imposed on'.",
          gra: "Complex, accurate grammar: 'either … or …', 'is not being educated more broadly; she is simply being given…' (passive progressive), relative clause with preposition ('on which patients' lives will depend'), participle clauses. Error-free.",
        },
        study: {
          grammar: [
            ["'either … or …' to show two bad outcomes", "a required history or literature course would either extend the degree or reduce the time available for core skills", "Shows that every option has a cost: a strong way to criticise a proposal."],
            ["Passive progressive for a present situation", "she is simply being given less time to master knowledge on which patients' lives will depend", "'is being given' focuses on what happens to the student, not who does it."],
            ["'the very' for emphasis", "compulsion undermines the very benefit the policy aims to achieve", "'the very' = exactly this one; it highlights an irony in the opponent's argument."],
          ],
          vocab: [
            ["compulsory", "something you must do by law or rule"],
            ["compulsion", "being forced to do something"],
            ["finance", "provide money for"],
            ["undermine", "make something weaker or less effective"],
            ["imposed", "forced on people who did not choose it"],
          ],
          phrases: ["borrow heavily", "adds to that burden", "core skills", "broadens the mind", "do the minimum needed to pass", "made easy rather than imposed"],
          idioms: [["broadens the mind", "broaden the mind = help you understand more about the world and other ideas"]],
          sentences: ["My second concern is that compulsion undermines the very benefit the policy aims to achieve.", "A future surgeon who must sit a literature exam while learning anatomy is not being educated more broadly; she is simply being given less time to master knowledge on which patients' lives will depend."],
        },
      },
    ],
  },
  {
    id: "t2-opinion-19",
    task: 2,
    type: "opinion",
    topic: "society",
    title: "Compulsory community service for teenagers",
    prompt: "Some people believe that all teenagers should be required to do unpaid work in their local community, such as helping in hospitals or cleaning parks.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key words: 'ALL teenagers', 'REQUIRED', 'UNPAID', 'local community'. The tension: benefit to teenagers and society vs. forced labour and wasted time.",
        "Explain the benefit precisely (empathy, skills, connection to the community), not just 'it is good experience'.",
        "Deal with 'required': does compulsion spoil volunteering, or does it give everyone a chance they would not otherwise take?",
      ],
      thesis: "A short, well-organised period of compulsory community service would benefit both teenagers and their communities, provided it fits around their studies and gives them a choice of activity.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree with conditions.", develop: [] },
        { role: "Body 1", idea: "It builds empathy and practical skills that school cannot teach.", develop: ["Example: reading to elderly people in a care home.", "Result: responsibility, confidence, understanding of other generations."] },
        { role: "Body 2", idea: "Making it compulsory reaches those who would never volunteer; design matters.", develop: ["Explain: the teenagers who benefit most rarely sign up voluntarily.", "Condition: a few hours a month, choice of placements."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["give something back", "develop empathy", "a sense of responsibility", "a placement", "fit around their studies", "across generations"],
    },
    samples: [
      {
        approach: "Agree, if well designed",
        text: `It has been proposed that every teenager should spend some time doing unpaid work for their local community, for example in hospitals, libraries or parks. I agree with this idea, because such work teaches young people lessons that school cannot, and making it compulsory ensures that those who would benefit most actually take part.

The most important benefit is that community work develops empathy and responsibility. In the classroom, teenagers mainly compete with people of their own age, and many have little contact with those whose lives are very different from theirs. A sixteen-year-old who spends a few hours each month reading to residents of a care home, however, comes to understand loneliness and old age in a way no textbook could explain. Being relied on by others also builds responsibility: if the volunteer does not turn up, someone is left waiting. These experiences often give teenagers confidence and practical skills, such as communicating with strangers, that later prove valuable at university and at work.

Some argue that volunteering only has value when it is freely chosen. In practice, however, the teenagers who volunteer voluntarily tend to be the ones who already have supportive families and a strong sense of purpose. Those who could gain the most, such as young people who feel disconnected from their community, are the least likely to sign up. A requirement gives everyone the same opportunity. Its success would depend on sensible design: the commitment should be modest, perhaps two or three hours a month, so that it fits around schoolwork, and students should be able to choose from a range of placements that match their interests, from coaching younger children in sport to helping at an animal shelter.

In conclusion, I believe all teenagers should be required to do some community work, as long as the scheme is flexible and limited in time, because it develops qualities that matter as much as academic success.`,
        notes: {
          ta: "A clear, consistent agreeing position with sensible conditions. Body 1 explains the benefit precisely (empathy, responsibility, skills) with a strong example; Body 2 directly addresses the key word 'required' by answering the main objection, then explains how to make the policy work. Fully relevant.",
          cc: "The argument flows logically from benefit to the justification for compulsion to practical design. The counter-argument is introduced and answered within one paragraph ('Some argue… In practice, however…'). Cohesion is achieved through reference and repetition with variation ('A requirement', 'Its success').",
          lr: "Accurate and natural: 'develops empathy', 'residents of a care home', 'being relied on', 'a strong sense of purpose', 'disconnected from their community', 'sign up', 'placements'. The phrase 'volunteer voluntarily' is deliberately ironic and effective.",
          gra: "A broad range used accurately: passive gerund ('Being relied on by others'), conditional, relative clauses ('whose lives are very different…'), 'the least likely to', and a purpose clause with 'so that'. No errors.",
        },
        study: {
          grammar: [
            ["Passive gerund as subject", "Being relied on by others also builds responsibility", "'Being + past participle' turns a passive experience into the subject of the sentence."],
            ["Superlative with 'the least likely to'", "Those who could gain the most, such as young people who feel disconnected from their community, are the least likely to sign up", "A precise way to point out an irony in the opposing view."],
            ["Purpose clause with 'so that'", "perhaps two or three hours a month, so that it fits around schoolwork", "Explains why a detail of your proposal is needed."],
          ],
          vocab: [
            ["empathy", "the ability to understand and share another person's feelings"],
            ["residents", "people who live in a place"],
            ["disconnected", "not feeling part of a group or place"],
            ["commitment", "a promise to give your time or energy to something"],
            ["placements", "places where people are sent to work or train for a period"],
          ],
          phrases: ["develops empathy and responsibility", "a strong sense of purpose", "sign up", "fits around schoolwork", "a range of placements", "turn up"],
          idioms: [["turn up", "arrive or appear, especially when expected"]],
          sentences: ["A requirement gives everyone the same opportunity.", "In practice, however, the teenagers who volunteer voluntarily tend to be the ones who already have supportive families and a strong sense of purpose."],
        },
      },
      {
        approach: "Disagree: encourage, do not force",
        text: `Helping in the local community is widely seen as a valuable experience for young people, and some believe it should be made compulsory for all teenagers. While I accept that community work can be highly beneficial, I disagree that it should be required, because forced service is unfair to many teenagers and tends to produce resentment rather than genuine commitment.

To begin with, a universal requirement ignores the very different lives that teenagers lead. Many already carry heavy responsibilities: some care for younger siblings or sick relatives after school, while others work part-time to support their families. For these young people, an extra obligation to do unpaid work would take away time they need for study or rest, and those from poorer households would be affected most. Paradoxically, a scheme designed to build social responsibility could end up penalising the teenagers who already contribute the most to their communities, simply because their contribution takes place at home rather than in an official placement.

Furthermore, compulsion changes the nature of the activity. Volunteering is meaningful largely because a person chooses to give their time to others. When it becomes a requirement, many teenagers treat it like any other compulsory task, doing the minimum needed to obtain a certificate. A hospital that receives a reluctant sixteen-year-old who would rather be elsewhere gains little, and the teenager learns only that helping others is a duty imposed by adults. A better approach is to make volunteering attractive and easy: schools could build links with local charities, recognise students' efforts in their records and allow time for community projects within the school day, so that those who take part do so because they have discovered its value for themselves.

In conclusion, although community work can teach young people important lessons, I believe it should be encouraged rather than forced, since compulsion would burden teenagers who are already stretched and weaken the spirit of volunteering itself.`,
        notes: {
          ta: "A clear disagreeing position that responds precisely to 'required' and 'all'. Two strong, distinct reasons (unfairness to teenagers with existing responsibilities; compulsion destroys the value of volunteering) are fully extended, and an alternative is proposed. Relevant and well-supported throughout.",
          cc: "Clear macro-structure ('To begin with…', 'Furthermore…') with logical development inside each paragraph. The word 'Paradoxically' introduces an insightful consequence. Ideas are linked by reference ('these young people', 'the activity', 'its value').",
          lr: "Wide, accurate vocabulary: 'a universal requirement', 'carry heavy responsibilities', 'penalising', 'resentment', 'reluctant', 'a duty imposed by adults', 'stretched', 'the spirit of volunteering'.",
          gra: "Flexible, error-free grammar: 'would rather be elsewhere', participle phrases ('doing the minimum…'), complex comparatives ('those from poorer households would be affected most'), and purpose clause with 'so that'.",
        },
        study: {
          grammar: [
            ["Sentence adverb to highlight an irony", "Paradoxically, a scheme designed to build social responsibility could end up penalising the teenagers who already contribute the most", "'Paradoxically' signals that a plan produces the opposite of its aim, which makes a powerful argument."],
            ["'would rather' for preference", "a reluctant sixteen-year-old who would rather be elsewhere", "'would rather + base verb' shows what someone prefers."],
            ["'end up' + -ing for an unintended result", "could end up penalising the teenagers who already contribute the most", "Shows the final, unplanned result of a policy."],
          ],
          vocab: [
            ["universal", "for everyone, with no exceptions"],
            ["siblings", "brothers and sisters"],
            ["penalising", "penalise = punish or put at a disadvantage"],
            ["resentment", "anger about being treated unfairly"],
            ["reluctant", "not wanting to do something"],
            ["stretched", "having too much to do with too little time or money"],
          ],
          phrases: ["carry heavy responsibilities", "take away time", "end up penalising", "doing the minimum needed", "a duty imposed by adults", "build links with local charities"],
          sentences: ["Furthermore, compulsion changes the nature of the activity.", "Volunteering is meaningful largely because a person chooses to give their time to others."],
        },
      },
    ],
  },
];
