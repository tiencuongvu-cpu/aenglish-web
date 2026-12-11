import type { Task2Prompt } from "../types";

const DISCUSS_THINKING =
  "A discussion question has THREE jobs: explain view A, explain view B, and give your own opinion. Say your opinion in the introduction, so the examiner never has to guess.";

export const TASK2_DISCUSSION: Task2Prompt[] = [
  {
    id: "t2-discussion-01",
    task: 2,
    type: "discussion",
    topic: "education",
    title: "Who should pay for university?",
    prompt:
      "Some people believe that university education should be free for all students. Others think that students should pay for their own studies because they benefit personally from a degree.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "View A (free): society benefits from educated people; talent should not depend on wealth. View B (students pay): graduates earn more; taxpayers who never studied should not pay.",
        "One possible opinion: free tuition, because the benefit to society is greater, but graduates repay through tax.",
      ],
      thesis:
        "Although graduates benefit personally, I believe university should be free, because society gains even more from a well-educated population and talent should not depend on family wealth.",
      paragraphs: [
        { role: "Introduction", idea: "Present both views; state opinion: free.", develop: [] },
        { role: "Body 1", idea: "View B: graduates should pay because they earn more.", develop: ["Explain: higher lifetime earnings.", "Example: a cleaner's taxes paying for a future lawyer.", "Fairness argument."] },
        { role: "Body 2", idea: "View A + my opinion: free education benefits all and opens doors.", develop: ["Explain: doctors, engineers, teachers serve everyone.", "Example: a bright student from a poor family avoids university because of debt.", "Result: graduates repay through higher taxes anyway."] },
        { role: "Conclusion", idea: "Summarise both; restate opinion.", develop: [] },
      ],
      language: ["tuition fees", "taxpayers", "lifetime earnings", "student debt", "equal opportunity", "a skilled workforce", "repay through taxation"],
    },
    samples: [
      {
        approach: "Opinion: free, because society benefits",
        text: `Whether university education should be paid for by the state or by students themselves is a question that divides opinion. While some argue that graduates should cover the cost because they gain the most from their degrees, I believe that higher education should be free, as its benefits extend far beyond the individual.

Those who support tuition fees make a reasonable point about fairness. People with university degrees tend to earn considerably more over their lifetimes than those without, so a degree can be seen as a personal investment that pays off in the form of a higher salary. From this perspective, it seems unjust that a factory worker who never went to university should pay taxes to fund the education of a future lawyer who will earn several times as much. Charging fees also encourages students to take their studies seriously, since they are spending their own money.

However, this argument overlooks how much society as a whole depends on graduates. The doctors who treat us, the engineers who design our bridges and the teachers who educate our children all need university training, and everyone benefits from their work, including the factory worker in the previous example. Furthermore, fees discourage capable students from poorer families, who are often unwilling to take on large debts for an uncertain reward. If a talented young person chooses not to study medicine because her family cannot afford it, the whole country loses a potential doctor. Finally, the fairness problem largely solves itself: because graduates earn more, they also pay more income tax throughout their careers, which effectively repays the cost of their education.

In conclusion, although there is some logic in asking graduates to pay for their degrees, I believe free university education is the better policy, since it opens opportunities to all and serves the needs of society as a whole.`,
        notes: {
          ta: "All three parts of the task are addressed: view B (pay) is explained fairly in Body 1, view A (free) in Body 2, and the writer's opinion is clear from the introduction to the conclusion. Body 2 does not just present view A; it answers view B directly ('the fairness problem largely solves itself'), which shows a fully developed position.",
          cc: "The organisation is ideal for a discussion essay: opposing view first, then 'However, this argument overlooks…', which connects the two paragraphs logically. The example from Body 1 (the factory worker) is reused in Body 2, a sophisticated cohesive technique.",
          lr: "Precise and natural: 'divides opinion', 'a personal investment that pays off', 'take on large debts', 'an uncertain reward', 'effectively repays the cost'. Topic vocabulary is accurate without being forced.",
          gra: "A full range of structures used accurately: 'Whether… is a question that…', 'From this perspective, it seems unjust that…', conditional 'If a talented young person chooses…', relative clauses. No errors.",
        },
      },
      {
        approach: "Opinion: shared cost (low fees + support)",
        text: `There is ongoing debate about whether university should be free for everyone or paid for by students. Some believe the state should cover all costs, while others feel that those who benefit from a degree should pay for it. In my view, the fairest system is one in which students contribute something, but only once they can afford to.

Supporters of free higher education argue that it is the only way to guarantee equal opportunity. If studying requires large fees, young people from wealthy families can attend university without worry, whereas equally able students from poor backgrounds may decide that the risk is too great. A country that wastes talent in this way not only treats its citizens unfairly but also weakens its own economy, which depends on skilled professionals. For this reason, many people regard university, like secondary school, as a public service that should be free at the point of use.

On the other hand, those who favour fees point out that free tuition is extremely expensive for governments, and that the money often comes from taxpayers who earn less than graduates will. I find a middle path more convincing than either extreme. Under a system of income-contingent loans, students pay nothing at the start of their course; instead, after graduation, they repay a small percentage of their salary only if their income rises above a certain level. A graduate who becomes a successful banker therefore repays the full cost, while one who works in a low-paid job repays little or nothing. This arrangement keeps the doors of the university open to everyone, yet ensures that those who gain most financially contribute most.

In conclusion, while both views have merit, I believe that a system in which graduates repay according to their income balances fairness to taxpayers with equal access to education.`,
        notes: {
          ta: "Both views are discussed fully, and the writer's opinion is a clearly explained middle position (income-contingent repayment). A Band 9 opinion does not have to choose one side; it has to be clear, consistent and well supported, as this one is.",
          cc: "Paragraphs move logically from view A to view B to the writer's solution. 'I find a middle path more convincing than either extreme' signals the shift to the writer's own view. 'This arrangement' summarises the explanation effectively.",
          lr: "Sophisticated, accurate vocabulary: 'equal opportunity', 'equally able students', 'wastes talent', 'free at the point of use', 'income-contingent loans', 'both views have merit'.",
          gra: "Complex sentences with full control: 'not only… but also…', 'whereas', 'only if their income rises above…', 'yet ensures that…', and relative clauses with 'in which'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-discussion-02",
    task: 2,
    type: "discussion",
    topic: "work",
    title: "Big company or small business?",
    prompt:
      "Some people prefer to work for a large company. Others prefer to work for a small business.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "Large company: security, training, clear promotion, higher pay. Small business: wider range of tasks, closer relationships, visible impact.",
        "Your opinion can depend on career stage, but state it clearly.",
      ],
      thesis:
        "Large companies offer security and structured training, but I believe a small business is the better choice early in a career, because it teaches a wider range of skills faster.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Large companies: stability and structured development.", develop: ["Training programmes, clear promotion, benefits.", "Example: a graduate scheme."] },
        { role: "Body 2", idea: "Small businesses: wider responsibility, faster learning (my view).", develop: ["Example: a junior employee handling clients, marketing and accounts.", "Result: faster growth and visible impact."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["job security", "a graduate scheme", "a clear career path", "a wide range of responsibilities", "hands-on experience", "make a visible difference"],
    },
    samples: [
      {
        approach: "Opinion: small business early in a career",
        text: `When choosing where to work, some people are attracted to large companies, while others would rather join a small business. Both options offer real advantages, but I believe that, especially at the start of a career, working for a small business provides more valuable experience.

People who prefer large organisations usually value security and structure. Big companies are generally more financially stable, so employees are less likely to lose their jobs during an economic downturn, and they often provide benefits such as health insurance and generous pension schemes. They also tend to have formal training programmes and a clear path for promotion. A graduate who joins a multinational bank, for example, may spend two years rotating through different departments with an experienced mentor, knowing exactly what they need to achieve to reach the next level. For someone who wants a predictable career, this is a considerable attraction.

However, I would argue that a small business offers a faster and broader education. Because there are fewer staff, each person must take on a wider range of responsibilities. A young employee in a company of fifteen people might deal with customers in the morning, help to plan a marketing campaign in the afternoon and discuss the budget with the owner at the end of the day. In a large firm, the same person might spend months on a single, narrow task. This hands-on experience develops practical skills and confidence quickly, and because the employee works closely with the decision-makers, they can see the direct effect of their contribution, which is highly motivating. These broad skills also make them more adaptable later, whether they move to a larger organisation or start a business of their own.

In conclusion, although large companies offer stability and structured training, I believe a small business is generally the better place to begin a career, as it develops a wider range of skills in a shorter time.`,
        notes: {
          ta: "Both views are presented with specific, relevant support, and the writer's opinion is clear (small business, especially at the start of a career). The opinion is developed with an extended example that contrasts a day in a small company with work in a large firm.",
          cc: "Body 1 explains the opposing view and ends with a short evaluative sentence; Body 2 opens with 'However, I would argue that…', clearly marking the writer's view. The sequence 'in the morning… in the afternoon… at the end of the day' creates natural internal cohesion.",
          lr: "Precise workplace vocabulary: 'economic downturn', 'pension schemes', 'rotating through different departments', 'decision-makers', 'hands-on experience', 'adaptable'. Collocations are natural.",
          gra: "A wide range: participle clause ('knowing exactly what they need…'), modals of possibility, relative clauses, 'whether they move to… or start…'. All accurate.",
        },
      },
      {
        approach: "Opinion: large company, for long-term growth",
        text: `Some people prefer to work for large corporations, whereas others feel happier in small firms. Each type of workplace suits different personalities, but in my opinion, a large company is the better choice for most employees because it offers greater security and more opportunities for long-term development.

Those who prefer small businesses often emphasise the working atmosphere. In a small team, everyone knows each other, managers are easy to approach and individual efforts are noticed quickly. Employees may also have more flexibility, for example to adjust their hours when a family member is ill, because decisions are made informally rather than through company policy. For people who dislike bureaucracy and want to feel part of a close community, these qualities can make work much more enjoyable.

Nevertheless, I believe these advantages are outweighed by what large companies can offer over a whole career. Small businesses are more vulnerable to economic problems; a single lost client or a sudden rise in costs can force them to cut jobs or even close. Large organisations, by contrast, can usually survive difficult periods, which allows employees to plan their lives with more confidence, for instance when taking out a mortgage. Moreover, large firms invest in professional development. They can afford to send staff on courses, pay for further qualifications and move them between departments or even countries. An accountant at an international firm might work in Singapore for three years and then lead a team in London, opportunities that a small local business could rarely provide.

In conclusion, although small businesses often offer a friendlier and more flexible environment, I believe large companies are the better option because of the stability and wide range of opportunities they provide.`,
        notes: {
          ta: "A fully balanced discussion with a clear opinion that is consistent with the introduction and conclusion. Body 2 includes two linked reasons (stability and development), each explained with consequences and an example. Every point is relevant to the question.",
          cc: "'Nevertheless, I believe these advantages are outweighed by…' links Body 2 to Body 1 by evaluation, not just contrast. Referencing ('these qualities', 'opportunities that…') ties the text together. Paragraphing is logical.",
          lr: "Accurate, varied vocabulary: 'easy to approach', 'bureaucracy', 'a close community', 'vulnerable to economic problems', 'taking out a mortgage', 'professional development'.",
          gra: "Varied and fully controlled: passive ('are noticed', 'are made informally'), semicolon use, relative clause 'which allows…', noun phrase in apposition ('opportunities that a small local business could rarely provide'). No errors.",
        },
      },
    ],
  },
  {
    id: "t2-discussion-03",
    task: 2,
    type: "discussion",
    topic: "education",
    title: "Who should teach children about money?",
    prompt:
      "Some people think that parents should teach children how to manage money. Others believe that this should be taught at school.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "Parents: daily, real examples (shopping, pocket money). School: equal for all children, systematic knowledge (interest, debt, budgeting).",
        "A strong opinion: schools must teach it, because not all parents can.",
      ],
      thesis:
        "Parents can give daily practice with money, but I believe schools must teach financial skills, because many parents lack the knowledge to do it well.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Parents: real, everyday practice.", develop: ["Example: pocket money, saving for a bicycle, comparing prices."] },
        { role: "Body 2", idea: "School (my view): equal access and systematic knowledge.", develop: ["Explain: some parents are in debt themselves.", "Example: lessons on interest, credit cards, budgeting.", "Result: every child, not only lucky ones, learns."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["financial literacy", "pocket money", "budgeting", "interest rates", "fall into debt", "a level playing field"],
    },
    samples: [
      {
        approach: "Opinion: schools must teach it",
        text: `Knowing how to manage money is an essential life skill, but people disagree about who should teach it. Some believe this is the responsibility of parents, while others argue that it should be part of the school curriculum. Although parents have an important role to play, I believe schools must take the main responsibility.

Those who think parents should teach money skills point out that children learn best from real, everyday experience. At home, a child can be given a small amount of pocket money and encouraged to save part of it for something they want, such as a new bicycle. When they go shopping with their parents, they can see how prices are compared and why a family might choose a cheaper brand. These practical lessons happen naturally and repeatedly, and they are connected to the child's own life in a way that a textbook rarely is.

However, the problem with relying on parents is that not all of them are able to teach these skills well. Many adults struggle with their own finances: they may not understand how interest on a loan works, or they may have fallen into credit card debt themselves. Children of such parents are likely to repeat the same mistakes, while children of financially confident parents gain a clear advantage. Teaching financial literacy at school would give every child the same foundation, regardless of their background. Lessons could cover budgeting, saving, the real cost of borrowing and how to avoid online scams, all of which young people will face as soon as they start earning. Parents could then reinforce these lessons at home.

In conclusion, while parents can offer valuable everyday experience with money, I believe schools should teach financial skills, because only schools can ensure that every child receives this knowledge.`,
        notes: {
          ta: "Both views are fully explained, and the writer's opinion (schools must take the main responsibility) is clear and consistent. The key argument in Body 2 is one deep idea: unequal parental knowledge leads to unequal outcomes, so schools are needed for fairness. The final sentence of Body 2 even shows how the two views can work together.",
          cc: "Each paragraph has a clear focus. The colon in Body 2 introduces examples of the problem, and the logical chain (parents struggle → children repeat → unequal advantage → school as the solution) is easy to follow. Linking is varied and accurate.",
          lr: "Precise topic vocabulary: 'pocket money', 'credit card debt', 'financial literacy', 'the real cost of borrowing', 'online scams', 'reinforce these lessons'.",
          gra: "Accurate range: passive ('can be given… and encouraged'), relative clause 'all of which young people will face', comparatives, 'regardless of their background'. No errors.",
        },
      },
      {
        approach: "Opinion: both, but parents lead",
        text: `Opinions differ on whether children should learn to manage money from their parents or from their teachers. While schools can provide useful theoretical knowledge, I believe parents are in a better position to teach this skill, because good financial habits are formed through daily practice and example.

The case for school lessons is a strong one. Schools can teach every child the same core knowledge in a structured way, including how interest works, how to plan a monthly budget and how to read a bank statement. This is particularly important for children whose parents have little financial knowledge themselves. A well-designed course could also prepare teenagers for decisions they will soon face, such as taking out a student loan or signing their first phone contract.

Nevertheless, I believe that knowing about money and managing it well are two different things, and the second is learned mainly at home. Managing money is largely a matter of habits: resisting impulse purchases, saving regularly and thinking carefully before borrowing. Habits like these are formed through repeated experience over many years, and parents are the people who shape a child's daily life. A child who receives a weekly allowance and is allowed to make small mistakes with it, such as spending it all on sweets and then having nothing left for a trip with friends, learns a lesson that no classroom exercise can match. Children also copy what they see: if parents discuss prices openly, save for family goals and avoid unnecessary debt, their children are likely to do the same as adults.

In conclusion, although schools can usefully teach the theory of personal finance, I believe parents play the more important role, because responsible money habits are learned through daily practice and example.`,
        notes: {
          ta: "A balanced discussion with a clear opinion (parents are more important). The writer develops a precise distinction ('knowing about money and managing it well are two different things'), which is the kind of clear, rigorous thinking that lifts an answer to Band 9.",
          cc: "'The case for school lessons is a strong one' opens Body 1 elegantly. Body 2 links with 'Nevertheless' and then develops the distinction in a logical sequence: habits → formed by repetition → parents shape daily life → example of an allowance → children copy parents.",
          lr: "Natural, precise vocabulary: 'core knowledge', 'a bank statement', 'impulse purchases', 'a weekly allowance', 'no classroom exercise can match', 'unnecessary debt'.",
          gra: "Flexible structures: 'whether… or…', passive infinitive ('is allowed to make'), participle phrase ('such as spending it all on sweets and then having nothing left…'), conditional. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-discussion-04",
    task: 2,
    type: "discussion",
    topic: "education",
    title: "Online learning or classroom learning?",
    prompt:
      "Some people believe that studying online is as effective as studying in a classroom. Others believe that learning in a classroom with a teacher is always better.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "Note 'as effective as' and 'always better'. Effectiveness depends on the learner (age, self-discipline) and the subject.",
        "Opinion: online can be as effective for motivated adults; classrooms are better for children.",
      ],
      thesis:
        "Online study can be as effective as classroom learning for motivated adults, but for children and less independent learners a teacher in the room is clearly better.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion depending on the learner.", develop: [] },
        { role: "Body 1", idea: "Online: flexible, self-paced, access to the best teachers.", develop: ["Example: a working adult studying accounting at night."] },
        { role: "Body 2", idea: "Classroom: supervision, motivation and social learning for young learners.", develop: ["Example: a 12-year-old switching off the camera.", "Result: classroom better for children."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["self-paced", "self-discipline", "face-to-face", "immediate feedback", "distractions", "interact with classmates"],
    },
    samples: [
      {
        approach: "Opinion: it depends on the learner",
        text: `With the spread of fast internet and video platforms, online courses have become a common alternative to traditional lessons. Some people believe they are just as effective, while others insist that classroom teaching is always superior. In my view, online learning can work equally well for motivated adults, but children and less independent learners benefit far more from a teacher's physical presence.

Supporters of online study emphasise its flexibility. Learners can watch lessons at any time, pause and replay difficult explanations and progress at their own speed, which is impossible in a classroom where the teacher must move on for the sake of the whole group. Online courses also give access to expert teachers anywhere in the world. A working adult who wants to qualify as an accountant, for instance, can study for two hours each evening after work, without travelling to a college. For such learners, who already know why they are studying and how to organise their time, the results can be as good as those achieved in a classroom.

On the other hand, this success depends heavily on self-discipline, which many learners, especially children, have not yet developed. A twelve-year-old in an online lesson can turn off the camera, open a game in another window and appear to be listening, and the teacher may never notice. In a classroom, by contrast, a teacher can see at once who is confused or distracted and respond immediately. Children also learn from discussing ideas with classmates, asking spontaneous questions and working in groups, all of which are much harder to reproduce through a screen. For young learners, the classroom provides structure and social interaction that online study cannot replace.

In conclusion, I believe online learning can be as effective as classroom study for independent adults, but for children a teacher in the room remains clearly better.`,
        notes: {
          ta: "Both views are explained and the writer's opinion is clear and precise, based on the type of learner. The words 'always better' in the question are answered directly ('for children… clearly better', but not always). Each body paragraph develops one idea with a vivid, specific example.",
          cc: "Body 1 ends by linking back to the question ('the results can be as good as…'); Body 2 starts with 'On the other hand, this success depends heavily on self-discipline', referring back precisely. Contrast within Body 2 ('In a classroom, by contrast,…') is clear.",
          lr: "Accurate, natural vocabulary: 'pause and replay', 'progress at their own speed', 'for the sake of the whole group', 'qualify as an accountant', 'spontaneous questions', 'reproduce through a screen'.",
          gra: "Complex sentences used with ease: relative clauses ('which many learners… have not yet developed'), 'all of which are much harder to…', 'appear to be listening'. No errors.",
        },
      },
      {
        approach: "Opinion: classroom is better, online as support",
        text: `Online education has expanded rapidly, and many people now claim that it is just as effective as studying in a classroom. Others maintain that face-to-face teaching is always the better option. Although online learning has clear practical advantages, I believe classroom learning remains more effective for most students, and online courses work best as a supplement to it.

Those who favour online learning point to its convenience and low cost. Students do not need to travel, so they save time and money, and people living in rural areas can follow courses that are not available locally. In addition, recorded lessons allow learners to revise difficult topics as many times as they need. For subjects that mainly involve learning information, such as history or basic programming, a well-designed online course can certainly deliver good results.

However, much of what makes learning effective comes from interaction, and this is where classrooms have a strong advantage. When students sit together with a teacher, they can ask questions the moment they are confused, receive immediate feedback and learn from their classmates' mistakes as well as their own. In a language lesson, for example, a student practises speaking with a partner, hears the teacher correct a pronunciation error and adjusts straight away. Online, the same activity is often slowed by poor connections, delays and the awkwardness of speaking to a screen. Moreover, the fixed timetable and the presence of others help students to stay motivated, whereas online learners must rely entirely on their own discipline, which is why many online courses have very high dropout rates.

In conclusion, while online study is convenient and useful for revision, I believe classroom learning is more effective overall, because it offers the interaction and motivation that most students need.`,
        notes: {
          ta: "Both views are presented, and the writer's opinion (classroom better, online as a supplement) is clear in the introduction and conclusion. Body 2 develops one central idea (interaction) with a precise, realistic example from a language lesson and a further point about motivation.",
          cc: "'However, much of what makes learning effective comes from interaction, and this is where classrooms have a strong advantage' is an excellent topic sentence that frames the whole paragraph. Linking devices are varied and accurate ('In addition', 'Moreover', 'whereas', 'which is why').",
          lr: "Precise, idiomatic language: 'a supplement to it', 'the moment they are confused', 'the awkwardness of speaking to a screen', 'dropout rates', 'deliver good results'.",
          gra: "A full range: 'much of what makes learning effective comes from…', 'this is where…', time clause 'the moment they are confused', 'which is why…'. All accurate.",
        },
      },
    ],
  },
  {
    id: "t2-discussion-05",
    task: 2,
    type: "discussion",
    topic: "environment",
    title: "Climate change: individuals or governments?",
    prompt:
      "Some people think that individuals can do little to stop climate change and that only governments and large companies can make a difference. Others believe that individual actions are important.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "Governments/companies control energy systems, laws and production. Individuals: consumption choices, votes, social influence.",
        "Opinion: governments are decisive, but individuals matter because their choices and votes push governments and companies.",
      ],
      thesis:
        "Governments and companies have the greatest power to cut emissions, but individual actions still matter because they shape the markets and political pressure that drive large-scale change.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Why governments/companies matter most.", develop: ["Explain: power stations, laws, transport systems.", "Example: one coal plant vs one person cycling."] },
        { role: "Body 2", idea: "Why individuals still matter: they influence the powerful.", develop: ["Explain: consumer demand, votes, social norms.", "Example: demand for electric cars; public pressure.", "Result: individual and collective action are connected."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["carbon emissions", "large-scale change", "energy infrastructure", "consumer demand", "political pressure", "social norms", "collective action"],
    },
    samples: [
      {
        approach: "Opinion: both, connected",
        text: `Climate change is often described as the greatest challenge of our time, and there is debate about who has the power to address it. Some argue that only governments and large corporations can make a real difference, while others believe that the actions of ordinary people are important. In my opinion, although governments and companies hold the greatest power, individual choices matter because they shape the decisions of those in power.

Those who stress the role of governments and businesses have a strong case. Most greenhouse gases come from power stations, factories, transport systems and agriculture, which are controlled by large organisations and regulated by the state. A single coal-fired power station can release more carbon dioxide in one day than an individual could save in a lifetime of careful recycling and cycling to work. Only governments can pass laws that close such plants, invest in renewable energy or tax pollution, and only large companies can redesign their production on a scale that changes national emissions.

However, this view underestimates how individual behaviour influences these powerful institutions. Companies respond to what customers buy: the rapid growth of electric car production, for example, was driven partly by rising demand from people who wanted cleaner vehicles. Similarly, governments act when voters show that they care. When millions of citizens choose to support environmental policies at elections or join public campaigns, politicians find it easier to introduce measures that might otherwise be unpopular. Individual choices also spread through society, as people tend to copy the habits of their friends and neighbours. In this sense, personal actions are not an alternative to large-scale change but one of the forces that make it possible.

In conclusion, governments and corporations are essential to reducing emissions, but I believe individual actions remain important, because they create the demand and political pressure that push these institutions to act.`,
        notes: {
          ta: "A sophisticated response: the writer explains both views fairly and then shows how they are connected, rather than simply choosing one. The position is clear from the introduction and every paragraph supports it. Examples (the coal plant, electric cars, elections) are relevant and well chosen.",
          cc: "'However, this view underestimates…' links the paragraphs through evaluation. Within Body 2, 'Similarly' and 'also' add parallel points, and the final sentence ('In this sense, personal actions are not an alternative to… but…') ties the paragraph back to the thesis.",
          lr: "Precise, academic vocabulary: 'greenhouse gases', 'coal-fired power station', 'redesign their production on a scale…', 'underestimates', 'measures that might otherwise be unpopular'.",
          gra: "Complex, accurate structures: comparison ('more carbon dioxide in one day than an individual could save in a lifetime'), 'Only governments can…', passive ('was driven partly by'), 'not… but…'. Error-free.",
        },
      },
      {
        approach: "Opinion: governments must lead",
        text: `There is disagreement about whether the fight against climate change depends mainly on individuals or on governments and large companies. While personal efforts to live sustainably are valuable, I believe that real progress depends on governments and businesses, because the scale of the problem is far beyond what individuals can solve alone.

People who emphasise individual responsibility argue that every small action adds up. If millions of people eat less meat, fly less often and use public transport, the combined reduction in emissions can be significant. Personal choices can also set an example: a family that installs solar panels on its roof may inspire its neighbours to do the same. In addition, focusing on individual behaviour reminds people that climate change is not just a distant political issue but something connected to their daily lives.

Nevertheless, the most important decisions about emissions are not made by individuals. A person who wants to travel without a car cannot do so if there are no safe cycle lanes or reliable trains, and a household cannot choose clean electricity if the national grid depends on coal. These conditions are determined by governments, which build infrastructure and set the rules, and by companies, which decide how goods are produced and transported. Moreover, focusing too much on individual guilt can be counterproductive, because it allows the largest polluters to avoid responsibility while ordinary people feel that their efforts are useless. When governments set strict targets and companies are required to meet them, emissions fall across the whole economy, whether or not individuals change their habits.

In conclusion, although individual actions have some value, I believe the main responsibility for tackling climate change lies with governments and large companies, as only they can change the systems that produce most emissions.`,
        notes: {
          ta: "Both views are discussed in depth, and the writer clearly favours governments and companies, a position stated in the introduction and repeated in the conclusion. Body 2 develops one powerful idea (individual choices are limited by systems) with precise examples, and adds a thoughtful extra point about individual guilt being counterproductive.",
          cc: "Paragraphs follow a clear sequence (view A, then view B as the writer's own). Referencing is strong ('These conditions are determined by…', 'which build infrastructure… which decide…'). 'Nevertheless' and 'Moreover' are used accurately and sparingly.",
          lr: "Precise and varied: 'live sustainably', 'adds up', 'the national grid', 'set the rules', 'counterproductive', 'the largest polluters', 'avoid responsibility', 'strict targets'.",
          gra: "Varied, accurate complex sentences: conditionals, non-defining relative clauses in parallel, passive ('are determined', 'are required to meet them'), 'whether or not…'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-discussion-06",
    task: 2,
    type: "discussion",
    topic: "media",
    title: "Celebrities' private lives in the news",
    prompt:
      "Some people think that the media should be free to report on the private lives of famous people. Others believe that celebrities' private lives should be protected.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "Free to report: public interest (hypocrisy, abuse of power); celebrities choose fame. Protect: everyone deserves privacy; harm to families and mental health.",
        "Key distinction: 'public interest' (what affects society) vs 'what interests the public' (gossip).",
      ],
      thesis:
        "The media should report on famous people's private lives only when it serves the public interest, such as exposing wrongdoing, and should otherwise respect their privacy.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion with the key distinction.", develop: [] },
        { role: "Body 1", idea: "Free reporting: exposing hypocrisy or abuse of power.", develop: ["Example: a politician who campaigns on family values but hides wrongdoing."] },
        { role: "Body 2", idea: "Protection (my view, mostly): gossip harms without benefit.", develop: ["Example: photographers following a singer's children.", "Result: mental health harm; no public value."] },
        { role: "Conclusion", idea: "Restate the distinction.", develop: [] },
      ],
      language: ["the public interest", "invasion of privacy", "paparazzi", "hypocrisy", "hold the powerful to account", "intrusive"],
    },
    samples: [
      {
        approach: "Opinion: only when it is in the public interest",
        text: `Newspapers and websites are full of stories about the relationships, health and family problems of famous people. Some argue that the media should be free to report on these matters, whereas others believe that celebrities have the same right to privacy as anyone else. In my view, the media should be allowed to report on a famous person's private life only when doing so serves the public interest.

Those who defend press freedom argue that the private behaviour of public figures can be highly relevant to society. A politician who campaigns on honesty and family values but is secretly involved in fraud, for example, is misleading the voters who trust him. In such cases, journalists who reveal the truth are performing an important public service, holding powerful people to account. Supporters of this view also point out that many celebrities actively use the media to build their fame, so it seems inconsistent for them to object when the attention becomes unwelcome.

However, most celebrity stories have nothing to do with the public interest; they simply satisfy curiosity. Photographers who follow a singer's children to school or publish pictures of an actor in hospital are not exposing wrongdoing but selling gossip, and the cost is paid by real people. Such constant intrusion can cause serious anxiety and depression, and it affects family members who never chose to be famous. A useful test is to ask whether a story helps citizens make better decisions, for instance about whom to vote for or which company to trust. If it does not, the person's privacy should come first.

In conclusion, although journalists must remain free to expose misconduct by powerful figures, I believe the private lives of famous people should otherwise be protected, as gossip offers the public little and costs its subjects a great deal.`,
        notes: {
          ta: "Both views are explained fully, and the writer's opinion is based on a precise, well-justified distinction (public interest vs curiosity). The 'useful test' in Body 2 shows clear, rigorous thinking: the writer turns an opinion into a principle that can be applied.",
          cc: "'However, most celebrity stories have nothing to do with the public interest' links Body 2 back to Body 1 and to the thesis. Referencing ('In such cases', 'Such constant intrusion', 'If it does not') is accurate and natural.",
          lr: "Sophisticated and precise: 'family values', 'holding powerful people to account', 'unwelcome', 'exposing wrongdoing', 'constant intrusion', 'misconduct', 'its subjects'.",
          gra: "A full range, accurate throughout: 'only when doing so serves…', 'not… but…', 'whether a story helps…', 'about whom to vote for'. No errors.",
        },
      },
      {
        approach: "Opinion: privacy should be protected",
        text: `The private lives of famous people attract enormous public attention, and opinions are divided about whether the media should be allowed to report on them freely. While some believe that fame comes with a loss of privacy, I believe that celebrities' private lives should be protected by law, except in rare cases of serious wrongdoing.

People who support unlimited reporting often argue that celebrities benefit greatly from public attention. Actors, singers and athletes earn huge sums partly because the public is interested in them, and many share details of their lives on social media to promote themselves. From this perspective, the media are simply continuing a relationship that celebrities themselves started, and readers have a right to know about the people they admire.

However, choosing a public career does not mean giving up every personal right. An actor agrees to be judged on her performances, not to have her medical records, her divorce or her children's school photos published without permission. When the media treat every part of a famous person's life as entertainment, the consequences can be severe. There have been many cases in which constant press attention has contributed to mental health problems, and children of celebrities have been followed and photographed simply because of who their parents are. These people have done nothing to justify such treatment. Clear privacy laws, with an exception for stories that reveal crimes or serious dishonesty, would allow genuine journalism to continue while protecting people from harassment.

In conclusion, although celebrities do gain from public attention, I believe their private lives should be protected, because fame should not cost a person, or their family, the basic right to a private life.`,
        notes: {
          ta: "Both views are presented and the writer's opinion is clear: privacy should be protected by law, with a narrow exception. The key idea in Body 2 (a public career does not mean giving up every right) is extended through specific, relevant examples and a proposed legal solution.",
          cc: "Body 1 sets out the opposing view logically ('From this perspective…'). Body 2 begins with a clear rebuttal and moves from principle to consequence to solution. Referencing ('These people', 'such treatment') is skilful.",
          lr: "Accurate, varied: 'fame comes with a loss of privacy', 'promote themselves', 'judged on her performances', 'medical records', 'harassment', 'genuine journalism'.",
          gra: "A wide range: gerund subject ('choosing a public career does not mean giving up…'), passive infinitive ('to be judged'), present perfect passive ('have been followed and photographed'), 'There have been many cases in which…'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-discussion-07",
    task: 2,
    type: "discussion",
    topic: "health",
    title: "Whose job is good health?",
    prompt:
      "Some people believe that individuals are responsible for their own health. Others think that governments should take responsibility for the health of their citizens.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "Individuals: diet, exercise, smoking. Governments: clean water, healthcare, food rules, safe environment.",
        "Opinion: shared, but governments create the conditions in which individual choices are possible.",
      ],
      thesis:
        "Individuals are responsible for their daily choices, but governments carry the greater responsibility because they create the conditions that make healthy choices possible.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Individual responsibility: lifestyle choices.", develop: ["Example: smoking, diet, exercise; nobody can exercise for you."] },
        { role: "Body 2", idea: "Government responsibility (my view): the environment shapes choices.", develop: ["Example: polluted air, unsafe streets, cheap junk food, healthcare access.", "Result: choices depend on conditions."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["lifestyle choices", "preventable diseases", "public health", "access to healthcare", "clean air and water", "a healthy environment"],
    },
    samples: [
      {
        approach: "Opinion: governments carry more responsibility",
        text: `People disagree about whether good health is mainly a personal responsibility or a duty of the state. Some argue that individuals must look after themselves, while others believe that governments should protect the health of their citizens. In my view, both play a part, but governments carry the greater responsibility because they shape the conditions in which people make their choices.

Those who emphasise personal responsibility point out that many of the most common health problems are linked to lifestyle. Smoking, poor diet, heavy drinking and lack of exercise all increase the risk of heart disease, diabetes and cancer, and these are choices that individuals make every day. No government can force a person to go for a run or to eat vegetables instead of crisps. From this perspective, adults who know the risks and still choose unhealthy habits should accept the consequences rather than expecting the state to solve their problems.

However, individual choices are strongly influenced by circumstances that only governments can change. A family living next to a busy motorway breathes polluted air whatever they decide, and a child cannot walk or cycle to school safely if there are no pavements or cycle lanes. Similarly, people on low incomes may live in areas where cheap fast food is everywhere but fresh vegetables are hard to find, and they may be unable to afford a doctor until a minor problem becomes serious. In each of these cases, the healthiest choice is either impossible or very difficult. By controlling pollution, regulating food, designing safer cities and providing affordable healthcare, governments make healthy behaviour realistic for everyone, not only for the wealthy.

In conclusion, although individuals are responsible for their own daily habits, I believe governments have the larger responsibility, because they create the environment that determines how healthy those habits can be.`,
        notes: {
          ta: "Both views are clearly explained, and the writer's opinion (shared, but governments carry more) is consistent throughout. Body 2 develops one central idea (circumstances limit choices) with a series of specific, relevant examples that all prove the same point, followed by a clear result.",
          cc: "Body 2 opens with a sentence that directly answers Body 1 ('However, individual choices are strongly influenced by circumstances…'). 'Similarly' and 'In each of these cases' bring the examples together. The conclusion reuses the key idea in new words.",
          lr: "Precise collocations: 'linked to lifestyle', 'increase the risk of', 'accept the consequences', 'a busy motorway', 'regulating food', 'affordable healthcare'.",
          gra: "Accurate and varied: 'whatever they decide', conditional ('cannot walk… if there are no pavements'), 'either impossible or very difficult', 'By controlling…, governments make…'. No errors.",
        },
      },
      {
        approach: "Opinion: individuals first, with state support",
        text: `There is ongoing debate about who should be responsible for people's health. Some believe that this is the job of each individual, whereas others think governments should take charge of their citizens' well-being. Although the state has an important supporting role, I believe that individuals must take the main responsibility for their own health.

People who believe governments should be responsible argue that health is too important to be left to personal choice. Governments already provide hospitals, vaccinations and clean water, and some people think they should go further by taxing unhealthy food, banning smoking in public and running campaigns about exercise. These measures can certainly help, particularly for people who lack information about healthy living or cannot afford medical care.

Nevertheless, there are limits to what any government can achieve. The habits that matter most for long-term health, such as what we eat each day, how much we move and how much we sleep, take place in private, at home and at work, where no law can reach. Even in countries with excellent public health systems, millions of people develop diseases that could have been prevented by changes in their lifestyle. Moreover, when people feel that the government is responsible for their health, they may become passive, waiting for a doctor to fix problems that they could have avoided. It is only when individuals accept that their daily choices are their own responsibility that lasting change becomes possible. The state can inform, encourage and treat, but it cannot live our lives for us.

In conclusion, while governments should support their citizens' health through information and healthcare, I believe the main responsibility lies with individuals, since the choices that determine our health are made by us every day.`,
        notes: {
          ta: "Both views are discussed and the writer clearly supports individual responsibility, while recognising the government's supporting role. Body 2 develops one deep idea (the most important habits take place where no law can reach) and adds a thoughtful psychological point (people becoming passive).",
          cc: "'Nevertheless, there are limits to what any government can achieve' is a clear topic sentence that links to Body 1. The cleft sentence 'It is only when individuals accept… that lasting change becomes possible' draws the paragraph to a strong conclusion.",
          lr: "Natural and precise: 'take charge of', 'be left to personal choice', 'where no law can reach', 'could have been prevented', 'become passive', 'live our lives for us'.",
          gra: "Wide range used accurately: past modal passive ('could have been prevented'), cleft sentence ('It is only when… that…'), relative clauses, contrast with 'while'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-discussion-08",
    task: 2,
    type: "discussion",
    topic: "globalisation",
    title: "Does globalisation make cultures the same?",
    prompt:
      "Some people believe that globalisation is making all cultures the same. Others believe that it helps local cultures to survive and become better known.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "Same: global brands, films, fast food, English. Survive: the internet lets local music, food and crafts reach the world.",
        "Opinion: surface culture becomes similar; deeper culture can survive and spread — depends on how communities use it.",
      ],
      thesis:
        "Globalisation is making everyday consumer culture more similar, but it also gives local traditions a global audience, so its overall effect depends on how communities use these opportunities.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Sameness: global brands and media.", develop: ["Example: the same shops and films in every city."] },
        { role: "Body 2", idea: "Survival: global platforms spread local culture (my view).", develop: ["Example: Korean music, Vietnamese food abroad, craft sellers online.", "Result: renewed local pride."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["global brands", "consumer culture", "cultural identity", "a global audience", "local pride", "homogeneous"],
    },
    samples: [
      {
        approach: "Opinion: both, surface vs deeper culture",
        text: `As goods, people and information move more freely around the world, there is debate about what this means for cultural diversity. Some people believe that globalisation is turning all cultures into one, while others argue that it helps local traditions to survive and reach new audiences. In my view, globalisation is making everyday consumer culture more similar, but it is also giving deeper traditions new opportunities to thrive.

Those who fear cultural sameness have plenty of evidence. In major cities across the world, the same coffee chains, clothing brands and fast-food restaurants line the main streets, and teenagers in very different countries watch the same films, follow the same online stars and wear the same trainers. As global products become more popular, small local businesses and traditional ways of dressing or eating can be pushed aside. A visitor walking through a modern shopping centre might find it difficult to tell which country they are in.

However, this sameness is largely on the surface, and beneath it, globalisation is often helping local cultures. The internet and international trade allow traditions that were once known only in one region to reach millions of people. Korean pop music, for example, has gained fans on every continent, and Vietnamese dishes such as pho are now served in cities from Paris to Sydney. Craftspeople in remote villages can sell their handmade goods to customers abroad through online platforms. This global attention brings income, and it frequently encourages young people to value and continue traditions that they might otherwise have abandoned. In this way, globalisation can strengthen cultural identity rather than erase it.

In conclusion, while globalisation has made shopping streets and popular entertainment more alike around the world, I believe it also enables local cultures to survive and spread, provided that communities take advantage of the opportunities it offers.`,
        notes: {
          ta: "Both views are fully explained, and the writer's opinion makes a precise distinction between surface consumer culture and deeper traditions. Examples are specific and international. The conclusion adds a condition ('provided that communities…') that matches the argument.",
          cc: "The first sentence of Body 2 ('However, this sameness is largely on the surface, and beneath it…') links logically to Body 1 and introduces the writer's view. Each example in Body 2 supports the same idea, and 'In this way' summarises the result.",
          lr: "Precise and natural: 'cultural diversity', 'line the main streets', 'pushed aside', 'gained fans on every continent', 'erase it', 'thrive'. Good range without forced vocabulary.",
          gra: "Varied, accurate structures: 'As goods… move more freely…', relative clauses, past modal ('might otherwise have abandoned'), 'provided that'. No errors.",
        },
      },
      {
        approach: "Opinion: cultures are becoming more alike",
        text: `Globalisation has connected the world as never before, and people disagree about its effect on culture. Some believe it is creating a single global culture, while others think it helps local traditions to survive by making them known worldwide. Although globalisation does bring some local traditions to international attention, I believe its main effect is to make cultures increasingly alike.

It is true that global connections can promote local culture. Through films, social media and tourism, traditional festivals, music and food from small countries can attract international interest. A traditional dance posted online may be watched by millions of viewers, and the popularity of certain national dishes abroad has created jobs and pride in their home countries. Supporters of this view argue that, without globalisation, many of these traditions would remain unknown outside their region.

However, the traditions that become globally popular are usually adapted to suit international tastes, and in the process they often lose what made them distinctive. A local dish served in a foreign chain restaurant may be made sweeter or milder, and a traditional song may be remixed to sound like global pop music. More importantly, the daily culture of most people is shifting towards a common model. Young people around the world increasingly speak English online, celebrate the same international holidays and aspire to similar lifestyles shown in global advertising. Meanwhile, local languages, crafts and customs that cannot easily be sold to a global audience receive little attention and are gradually disappearing. UNESCO, for example, has warned that a large proportion of the world's languages are endangered. The few traditions that are celebrated internationally therefore hide a wider loss of diversity.

In conclusion, although globalisation helps some local traditions gain recognition, I believe its overall effect is to make cultures more similar, as global influences reshape daily life everywhere.`,
        notes: {
          ta: "Both views are presented and the writer's opinion (cultures are becoming more alike) is clear and consistent. Body 2 develops a subtle argument: even promoted traditions are changed, and those that cannot be sold disappear. The reference to endangered languages supports the claim without inventing statistics.",
          cc: "'However, the traditions that become globally popular are usually adapted…' answers Body 1 directly. 'More importantly' signals a stronger second point, and 'therefore' leads to a clear concluding sentence. Paragraphing is ideal.",
          lr: "Precise and sophisticated: 'adapted to suit international tastes', 'distinctive', 'remixed', 'aspire to similar lifestyles', 'endangered', 'reshape daily life'.",
          gra: "A full range: passive structures ('may be watched', 'are gradually disappearing'), 'what made them distinctive', 'cannot easily be sold to…', present perfect ('has warned'). Fully accurate.",
        },
      },
    ],
  },
  {
    id: "t2-discussion-09",
    task: 2,
    type: "discussion",
    topic: "government",
    title: "Space exploration or problems on Earth?",
    prompt:
      "Some people think that governments should spend money on exploring outer space. Others believe that this money should be spent on solving problems on Earth.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "Earth first: poverty, health, climate are urgent. Space: brings technology (satellites, weather forecasting), science and inspiration; space budgets are small.",
        "Opinion: continue space spending, because it helps solve problems on Earth too.",
      ],
      thesis:
        "Problems on Earth must come first, but space exploration deserves continued funding, because much of it directly helps to solve those problems.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Earth first: urgent needs.", develop: ["Example: a rocket launch vs hospitals and clean water."] },
        { role: "Body 2", idea: "Space helps Earth (my view).", develop: ["Example: satellites for weather, disaster warnings, climate monitoring.", "Point: space budgets are a small share of spending."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["space programmes", "satellites", "climate monitoring", "a tiny fraction of the budget", "pressing problems", "technological breakthroughs"],
    },
    samples: [
      {
        approach: "Opinion: space research helps Earth",
        text: `Space programmes cost governments billions of dollars, and while some people believe this spending is worthwhile, others feel the money would be better used to solve problems on Earth. In my opinion, although pressing problems such as poverty and disease deserve priority, space exploration should continue to receive funding because it often helps to solve those very problems.

Those who oppose space spending argue that it is wrong to send rockets into orbit while people on Earth lack food, clean water and medical care. The money used for a single mission could build hospitals or schools in some of the world's poorest regions, which would improve millions of lives immediately. From this point of view, exploring distant planets is a luxury that humanity cannot yet afford, and governments should focus on the needs of the people they represent.

However, this argument assumes that space research and life on Earth are separate, when in reality they are closely linked. Satellites developed through space programmes now allow meteorologists to predict typhoons and floods days in advance, giving coastal communities time to evacuate and saving countless lives. Satellites also monitor melting ice, deforestation and rising sea levels, providing the data that scientists need to understand climate change. In addition, many technologies first created for space travel, such as improved water filters and medical imaging, have later been used in everyday life. Since space budgets are usually only a small part of government spending, cutting them would free relatively little money while losing these considerable benefits.

In conclusion, while solving urgent problems on Earth must remain the main priority, I believe that funding space exploration is justified, as it provides knowledge and technology that make life on Earth safer and better.`,
        notes: {
          ta: "Both views are clearly discussed, and the writer's opinion is precise: Earth's problems come first, but space funding should continue because it helps those problems. Body 2 develops this single idea with several specific, accurate examples (weather prediction, climate monitoring, spin-off technologies).",
          cc: "Body 2 opens with a strong rebuttal: 'this argument assumes that space research and life on Earth are separate, when in reality they are closely linked'. This links the paragraphs logically and frames all the examples that follow. Linking is accurate and varied.",
          lr: "Accurate and specific: 'pressing problems', 'send rockets into orbit', 'meteorologists', 'evacuate', 'deforestation', 'medical imaging', 'considerable benefits'.",
          gra: "Complex sentences are flexible: participle clauses ('giving coastal communities time to evacuate and saving countless lives'), 'when in reality…', present perfect passive ('have later been used'), 'Since…'. No errors.",
        },
      },
      {
        approach: "Opinion: Earth's problems first",
        text: `Governments around the world spend large sums on space exploration, and there is debate about whether this is a sensible use of public money. Some people believe it is essential for scientific progress, while others argue that the money should be spent on problems here on Earth. Although space research has produced some valuable benefits, I believe that, for now, governments should give clear priority to problems on Earth.

Supporters of space exploration argue that it expands human knowledge and drives innovation. Missions to other planets help scientists to understand how the universe and our own planet developed, and the challenge of building spacecraft has led to advances in materials, computing and communications. Some also argue that, in the very long term, humans may need to live on other planets if Earth becomes uninhabitable. For these reasons, they see space programmes as an investment in the future of humanity.

However, many of the problems facing the world today are both urgent and solvable with existing knowledge. Millions of children still die each year from diseases that can be prevented with cheap vaccines and clean water, and climate change is already causing droughts and floods that destroy homes and harvests. Every dollar spent on sending humans to Mars is a dollar not spent on these problems, and the results of space missions may take decades to bring practical benefits, whereas money spent on vaccines or flood defences saves lives within months. It also seems unwise to prepare to live on another planet while failing to protect the one we already have. Useful activities such as weather satellites can continue, but ambitious crewed missions should wait.

In conclusion, although space exploration has scientific value, I believe that governments should focus their limited resources on the pressing problems of people on Earth before investing heavily in exploring space.`,
        notes: {
          ta: "Both views are discussed fairly, and the writer's position (Earth first, while allowing useful activities like weather satellites) is clear, precise and consistent. Body 2 develops one central argument (urgent, solvable problems vs slow, uncertain benefits) with a clear comparison of time scales.",
          cc: "The comparison 'Every dollar spent on… is a dollar not spent on…' creates strong logical cohesion. 'whereas' contrasts time scales clearly. The final two sentences of Body 2 link back to Body 1 (living on another planet) and refine the position.",
          lr: "Precise and varied: 'drives innovation', 'uninhabitable', 'solvable with existing knowledge', 'harvests', 'flood defences', 'crewed missions', 'limited resources'.",
          gra: "Wide range: conditional 'if Earth becomes uninhabitable', relative clauses, parallel structure, 'It also seems unwise to… while failing to…'. All accurate.",
        },
      },
    ],
  },
  {
    id: "t2-discussion-10",
    task: 2,
    type: "discussion",
    topic: "cities",
    title: "Where to build new homes",
    prompt:
      "Some people believe that new houses should be built in the countryside to meet the growing demand for housing. Others think that new homes should be built on unused land and empty buildings within cities.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        DISCUSS_THINKING,
        "Countryside: cheaper land, bigger homes, gardens, quick to build. City: protects farmland and nature, uses existing transport and services, shorter commutes.",
        "Opinion: build in cities first.",
      ],
      thesis:
        "Building in the countryside is quicker and cheaper, but I believe new homes should be built within cities first, because this protects green land and uses existing transport and services.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Countryside: cheap land, space, fast construction.", develop: ["Example: a large estate of family houses with gardens."] },
        { role: "Body 2", idea: "City land (my view): protects nature, uses infrastructure.", develop: ["Example: an old factory converted into flats near a metro line.", "Result: no long car commutes; living city centres."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["housing shortage", "greenfield sites", "brownfield sites", "urban sprawl", "existing infrastructure", "commute", "convert into flats"],
    },
    samples: [
      {
        approach: "Opinion: build in cities first",
        text: `As populations grow, many countries face a serious housing shortage, and there is disagreement about where new homes should be built. Some people support building on open land in the countryside, while others believe that unused land and empty buildings inside cities should be developed first. In my view, the second approach is far better for both the environment and the people who will live in the new homes.

Those who favour building in the countryside point out that land there is cheaper and more plentiful. Developers can quickly build large estates of family houses with gardens, which many people prefer to small city flats, and the lower cost of land can make these homes more affordable. Building on open fields is also simpler than working on old city sites, which may need to be cleaned of pollution or cleared of existing structures before construction can begin.

However, building in the countryside has hidden costs that are often ignored. Every new estate on farmland or forest destroys natural habitats and reduces the land available for growing food, and once this land is covered with concrete, it is almost never returned to nature. Moreover, people who live far from city centres usually depend on cars to reach work, schools and shops, which leads to long commutes, traffic congestion and higher emissions. Developing unused land within cities avoids these problems. An old factory site next to a metro line, for example, can be turned into apartments whose residents can walk to the shops and take public transport to work, using roads, schools and hospitals that already exist. This also brings life back to neglected parts of the city.

In conclusion, although building in the countryside is cheaper and faster, I believe new homes should be built within cities wherever possible, as this protects green land and makes better use of existing infrastructure.`,
        notes: {
          ta: "Both views are clearly explained, and the writer's opinion is stated at the start and supported throughout. Body 2 develops one idea (the hidden costs of countryside building and the advantages of city sites) through a logical chain and a precise example (the old factory next to a metro line).",
          cc: "'However, building in the countryside has hidden costs that are often ignored' links Body 2 to Body 1 and frames the argument. The paragraph moves from problems to solution ('Developing unused land within cities avoids these problems'). Referencing is clear throughout.",
          lr: "Accurate planning vocabulary: 'housing shortage', 'large estates', 'cleared of existing structures', 'natural habitats', 'covered with concrete', 'neglected parts of the city', 'existing infrastructure'.",
          gra: "Complex sentences used flexibly: passive infinitives ('need to be cleaned of pollution'), 'once this land is covered…', 'whose residents can walk…', participle clause ('using roads, schools and hospitals that already exist'). Error-free.",
        },
      },
      {
        approach: "Opinion: a mix, with planned countryside towns",
        text: `Rising demand for housing has led to a debate about whether new homes should be built on open land outside cities or on empty sites within them. While I agree that unused urban land should be developed wherever possible, I believe that cities alone cannot provide enough homes, so carefully planned new towns in the countryside are also necessary.

Supporters of urban development argue that cities already have the roads, public transport, schools and hospitals that residents need. Building on empty plots and converting abandoned offices into flats makes efficient use of this infrastructure and protects farmland and wildlife from development. It also allows residents to live close to their workplaces, reducing commuting time and pollution. For these reasons, many planners believe that city land should always be the first choice.

The difficulty is that suitable urban sites are limited and often expensive to develop. Many empty plots in cities are polluted by former industry and must be cleaned at great cost, and converting old buildings into homes can be complicated. As a result, flats built on such sites are frequently too expensive for young families and key workers such as nurses and teachers. This is why, in my opinion, some building in the countryside is unavoidable. The key is to do it well. Instead of scattered estates that force everyone to drive, governments could plan compact new towns around a railway station, with their own schools, shops and green spaces. Such towns would offer affordable homes and a good quality of life while limiting the damage to the surrounding countryside.

In conclusion, both urban and rural land have a role to play in meeting housing demand, but I believe that developing city sites first and then building well-planned towns in the countryside is the most realistic solution.`,
        notes: {
          ta: "Both views are discussed and the writer's opinion is a clearly defined middle position (city land first, plus planned new towns). The argument is logical: urban sites are limited and expensive → homes become unaffordable → some rural building is unavoidable → so do it well. This shows clear, rigorous reasoning.",
          cc: "'The difficulty is that…' introduces Body 2 naturally. Cause-and-effect links ('As a result', 'This is why') make the reasoning easy to follow. 'The key is to do it well' is a short sentence that signals the turn from problem to solution.",
          lr: "Precise and varied: 'empty plots', 'abandoned offices', 'former industry', 'key workers', 'scattered estates', 'compact new towns', 'limiting the damage'.",
          gra: "A full range with accuracy: passive forms ('are polluted', 'must be cleaned'), gerund subjects, 'Instead of scattered estates that force everyone to drive…', 'while limiting…'. No errors.",
        },
      },
    ],
  },
];
