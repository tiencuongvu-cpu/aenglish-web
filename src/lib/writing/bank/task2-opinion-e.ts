import type { Task2Prompt } from "../types";

export const TASK2_OPINION_E: Task2Prompt[] = [
  {
    id: "t2-opinion-25",
    task: 2,
    type: "opinion",
    topic: "work",
    title: "Should unpaid internships be banned?",
    prompt: "Many young people work as unpaid interns in order to gain experience. Some people think that unpaid internships should be made illegal.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key words: 'unpaid' and 'made illegal'. The question is about fairness (who can afford to work for free) and about exploitation.",
        "Consider the strongest counter-argument: a ban might reduce the number of internships available.",
        "Decide whether short, genuinely educational placements (e.g. part of a university course) should be an exception.",
      ],
      thesis: "Unpaid internships should be banned, except for short placements that are part of a formal course, because they exclude poorer graduates and allow employers to get free labour.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; agree with a narrow exception.", develop: [] },
        { role: "Body 1", idea: "Fairness: only those with family money can afford to work for free.", develop: ["Example: a graduate from a rural family who cannot pay city rent.", "Result: careers in media, law, politics become closed to the less wealthy."] },
        { role: "Body 2", idea: "Exploitation, and the objection that a ban means fewer internships.", develop: ["Interns doing real work for nothing.", "Answer: fewer but better paid placements are fairer; exception for course placements."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["work experience", "afford to work for free", "a minimum wage", "exploit", "exclude", "a foot in the door", "social mobility"],
    },
    samples: [
      {
        approach: "Agree, with an exception for course placements",
        text: `In many competitive industries, young people are expected to work for months without pay before they can find a proper job. Some people argue that such unpaid internships should be made illegal, and I agree, with the exception of short placements that form part of a university course, because unpaid work is unfair to young people from poorer backgrounds and allows employers to take advantage of them.

The most serious problem with unpaid internships is that only some young people can afford them. Many of these positions are in expensive cities, so an intern must pay for rent, food and transport for months while earning nothing. A graduate whose parents can support them can accept such an offer easily, but one from a low-income family, perhaps from a rural area, simply cannot. Since internships are often the main route into careers such as journalism, law, fashion and politics, these professions gradually fill with people from wealthy backgrounds. This is not only unfair to the individuals who are excluded; it also means that influential industries reflect the views and experiences of a narrow section of society.

A second problem is that unpaid internships can be a form of exploitation. In theory, interns are there to learn, but in practice many do the same work as paid employees, from answering customers to preparing reports, simply without a salary. Some argue that a ban would lead companies to offer fewer internships. That may be true, but a smaller number of paid positions open to everyone is preferable to a large number available only to those who can work for free. The exception should be placements that are part of a degree and last a few weeks, because these are supervised by universities and are designed primarily for students' learning rather than for the company's benefit.

In conclusion, I believe unpaid internships should be made illegal, apart from short, supervised course placements, since they block talented young people without money and give employers free labour.`,
        notes: {
          ta: "A clear agreeing position with a precisely defined exception, kept consistent from introduction to conclusion. Two different reasons (fairness and social mobility; exploitation) are fully extended, and the main counter-argument (fewer internships) is evaluated rather than ignored.",
          cc: "Logical progression in each paragraph, with clear topic sentences ('The most serious problem…', 'A second problem…'). Cohesion relies on reference and logical connectors ('Since…', 'This is not only… it also…', 'That may be true, but…').",
          lr: "Precise and natural vocabulary: 'competitive industries', 'take advantage of', 'low-income family', 'the main route into', 'a narrow section of society', 'exploitation', 'supervised by universities'.",
          gra: "Varied and accurate: relative clause with 'whose', 'not only… it also…', comparative of preference ('is preferable to'), passive ('are supervised by'), and 'In theory… but in practice…'. Error-free.",
        },
        study: {
          grammar: [
            ["'not only … ; it also …' to add a wider consequence", "This is not only unfair to the individuals who are excluded; it also means that influential industries reflect the views and experiences of a narrow section of society", "Moves the argument from the individual to society, which shows depth."],
            ["'is preferable to' for comparison", "a smaller number of paid positions open to everyone is preferable to a large number available only to those who can work for free", "A formal alternative to 'is better than'."],
            ["'In theory … but in practice …'", "In theory, interns are there to learn, but in practice many do the same work as paid employees", "Contrasts how something should work with how it actually works."],
          ],
          vocab: [
            ["competitive", "where many people try to get the same thing"],
            ["exploitation", "unfair use of someone's work for your own benefit"],
            ["influential", "having a lot of power to affect people"],
            ["excluded", "not allowed or not able to take part"],
            ["supervised", "watched and guided by someone responsible"],
          ],
          phrases: ["take advantage of them", "the main route into", "a narrow section of society", "a form of exploitation", "In theory", "in practice", "free labour"],
          idioms: [["take advantage of", "use someone unfairly for your own benefit"]],
          sentences: ["That may be true, but a smaller number of paid positions open to everyone is preferable to a large number available only to those who can work for free.", "The most serious problem with unpaid internships is that only some young people can afford them."],
        },
      },
      {
        approach: "Disagree: regulate, do not ban",
        text: `Unpaid internships have become common in fields such as media, design and charity work, and some people believe they should be banned. Although I recognise that some interns are treated unfairly, I disagree that all unpaid internships should be made illegal, because for many young people they are a valuable route into work, and the problems they cause can be solved through regulation.

The main value of an internship is that it gives inexperienced young people a chance that they might not otherwise receive. Employers are often reluctant to hire someone with no practical experience, while young people cannot gain experience without being hired, a frustrating cycle for many graduates. A short internship breaks this cycle by giving the young person real tasks, a reference and contacts in the industry. Small organisations such as charities and start-up companies frequently cannot afford to pay interns but can offer close supervision and a wide range of responsibilities. If unpaid placements were illegal, many of these opportunities would simply disappear, and the young people who most need a first step would be left with fewer options.

This does not mean that the current situation is acceptable. Some companies keep interns for many months, give them no training and use them to replace paid staff, which is clearly exploitation. However, these abuses can be addressed without a total ban. The law could limit unpaid internships to a maximum of, say, eight weeks, require a written training plan and forbid employers from using interns to do work that would otherwise be done by paid employees. Governments could also offer small grants to help students from low-income families cover living costs during a placement, so that the opportunity is open to everyone.

In conclusion, while the worst internships do exploit young people, I believe unpaid internships should be strictly regulated rather than banned, since short, well-designed placements give many graduates their first step into the world of work.`,
        notes: {
          ta: "A clear disagreeing position with a strong alternative (regulation), consistent throughout. Body 1 explains the real benefit of internships with logical development (the experience 'cycle'); Body 2 admits the problems and offers specific regulations, including a solution to the fairness issue. Fully relevant.",
          cc: "Paragraphs progress from value → limits of the current system → regulatory solution. The opening of Body 2 ('This does not mean that…') manages the concession smoothly. Referencing and summary nouns ('this cycle', 'these abuses') link ideas clearly.",
          lr: "Precise, idiomatic vocabulary: 'inexperienced', 'a frustrating cycle', 'breaks this cycle', 'start-up companies', 'close supervision', 'these abuses can be addressed', 'cover living costs'.",
          gra: "Accurate range: second conditional ('If unpaid placements were illegal, … would…'), noun phrase in apposition ('a frustrating cycle for many graduates'), infinitives of purpose, 'forbid employers from using…'. Error-free.",
        },
        study: {
          grammar: [
            ["Appositive noun phrase that comments on the sentence", "while young people cannot gain experience without being hired, a frustrating cycle for many graduates", "', a … ' at the end of a sentence sums up the situation you have just described."],
            ["'This does not mean that …' to limit your own argument", "This does not mean that the current situation is acceptable", "Stops the reader from thinking your position is extreme."],
            ["'forbid somebody from doing'", "forbid employers from using interns to do work that would otherwise be done by paid employees", "Note the pattern 'forbid + object + from + -ing'."],
          ],
          vocab: [
            ["inexperienced", "having little knowledge or practice"],
            ["reluctant", "not willing to do something"],
            ["reference", "a letter or statement about your skills from a past employer"],
            ["abuses", "cases where power or a system is used wrongly"],
            ["grants", "money given for a particular purpose, which you do not pay back"],
          ],
          phrases: ["a valuable route into work", "breaks this cycle", "close supervision", "these abuses can be addressed", "cover living costs", "strictly regulated rather than banned"],
          sentences: ["This does not mean that the current situation is acceptable.", "A short internship breaks this cycle by giving the young person real tasks, a reference and contacts in the industry."],
        },
      },
    ],
  },
  {
    id: "t2-opinion-26",
    task: 2,
    type: "opinion",
    topic: "cities",
    title: "Raising the driving age to 21",
    prompt: "Young drivers are involved in a high proportion of road accidents. Some people think that the minimum age for driving a car should be raised to 21.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "The proposal: raise the minimum age to 21. The cause in the question: young drivers have many accidents.",
        "Ask whether age itself causes accidents, or inexperience. If it is inexperience, a later start may just move the problem.",
        "Graduated licences (restrictions for new drivers) are a well-known alternative.",
      ],
      thesis: "Raising the age to 21 would not solve the problem, because inexperience rather than age is the main cause; restrictions on new drivers would be more effective and fairer.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; disagree, with an alternative.", develop: [] },
        { role: "Body 1", idea: "Inexperience, not age: a 21-year-old beginner is still a beginner; costs for young people who need to drive.", develop: ["Example: rural young people who drive to work or college."] },
        { role: "Body 2", idea: "A better solution: graduated licences.", develop: ["Night driving limits, passenger limits, zero alcohol for the first two years.", "Result: risk falls while young people gain experience safely."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["road safety", "inexperience", "a graduated licence", "restrictions", "risk-taking", "public transport", "a zero-tolerance rule"],
    },
    samples: [
      {
        approach: "Disagree: target inexperience instead",
        text: `Statistics show that young drivers are far more likely to be involved in serious road accidents than older ones, and this has led some people to propose raising the minimum driving age to 21. Although I agree that young drivers pose a serious risk, I disagree with this proposal, because the main cause of their accidents is inexperience rather than age, and there are fairer ways to address it.

The fundamental weakness of the proposal is that it would delay the problem rather than solve it. A new driver of any age lacks the experience to judge speed, read the behaviour of other road users and react calmly in an emergency. Someone who starts driving at 21 will therefore go through the same dangerous learning period as someone who starts at 18; it will simply happen three years later. At the same time, the change would impose real costs on many young people. In rural areas with little public transport, a car may be the only practical way to reach college, a part-time job or an apprenticeship, so an 18-year-old who is not allowed to drive could lose opportunities to study or work.

A more effective approach is to make the learning period itself safer. Under a graduated licence system, newly qualified drivers would face temporary restrictions during their first two years: for example, they might be banned from driving late at night, from carrying several young passengers and from drinking any alcohol at all before driving. These rules target exactly the situations in which young drivers are most likely to crash, such as late-night journeys with friends, while still allowing them to drive to school or work. Several countries that have introduced such systems have seen accidents among young drivers fall, without preventing young people from gaining the experience they need.

In conclusion, I do not believe the driving age should be raised to 21; restricting the riskiest situations for new drivers would protect lives more effectively while treating young people fairly.`,
        notes: {
          ta: "A clear disagreeing position that engages with the cause given in the question (accidents) and challenges its logic (inexperience vs age). Body 1 gives two linked reasons (it delays the problem; it imposes costs), and Body 2 presents a specific, workable alternative. Consistent and fully relevant.",
          cc: "Ideas are logically sequenced and well linked: 'therefore', 'At the same time', 'A more effective approach'. The semicolon in Body 1 ('…; it will simply happen three years later') sharpens the logic. Each paragraph has one clear central idea.",
          lr: "Accurate, natural vocabulary: 'pose a serious risk', 'read the behaviour of other road users', 'impose real costs on', 'newly qualified drivers', 'temporary restrictions', 'target exactly the situations'.",
          gra: "Wide, accurate range: comparatives ('far more likely… than'), relative clauses ('in which young drivers are most likely to crash'), passive ('might be banned from driving'), and present perfect for results ('have seen accidents… fall'). Error-free.",
        },
        study: {
          grammar: [
            ["'rather than' to correct the cause", "the main cause of their accidents is inexperience rather than age", "A precise way to reject the cause in the question and give the real one."],
            ["Semicolon for a logical result", "will therefore go through the same dangerous learning period as someone who starts at 18; it will simply happen three years later", "Puts the cause and its consequence side by side for a sharp effect."],
            ["'see + object + base verb' for results", "Several countries that have introduced such systems have seen accidents among young drivers fall", "A natural way to report evidence of change."],
          ],
          vocab: [
            ["pose", "create or present (a risk or problem)"],
            ["inexperience", "lack of practice or knowledge"],
            ["impose", "force something unwelcome on someone"],
            ["apprenticeship", "a job in which you learn a skill while working"],
            ["graduated", "happening in stages"],
          ],
          phrases: ["pose a serious risk", "delay the problem rather than solve it", "read the behaviour of other road users", "impose real costs on", "newly qualified drivers", "temporary restrictions"],
          sentences: ["The fundamental weakness of the proposal is that it would delay the problem rather than solve it.", "These rules target exactly the situations in which young drivers are most likely to crash, such as late-night journeys with friends"],
        },
      },
      {
        approach: "Agree: maturity matters",
        text: `Young drivers are involved in a disproportionate number of road accidents, and some people believe that the minimum age for driving should therefore be raised to 21. I agree with this proposal, because research into how the brain develops suggests that drivers in their late teens are more prone to risky decisions, and the benefits to public safety outweigh the inconvenience to young people.

The central argument for a higher driving age is maturity. The part of the brain responsible for judging risk and controlling impulses continues to develop into a person's early twenties. This helps to explain why teenage drivers, particularly young men, are more likely to speed, overtake dangerously or use their phones while driving, and why they are especially influenced by the presence of friends in the car. Experience matters too, but a driver who begins at 21 brings greater self-control to the learning process, so the mistakes they make as a beginner are less likely to be reckless ones. Since road accidents are one of the leading causes of death among young people in many countries, even a modest reduction in risk would save a significant number of lives.

Opponents argue that the change would restrict young people's freedom and harm those who need to drive for work or study. This is a fair concern, but it can be managed. Young people could still use motorbikes with small engines under strict conditions, cycle or use public transport, and governments could improve bus services in rural areas, which would benefit older people without cars as well. Exceptions could also be made for young people who need to drive for a job, provided that they complete additional training. Compared with the loss of young lives, these inconveniences are relatively minor.

In conclusion, I believe the minimum driving age should be raised to 21, since greater maturity behind the wheel would prevent many deaths, and the practical difficulties for younger people can be reduced through exceptions and better public transport.`,
        notes: {
          ta: "A clear agreeing position, consistent throughout. The main reason (brain development and risk-taking) is explained with care and linked to accident data in general terms. The counter-argument about freedom and rural needs is addressed with practical solutions, so the response is complete.",
          cc: "Logical, coherent paragraphs: argument → explanation → comparison with experience → consequence; objection → evaluation → solutions → comparison. Cohesive devices are natural ('This helps to explain why…', 'This is a fair concern, but…').",
          lr: "Precise vocabulary: 'disproportionate', 'more prone to', 'controlling impulses', 'overtake dangerously', 'reckless', 'one of the leading causes of death', 'behind the wheel'.",
          gra: "Varied and accurate: 'This helps to explain why…, and why…' (parallel noun clauses), passive with modals ('Exceptions could also be made'), 'provided that', comparative structures. No errors.",
        },
        study: {
          grammar: [
            ["Parallel 'why' clauses", "This helps to explain why teenage drivers… are more likely to speed…, and why they are especially influenced by the presence of friends in the car", "Explains two effects of one cause in a balanced sentence."],
            ["'provided that' for a condition", "Exceptions could also be made for young people who need to drive for a job, provided that they complete additional training", "A formal way to say 'only if'."],
            ["'Compared with …' to weigh costs", "Compared with the loss of young lives, these inconveniences are relatively minor", "Weighs one side against the other in a short, strong sentence."],
          ],
          vocab: [
            ["disproportionate", "too large or too small compared with something else"],
            ["prone to", "likely to do or suffer from something"],
            ["impulses", "sudden strong wishes to do something"],
            ["reckless", "doing dangerous things without thinking about the results"],
            ["inconvenience", "a small problem or difficulty"],
          ],
          phrases: ["more prone to risky decisions", "controlling impulses", "overtake dangerously", "one of the leading causes of death", "This is a fair concern", "behind the wheel"],
          idioms: [["behind the wheel", "driving a car"]],
          sentences: ["Compared with the loss of young lives, these inconveniences are relatively minor.", "This is a fair concern, but it can be managed."],
        },
      },
    ],
  },
  {
    id: "t2-opinion-27",
    task: 2,
    type: "opinion",
    topic: "education",
    title: "Is homeschooling better than school?",
    prompt: "Some parents choose to educate their children at home instead of sending them to school. Some people believe that this is better for children.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "The claim: homeschooling is BETTER for children. Better in what ways? Academic progress, social development, wellbeing?",
        "It depends heavily on the parents' time and knowledge. A fair answer can say 'better for some, but not as a general rule'.",
        "Social development and access to specialist teachers are key points for school.",
      ],
      thesis: "Homeschooling can suit a small number of children, but for most it is not better than school, because schools offer social experience and specialist teaching that few homes can match.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; mostly disagree.", develop: [] },
        { role: "Body 1", idea: "Concession: where homeschooling works (individual pace, bullying, special needs).", develop: [] },
        { role: "Body 2", idea: "Main reason: schools teach social skills and offer specialist teachers and facilities.", develop: ["Example: chemistry lab, group projects, dealing with different personalities.", "Result: most children are better served by school."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["at their own pace", "one-to-one attention", "social skills", "specialist teachers", "facilities", "a well-rounded education", "peer group"],
    },
    samples: [
      {
        approach: "Mostly disagree: good for a few, not for most",
        text: `A growing number of parents are choosing to teach their children at home rather than send them to school, and some people believe this gives children a better education. While I accept that homeschooling can be the right choice for certain children, I do not think it is better for most, because schools provide social experiences and specialist teaching that very few families can replace.

It is true that homeschooling has clear advantages in some situations. A child taught at home receives one-to-one attention and can learn at their own pace, moving quickly through subjects they find easy and spending longer on those they find difficult. For children who have been severely bullied, or who have health conditions or special educational needs that a local school cannot support, learning at home may be the safest and most effective option. In such cases, a dedicated parent can create an environment in which a child who was unhappy at school begins to thrive.

For the majority of children, however, school offers something that is very hard to reproduce at home. Every day at school, children must cooperate with classmates they did not choose, deal with disagreements, follow shared rules and work in teams, which are exactly the skills they will need as adults. Homeschooled children can join clubs and activities, but these rarely provide the same daily practice in getting along with a wide range of people. School also gives access to specialist teachers and facilities. Few parents can teach advanced mathematics, chemistry, a foreign language and music to a high standard, and no ordinary home has a science laboratory or a sports hall. As children grow older, the gap between what a school and a family can offer usually becomes wider.

In conclusion, although homeschooling can benefit children whose needs are not met at school, I believe most children are better educated in schools, which develop both their social skills and their academic knowledge in ways that few homes can match.`,
        notes: {
          ta: "A clear, balanced position ('right for certain children… not better for most') that directly answers whether homeschooling is 'better'. The concession is specific (bullying, health, special needs); the main reason paragraph develops social and academic arguments with precise examples. Consistent throughout.",
          cc: "Smooth progression from concession to main argument, signalled by 'For the majority of children, however…'. Each paragraph has a clear focus and logical internal development. The last sentence of Body 2 extends the point to older children.",
          lr: "Precise, natural vocabulary: 'one-to-one attention', 'at their own pace', 'special educational needs', 'a dedicated parent', 'begins to thrive', 'getting along with', 'to a high standard'.",
          gra: "Accurate, varied structures: participle phrases ('moving quickly through subjects…'), relative clauses ('in which a child who was unhappy… begins to thrive'), comparatives ('the gap… usually becomes wider'). Error-free.",
        },
        study: {
          grammar: [
            ["Participle clause to add detail", "can learn at their own pace, moving quickly through subjects they find easy and spending longer on those they find difficult", "'-ing' clauses explain HOW something happens without starting a new sentence."],
            ["Relative clause inside a relative clause", "an environment in which a child who was unhappy at school begins to thrive", "Shows controlled, complex grammar while staying clear."],
            ["'which are exactly …' commenting on a list", "deal with disagreements, follow shared rules and work in teams, which are exactly the skills they will need as adults", "Links the examples back to your argument."],
          ],
          vocab: [
            ["dedicated", "working very hard because you care a lot"],
            ["thrive", "grow, develop or succeed well"],
            ["cooperate", "work together with others"],
            ["facilities", "buildings and equipment for a particular purpose"],
            ["reproduce", "create again in the same way"],
          ],
          phrases: ["one-to-one attention", "at their own pace", "special educational needs", "getting along with a wide range of people", "to a high standard", "ways that few homes can match"],
          idioms: [["getting along with", "get along with = have a friendly relationship with someone"]],
          sentences: ["For the majority of children, however, school offers something that is very hard to reproduce at home.", "As children grow older, the gap between what a school and a family can offer usually becomes wider."],
        },
      },
      {
        approach: "Agree for committed families",
        text: `Most children spend their childhood in classrooms of thirty or more, but some parents decide to educate their children at home. I agree that homeschooling can be better for children, provided that parents have the time and commitment to do it well, because it allows learning to be tailored to the child and frees education from many of the pressures of school.

The greatest strength of home education is that it can be designed around one child. In a large class, a teacher must aim lessons at the middle, so quick learners are often bored and slower ones fall behind. At home, a parent can notice immediately when a child does not understand something and explain it in a different way, or move on as soon as a topic has been mastered. Learning can also follow the child's interests: a nine-year-old fascinated by space might learn mathematics through calculating distances between planets and improve their writing by producing a project on astronauts. Because the child is engaged, they often learn more in a few focused hours than in a full school day.

Critics claim that homeschooled children miss out on social development, but this assumes that school is the only place where children meet others. Many home-educating families join local groups that organise shared lessons, sports and trips, and children also take part in clubs, music classes and volunteering, where they mix with people of different ages rather than only with classmates born in the same year. Furthermore, children at home are protected from some of the less positive aspects of school life, such as bullying and constant comparison through tests and rankings, which can damage confidence. Of course, homeschooling only works when parents can devote substantial time to it, and it is not realistic for every family.

In conclusion, I believe homeschooling can offer children a better education than school, as long as parents are able to commit to it fully, because it combines individual attention with freedom to learn in ways that suit each child.`,
        notes: {
          ta: "A clear agreeing position with a sensible condition, consistent throughout. Body 1 develops individualised learning with a vivid example; Body 2 rebuts the social objection with specific evidence and adds protection from negative school experiences. The limitation in the last sentence of Body 2 keeps the argument credible.",
          cc: "Ideas are logically developed and linked through contrast ('In a large class… At home…'), cause ('Because the child is engaged…') and addition ('Furthermore'). The counter-argument is integrated and answered within the paragraph.",
          lr: "Natural, precise vocabulary: 'tailored to the child', 'aim lessons at the middle', 'fall behind', 'has been mastered', 'miss out on', 'constant comparison', 'devote substantial time to'.",
          gra: "Range and accuracy: passive infinitive ('allows learning to be tailored'), present perfect passive ('has been mastered'), relative clauses ('where they mix with people…'), conditionals and 'as long as'. Error-free.",
        },
        study: {
          grammar: [
            ["Passive infinitive after 'allow'", "it allows learning to be tailored to the child", "'allow + object + to be + past participle' is a neat, formal pattern."],
            ["'this assumes that …' to attack a hidden assumption", "but this assumes that school is the only place where children meet others", "Show that the other side's argument depends on something untrue."],
            ["'as soon as' + present perfect passive", "move on as soon as a topic has been mastered", "Shows that one action happens immediately after another is completed."],
          ],
          vocab: [
            ["tailored", "made to fit a particular person's needs"],
            ["mastered", "learned completely"],
            ["fascinated", "extremely interested"],
            ["engaged", "interested and paying attention"],
            ["substantial", "large in amount"],
          ],
          phrases: ["tailored to the child", "aim lessons at the middle", "fall behind", "miss out on social development", "constant comparison", "devote substantial time to it"],
          idioms: [["miss out on", "not have the chance to enjoy or benefit from something"]],
          sentences: ["Critics claim that homeschooled children miss out on social development, but this assumes that school is the only place where children meet others.", "Because the child is engaged, they often learn more in a few focused hours than in a full school day."],
        },
      },
    ],
  },
  {
    id: "t2-opinion-28",
    task: 2,
    type: "opinion",
    topic: "technology",
    title: "Should universities ban AI writing tools?",
    prompt: "Artificial intelligence can now write essays in seconds. Some people believe that universities should ban students from using AI writing tools.\n\nTo what extent do you agree or disagree?",
    plan: {
      thinking: [
        "Key word: 'ban'. Is a ban enforceable? Is AI always harmful to learning, or only when it replaces thinking?",
        "A strong answer distinguishes using AI to replace your own work (cheating) from using it as a tool (feedback, brainstorming).",
        "Consider assessment changes (oral exams, in-class writing) as the real answer.",
      ],
      thesis: "A complete ban is neither enforceable nor wise; universities should forbid submitting AI-written work as one's own, while teaching students to use AI responsibly.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; disagree with a total ban.", develop: [] },
        { role: "Body 1", idea: "Why a ban fails: detection is unreliable, and graduates will use AI at work.", develop: [] },
        { role: "Body 2", idea: "What to do instead: clear rules + assessment that shows real understanding.", develop: ["Oral defence, drafts, in-class writing."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["academic integrity", "enforce a ban", "detection software", "responsible use", "assessment", "critical thinking", "submit as their own"],
    },
    samples: [
      {
        approach: "Disagree: rules and better assessment, not a ban",
        text: `Artificial intelligence tools can now produce a fluent essay on almost any topic within seconds, and some people argue that universities should therefore ban students from using them. Although I share the concern that these tools can be used to cheat, I disagree with a complete ban, because it would be almost impossible to enforce and would leave students unprepared for a world in which such tools are everywhere.

The first problem with a ban is practical. Unlike copying from a book or a website, AI-generated text is new each time, so it cannot easily be traced to a source. Software that claims to detect AI writing is unreliable: it sometimes fails to identify machine-written text and, more worryingly, sometimes accuses honest students, particularly those writing in a second language, of cheating. A rule that cannot be enforced fairly tends to punish the unlucky rather than the dishonest. Moreover, most graduates will use AI tools in their jobs, whether to summarise reports, draft emails or analyse data. Universities that pretend these tools do not exist will produce graduates who have never learned to use them critically.

A more effective approach is to define clearly what is acceptable and to change how students are assessed. Universities can forbid students from submitting AI-written work as their own while allowing them to use AI to brainstorm ideas, check grammar or explain difficult concepts, as long as they declare how they used it. At the same time, assessment can be designed to reveal genuine understanding. Students might write part of their work under supervision, submit earlier drafts to show how their ideas developed, or discuss their essays in a short oral examination. A student who cannot explain their own argument face to face is unlikely to have written it.

In conclusion, I believe universities should not ban AI writing tools outright, but should set clear rules on honest use and adopt forms of assessment that make real learning visible.`,
        notes: {
          ta: "A clear disagreeing position that targets the key word 'ban', supported by two strong reasons (enforcement and fairness; future workplace needs) and a detailed alternative. The position is consistent from introduction to conclusion.",
          cc: "Logical progression: practical problems → future relevance → clear rules → assessment design. Linking is precise ('Unlike…', 'more worryingly', 'Moreover', 'At the same time'). The final sentence of Body 2 is a memorable, logical summary.",
          lr: "Precise, current vocabulary: 'AI-generated text', 'traced to a source', 'accuses honest students', 'brainstorm ideas', 'declare how they used it', 'under supervision', 'outright'.",
          gra: "Range and accuracy: passive with modal ('cannot easily be traced'), relative clauses ('in which such tools are everywhere'), 'whether to… or…', 'forbid… from submitting', complex comparisons. Error-free.",
        },
        study: {
          grammar: [
            ["'tends to … rather than …' for a general truth", "A rule that cannot be enforced fairly tends to punish the unlucky rather than the dishonest", "A strong generalisation that sums up your reasoning."],
            ["'whether to … , … or …' for a list of uses", "whether to summarise reports, draft emails or analyse data", "Lists several examples neatly after a main clause."],
            ["Adverb as a sentence comment", "and, more worryingly, sometimes accuses honest students", "'more worryingly' tells the reader which point is the most serious."],
          ],
          vocab: [
            ["enforce", "make sure a rule is obeyed"],
            ["unreliable", "cannot be trusted to work well"],
            ["brainstorm", "think of many ideas quickly"],
            ["declare", "state officially and clearly"],
            ["outright", "completely and immediately"],
          ],
          phrases: ["almost impossible to enforce", "traced to a source", "submitting AI-written work as their own", "brainstorm ideas", "under supervision", "face to face"],
          sentences: ["A rule that cannot be enforced fairly tends to punish the unlucky rather than the dishonest.", "A student who cannot explain their own argument face to face is unlikely to have written it."],
        },
      },
      {
        approach: "Agree: protect the purpose of writing",
        text: `With AI tools able to write complete essays in seconds, many universities are reconsidering their rules on academic writing. I agree that students should be banned from using AI writing tools for their assessed work, because writing is itself a way of learning to think, and allowing machines to do it would undermine both students' development and the value of university degrees.

The most important reason is that the process of writing is where much of the learning happens. When students write an essay, they must decide what they think, organise evidence, notice the weaknesses in their own arguments and find precise words to express complex ideas. This struggle is not an obstacle to education; it is education. A student who asks a machine to produce the essay may submit a polished text, but they skip the very thinking the assignment was designed to develop. Even using AI to 'improve' a draft can remove the student's own voice and prevent them from learning to correct their own work. Over a whole degree, this could produce graduates who hold qualifications but cannot reason or write independently.

A clear ban also protects fairness and trust. If some students use AI extensively while others do not, grades no longer reflect students' actual abilities, and honest students are effectively penalised for doing their own work. Employers and society rely on a degree as evidence that a person has developed certain skills; if that evidence becomes unreliable, the qualification loses its meaning for everyone. A ban will not stop all cheating, just as rules against plagiarism have never stopped it entirely, but it sets a clear standard and allows universities to take action when it is broken. It can be supported by more supervised writing and oral examinations.

In conclusion, I believe universities should ban AI writing tools in assessed work, because the effort of writing is central to learning and because degrees must remain a trustworthy measure of what students can do themselves.`,
        notes: {
          ta: "A clear agreeing position, limited sensibly to 'assessed work', and maintained throughout. Two distinct reasons (writing as thinking; fairness and the value of degrees) are fully developed. The writer anticipates the enforcement objection and answers it with a comparison to plagiarism rules.",
          cc: "Very clear progression with strong topic sentences. The chiasmus 'This struggle is not an obstacle to education; it is education' creates memorable cohesion. Linking is logical and varied ('Over a whole degree', 'effectively', 'just as').",
          lr: "Sophisticated, precise vocabulary: 'undermine', 'notice the weaknesses in their own arguments', 'polished text', 'the student's own voice', 'reason or write independently', 'plagiarism', 'a trustworthy measure'.",
          gra: "Controlled complex grammar: 'With AI tools able to…' (absolute phrase), relative clause 'where much of the learning happens', conditionals, 'just as… have never…', passive ('are effectively penalised'). Error-free.",
        },
        study: {
          grammar: [
            ["Absolute phrase with 'With'", "With AI tools able to write complete essays in seconds, many universities are reconsidering their rules", "'With + noun + adjective/phrase' sets the scene concisely in an introduction."],
            ["'not … ; it is …' for emphasis", "This struggle is not an obstacle to education; it is education", "Repeating the key word creates a powerful, memorable sentence."],
            ["'just as' for a comparison with a known case", "A ban will not stop all cheating, just as rules against plagiarism have never stopped it entirely", "Uses an accepted example to support your point."],
          ],
          vocab: [
            ["reconsidering", "thinking again about a decision"],
            ["undermine", "weaken gradually"],
            ["extensively", "a lot; to a large degree"],
            ["plagiarism", "using someone else's work and pretending it is yours"],
            ["trustworthy", "able to be trusted"],
          ],
          phrases: ["assessed work", "the student's own voice", "reason or write independently", "effectively penalised", "sets a clear standard", "a trustworthy measure of"],
          sentences: ["This struggle is not an obstacle to education; it is education.", "A ban will not stop all cheating, just as rules against plagiarism have never stopped it entirely, but it sets a clear standard and allows universities to take action when it is broken."],
        },
      },
    ],
  },
];
