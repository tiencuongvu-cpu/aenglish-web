import type { Task2Prompt } from "../types";

const TWO_PART =
  "A two-part question asks two DIFFERENT questions. Give each one its own body paragraph and answer it directly in the first sentence of that paragraph. Missing or half-answering one question limits Task Response to Band 5–6.";

export const TASK2_TWOPART_B: Task2Prompt[] = [
  {
    id: "t2-twopart-09",
    task: 2,
    type: "two-part",
    topic: "media",
    title: "Wanting to be famous",
    prompt:
      "Many young people today say that their main ambition is to become famous.\n\nWhy do so many young people want to be famous? Is this a positive or negative development?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (why): social media makes fame seem close and achievable; celebrities shown as rich and admired; desire for recognition and belonging.",
        "Q2 (positive/negative): give a clear judgement. Mostly negative if fame is the goal itself (no skill, pressure, disappointment); positive only when fame comes from talent or a cause.",
      ],
      thesis: "Young people want fame because social media makes it seem easy and rewarding, but wanting fame for its own sake is largely negative.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; answer both questions briefly.", develop: [] },
        { role: "Body 1", idea: "Why: social media, celebrity culture, recognition.", develop: ["Example: a teenager who goes viral overnight."] },
        { role: "Body 2", idea: "Negative overall, with a small exception.", develop: ["Fame is a result, not a goal; mental health; unrealistic expectations."] },
        { role: "Conclusion", idea: "Restate both answers.", develop: [] },
      ],
      language: ["go viral", "celebrity culture", "influencers", "recognition", "for its own sake", "unrealistic expectations", "self-worth"],
    },
    samples: [
      {
        approach: "Social media makes fame seem easy → largely negative",
        text: `Surveys in several countries suggest that being famous has become one of the most common ambitions among young people, ranking above careers such as medicine or teaching. This trend is largely a product of social media and celebrity culture, and I believe that, when fame is pursued for its own sake, it is a negative development.

The main reason why so many young people dream of fame is that social media has made it appear close and achievable. In the past, celebrities were film stars, singers or athletes who seemed to live in a separate world. Today, teenagers see people of their own age who have gained millions of followers by posting dance videos, playing games online or sharing their daily lives, and some of these influencers earn large incomes from advertising. Stories of ordinary people who went viral overnight suggest that anyone could be next. In addition, fame promises something that many young people crave: recognition. In a world where likes and followers are visible measures of popularity, being widely known can seem like the ultimate proof that a person matters.

In my view, this is mostly a negative development, because it confuses the result with the goal. In the past, most people who became famous did so because they were exceptionally good at something, such as acting, science or sport, and their fame followed years of effort. When fame itself becomes the ambition, young people may focus on attracting attention rather than developing real skills, and the chances of success are tiny. Those who fail may feel worthless, while those who succeed often discover that public life brings constant criticism, online abuse and a loss of privacy that can damage their mental health. Admittedly, a desire for recognition can motivate some young people to develop genuine talents or to use their platform for good causes, but this is positive only when fame is a by-product of something meaningful.

In conclusion, young people increasingly want to be famous because social media makes fame seem easy and rewarding, but I believe that pursuing fame for its own sake is harmful, as it distracts from real achievement and often leads to disappointment.`,
        notes: {
          ta: "Both questions are answered directly in the first sentence of each body paragraph. The reasons are explained in depth, and the writer gives a clear, nuanced judgement ('negative when pursued for its own sake') with a fair concession.",
          cc: "Clear organisation and logical development. Body 1 contrasts past and present before adding a second reason ('In addition…'); Body 2 develops the key idea ('it confuses the result with the goal') and ends with a concession ('Admittedly…').",
          lr: "Natural, precise vocabulary: 'pursued for its own sake', 'appear close and achievable', 'went viral overnight', 'crave', 'the ultimate proof', 'online abuse', 'use their platform for good causes', 'a by-product'.",
          gra: "Accurate range: relative clauses ('who went viral overnight'), gerund subjects ('being widely known can seem…'), 'did so because…', passive, and the concessive 'Admittedly'. Error-free.",
        },
        study: {
          grammar: [
            ["'did so' to avoid repetition", "most people who became famous did so because they were exceptionally good at something", "'did so' = became famous. Avoids repeating the verb phrase."],
            ["'Admittedly' for a concession", "Admittedly, a desire for recognition can motivate some young people to develop genuine talents", "Admits a point against your view before limiting it."],
            ["'The main reason why … is that …'", "The main reason why so many young people dream of fame is that social media has made it appear close and achievable", "A clear way to answer a 'why' question directly."],
          ],
          vocab: [
            ["crave", "want something very strongly"],
            ["ultimate", "greatest; final"],
            ["exceptionally", "unusually; extremely"],
            ["abuse", "cruel or insulting words or treatment"],
            ["by-product", "something that happens as an extra result"],
          ],
          phrases: ["for its own sake", "close and achievable", "went viral overnight", "online abuse", "a loss of privacy", "use their platform for good causes"],
          idioms: [["went viral overnight", "go viral = spread very quickly online"], ["for its own sake", "because of the thing itself, not for another purpose"]],
          sentences: ["In my view, this is mostly a negative development, because it confuses the result with the goal.", "Stories of ordinary people who went viral overnight suggest that anyone could be next."],
        },
      },
      {
        approach: "Reasons in modern life → mixed but manageable",
        text: `It is increasingly common to hear children and teenagers say that they want to be famous when they grow up. This ambition reflects changes in technology and in young people's need for recognition, and although it has some worrying aspects, I believe it is not entirely negative, provided that young people learn what fame really involves.

There are several reasons why fame has become so appealing. First, young people are surrounded by images of celebrities from the moment they wake up and check their phones. These images usually show luxury, travel and admiration, while the hard work, rejection and pressure behind them remain invisible. Second, the tools to create content are now available to everyone: with a smartphone, a teenager can record music, film comedy sketches or review products, and publish them instantly to a global audience. Fame no longer seems to depend on being chosen by a film studio or record company. Third, in societies where traditional paths to success, such as a stable job and a home of one's own, feel increasingly out of reach, fame can look like an exciting shortcut to wealth and respect.

I think this trend has both positive and negative sides. On the negative side, young people who measure their worth by the number of followers they have are vulnerable to anxiety and disappointment, and some may take risks or behave badly online simply to attract attention. However, the desire to be known can also encourage creativity and confidence. Many young people who start a channel or blog in the hope of becoming famous learn valuable skills along the way, such as writing, filming, editing and speaking in public, which are useful in many careers. The key, in my view, is guidance. If schools and parents help young people to understand the realities of public life and to value skills over attention, the ambition can become a source of creativity rather than harm.

In conclusion, young people want fame because celebrity culture is everywhere and technology makes it seem within reach, and while this can cause anxiety, it can also be positive if young people are guided to focus on developing real skills.`,
        notes: {
          ta: "Both questions are answered fully: three reasons in Body 1 and a balanced but clear judgement in Body 2 ('not entirely negative, provided that…'). The judgement is consistent from the introduction to the conclusion.",
          cc: "Clear sequencing ('First… Second… Third…') in Body 1; Body 2 contrasts negatives and positives before reaching a clear conclusion ('The key, in my view, is guidance'). Highly cohesive.",
          lr: "Precise, idiomatic vocabulary: 'appealing', 'remain invisible', 'comedy sketches', 'a global audience', 'out of reach', 'an exciting shortcut', 'measure their worth', 'along the way', 'within reach'.",
          gra: "Accurate range: colon introducing examples, passive ('being chosen by a film studio'), relative clauses ('who measure their worth by…'), conditional ('If schools and parents help…, the ambition can become…'). Error-free.",
        },
        study: {
          grammar: [
            ["Contrast with 'while' inside a sentence", "These images usually show luxury, travel and admiration, while the hard work, rejection and pressure behind them remain invisible", "Shows what is seen and what is hidden."],
            ["Gerund after preposition with passive", "Fame no longer seems to depend on being chosen by a film studio or record company", "'being chosen' = passive gerund."],
            ["'The key, in my view, is …'", "The key, in my view, is guidance.", "A short sentence that gives your main solution."],
          ],
          vocab: [
            ["appealing", "attractive; interesting"],
            ["rejection", "being refused or not accepted"],
            ["sketches", "short funny scenes"],
            ["shortcut", "a quicker way to reach something"],
            ["guidance", "help and advice"],
          ],
          phrases: ["remain invisible", "a global audience", "out of reach", "an exciting shortcut", "measure their worth", "along the way"],
          idioms: [["out of reach", "impossible to get or achieve"], ["along the way", "during the process of doing something"]],
          sentences: ["Fame no longer seems to depend on being chosen by a film studio or record company.", "The key, in my view, is guidance."],
        },
      },
    ],
  },
  {
    id: "t2-twopart-10",
    task: 2,
    type: "two-part",
    topic: "work",
    title: "Freelance and gig work",
    prompt:
      "More and more people now work as freelancers or do short-term 'gig' work, such as delivering food through apps, instead of having a permanent job.\n\nWhy is this happening? Is it a positive or negative development?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1: apps make it easy; companies cut costs; workers want flexibility; lack of permanent jobs.",
        "Q2: depends on who: positive for skilled freelancers who choose it; negative for low-paid gig workers without protection. Give a clear overall view.",
      ],
      thesis: "Gig work is growing because technology makes it easy and companies want flexible labour; it is positive for those who choose it but negative overall without basic protections.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both.", develop: [] },
        { role: "Body 1", idea: "Why: technology, business costs, desire for flexibility.", develop: [] },
        { role: "Body 2", idea: "Judgement.", develop: ["Freelance designer vs delivery rider: choice vs necessity."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["the gig economy", "freelancers", "flexible hours", "job security", "sick pay", "self-employed", "a steady income"],
    },
    samples: [
      {
        approach: "Technology and costs → negative without protection",
        text: `In many cities, it has become common to see delivery riders with large boxes on their backs, and many professionals now work for several clients as freelancers rather than for a single employer. This shift is driven by technology and by companies' desire to cut costs, and although it offers welcome flexibility to some, I believe it is a negative development for most workers unless they receive basic protections.

The growth of freelance and gig work is largely the result of digital platforms. Apps now connect customers directly with drivers, cleaners, translators and designers, allowing work to be offered and accepted within minutes. For companies, this model is attractive because they can pay workers only when there is demand, avoiding the costs of permanent employees, such as holiday pay, pensions and office space. At the same time, many workers are drawn to the freedom it promises. Students, parents of young children and people with other commitments value being able to choose when and how much they work, and some skilled professionals prefer to be their own boss rather than follow the instructions of a manager.

Nevertheless, for many workers, the disadvantages outweigh this flexibility. A freelance graphic designer with valuable skills and a network of loyal clients may genuinely enjoy greater freedom and higher earnings. However, a food delivery rider who is paid a small fee per order has very little power. Their income can vary dramatically from week to week, they usually receive no sick pay if they are injured on the road, and they are not building up a pension for their old age. Because they are classified as self-employed, they often lack the rights that permanent employees take for granted. In effect, the risks of running a business have been transferred from companies to individuals who can least afford them. Unless governments ensure that gig workers receive a minimum level of pay and protection, this trend is likely to increase insecurity.

In conclusion, freelance and gig work are spreading because technology makes them easy and companies benefit from flexible labour, but while they suit some skilled professionals, I believe they are negative overall until workers are properly protected.`,
        notes: {
          ta: "Both questions are answered directly, and the judgement is clear and carefully limited ('negative for most workers unless they receive basic protections'). The contrast between a freelance designer and a delivery rider makes the evaluation highly convincing.",
          cc: "Logical, cohesive structure: Body 1 moves from technology to companies' and workers' motives ('For companies…', 'At the same time…'); Body 2 uses a contrast and builds to a powerful generalisation ('In effect…').",
          lr: "Precise, topic-specific vocabulary: 'digital platforms', 'holiday pay', 'be their own boss', 'a network of loyal clients', 'vary dramatically', 'classified as self-employed', 'take for granted', 'flexible labour'.",
          gra: "Accurate range: participle clauses ('allowing work to be offered…', 'avoiding the costs…'), passive ('are classified as'), 'Unless' clause, present perfect passive ('have been transferred'), superlative relative ('who can least afford them'). Error-free.",
        },
        study: {
          grammar: [
            ["Present perfect passive for a summary", "In effect, the risks of running a business have been transferred from companies to individuals who can least afford them", "'In effect' + passive gives a powerful summary."],
            ["'Unless' for a necessary condition", "Unless governments ensure that gig workers receive a minimum level of pay and protection, this trend is likely to increase insecurity", "'Unless' = if… not."],
            ["Participle clause showing result", "allowing work to be offered and accepted within minutes", "Shows the effect of technology."],
          ],
          vocab: [
            ["platforms", "websites or apps that connect people"],
            ["commitments", "duties or responsibilities"],
            ["dramatically", "very greatly and suddenly"],
            ["classified", "officially put into a group"],
            ["insecurity", "lack of safety or certainty"],
          ],
          phrases: ["digital platforms", "be their own boss", "a network of loyal clients", "vary dramatically", "take for granted", "in effect"],
          idioms: [["be their own boss", "be your own boss = work for yourself, not an employer"], ["take for granted", "take something for granted = expect it without thinking about its value"]],
          sentences: ["In effect, the risks of running a business have been transferred from companies to individuals who can least afford them.", "Nevertheless, for many workers, the disadvantages outweigh this flexibility."],
        },
      },
      {
        approach: "Changing values → mostly positive",
        text: `Increasing numbers of people are choosing to work as freelancers or take on short-term jobs through apps rather than seek a traditional permanent position. This change reflects both new technology and new attitudes towards work, and in my view it is largely a positive development, although some forms of gig work need better regulation.

One reason for this trend is that technology has removed many of the barriers to working independently. A translator, programmer or illustrator can now find clients around the world through online platforms, communicate with them by video and receive payments electronically, all without leaving home. Another reason is a change in what people want from work. Many younger workers place a high value on freedom and variety, and they are less willing than previous generations to spend decades in one organisation. Gig work allows them to combine different projects, travel while working or fit their jobs around study, caring responsibilities or personal interests. Finally, after economic crises in which many permanent employees lost their jobs anyway, some people feel that a 'job for life' no longer offers the security it once did.

I believe this development is mainly positive. Flexible work allows people who might otherwise be excluded from the labour market, such as parents of young children, carers and people with health conditions, to earn an income on terms that suit them. It also encourages people to build a range of skills and contacts rather than depending on a single employer, which can make them more adaptable when the economy changes. Moreover, freelancers who do well can often earn more than they would in a salaried job, since they keep a larger share of the value they create. The main problem is that some app-based jobs offer very low pay and no protection against injury or illness. However, this is an argument for improving the rules, for instance by guaranteeing minimum earnings and accident insurance, not for rejecting flexible work altogether.

In conclusion, people are turning to freelance and gig work because technology has made it easier and they increasingly value freedom, and I believe this is a positive trend overall, provided that the most vulnerable gig workers are better protected.`,
        notes: {
          ta: "Both questions are fully answered with relevant reasons and a clear, consistent judgement (largely positive, with better regulation for some jobs). The writer anticipates the main objection and answers it convincingly.",
          cc: "Clear signposting ('One reason…', 'Another reason…', 'Finally…', 'Moreover…'). The final part of Body 2 turns the objection into support ('However, this is an argument for improving the rules… not for rejecting flexible work altogether').",
          lr: "Accurate, varied vocabulary: 'removed many of the barriers', 'place a high value on', 'fit their jobs around', 'a job for life', 'excluded from the labour market', 'on terms that suit them', 'adaptable', 'salaried job'.",
          gra: "Accurate range: relative clause with 'in which', comparatives ('less willing than previous generations'), 'might otherwise be excluded', 'than they would in a salaried job', and 'not for…' contrast. Error-free.",
        },
        study: {
          grammar: [
            ["'an argument for … not for …'", "this is an argument for improving the rules… not for rejecting flexible work altogether", "Turns the opposing view into support for your own position."],
            ["Comparison with 'would' (unreal)", "freelancers who do well can often earn more than they would in a salaried job", "'than they would' = than they would earn."],
            ["Relative clause with 'in which' + 'anyway'", "after economic crises in which many permanent employees lost their jobs anyway", "'anyway' shows that permanent jobs did not protect them."],
          ],
          vocab: [
            ["barriers", "things that stop people doing something"],
            ["variety", "many different kinds; change"],
            ["adaptable", "able to change to suit new situations"],
            ["salaried", "paid a fixed amount every month"],
            ["guaranteeing", "promising officially"],
          ],
          phrases: ["removed many of the barriers", "place a high value on", "fit their jobs around", "job for life", "the labour market", "on terms that suit them"],
          sentences: ["Another reason is a change in what people want from work.", "However, this is an argument for improving the rules, for instance by guaranteeing minimum earnings and accident insurance, not for rejecting flexible work altogether."],
        },
      },
    ],
  },
  {
    id: "t2-twopart-11",
    task: 2,
    type: "two-part",
    topic: "health",
    title: "Children spending less time outdoors",
    prompt:
      "Children today spend much less time playing outdoors than children did in the past.\n\nWhat are the reasons for this? What effects does this have on children?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (reasons): screens and digital entertainment, parents' safety fears (traffic, strangers), fewer green spaces, busy schedules and homework.",
        "Q2 (effects): physical health (fitness, eyesight, weight), mental health and stress, fewer social and risk-taking skills, weaker connection with nature.",
      ],
      thesis: "Children play outside less because of screens, safety fears and lack of space, and this harms their health, independence and connection with nature.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both.", develop: [] },
        { role: "Body 1", idea: "Reasons.", develop: [] },
        { role: "Body 2", idea: "Effects.", develop: [] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["screen time", "safety concerns", "green spaces", "physical activity", "short-sightedness", "risk-taking", "independence"],
    },
    samples: [
      {
        approach: "Screens, fears, space → health and independence",
        text: `Many adults remember spending entire afternoons outside with friends, climbing trees and inventing games, yet children today spend far more of their free time indoors. This change has several causes, including digital entertainment, parental anxiety and a lack of space, and it has significant effects on children's physical health, emotional wellbeing and development.

One major reason is the attraction of screens. Tablets, smartphones and games consoles offer endless entertainment that is available at any time and requires no planning, so going outside can seem boring in comparison. A second reason is that many parents are more worried about their children's safety than parents were in the past. Busier roads make it dangerous to play in the street, and widely reported news stories have increased fears about strangers, even though such crimes remain rare. As a result, parents often prefer to keep children at home or in supervised activities. Finally, in many growing cities, open spaces have been replaced by buildings and roads, and children may have no park within walking distance.

These changes have important effects. The most obvious is on physical health: children who spend less time running, climbing and cycling are more likely to become overweight and less fit, and eye specialists have linked a lack of time outdoors to rising rates of short-sightedness, since natural light appears to protect children's eyesight. There are also effects on mental health. Outdoor play allows children to release energy and reduce stress, and contact with nature has a calming effect. Perhaps less obviously, children who rarely play outside without adults miss opportunities to develop independence. Deciding where to go, negotiating rules with friends and judging small risks, such as how high to climb, build confidence and resilience that are difficult to learn in a structured, supervised setting. Finally, children who grow up with little contact with nature may feel less connected to it and less motivated to protect it as adults.

In conclusion, children play outdoors less because of screens, safety fears and disappearing open spaces, and this affects their physical fitness, mental wellbeing, independence and relationship with the natural world.`,
        notes: {
          ta: "Both questions are answered fully: three reasons in Body 1 and a range of well-explained effects in Body 2, including less obvious ones (independence, connection with nature). Claims about health are phrased carefully and accurately.",
          cc: "Clear organisation with sequencing ('One major reason…', 'A second reason…', 'Finally…'; 'The most obvious is…', 'There are also effects…', 'Perhaps less obviously…', 'Finally…'). Each point is developed before moving on.",
          lr: "Precise and vivid vocabulary: 'endless entertainment', 'in comparison', 'within walking distance', 'eye specialists', 'short-sightedness', 'release energy', 'a calming effect', 'judging small risks', 'confidence and resilience'.",
          gra: "Accurate range: comparative structures ('more worried… than parents were in the past'), passive ('have been replaced by'), gerund subjects ('Deciding where to go, negotiating rules… and judging small risks… build confidence'), relative clauses. Error-free.",
        },
        study: {
          grammar: [
            ["List of gerund phrases as subject", "Deciding where to go, negotiating rules with friends and judging small risks… build confidence and resilience", "Three actions together form a plural subject ('build')."],
            ["'Perhaps less obviously' to introduce a deeper point", "Perhaps less obviously, children who rarely play outside without adults miss opportunities to develop independence", "Signals an insightful, less obvious effect."],
            ["Comparison with past auxiliary", "more worried about their children's safety than parents were in the past", "Use 'were' to avoid repeating 'worried'."],
          ],
          vocab: [
            ["endless", "never finishing"],
            ["supervised", "watched by an adult"],
            ["short-sightedness", "difficulty seeing things that are far away"],
            ["calming", "making you feel relaxed"],
            ["structured", "organised in a planned way"],
          ],
          phrases: ["endless entertainment", "in comparison", "within walking distance", "release energy", "a calming effect", "confidence and resilience"],
          sentences: ["Perhaps less obviously, children who rarely play outside without adults miss opportunities to develop independence.", "One major reason is the attraction of screens."],
        },
      },
      {
        approach: "Changes in family life → effects on body, mind and social skills",
        text: `In many parts of the world, the sight of children playing freely in streets and fields has become increasingly rare. I believe this decline in outdoor play is mainly the result of changes in family life and children's schedules, and it has negative consequences for their health, social skills and creativity.

The first reason relates to how families live today. In many households, both parents work full-time, so children are often looked after in after-school clubs or at home rather than being free to go out with friends. Parents who are away during the day are understandably reluctant to let children play outside unsupervised. Second, children's time is increasingly filled with organised activities and academic work. In competitive education systems, many pupils attend extra classes after school and spend evenings and weekends on homework, leaving little time for unstructured play of any kind. Third, entertainment has moved indoors. When children do have free time, they can choose between hundreds of shows, games and videos at home, and for many these are more appealing than going out, especially if few other children are outside to play with.

The effects of these changes are significant. Physically, less outdoor activity means less exercise, which can contribute to weight gain and poor fitness from an early age. Children who spend long hours indoors also have fewer chances to develop strength, balance and coordination through activities such as climbing and running on uneven ground. Socially, outdoor play with other children teaches them to share, cooperate and resolve disagreements without adults stepping in, skills that are harder to learn through online games. In addition, the freedom of outdoor play encourages creativity: a group of children with sticks and stones must invent their own games, whereas a screen provides ready-made entertainment. Over time, a childhood spent mainly indoors may produce young people who are less active, less independent and less imaginative.

In conclusion, children spend less time outdoors because of busy family lives, demanding schedules and indoor entertainment, and this affects their physical development, social skills and creativity.`,
        notes: {
          ta: "Both questions are answered fully. The reasons are original and well explained (working parents, academic pressure, indoor entertainment), and the effects are organised by type and developed with specific detail.",
          cc: "Clear sequencing ('The first reason relates to…', 'Second…', 'Third…'; 'Physically…', 'Socially…', 'In addition…', 'Over time…'). The organisation of effects by category makes the essay easy to follow.",
          lr: "Accurate, varied vocabulary: 'reluctant', 'unsupervised', 'competitive education systems', 'unstructured play', 'coordination', 'uneven ground', 'without adults stepping in', 'ready-made entertainment'.",
          gra: "Accurate range: gerund after 'rather than' ('rather than being free to go out'), participle clause ('leaving little time for…'), emphatic 'do' ('When children do have free time'), appositive ('skills that are harder to learn…'). Error-free.",
        },
        study: {
          grammar: [
            ["Emphatic 'do' in a time clause", "When children do have free time, they can choose between hundreds of shows, games and videos", "'do have' stresses the contrast with the previous point."],
            ["Adverbs to organise effects", "Physically, less outdoor activity means less exercise… Socially, outdoor play with other children teaches them to share", "Sentence adverbs make each category clear."],
            ["Appositive summarising skills", "resolve disagreements without adults stepping in, skills that are harder to learn through online games", "Names and evaluates what you have just listed."],
          ],
          vocab: [
            ["reluctant", "not wanting to do something"],
            ["coordination", "the ability to control the body's movements well"],
            ["uneven", "not flat or smooth"],
            ["ready-made", "prepared in advance, needing no effort"],
            ["imaginative", "having or using creative ideas"],
          ],
          phrases: ["looked after", "unstructured play", "from an early age", "uneven ground", "without adults stepping in", "ready-made entertainment"],
          idioms: [["without adults stepping in", "step in = become involved to help or stop something"]],
          sentences: ["Over time, a childhood spent mainly indoors may produce young people who are less active, less independent and less imaginative.", "The first reason relates to how families live today."],
        },
      },
    ],
  },
  {
    id: "t2-twopart-12",
    task: 2,
    type: "two-part",
    topic: "globalisation",
    title: "Working abroad",
    prompt:
      "Many skilled workers, such as doctors and engineers, leave their home countries to work abroad.\n\nWhy do they do this? What effects does this have on their home countries?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1: higher salaries, better working conditions and equipment, career development, political or economic instability at home.",
        "Q2: negative (brain drain, shortages in hospitals, lost training investment) and positive (money sent home, skills and contacts brought back). Weigh or present both clearly.",
      ],
      thesis: "Skilled workers move abroad for better pay and conditions; this causes harmful shortages at home, though remittances and returning workers bring some benefits.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both.", develop: [] },
        { role: "Body 1", idea: "Why: pay, conditions, career, stability.", develop: [] },
        { role: "Body 2", idea: "Effects: brain drain vs remittances/return.", develop: [] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["brain drain", "remittances", "working conditions", "career prospects", "skills shortage", "public investment", "return home"],
    },
    samples: [
      {
        approach: "Pay and conditions → mainly harmful brain drain",
        text: `Every year, large numbers of doctors, nurses, engineers and other highly trained professionals leave developing and middle-income countries to work in wealthier nations. They are drawn mainly by better pay and working conditions, and their departure has serious effects on their home countries, which lose vital skills even though they gain some financial benefits.

The most obvious reason for this migration is the difference in salaries. A doctor in a wealthy country may earn many times more than a colleague doing the same job at home, allowing them to support their families, pay off student debts and enjoy a much higher standard of living. Working conditions are also an important factor. Professionals in some countries face long hours, overcrowded hospitals or offices and a shortage of modern equipment, which can make it frustrating to do their jobs well. Abroad, they may have access to advanced technology, further training and clear opportunities for promotion. In some cases, political instability, corruption or a weak economy also convince people that they and their children will have a more secure future elsewhere.

For the home country, the most serious effect is a 'brain drain'. When large numbers of doctors and nurses leave, hospitals in their home countries may struggle to provide basic care, particularly in rural areas, and patients may wait longer for treatment or travel long distances to find a specialist. The country also loses the money it invested in educating these professionals, often in publicly funded universities, while another country benefits from their skills. On the other hand, migration brings some benefits. Workers abroad often send part of their income to their families, and these payments can support education, healthcare and small businesses at home. Some professionals eventually return with valuable experience, new skills and international contacts. However, these benefits rarely compensate for the immediate loss of skilled workers in essential services.

In conclusion, skilled workers move abroad mainly for higher salaries, better conditions and greater security, and although their home countries receive money and sometimes returning expertise, the loss of their skills often damages vital public services.`,
        notes: {
          ta: "Both questions are answered directly and fully. The reasons are well developed, and the effects include both negative and positive consequences, with a clear final evaluation ('these benefits rarely compensate…').",
          cc: "Logical organisation: Body 1 moves from salary to conditions to security; Body 2 moves from the main negative effect to positive effects ('On the other hand…') and a weighing sentence ('However…').",
          lr: "Precise, topic-specific vocabulary: 'highly trained professionals', 'standard of living', 'opportunities for promotion', 'political instability', 'corruption', 'brain drain', 'publicly funded universities', 'returning expertise'.",
          gra: "Accurate range: participle clauses ('allowing them to support…', 'doing the same job at home'), relative clauses with 'which', 'many times more than…', passive ('are drawn mainly by'). Error-free.",
        },
        study: {
          grammar: [
            ["Comparison with 'many times more than'", "A doctor in a wealthy country may earn many times more than a colleague doing the same job at home", "Shows a very large difference."],
            ["Passive 'be drawn by'", "They are drawn mainly by better pay and working conditions", "'be drawn by' = be attracted by."],
            ["'while' for an unfair contrast", "The country also loses the money it invested in educating these professionals…, while another country benefits from their skills", "Highlights who loses and who gains."],
          ],
          vocab: [
            ["departure", "the act of leaving"],
            ["promotion", "moving to a higher position at work"],
            ["instability", "a situation that may change suddenly; not safe"],
            ["corruption", "dishonest behaviour by people in power"],
            ["compensate", "make up for something bad"],
          ],
          phrases: ["highly trained professionals", "standard of living", "opportunities for promotion", "brain drain", "publicly funded universities", "essential services"],
          idioms: [["brain drain", "when educated, skilled people leave a country to work elsewhere"]],
          sentences: ["For the home country, the most serious effect is a 'brain drain'.", "However, these benefits rarely compensate for the immediate loss of skilled workers in essential services."],
        },
      },
      {
        approach: "Ambition and opportunity → effects can be positive with good policy",
        text: `It is increasingly common for talented professionals, such as software engineers, researchers and medical staff, to build their careers in another country. Their decision to leave is usually motivated by professional ambition as well as financial reward, and while it can create serious shortages at home, I believe its effects can be largely positive if home countries maintain strong links with those who leave.

Many skilled workers move abroad because they want to develop their careers in ways that are not yet possible at home. A researcher may need access to well-equipped laboratories and funding, and an engineer may want experience in an industry that is still small in their own country. Leading companies and universities in global centres attract the best people from around the world, and working there allows professionals to learn from experts and take part in cutting-edge projects. Financial reasons naturally play a part as well, since salaries abroad are often much higher. For some, the experience of living in another culture, learning a new language and gaining international experience is valuable in itself.

The effects on home countries are mixed. In the short term, the departure of skilled workers can leave gaps in hospitals, universities and industries, and it means that the investment made in their education benefits another economy. However, in the longer term, emigrants can become a valuable resource for their home countries. Many send money back to their families, which in some countries amounts to a major source of national income. Others return after several years, bringing with them new skills, management experience and professional networks, and some set up businesses or research partnerships that create jobs at home. Countries that actively encourage this, for example through programmes that invite overseas professionals to teach or invest, and by improving conditions so that returning is attractive, can turn a 'brain drain' into a 'brain gain'.

In conclusion, skilled workers move abroad to develop their careers and earn more, and although this can cause shortages at home, the money, skills and connections they bring back can make the effects positive if their home countries keep strong links with them.`,
        notes: {
          ta: "Both questions are fully answered. The reasons emphasise professional development (an original angle), and the effects are analysed over the short and long term, leading to a clear, conditional judgement.",
          cc: "Clear organisation: reasons in order of importance in Body 1; Body 2 contrasts 'In the short term…' with 'However, in the longer term…' and ends with a memorable phrase ('turn a brain drain into a brain gain').",
          lr: "Precise, varied vocabulary: 'well-equipped laboratories', 'global centres', 'cutting-edge projects', 'valuable in itself', 'leave gaps', 'emigrants', 'amounts to a major source of national income', 'professional networks', 'brain gain'.",
          gra: "Accurate range: passive ('is usually motivated by'), relative clauses ('which in some countries amounts to…'), participle clause ('bringing with them new skills…'), 'so that' clause. Error-free.",
        },
        study: {
          grammar: [
            ["Participle clause with inverted object", "Others return after several years, bringing with them new skills, management experience and professional networks", "'bringing with them' puts the long list at the end for emphasis."],
            ["Time contrast to organise effects", "In the short term, … However, in the longer term, emigrants can become a valuable resource", "Shows that effects change over time."],
            ["'turn X into Y'", "can turn a 'brain drain' into a 'brain gain'", "A memorable way to end a paragraph with a solution."],
          ],
          vocab: [
            ["cutting-edge", "the most modern and advanced"],
            ["emigrants", "people who leave their country to live in another"],
            ["amounts to", "is equal to; adds up to"],
            ["partnerships", "relationships where people work together"],
            ["overseas", "in or from other countries"],
          ],
          phrases: ["well-equipped laboratories", "cutting-edge projects", "valuable in itself", "leave gaps", "professional networks", "set up businesses"],
          idioms: [["brain gain", "when skilled people come back or come to a country (opposite of brain drain)"]],
          sentences: ["The effects on home countries are mixed.", "Countries that actively encourage this… can turn a 'brain drain' into a 'brain gain'."],
        },
      },
    ],
  },
];
