import type { Task2Prompt } from "../types";

const TWO_PART =
  "A two-part question asks two DIFFERENT questions. Give each one its own body paragraph and answer it directly in the first sentence of that paragraph. Missing or half-answering one question limits Task Response to Band 5–6.";

export const TASK2_TWOPART: Task2Prompt[] = [
  {
    id: "t2-twopart-01",
    task: 2,
    type: "two-part",
    topic: "society",
    title: "More people living alone",
    prompt:
      "In many countries, more and more people are choosing to live alone.\n\nWhy is this happening? Is it a positive or negative development?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (why): higher incomes and independence for women; marrying later; longer lives (widowed older people); careers in cities.",
        "Q2 (positive or negative): decide! E.g. mainly positive (freedom and choice), with a risk of loneliness for older people.",
      ],
      thesis:
        "People live alone mainly because they are wealthier, marry later and live longer, and this is largely positive because it reflects greater freedom, although isolation must be prevented.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both questions briefly.", develop: [] },
        { role: "Body 1", idea: "Why: economic independence and later marriage.", develop: ["Example: a 30-year-old professional who can afford a flat.", "Older people widowed."] },
        { role: "Body 2", idea: "Positive overall: freedom and choice; manage the risk of isolation.", develop: ["Example: control over time and space; but an 80-year-old may be lonely → community services."] },
        { role: "Conclusion", idea: "Restate both answers.", develop: [] },
      ],
      language: ["single-person households", "financial independence", "marry later in life", "widowed", "personal freedom", "social isolation"],
    },
    samples: [
      {
        approach: "Causes → mainly positive",
        text: `The number of people living on their own has risen sharply in many countries over recent decades. This trend is mainly the result of greater wealth, changing attitudes to marriage and longer life expectancy, and in my view it is largely a positive development, as long as the risk of loneliness is addressed.

There are several reasons why more people now live alone. The most important is economic. In the past, few young adults could afford to rent or buy a home by themselves, so they lived with their parents until they married. Today, many people, and in particular many more women, have well-paid careers that allow them to support a household independently. At the same time, people are marrying later or choosing not to marry at all, so there is often a long period of adult life in which living alone is both possible and attractive. A third factor is that people are living longer. Because women generally live longer than men, many older women spend their final years alone after the death of a partner.

I believe this trend is mostly positive because it reflects greater freedom of choice. People who live alone can organise their time, space and money as they wish, and for many young professionals this independence is an important stage of personal growth. It also means that people no longer have to stay in unhappy relationships or with their parents simply because they cannot afford to leave. However, living alone can lead to isolation, especially for elderly people who have limited mobility. This risk does not make the trend negative, but it does mean that communities need to provide services such as social clubs, regular home visits and accessible public spaces where people can meet.

In conclusion, more people live alone because of rising incomes, later marriage and longer lives, and I see this as a largely positive sign of independence, provided that society helps those at risk of loneliness.`,
        notes: {
          ta: "Both questions are answered directly: Body 1 explains WHY (three causes, the first fully developed), and Body 2 opens with a clear answer to the second question ('I believe this trend is mostly positive because…'). The conclusion restates both answers. This complete coverage is essential for Band 7+ in two-part questions.",
          cc: "The introduction previews both answers, and each body paragraph begins with a sentence that answers one question. Causes are signalled clearly ('The most important…', 'At the same time', 'A third factor'), and 'However…This risk does not make the trend negative' manages the concession precisely.",
          lr: "Accurate and natural: 'risen sharply', 'support a household independently', 'freedom of choice', 'a stage of personal growth', 'limited mobility', 'accessible public spaces'.",
          gra: "A wide range, fully accurate: comparatives ('many more women'), relative clause 'in which living alone is both possible and attractive', 'simply because they cannot afford to leave', 'provided that…'. No errors.",
        },
      },
      {
        approach: "Causes → mainly negative",
        text: `In many societies, the proportion of people who live alone has grown considerably. This development is driven by economic, social and demographic changes, but I believe that, overall, it has more negative than positive consequences for individuals and society.

One reason for this trend is the growth of cities. Many young people move away from their home towns for education or work, leaving their families behind, and in expensive cities they may prefer a small flat of their own to sharing with strangers. Another reason is changing family patterns. People marry later than in the past, divorce has become more common and many adults choose not to have children, so the traditional household of several generations is becoming rarer. Finally, as life expectancy increases, more older people outlive their partners and continue living alone rather than moving in with their children.

Although living alone offers privacy and independence, I believe its overall effects are negative. Firstly, it can harm people's well-being. Humans need regular contact with others, and people who live alone, particularly the elderly, are more likely to experience long periods without meaningful conversation, which is associated with depression and poorer physical health. Secondly, single-person households use resources less efficiently. Each one needs its own kitchen, heating and appliances, so a city of people living alone requires more homes, more land and more energy than one in which people share. In cities that already face housing shortages, this increases prices for everyone. While some people undoubtedly benefit from living alone, these wider costs suggest that the trend is not a healthy one.

In conclusion, more people are living alone because of urbanisation, changing family structures and longer lives, and I believe this is a largely negative development because of its effects on well-being and on housing and energy resources.`,
        notes: {
          ta: "Both questions are answered fully, with a different judgement from Sample 1, proving that either view can reach Band 9 if it is clearly argued. Body 2 develops two distinct negative effects (well-being and resources) with logical explanations, and acknowledges the benefits fairly.",
          cc: "Causes are organised clearly ('One reason… Another reason… Finally…'). Body 2 begins with a concession plus a clear answer ('Although… I believe its overall effects are negative'). Referencing ('Each one', 'these wider costs') is accurate.",
          lr: "Precise and varied: 'demographic changes', 'family patterns', 'outlive their partners', 'meaningful conversation', 'single-person households', 'housing shortages', 'urbanisation'.",
          gra: "Accurate range: participle clause ('leaving their families behind'), 'prefer… to…', passive ('is associated with'), comparisons ('more homes… than one in which people share'). Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-twopart-02",
    task: 2,
    type: "two-part",
    topic: "technology",
    title: "Screens and family time",
    prompt:
      "In many homes, family members spend much of their free time looking at their own phones, tablets or computers rather than talking to each other.\n\nWhat effects does this have on family relationships? What can families do to change this situation?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (effects): fewer conversations, parents miss children's problems, conflict over screen use.",
        "Q2 (what families can do): screen-free times and places, shared activities, parents setting an example.",
      ],
      thesis:
        "Screens reduce conversation and make family members less aware of each other's lives, but families can reverse this with simple screen-free routines and shared activities.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both questions briefly.", develop: [] },
        { role: "Body 1", idea: "Effects: fewer conversations; problems unnoticed.", develop: ["Example: a teenager being bullied whose parents do not notice."] },
        { role: "Body 2", idea: "What families can do: screen-free meals, shared hobbies, example from parents.", develop: [] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["screen time", "quality time", "screen-free zones", "drift apart", "set an example", "shared activities"],
    },
    samples: [
      {
        approach: "Effects on communication → family routines",
        text: `In many households today, it is common to see parents and children sitting in the same room, each absorbed in a separate screen. This habit weakens communication and closeness within families, but it can be changed through simple routines that create regular time together without devices.

The most serious effect of constant screen use is a decline in everyday conversation. Many of the most important exchanges in family life happen casually: a child mentions a problem at school during dinner, or a parent shares a worry while driving. When everyone is looking at a phone, these small moments disappear, and family members gradually know less about each other's lives. A teenager who is being bullied online, for example, may show signs of unhappiness that parents would normally notice, but if the parents are absorbed in their own devices, the problem can continue unnoticed for months. Over time, families may begin to feel like people sharing a house rather than a close group who support each other. Screens can also cause conflict, as parents and children argue about how much time is spent online.

Fortunately, families can take practical steps to rebuild connection. One of the most effective is to agree on screen-free times and places, such as during meals and in bedrooms at night, which immediately creates opportunities to talk. Families can also plan regular shared activities, like cooking together, playing board games or going for a walk at weekends, so that time together becomes enjoyable rather than forced. Most importantly, parents must set an example. Children are unlikely to put their phones away if their parents check emails throughout dinner, so adults need to follow the same rules they set.

In conclusion, excessive screen use reduces conversation and awareness within families, but clear screen-free routines, shared activities and good parental example can bring family members closer again.`,
        notes: {
          ta: "Both questions are answered fully: Body 1 explains the effects (with a powerful, realistic example), and Body 2 gives practical actions families can take. The introduction and conclusion answer both questions concisely.",
          cc: "Body 1 starts with the main effect and builds through explanation, example and long-term result. 'Fortunately, families can take practical steps…' clearly introduces the answer to the second question. 'Most importantly' marks the key solution.",
          lr: "Natural, precise vocabulary: 'absorbed in a separate screen', 'exchanges', 'show signs of unhappiness', 'continue unnoticed', 'rebuild connection', 'screen-free times and places', 'set an example'.",
          gra: "Varied and accurate: present progressive passive ('is being bullied'), 'would normally notice', 'feel like people sharing a house rather than…', 'so that…', 'unlikely to… if…'. No errors.",
        },
      },
      {
        approach: "Effects on children's development → agreements and alternatives",
        text: `It is increasingly common for families to spend their evenings in the same room but in separate digital worlds. This trend can damage family relationships, especially between parents and children, but families can reduce its impact by agreeing on clear rules and offering attractive alternatives to screens.

One effect of this habit is that children lose opportunities to learn from their parents. Much of what children learn about relationships, such as how to listen, express feelings and resolve disagreements, comes from watching and talking to adults at home. When conversation is replaced by silent scrolling, these lessons happen far less often. Young children whose parents are frequently distracted by phones may also feel ignored, and some researchers suggest that they then compete for attention through difficult behaviour. For teenagers, the effect is often a gradual drift apart: they spend more time in online communities and less time sharing their experiences with their families, so parents lose the trust and understanding that help them guide their children through difficult years.

To change this, families first need to discuss the problem openly and agree on rules together, rather than parents simply imposing them. A family meeting at which everyone, including the parents, decides when devices should be put away is more likely to produce rules that are respected. Families also need to make the alternative appealing. Simply banning phones can leave children bored and resentful, whereas a weekly family outing, a shared project such as gardening, or an evening of games gives everyone something positive to do together. Even small rituals, such as talking about the best part of each person's day at dinner, can rebuild the habit of conversation.

In conclusion, spending free time on separate screens can weaken the bonds between parents and children, but families can strengthen them again by agreeing on shared rules and replacing screen time with enjoyable activities together.`,
        notes: {
          ta: "Both questions are answered in depth, with a different focus from Sample 1 (children's development and trust). The solutions are thoughtful: the writer explains not only what to do but how to do it so that it works (agreeing rules together, making alternatives appealing).",
          cc: "Body 1 moves logically from young children to teenagers. Body 2 is sequenced ('first need to…', 'also need to…', 'Even small rituals…'). The contrast 'Simply banning phones can… whereas…' is a precise cohesive device.",
          lr: "Accurate and natural: 'separate digital worlds', 'resolve disagreements', 'silent scrolling', 'compete for attention', 'drift apart', 'resentful', 'small rituals', 'the bonds between parents and children'.",
          gra: "Complex structures used flexibly: 'Much of what children learn… comes from…', passive ('is replaced by'), 'A family meeting at which everyone… decides…', comparison with 'whereas'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-twopart-03",
    task: 2,
    type: "two-part",
    topic: "education",
    title: "University degree or vocational training?",
    prompt:
      "Many young people choose to go to university rather than take vocational training to become, for example, electricians, plumbers or mechanics.\n\nWhy is this the case? Is this a positive or negative development?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (why): status and parents' expectations; belief that degrees bring higher pay; schools push academic routes.",
        "Q2: negative overall, because of skills shortages and graduate unemployment/debt.",
      ],
      thesis:
        "Young people prefer university mainly because degrees carry more social status, but this is a negative development because it creates shortages of skilled trades and many underemployed graduates.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both questions.", develop: [] },
        { role: "Body 1", idea: "Why: status and expectations.", develop: ["Example: parents proud of a 'bachelor's degree'; schools measure success by university places."] },
        { role: "Body 2", idea: "Negative: shortages of trades; graduates in jobs not needing degrees.", develop: ["Example: waiting weeks for a plumber; graduates working in cafés with debt."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["vocational training", "skilled trades", "social status", "skills shortage", "underemployed graduates", "apprenticeships"],
    },
    samples: [
      {
        approach: "Status → negative",
        text: `In many countries, a university degree is seen as the natural next step after school, while vocational courses for trades such as plumbing or electrical work attract far fewer students. This preference is driven mainly by social status and family expectations, and I believe it is a negative development for both young people and the economy.

The main reason why young people choose university is the prestige attached to it. In many cultures, a degree is regarded as a sign of intelligence and success, whereas manual work is wrongly associated with those who did poorly at school. Parents therefore often encourage, or even pressure, their children to apply to university, and schools contribute to this by measuring their own success by the number of students who obtain university places. Many young people also believe that a degree guarantees a higher salary, even though this is not true for every subject or every graduate. As a result, capable students who would enjoy and excel at practical work often never seriously consider it.

This trend is harmful in two ways. Firstly, it creates shortages of skilled tradespeople. In many cities, homeowners now wait weeks for an electrician or plumber, and the shortage of workers in construction slows the building of homes and infrastructure. Secondly, it produces more graduates than there are graduate-level jobs. Many young people leave university with large debts only to work in positions that do not require a degree, such as retail or hospitality, while a trained electrician of the same age may already be earning a good income with no debt at all. In other words, the preference for university is wasting both talent and money.

In conclusion, young people favour university largely because of its higher status, but I believe this is a negative trend, as it leads to shortages of skilled workers and leaves many graduates underemployed.`,
        notes: {
          ta: "Both questions are answered directly and completely. Body 1 explains the reasons in a logical chain (status → parental pressure → schools → beliefs about salary → result). Body 2 gives a clear answer ('This trend is harmful in two ways') and develops both effects with specific examples.",
          cc: "Each body paragraph opens by answering one question. 'As a result', 'Firstly', 'Secondly' and 'In other words' are used accurately. The comparison between the graduate and the electrician of the same age creates a strong concluding point.",
          lr: "Precise vocabulary: 'prestige attached to it', 'wrongly associated with', 'excel at practical work', 'skilled tradespeople', 'graduate-level jobs', 'retail or hospitality', 'underemployed'.",
          gra: "Accurate and varied: passive ('is regarded as', 'is wrongly associated with'), 'more graduates than there are graduate-level jobs', 'only to work in positions that…', 'even though'. No errors.",
        },
      },
      {
        approach: "Changing economy → mainly positive",
        text: `Most young people today aim to study at university rather than train for practical trades such as plumbing, electrical work or car repair. This reflects the changing nature of the modern economy, and although it causes some shortages, I believe it is generally a positive development.

The main reason for this preference is that modern economies increasingly reward knowledge and flexibility. Many of the fastest-growing industries, such as technology, finance, healthcare and design, require skills in analysis, communication and digital tools that are usually developed through higher education. Young people therefore see a degree as the best way to access a wide range of careers rather than committing to one trade at the age of sixteen. Furthermore, as automation and new technologies change the job market, a broad education is seen as a safer choice, since graduates can move between different types of work more easily than people trained for a single occupation.

I believe this trend is mainly positive. A better-educated population tends to be more innovative and productive, and university education also develops critical thinking, which benefits society in areas such as public debate and democratic participation. Moreover, university gives young people time to explore subjects and discover their interests before choosing a career. It is true that some countries now lack skilled tradespeople, but this problem can be solved without discouraging university study, for example by paying apprentices properly, improving the image of vocational training and allowing adults to retrain later in life. The answer is to raise the status of trades, not to lower young people's ambitions.

In conclusion, young people choose university because the modern economy values knowledge and flexibility, and I consider this a positive development overall, provided that governments also support high-quality vocational training.`,
        notes: {
          ta: "Both questions are answered fully with an economic explanation for the trend and a clear, mostly positive judgement. The writer anticipates the obvious objection (skills shortages) and answers it with practical solutions, which keeps the position consistent and convincing.",
          cc: "Body 1 develops one main cause with an additional linked point ('Furthermore, as automation…'). Body 2 opens with a direct answer and ends with a memorable summarising sentence ('The answer is to raise the status of trades, not to lower young people's ambitions').",
          lr: "Accurate and sophisticated: 'reward knowledge and flexibility', 'committing to one trade', 'automation', 'innovative and productive', 'democratic participation', 'retrain', 'lower young people's ambitions'.",
          gra: "Complex sentences are accurate: 'rather than committing to…', comparatives ('more easily than people trained for a single occupation'), 'It is true that…, but…', 'provided that'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-twopart-04",
    task: 2,
    type: "two-part",
    topic: "globalisation",
    title: "English as a global language",
    prompt:
      "English is now used as a common language for business, science and travel around the world.\n\nWhy has English become so widespread? Is this a positive or negative development?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (why): history (British empire, US economic and cultural power), internet and science publishing.",
        "Q2: positive for communication and opportunity, but risks to local languages; decide which is greater.",
      ],
      thesis:
        "English spread through historical and economic power and the internet, and this is mainly positive because it allows global communication, provided that local languages are protected.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both questions.", develop: [] },
        { role: "Body 1", idea: "Why: history, US influence, internet and science.", develop: [] },
        { role: "Body 2", idea: "Positive: shared language enables cooperation and opportunity; protect local languages.", develop: ["Example: a Vietnamese engineer working with Brazilian colleagues."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["a lingua franca", "colonial history", "economic influence", "international cooperation", "linguistic diversity", "mother tongue"],
    },
    samples: [
      {
        approach: "History + technology → mainly positive",
        text: `English has become the main language of international business, scientific research and tourism. Its spread is the result of historical, economic and technological factors, and I believe that, on balance, having a shared global language is a positive development, as long as other languages continue to be valued.

The global position of English has its roots in history. The British Empire spread the language across large parts of Africa, Asia and the Americas, and in the twentieth century the economic and cultural power of the United States strengthened its influence further. American companies, films and music reached audiences around the world, making English familiar to millions of people who had never visited an English-speaking country. More recently, the internet has accelerated this process. Much of the early software and online content was created in English, and international scientific journals now publish mainly in English, so researchers, programmers and business people everywhere need it to take part in their fields.

On the whole, I believe this is beneficial because a common language makes international cooperation far easier. An engineer from Vietnam can work on a project with colleagues from Brazil, Germany and Kenya without needing translators, and a doctor in one country can read the latest medical research from another as soon as it is published. For individuals, English opens doors to international education and employment, which can transform their prospects. The main risk is that smaller languages may lose speakers as young people prefer English. However, this can be avoided if English is learned as an additional language rather than a replacement for people's mother tongues, with schools continuing to teach and celebrate local languages and literature.

In conclusion, English has spread because of history, economic power and technology, and I believe its role as a global language is positive, provided that it complements rather than replaces local languages.`,
        notes: {
          ta: "Both questions are answered completely. Body 1 explains the spread of English through a clear historical sequence leading to the present. Body 2 gives a clear judgement, supports it with specific examples, and deals with the main risk in a way that is consistent with the position.",
          cc: "Body 1 is organised chronologically ('has its roots in history… in the twentieth century… More recently…'), which makes it easy to follow. 'On the whole, I believe…' opens Body 2 with a direct answer. The concession and response ('The main risk… However…') are clearly signalled.",
          lr: "Precise, academic vocabulary: 'has its roots in', 'accelerated this process', 'scientific journals', 'take part in their fields', 'opens doors to', 'transform their prospects', 'complements rather than replaces'.",
          gra: "A wide range used accurately: participle phrase ('making English familiar to millions…'), past perfect in a relative clause ('who had never visited…'), passive ('was created'), conditional with passive ('if English is learned as…'). No errors.",
        },
      },
      {
        approach: "Practical reasons → mixed, mainly negative for diversity",
        text: `English is now used by hundreds of millions of people as a second language, making it the closest thing the world has to a common language. While this has practical advantages, I believe its dominance is, overall, a negative development because it creates inequality and threatens linguistic diversity.

English has spread mainly because it became the language of power and opportunity. After the Second World War, the United States became the world's leading economy, and English became the language of international trade, aviation, diplomacy and, later, the internet. Once English was established in these fields, a self-reinforcing cycle began: people learned English because it was useful, and it became even more useful because so many people had learned it. Today, parents in many countries pay for English classes from an early age, believing that the language will give their children better jobs.

However, I believe the dominance of English has significant costs. Firstly, it gives native speakers an unfair advantage. In international business meetings, academic conferences and job applications, people who grew up speaking English can express themselves more easily and persuasively, while equally capable non-native speakers may be judged less intelligent simply because their English is less fluent. Secondly, as English becomes essential for success, many families stop passing on smaller local languages, which then lose speakers with each generation. When a language disappears, so do the stories, knowledge and ways of seeing the world that it contained. A world that communicates in one language may be more efficient, but it is also poorer and less fair.

In conclusion, English has spread because of economic and political power and the advantages it offers, but I believe its dominance is a negative development because it disadvantages non-native speakers and endangers other languages.`,
        notes: {
          ta: "Both questions are answered fully and the writer takes a clear, less common position (mainly negative), developing two distinct, well-explained effects. The 'self-reinforcing cycle' in Body 1 shows a sophisticated understanding of the cause.",
          cc: "The colon explaining the self-reinforcing cycle creates elegant cohesion. Body 2 opens with a direct answer ('However, I believe the dominance of English has significant costs') and uses 'Firstly' and 'Secondly' to organise two clear effects.",
          lr: "Sophisticated and precise: 'the closest thing the world has to', 'dominance', 'aviation, diplomacy', 'a self-reinforcing cycle', 'persuasively', 'passing on smaller local languages', 'ways of seeing the world'.",
          gra: "Accurate, varied structures: 'Once English was established…', participle phrase ('believing that…'), passive ('may be judged'), inversion ('so do the stories, knowledge and ways of seeing the world'). Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-twopart-05",
    task: 2,
    type: "two-part",
    topic: "health",
    title: "Why people sleep less",
    prompt:
      "Studies show that many people today sleep less than people did in the past.\n\nWhat are the reasons for this? What effects does it have on individuals and society?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (reasons): screens and light at night; long working hours and commuting; stress; 24-hour entertainment.",
        "Q2 (effects): individuals (health, concentration, mood); society (accidents, lower productivity, healthcare costs).",
      ],
      thesis:
        "People sleep less mainly because of screens and longer working days, and this harms both their health and society through accidents and lost productivity.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both questions.", develop: [] },
        { role: "Body 1", idea: "Reasons: screens and work.", develop: ["Example: checking a phone in bed; commuting early."] },
        { role: "Body 2", idea: "Effects: individual health → social costs.", develop: ["Example: a tired driver; mistakes at work."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["sleep deprivation", "blue light", "concentration", "productivity", "road accidents", "a 24-hour society"],
    },
    samples: [
      {
        approach: "Screens and work → health and safety",
        text: `Research suggests that people in many countries now sleep significantly less than previous generations. This is mainly caused by technology and modern working patterns, and the lack of sleep harms not only individuals' health but also the safety and productivity of society as a whole.

One major reason for reduced sleep is the use of screens late at night. Many people take their phones to bed and continue scrolling through social media, watching videos or answering messages long after they intended to sleep. The content is designed to be engaging, so it keeps the brain alert, and the light from screens can also delay the body's natural signals that it is time to rest. Modern work adds to the problem. Long working hours and long commutes leave little time in the day, and people often sacrifice sleep to make time for family, exercise or entertainment. In addition, the expectation of answering work emails in the evening makes it difficult for many employees to relax before bed.

The effects of sleeping too little are serious. For individuals, a lack of sleep reduces concentration, memory and emotional control, so people become more irritable and make more mistakes. Over the long term, insufficient sleep is linked to health problems such as weight gain, heart disease and depression. These individual problems also affect society. Tired drivers react more slowly, and fatigue is a factor in many road accidents. In workplaces, exhausted employees are less productive and more likely to make costly errors, while health services must treat the conditions that poor sleep helps to cause. A society that sleeps too little therefore pays for it in lives, money and lost efficiency.

In conclusion, people sleep less today mainly because of late-night screen use and demanding work patterns, and this damages both personal health and the safety and productivity of society.`,
        notes: {
          ta: "Both questions are answered fully: reasons in Body 1 and effects in Body 2, with effects covering BOTH individuals and society as the question requires. Ideas are developed with clear explanations of how each cause or effect works.",
          cc: "Body 2 moves logically from individuals to society ('These individual problems also affect society'), which mirrors the question. The final sentence ('A society that sleeps too little therefore pays for it…') draws the paragraph together effectively.",
          lr: "Precise and natural: 'long after they intended to sleep', 'keeps the brain alert', 'sacrifice sleep', 'emotional control', 'irritable', 'fatigue', 'costly errors', 'lost efficiency'.",
          gra: "A broad range with full accuracy: 'long after they intended to…', passive ('is designed', 'is linked to'), 'more likely to make costly errors', 'the conditions that poor sleep helps to cause'. No errors.",
        },
      },
      {
        approach: "Culture of busyness → wide social effects",
        text: `It is widely reported that people today get less sleep than they did a few decades ago. In my view, the main reason is a culture that treats being busy as a sign of success, and the consequences affect people's health, relationships and the wider economy.

The decline in sleep is not simply caused by technology but by changing attitudes towards time. In competitive modern societies, being busy is often admired, and people feel under pressure to achieve more in their careers, studies and personal lives. Students stay up late to study for examinations, young professionals work extra hours to win promotion, and parents use the late evening as their only free time after their children are asleep. Sleep is often the first thing to be cut because its benefits are not immediately visible, whereas work and entertainment produce instant results. Technology makes this easier, since shops, entertainment and communication are now available at any hour, so there is always something else to do instead of sleeping.

This lack of sleep has wide-ranging effects. Individuals who are regularly short of sleep often struggle to concentrate, and they are more vulnerable to illness and anxiety. Their relationships may also suffer, as tiredness makes people impatient and less able to deal calmly with conflicts at home. For society, the effects accumulate across millions of people. Employees who arrive at work exhausted are less productive and more likely to be absent through illness, which reduces economic output. In jobs where safety is critical, such as transport, healthcare and construction, tiredness can lead to serious accidents.

In conclusion, people sleep less mainly because modern culture values busyness and constant activity, and this affects individuals' health and relationships as well as the productivity and safety of society.`,
        notes: {
          ta: "Both questions are answered fully with an insightful cause (a culture of busyness) that explains why technology matters, rather than simply listing technology. Effects on individuals and society are clearly separated and developed. The position is consistent throughout.",
          cc: "'The decline in sleep is not simply caused by technology but by changing attitudes towards time' sets up the paragraph's main idea. Body 2 moves from individual health to relationships to society ('For society, the effects accumulate across millions of people').",
          lr: "Sophisticated and precise: 'treats being busy as a sign of success', 'win promotion', 'immediately visible', 'wide-ranging effects', 'short of sleep', 'accumulate', 'economic output'.",
          gra: "Accurate range: 'not simply… but…', passive ('is often admired'), 'the first thing to be cut', comparison with 'whereas', 'In jobs where safety is critical…'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-twopart-06",
    task: 2,
    type: "two-part",
    topic: "work",
    title: "Changing careers",
    prompt:
      "Nowadays many people change their careers several times during their working lives, rather than staying in one job for life.\n\nWhy do people do this? Do the advantages of this trend outweigh the disadvantages?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (why): technology changes industries; people seek meaning and balance; longer working lives; retraining is easier online.",
        "Q2 (advantages vs disadvantages): weigh! Advantages: adaptability, satisfaction. Disadvantages: loss of security, starting again at lower pay.",
      ],
      thesis:
        "People change careers because industries change and they seek more satisfying work, and the advantages outweigh the disadvantages because flexibility is now essential.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both questions.", develop: [] },
        { role: "Body 1", idea: "Why: technology and personal fulfilment.", develop: ["Example: bank clerks replaced by apps; a lawyer becoming a teacher."] },
        { role: "Body 2", idea: "Weighing: insecurity vs adaptability and satisfaction.", develop: [] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["a job for life", "retrain", "automation", "job satisfaction", "transferable skills", "financial insecurity"],
    },
    samples: [
      {
        approach: "Technology + fulfilment → advantages outweigh",
        text: `In the past, many people expected to work in the same profession, and often for the same employer, until they retired. Today, however, it is common for people to change careers several times. This is mainly because the job market is changing rapidly and because people increasingly look for satisfying work, and I believe the advantages of this trend outweigh its disadvantages.

The first reason for frequent career changes is technological change. Automation and digital services have reduced the need for many traditional jobs, such as bank clerks, factory workers and travel agents, while creating entirely new roles in areas like data analysis and online marketing. Workers whose jobs disappear have little choice but to retrain. However, many career changes are voluntary. People now work for longer, and over a forty-five-year working life, their interests and priorities often change. A lawyer who chose her profession at eighteen may discover at forty that she would find more meaning in teaching, and online courses and part-time programmes make it easier than ever to gain new qualifications.

Changing careers certainly has drawbacks. People who start again in a new field often have to accept lower pay and less senior positions, and the period of retraining can create financial insecurity, especially for those with families. Nevertheless, I believe the benefits are greater. In an economy where industries rise and fall quickly, the ability to move into new work is a form of security in itself; someone who has changed careers before is better prepared to do so again. Career changes also allow people to escape jobs they find unfulfilling, which improves their well-being and motivation. Finally, people bring valuable experience to new fields, such as a former engineer who becomes a highly practical science teacher.

In conclusion, people change careers because of technological change and the desire for fulfilling work, and I believe the flexibility and satisfaction this brings outweigh the temporary financial costs.`,
        notes: {
          ta: "Both questions are answered: Body 1 explains why (forced and voluntary changes, a useful distinction), and Body 2 weighs advantages against disadvantages and states a clear judgement. The insight that 'the ability to move into new work is a form of security in itself' turns the main disadvantage around, which is excellent reasoning.",
          cc: "'However, many career changes are voluntary' moves logically from forced to chosen changes. 'Changing careers certainly has drawbacks… Nevertheless, I believe the benefits are greater' makes the weighing explicit. Linking is accurate throughout.",
          lr: "Precise and natural: 'have little choice but to retrain', 'priorities', 'find more meaning in', 'less senior positions', 'rise and fall quickly', 'unfulfilling', 'temporary financial costs'.",
          gra: "Complex structures with accuracy: 'Workers whose jobs disappear…', 'make it easier than ever to…', 'someone who has changed careers before is better prepared to do so again', relative clauses. No errors.",
        },
      },
      {
        approach: "Insecurity and choice → disadvantages outweigh for many",
        text: `It is increasingly rare for people to spend their whole working life in one career. While some people change direction by choice, I believe many are forced to do so by insecure employment, and for this reason the disadvantages of the trend often outweigh its advantages.

There are two main reasons why people change careers. Some do so voluntarily, because they want more interesting, better-paid or more meaningful work, and because modern education, including online courses, makes it possible to learn new skills at any age. Many others, however, change careers because they have no alternative. Companies today are less willing to offer long-term contracts, and whole industries can shrink quickly when work is automated or moved to other countries. A factory worker whose plant closes in her fifties, for example, may have to start again in a completely different field, such as care work or retail, simply to earn a living.

For people who choose to change, the advantages can be significant, including greater satisfaction and new challenges. However, for the many who are pushed into change, the disadvantages are considerable. Starting a new career usually means losing the seniority, salary and professional reputation built up over many years, and older workers in particular may find it difficult to be hired in new fields. The uncertainty can also cause stress for whole families, especially when retraining is expensive and income falls. Society loses out too: when experienced professionals leave their fields, their specialised knowledge is often lost rather than passed on to younger colleagues.

In conclusion, people change careers both by choice and out of necessity, and although voluntary changes can be rewarding, I believe that, for the majority, the insecurity involved means that the disadvantages are greater.`,
        notes: {
          ta: "Both questions are answered fully. The writer distinguishes between voluntary and forced career changes in Body 1, then uses the same distinction to weigh the advantages and disadvantages in Body 2. This consistency of thinking across the essay is a mark of a fully developed position.",
          cc: "'There are two main reasons…' organises Body 1; 'Many others, however,…' introduces the contrast. Body 2 mirrors this ('For people who choose to change… However, for the many who are pushed into change…'), which creates very strong overall cohesion.",
          lr: "Accurate and varied: 'change direction', 'long-term contracts', 'shrink quickly', 'start again', 'seniority', 'professional reputation built up over many years', 'out of necessity', 'specialised knowledge'.",
          gra: "Wide range used accurately: 'whose plant closes in her fifties', passive ('is automated or moved', 'to be hired', 'is often lost'), participle phrase ('built up over many years'). No errors.",
        },
      },
    ],
  },
  {
    id: "t2-twopart-07",
    task: 2,
    type: "two-part",
    topic: "culture",
    title: "Young people reading for pleasure",
    prompt:
      "Fewer young people today read books for pleasure.\n\nWhy is this happening? How can young people be encouraged to read more?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (why): short-form video and games compete for attention; reading associated with school tests; less time due to homework.",
        "Q2 (how): free choice of books (including comics/e-books), reading time in school, parents as models, libraries.",
      ],
      thesis:
        "Young people read less because screens offer faster entertainment and school makes reading feel like work, so they should be given free choice of books and regular time to read for enjoyment.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both questions.", develop: [] },
        { role: "Body 1", idea: "Why: competition from screens; reading as a school task.", develop: ["Example: 30-second videos vs a 300-page novel; comprehension tests."] },
        { role: "Body 2", idea: "How: choice and time.", develop: ["Example: class libraries, reading clubs, any genre counts."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["read for pleasure", "short-form video", "attention span", "a reading habit", "free choice", "school libraries"],
    },
    samples: [
      {
        approach: "Screens + school pressure → choice and time",
        text: `Surveys in many countries show that young people are reading fewer books for enjoyment than previous generations did. This is largely because digital entertainment competes for their attention and because reading is often presented as a school task, and the best way to reverse the trend is to give young people more choice and more time to read for pleasure.

The most obvious reason is the competition from screens. Short videos, games and social media offer instant entertainment that requires very little effort, and they are designed to keep users watching for as long as possible. Compared with a thirty-second video, a three-hundred-page novel demands patience and concentration before it becomes enjoyable, so many teenagers choose the quicker reward. At the same time, schools may unintentionally discourage reading. When books are mainly encountered as set texts followed by comprehension questions and examinations, young people come to see reading as work rather than as something they might do for fun.

To encourage reading, young people should be allowed to choose what they read. A teenager who is bored by classic novels may become an enthusiastic reader of science fiction, sports biographies or graphic novels, and all of these build vocabulary and imagination. Schools can support this by providing well-stocked class libraries and setting aside regular time, perhaps twenty minutes a day, for students to read books of their own choosing without any test or task afterwards. Parents also have an important role, since children who see adults reading at home are more likely to view it as a normal and enjoyable activity. Book clubs, visits from authors and reading challenges with small rewards can make reading a social experience rather than a lonely one.

In conclusion, young people read less because screens offer easier entertainment and school makes reading feel like work, but giving them freedom of choice and regular time to read can help them rediscover the pleasure of books.`,
        notes: {
          ta: "Both questions are answered fully. Body 1 identifies two clear causes and explains each logically. Body 2 offers solutions that directly answer those causes: choice counters reading-as-work, and protected time counters competition from screens. The answer is fully relevant and well developed.",
          cc: "The comparison 'Compared with a thirty-second video, a three-hundred-page novel…' links the idea to its consequence. 'At the same time' introduces the second cause. Solutions in Body 2 move from schools to parents to social activities in a logical order.",
          lr: "Accurate and natural: 'competes for their attention', 'instant entertainment', 'demands patience and concentration', 'set texts', 'graphic novels', 'well-stocked class libraries', 'rediscover the pleasure of books'.",
          gra: "Varied and accurate: 'than previous generations did', 'before it becomes enjoyable', 'When books are mainly encountered as…', 'of their own choosing', 'more likely to view it as…'. No errors.",
        },
      },
      {
        approach: "Changing habits → making reading social and digital",
        text: `Many parents and teachers are concerned that young people rarely read books in their free time. I believe this is mainly because reading has become an isolated activity in a highly social digital world, and young people can best be encouraged to read by connecting books with the technology and social life they already enjoy.

For today's teenagers, free time is closely linked to social contact. They spend hours chatting, sharing videos and playing games with friends online, activities that allow them to feel part of a group. Reading a book, by contrast, is a solitary experience, and a young person who spends an evening reading may feel left out of the conversations their friends are having. In addition, the habit of reading is often lost in early adolescence, when homework increases and children move from picture books and simple stories to more demanding texts. If they do not find books that capture their interest at this stage, they may never develop the habit of reading independently.

To make reading more attractive, it should become part of young people's social world. Schools and libraries can run book clubs where students discuss stories, recommend titles to each other and even meet authors online. Social media can also be used positively: many young people now discover books through short video reviews made by other readers, and these recommendations often persuade them to try novels they would not otherwise have chosen. Making e-books and audiobooks easily available through school or library apps would also allow teenagers to read on the devices they already carry. When reading becomes something to share and talk about, it no longer competes with social life but becomes part of it.

In conclusion, young people read less largely because reading feels isolated in a connected world, and they can be encouraged to read more by making books a shared, social and easily accessible experience.`,
        notes: {
          ta: "Both questions are answered fully with an original, insightful explanation (reading feels isolated in a social digital world). The solutions follow directly from this cause and use technology positively, which shows the consistent, rigorous thinking of a Band 9 answer.",
          cc: "'Reading a book, by contrast, is a solitary experience' develops the cause clearly. 'To make reading more attractive, it should become part of young people's social world' links Body 2 to Body 1. The final sentence of Body 2 summarises the solution memorably.",
          lr: "Precise and natural: 'closely linked to', 'solitary experience', 'feel left out', 'early adolescence', 'capture their interest', 'recommend titles', 'audiobooks', 'competes with social life'.",
          gra: "A wide range with accuracy: appositive ('activities that allow them to feel part of a group'), conditional, relative clause 'where students discuss stories', 'would not otherwise have chosen', 'When reading becomes…, it no longer… but…'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-twopart-08",
    task: 2,
    type: "two-part",
    topic: "environment",
    title: "Cheap clothes and fast fashion",
    prompt:
      "Many people now buy cheap clothes frequently and throw them away after wearing them only a few times.\n\nWhy do people do this? What problems does it cause?",
    plan: {
      thinking: [
        TWO_PART,
        "Q1 (why): low prices; fast-changing trends; social media and wanting new outfits for photos.",
        "Q2 (problems): environmental (water, textile waste, microplastics) and social (low wages, unsafe factories).",
      ],
      thesis:
        "People buy and discard cheap clothes because prices are low and trends change quickly, and this causes serious environmental damage and poor conditions for garment workers.",
      paragraphs: [
        { role: "Introduction", idea: "Answer both questions.", develop: [] },
        { role: "Body 1", idea: "Why: low prices + trends + social media.", develop: ["Example: a T-shirt costing less than a sandwich; new outfits for each photo."] },
        { role: "Body 2", idea: "Problems: waste and pollution; workers' conditions.", develop: ["Example: landfill; synthetic fibres; long hours for low pay."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["fast fashion", "disposable clothing", "textile waste", "landfill", "synthetic fibres", "garment workers", "trends"],
    },
    samples: [
      {
        approach: "Low prices + trends → environmental and human costs",
        text: `Clothing has become so cheap in many countries that people often buy new items every few weeks and discard them after wearing them only a handful of times. This behaviour is driven by low prices and rapidly changing fashions, and it causes serious damage to the environment as well as harm to the people who make the clothes.

The main reason for this habit is that clothes are now extraordinarily cheap. Large fashion chains produce garments in enormous quantities in countries with low wages, so a T-shirt can cost less than a sandwich. When something is so inexpensive, people feel little need to look after it, repair it or wear it for years. At the same time, these companies release new designs constantly, sometimes every week, which makes clothes from a few months ago feel out of date. Social media adds to this pressure, as many young people feel they should not be photographed in the same outfit twice. Buying something new becomes a form of entertainment rather than a response to a real need.

This throwaway culture creates several problems. The production of clothing uses huge amounts of water and energy, and the dyes used in many factories can pollute nearby rivers. Because most cheap garments are made from synthetic materials, they also release tiny plastic fibres when washed, and when they are thrown away they can take decades to break down in landfill. In addition, the low prices that consumers enjoy depend on low wages for garment workers. In some factories, employees work very long hours for little pay, sometimes in unsafe buildings, so that brands can keep producing clothes as cheaply as possible.

In conclusion, people buy and discard cheap clothes because of low prices, fast-changing trends and social pressure, and this habit damages the environment while relying on the poor treatment of the workers who make them.`,
        notes: {
          ta: "Both questions are answered directly. Body 1 explains three connected reasons (price, trends, social media) and ends with an insightful summary ('a form of entertainment rather than a response to a real need'). Body 2 covers environmental and human problems with accurate, specific detail.",
          cc: "Each body paragraph begins by answering one question ('The main reason…', 'This throwaway culture creates several problems'). 'At the same time', 'adds to this pressure' and 'In addition' connect ideas logically. Referencing is precise.",
          lr: "Accurate and topical: 'discard', 'a handful of times', 'garments', 'out of date', 'throwaway culture', 'synthetic materials', 'break down in landfill', 'garment workers'.",
          gra: "A wide range of structures, fully accurate: 'so cheap… that…', 'When something is so inexpensive…', passive ('be photographed', 'when washed'), 'so that brands can keep producing…'. No errors.",
        },
      },
      {
        approach: "Psychology of shopping → waste and lost value",
        text: `In many societies, clothes are increasingly treated as disposable products to be worn a few times and then thrown away. I believe this behaviour is driven largely by the psychology of shopping and the marketing strategies of fashion companies, and it causes considerable waste of resources as well as a loss of value in the way people think about what they own.

People buy cheap clothes frequently partly because shopping itself gives them pleasure. Buying something new creates a brief feeling of excitement, and when prices are very low, people can enjoy this feeling regularly without serious financial consequences. Fashion companies understand this well. They offer limited collections that disappear quickly, send constant notifications about sales and use influencers to make each new style seem essential. Online shopping has made the process even easier, as a new outfit can be ordered with a single click late at night. Under these conditions, many people buy clothes not because they need them but because they enjoy the act of buying.

The consequences of this habit go beyond the individual. Every garment requires raw materials, water, energy and transport, so clothes that are worn only a few times represent a huge waste of resources. Many discarded items cannot be resold or recycled because of their low quality and mixed materials, and they end up in landfill or are burned. There is also a less visible cost. When clothes are so cheap that they can be thrown away without thought, people lose respect for the skill and labour involved in making them. Traditional habits such as repairing, altering and handing down clothes are disappearing, and with them a sense of care for the things we own.

In conclusion, people buy and quickly discard cheap clothes because shopping is pleasurable and heavily marketed, and this habit wastes valuable resources and weakens our sense of the value of the things we use.`,
        notes: {
          ta: "Both questions are answered fully with an original focus on the psychology of shopping. Body 2 goes beyond the expected environmental problem to a cultural one (loss of respect for skill and labour), which shows depth and originality while staying relevant.",
          cc: "Body 1 moves from consumer psychology to company strategies to online shopping, and ends with a clear summary ('not because they need them but because they enjoy the act of buying'). 'There is also a less visible cost' introduces the final idea smoothly.",
          lr: "Sophisticated and precise: 'disposable products', 'limited collections', 'influencers', 'raw materials', 'mixed materials', 'altering and handing down clothes', 'a sense of care'.",
          gra: "Accurate range: infinitive phrase ('to be worn a few times and then thrown away'), 'not because… but because…', passive ('can be ordered', 'are burned'), inversion-like 'and with them a sense of care'. No errors.",
        },
      },
    ],
  },
];
