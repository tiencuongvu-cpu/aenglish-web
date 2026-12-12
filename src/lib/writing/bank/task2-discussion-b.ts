import type { Task2Prompt } from "../types";

export const TASK2_DISCUSSION_B: Task2Prompt[] = [
  {
    id: "t2-discussion-11",
    task: 2,
    type: "discussion",
    topic: "education",
    title: "Competition or cooperation at school?",
    prompt: "Some people believe that children should be taught to compete at school. Others think that it is more important to teach them to cooperate.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        "Two views: competition vs cooperation. You must explain BOTH fairly, then give your view clearly (in the introduction AND conclusion).",
        "Give each view its strongest reason, not a weak version. Competition: motivation, preparation for a competitive world. Cooperation: teamwork, wellbeing, how modern work is done.",
        "Your opinion can favour one side or combine them, but it must be specific (e.g. cooperation as the base, competition in limited forms).",
      ],
      thesis: "Cooperation should be the foundation of school life, with competition used in limited, low-stakes ways, because most real achievements depend on teamwork.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase both views; give your opinion.", develop: [] },
        { role: "Body 1", idea: "View 1: competition motivates and prepares children for adult life.", develop: ["Example: a spelling contest or sports day pushes children to improve.", "Exams and jobs are competitive."] },
        { role: "Body 2", idea: "View 2 + own opinion: cooperation matters more.", develop: ["Explain: modern work and science are collaborative; constant ranking harms weaker pupils.", "Example: a group project where each pupil has a role.", "Own view: cooperation first, competition in moderation."] },
        { role: "Conclusion", idea: "Restate both views and your opinion.", develop: [] },
      ],
      language: ["a competitive spirit", "push themselves", "collaborate", "teamwork", "rankings", "low-stakes", "learn from one another"],
    },
    samples: [
      {
        approach: "Opinion: cooperation first, limited competition",
        text: `Educators have long disagreed about whether schools should encourage children to compete with one another or to work together. While some argue that competition prepares pupils for a demanding world, I believe cooperation should be the foundation of school life, with competition playing a smaller, carefully limited role.

Those who favour competition argue that it motivates children to work harder. A pupil who wants to win a spelling contest or a race on sports day has a clear reason to practise, and many children discover that they are capable of more than they thought when they are pushed by others. Supporters also point out that adult life is competitive: students compete for university places, graduates for jobs and companies for customers. From this perspective, a school that removes competition leaves children unprepared for the challenges they will inevitably face.

However, I believe that cooperation is the more important lesson, for two reasons. First, most significant achievements in the modern world are the result of teamwork. Scientists work in research groups, engineers in project teams and doctors alongside nurses and specialists, so the ability to share ideas, divide tasks and resolve disagreements is essential in almost every career. Group projects at school, in which each pupil has a defined role and the team succeeds or fails together, build exactly these skills. Second, constant competition can harm the very pupils who most need encouragement. When children are regularly ranked against each other, those near the bottom often decide that they are simply 'not clever' and stop trying. Competition can still be valuable, but in low-stakes forms such as class quizzes or sports, where the aim is to enjoy the challenge and improve on one's own previous performance.

In conclusion, although competition can motivate some children and reflects aspects of adult life, I am convinced that teaching children to cooperate is more important, as teamwork underpins success in most careers and protects the confidence of every learner.`,
        notes: {
          ta: "Both views are presented fairly with their strongest arguments, and the writer's opinion is clear in the introduction, developed with two reasons in Body 2, and restated in the conclusion. The opinion is nuanced (cooperation first, limited competition) and fully justified.",
          cc: "Clear structure: View 1 in Body 1, View 2 + opinion in Body 2 with 'First… Second…'. Cohesion is achieved through reference ('From this perspective', 'exactly these skills', 'the very pupils') rather than mechanical linkers.",
          lr: "Natural and precise: 'a demanding world', 'pushed by others', 'inevitably face', 'divide tasks and resolve disagreements', 'a defined role', 'low-stakes forms', 'underpins success'.",
          gra: "Accurate range: ellipsis ('graduates for jobs and companies for customers'), relative clause with 'in which', 'When children are regularly ranked…, those near the bottom often…', and comparatives. No errors.",
        },
        study: {
          grammar: [
            ["Ellipsis to avoid repeating the verb", "students compete for university places, graduates for jobs and companies for customers", "Leave out 'compete' after the first clause: elegant and concise."],
            ["'From this perspective' to summarise a view", "From this perspective, a school that removes competition leaves children unprepared", "Ends the paragraph by showing the logic of the view you are describing."],
            ["'the very' for emphasis", "constant competition can harm the very pupils who most need encouragement", "Highlights an irony in the opposing view."],
          ],
          vocab: [
            ["inevitably", "in a way that cannot be avoided"],
            ["resolve", "find an answer to a problem or disagreement"],
            ["ranked", "put in order according to results"],
            ["low-stakes", "not having serious consequences"],
            ["underpins", "forms the base that supports something"],
          ],
          phrases: ["a demanding world", "pushed by others", "divide tasks", "resolve disagreements", "a defined role", "improve on one's own previous performance"],
          sentences: ["First, most significant achievements in the modern world are the result of teamwork.", "When children are regularly ranked against each other, those near the bottom often decide that they are simply 'not clever' and stop trying."],
        },
      },
      {
        approach: "Opinion: both, because they depend on each other",
        text: `Opinions are divided on whether schools should focus on teaching children to compete or to cooperate. In my view, this is a false choice: schools should teach both, because the most valuable form of competition is between teams, and successful cooperation often depends on the motivation that competition provides.

People who emphasise cooperation believe that schools should prepare children for a world in which problems are solved collectively. They argue that pupils who constantly compete for marks and prizes may become selfish, unwilling to share ideas in case others benefit, and anxious about failure. A classroom built on cooperation, by contrast, allows stronger pupils to help weaker ones, which deepens both groups' understanding, and creates a supportive atmosphere in which children feel safe to make mistakes.

Those who favour competition argue that striving to be the best brings out effort and excellence. Athletes, musicians and students all tend to perform better when there is something at stake, and learning to lose gracefully is itself an important lesson. In my opinion, however, the two approaches are most powerful when they are combined. In a school science fair, for example, small teams compete to design the best experiment. Within each team, pupils must cooperate closely, listening to each other's ideas and dividing the work, while the competition with other teams gives them a reason to aim high. This mirrors the adult world, where companies compete in the market but employees succeed by working together. Children who experience this balance learn that cooperation and competition are not opposites but partners.

In conclusion, while some stress the dangers of competition and others its benefits, I believe schools should teach children both, ideally through team-based challenges in which they compete together rather than against each other.`,
        notes: {
          ta: "Both views are explained with relevant reasons, and the writer's opinion (a combination, through team competition) is stated in the introduction, illustrated with a well-chosen example, connected to adult life and restated in the conclusion. The position is original and fully developed.",
          cc: "The essay presents View 2 first, then View 1 with the writer's opinion, which is a flexible, logical choice. The pivot 'In my opinion, however, the two approaches are most powerful when they are combined' leads into a clear example and a generalisation.",
          lr: "Varied and precise: 'a false choice', 'solved collectively', 'deepens both groups' understanding', 'striving to be the best', 'something at stake', 'lose gracefully', 'mirrors the adult world', 'not opposites but partners'.",
          gra: "Accurate, sophisticated grammar: 'in case others benefit', reduced relative clauses ('A classroom built on cooperation'), participle phrases ('listening to each other's ideas…'), and 'not… but…'. Error-free.",
        },
        study: {
          grammar: [
            ["'in case' for a precaution", "unwilling to share ideas in case others benefit", "'in case' = because something might happen."],
            ["Reduced relative clause (past participle)", "A classroom built on cooperation, by contrast, allows stronger pupils to help weaker ones", "'built on…' = 'which is built on…'. Shorter and more formal."],
            ["'not X but Y' for a final insight", "cooperation and competition are not opposites but partners", "Ends a paragraph with a memorable conclusion."],
          ],
          vocab: [
            ["collectively", "by a group together"],
            ["striving", "trying very hard"],
            ["gracefully", "in a calm, polite way"],
            ["mirrors", "is very similar to; reflects"],
            ["atmosphere", "the feeling or mood of a place"],
          ],
          phrases: ["a false choice", "solved collectively", "a supportive atmosphere", "something at stake", "lose gracefully", "aim high"],
          idioms: [["at stake", "that can be won or lost"]],
          sentences: ["In my view, this is a false choice: schools should teach both", "Children who experience this balance learn that cooperation and competition are not opposites but partners."],
        },
      },
    ],
  },
  {
    id: "t2-discussion-12",
    task: 2,
    type: "discussion",
    topic: "society",
    title: "Organised activities or free play?",
    prompt: "Some parents fill their children's free time with organised activities such as music lessons, sports clubs and extra classes. Others believe children need plenty of unstructured free time to play.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        "Two views: organised activities (skills, safety, opportunities) vs free play (creativity, independence, rest).",
        "Your opinion should say how much of each and why, using what children actually gain.",
      ],
      thesis: "Children benefit from one or two organised activities, but free play should take up most of their spare time, because it develops independence and creativity that adults cannot schedule.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "Organised activities: skills, discipline, safe supervision, opportunities.", develop: ["Example: piano lessons, football club."] },
        { role: "Body 2", idea: "Free play + opinion.", develop: ["Creativity, solving disputes, boredom leads to invention, rest.", "Example: children inventing a game in the park."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["structured activities", "unstructured play", "a packed schedule", "self-discipline", "use their imagination", "burnout", "independence"],
    },
    samples: [
      {
        approach: "Opinion: mostly free play, a few activities",
        text: `Many parents today plan their children's evenings and weekends around lessons, clubs and tutoring, while others prefer to leave them free to play. Both approaches have merit, but I believe children are best served by one or two organised activities, with most of their free time left unstructured.

Parents who favour organised activities want to give their children skills and opportunities. A child who has piano lessons each week or trains with a football club learns not only a specific skill but also self-discipline, since progress requires regular practice even when they would rather do something else. These activities also introduce children to coaches and friends outside school, and they take place in a supervised setting, which reassures parents who worry about safety. Some parents believe, too, that an impressive record of achievements will help their children win places at good schools and universities later on.

Nevertheless, I think unstructured play deserves far more time than it usually receives. When children play freely, they decide what to do, invent the rules and settle disagreements without an adult to referee. A group of children who turn a pile of boxes into a spaceship are practising imagination, negotiation and problem-solving at the same time. Even boredom is useful, because it pushes children to find their own entertainment rather than waiting to be told what to do. In contrast, a child whose every hour is scheduled may become skilled at following instructions but less able to organise their own time. A packed timetable can also leave children exhausted, with little time for rest or simply for being with their families. One or two activities that a child genuinely enjoys provide the benefits of structure without these costs.

In conclusion, while organised activities can teach valuable skills and discipline, I believe children should spend most of their free time in unstructured play, which develops independence and creativity in a way that no timetable can.`,
        notes: {
          ta: "Both views are discussed fairly with convincing reasons, and the writer's opinion (balance weighted towards free play) is clear and consistent. Body 2 explains specifically what free play develops and why over-scheduling has costs, which fully justifies the opinion.",
          cc: "Well organised: View 1 in Body 1, View 2 + opinion in Body 2, introduced by 'Nevertheless, I think…'. Ideas within paragraphs are linked naturally ('since', 'too', 'Even boredom is useful, because…', 'In contrast').",
          lr: "Precise, idiomatic vocabulary: 'best served by', 'self-discipline', 'a supervised setting', 'settle disagreements', 'without an adult to referee', 'negotiation', 'a packed timetable'.",
          gra: "Accurate, varied grammar: 'not only… but also…', relative clauses ('whose every hour is scheduled'), 'would rather', gerunds after prepositions, and passive ('with most of their free time left unstructured'). Error-free.",
        },
        study: {
          grammar: [
            ["'with' + noun + past participle", "with most of their free time left unstructured", "Adds a condition or detail at the end of a sentence in a compact way."],
            ["'whose' + noun in a relative clause", "a child whose every hour is scheduled may become skilled at following instructions", "Use 'whose' to show possession inside a relative clause."],
            ["'not only … but also …'", "learns not only a specific skill but also self-discipline", "Adds a second, less obvious benefit."],
          ],
          vocab: [
            ["merit", "good qualities; value"],
            ["reassures", "makes someone feel less worried"],
            ["referee", "act as a judge in a game or argument"],
            ["negotiation", "discussion to reach an agreement"],
            ["unstructured", "without a fixed plan or organisation"],
          ],
          phrases: ["have merit", "best served by", "a supervised setting", "settle disagreements", "a packed timetable", "deserves far more time than it usually receives"],
          sentences: ["Even boredom is useful, because it pushes children to find their own entertainment rather than waiting to be told what to do.", "A group of children who turn a pile of boxes into a spaceship are practising imagination, negotiation and problem-solving at the same time."],
        },
      },
      {
        approach: "Opinion: organised activities, chosen by the child",
        text: `How children should spend their free time is a common source of debate among parents. Some fill their children's week with lessons and clubs, whereas others believe children need long periods of free play. In my opinion, regular organised activities are more beneficial, as long as children help to choose them.

Supporters of unstructured play believe that childhood should be a time of freedom. They argue that children who play without adult direction develop imagination and learn to make their own decisions, and that a busy schedule of lessons can create stress at a young age. These are reasonable concerns, particularly when children are pushed into activities that they dislike simply because their parents believe the activities will look impressive in the future.

However, I believe that well-chosen organised activities offer benefits that free time rarely provides. In many modern cities, free time does not mean playing outside with friends, as it might have done in the past; for many children it means hours in front of a screen. A swimming club or a drama group, by contrast, gets children moving, talking and creating with others. Organised activities also teach children something that play alone cannot: the satisfaction of improving step by step through effort. A child who struggles to play a simple tune on the violin but performs a full piece at a concert a year later learns that persistence pays off, a lesson that will help them in every area of life. The key is choice. If children try several activities and continue with the ones they enjoy, these activities become a source of pride rather than pressure.

In conclusion, although free play has value and over-scheduling should be avoided, I believe children gain more from organised activities, provided that they have a real say in which activities they do.`,
        notes: {
          ta: "Both views are explained, with the free-play view given a fair and specific treatment. The writer's opinion (organised activities, with the child's choice) is clear throughout and supported with a realistic argument about screens and a strong example about persistence.",
          cc: "Clear structure with View 1 (free play) first and View 2 + opinion second. The contrast 'as it might have done in the past; for many children it means…' and the final 'The key is choice' create logical, cohesive development.",
          lr: "Natural, precise: 'without adult direction', 'pushed into activities', 'gets children moving', 'improving step by step', 'persistence pays off', 'a source of pride rather than pressure', 'a real say'.",
          gra: "Accurate and varied: 'as it might have done in the past' (modal perfect), appositive ('a lesson that will help them…'), conditionals, and noun clauses ('How children should spend their free time is…'). Error-free.",
        },
        study: {
          grammar: [
            ["Noun clause as subject", "How children should spend their free time is a common source of debate among parents", "Starts the essay with the question itself as the subject."],
            ["Modal perfect 'might have done' for past possibility", "as it might have done in the past", "Compares present reality with a possible past situation."],
            ["Appositive after a comma to sum up", "learns that persistence pays off, a lesson that will help them in every area of life", "Turns an example into a general lesson."],
          ],
          vocab: [
            ["over-scheduling", "planning too many activities in someone's time"],
            ["persistence", "continuing to try even when it is difficult"],
            ["satisfaction", "a good feeling when you achieve something"],
            ["direction", "instructions or guidance"],
            ["struggles", "tries hard but finds it difficult"],
          ],
          phrases: ["a common source of debate", "without adult direction", "pushed into activities", "improving step by step", "a source of pride rather than pressure", "a real say"],
          idioms: [["pays off", "brings good results in the end"], ["a real say", "real influence in a decision"]],
          sentences: ["Organised activities also teach children something that play alone cannot: the satisfaction of improving step by step through effort.", "The key is choice."],
        },
      },
    ],
  },
  {
    id: "t2-discussion-13",
    task: 2,
    type: "discussion",
    topic: "cities",
    title: "City or countryside for children?",
    prompt: "Some people think that a big city is the best place for children to grow up. Others believe that the countryside is better.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        "City: schools, services, diversity, opportunities. Countryside: space, nature, safety, community, health.",
        "Keep the focus on CHILDREN growing up, not adults' jobs or housing.",
        "A thoughtful opinion may depend on age: countryside for early childhood, city access for teenagers.",
      ],
      thesis: "The countryside offers a healthier early childhood, but teenagers gain more from a city's opportunities, so the ideal is countryside life with good access to urban education.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "City: schools, activities, diversity.", develop: ["Example: specialist schools, museums, meeting people from many backgrounds."] },
        { role: "Body 2", idea: "Countryside + own view.", develop: ["Space, nature, clean air, independence (walking to school safely).", "Opinion by age."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["urban areas", "rural areas", "open space", "a close-knit community", "access to facilities", "diverse", "independence"],
    },
    samples: [
      {
        approach: "Opinion: depends on age",
        text: `Parents who are deciding where to raise a family often face a choice between the opportunities of a large city and the peace of the countryside. While both environments have clear advantages, I believe the countryside is better for young children, whereas teenagers benefit more from the resources of a city.

Supporters of city life emphasise the opportunities it offers. Large cities usually have a wider choice of schools, including specialist ones for subjects such as music or science, as well as museums, libraries and sports facilities that small villages cannot afford. Growing up in a city also exposes children to people from many different cultures, religions and social backgrounds, which can make them more open-minded and better prepared for a globalised world. For a teenager who wants to study a particular subject in depth or join a competitive sports team, these advantages can be decisive.

Those who prefer the countryside point to the quality of everyday childhood. Children in rural areas typically have more space to play outdoors, cleaner air and closer contact with nature, all of which support physical health. Village communities are often close-knit, so neighbours know each other's children, and young people can walk or cycle to school safely from an early age, gaining a sense of independence that is rare in crowded cities with heavy traffic. In my view, these benefits matter most in early childhood, when play, health and security are a child's most important needs. As children grow older, however, their need for educational choice and new experiences increases, and the limitations of rural life become more significant.

In conclusion, both cities and the countryside have much to offer children, but I believe the ideal upbringing combines a rural early childhood with access to the schools and opportunities of a city during the teenage years.`,
        notes: {
          ta: "Both views are presented with relevant reasons focused on children, as the question requires. The opinion (it depends on age) is clear in the introduction, explained at the end of Body 2 with a logical justification, and restated in the conclusion.",
          cc: "Logical structure with each view in its own paragraph and the opinion integrated where it arises naturally. Time-based linking ('In my view, these benefits matter most in early childhood… As children grow older, however…') creates clear progression.",
          lr: "Precise, varied vocabulary: 'exposes children to', 'open-minded', 'a globalised world', 'decisive', 'close-knit', 'a sense of independence', 'the ideal upbringing'.",
          gra: "Accurate, flexible grammar: participle phrase ('gaining a sense of independence that…'), 'all of which support…', relative clause with 'when', and comparative structures. No errors.",
        },
        study: {
          grammar: [
            ["'all of which' to comment on a list", "more space to play outdoors, cleaner air and closer contact with nature, all of which support physical health", "Links a list of examples to one shared result."],
            ["Participle clause showing a result", "young people can walk or cycle to school safely from an early age, gaining a sense of independence that is rare in crowded cities", "The '-ing' clause explains what the action gives children."],
            ["Relative clause with 'when'", "these benefits matter most in early childhood, when play, health and security are a child's most important needs", "Adds an explanation about a time period."],
          ],
          vocab: [
            ["exposes", "lets someone experience something new"],
            ["decisive", "very important in deciding the result"],
            ["close-knit", "with members who know and support each other well"],
            ["limitations", "things that restrict what is possible"],
            ["upbringing", "the way a child is raised"],
          ],
          phrases: ["raise a family", "exposes children to", "a globalised world", "closer contact with nature", "a sense of independence", "the ideal upbringing"],
          sentences: ["In my view, these benefits matter most in early childhood, when play, health and security are a child's most important needs.", "For a teenager who wants to study a particular subject in depth or join a competitive sports team, these advantages can be decisive."],
        },
      },
      {
        approach: "Opinion: the city is better",
        text: `There is a long-standing debate about whether children are better off growing up in a large city or in the countryside. Although rural life has undeniable attractions, I believe a big city generally offers children a better start in life, mainly because of the educational and social opportunities it provides.

People who favour the countryside often describe an idyllic childhood of fresh air, open fields and freedom. Children can play outside for hours, learn about animals and plants first-hand and grow up in small communities where everyone looks out for one another. Rural areas are also usually quieter and less polluted, and they may feel safer for parents who worry about traffic and crime.

However, I believe these advantages are outweighed by what cities can offer. The most important is education. In rural areas, schools are often small, with limited subject choices and difficulty attracting specialist teachers, and the nearest secondary school may be an hour's journey away. A child in a city can usually choose from several schools and can easily attend extra classes, libraries and science centres. Cities also offer a far wider range of activities, from orchestras and coding clubs to swimming pools and theatres, allowing children to discover talents they might never have known they had. Furthermore, meeting people from different backgrounds every day teaches children to understand and respect differences, which is increasingly important in a connected world. Many of the countryside's benefits, such as parks and outdoor activities, can also be found in a well-planned city, whereas the educational resources of a city cannot easily be recreated in a village.

In conclusion, while the countryside offers peace and natural beauty, I believe cities are a better place for children to grow up, since they provide the educational choice, activities and diversity that help young people reach their potential.`,
        notes: {
          ta: "Both views are presented, with the countryside view described fairly and vividly. The writer's opinion (the city) is clear and consistent, supported by three linked advantages and a decisive comparison: the countryside's benefits can be found in cities, but not the reverse.",
          cc: "Logical organisation with an effective final argument in Body 2 ('Many of the countryside's benefits… whereas…'). Cohesive devices are varied and appropriate ('The most important is education', 'Furthermore', 'whereas').",
          lr: "Precise and natural vocabulary: 'idyllic', 'first-hand', 'looks out for one another', 'limited subject choices', 'attracting specialist teachers', 'discover talents', 'reach their potential'.",
          gra: "Range and accuracy: modal perfect in a relative clause ('talents they might never have known they had'), participle clause ('allowing children to discover…'), passive with modal ('cannot easily be recreated'). Error-free.",
        },
        study: {
          grammar: [
            ["Complex relative clause with modal perfect", "allowing children to discover talents they might never have known they had", "Shows advanced control: 'might never have known' = it was possible that they never knew."],
            ["'whereas' for a decisive contrast", "Many of the countryside's benefits… can also be found in a well-planned city, whereas the educational resources of a city cannot easily be recreated in a village", "A powerful way to show that one side is stronger."],
            ["'better off' + -ing", "whether children are better off growing up in a large city or in the countryside", "'be better off' = be in a better situation."],
          ],
          vocab: [
            ["undeniable", "clearly true"],
            ["idyllic", "extremely pleasant and peaceful"],
            ["first-hand", "from your own experience, not from others"],
            ["outweighed", "less important than something else"],
            ["potential", "the ability to develop and succeed in the future"],
          ],
          phrases: ["a better start in life", "first-hand", "looks out for one another", "attracting specialist teachers", "discover talents", "reach their potential"],
          idioms: [["looks out for one another", "look out for someone = take care of and protect someone"]],
          sentences: ["However, I believe these advantages are outweighed by what cities can offer.", "Many of the countryside's benefits, such as parks and outdoor activities, can also be found in a well-planned city, whereas the educational resources of a city cannot easily be recreated in a village."],
        },
      },
    ],
  },
  {
    id: "t2-discussion-14",
    task: 2,
    type: "discussion",
    topic: "education",
    title: "Is history still worth studying?",
    prompt: "Some people think that studying history is important. Others believe that schools should focus on subjects that prepare students for the future, such as science and technology.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        "View 1: history matters (understanding society, identity, avoiding past mistakes, critical thinking). View 2: STEM for jobs and the economy.",
        "Avoid a false opposition: history teaches skills the future needs (evaluating sources, judging evidence).",
      ],
      thesis: "Science and technology deserve a central place, but history should remain compulsory, because it teaches students to judge evidence and understand the societies they will help to shape.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "STEM view: jobs, economy, urgent problems.", develop: [] },
        { role: "Body 2", idea: "History + opinion: evaluating sources, understanding the present.", develop: ["Example: comparing two accounts of an event → spotting misinformation today."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["the job market", "a knowledge economy", "learn from the past", "evaluate sources", "national identity", "informed citizens", "historical context"],
    },
    samples: [
      {
        approach: "Opinion: keep history compulsory alongside science",
        text: `As technology transforms the economy, some people argue that schools should concentrate on subjects such as science and computing, while others insist that history remains essential. In my view, science and technology deserve a central place in the curriculum, but history should still be taught to all students, because it develops skills and understanding that the future will demand just as much.

Those who favour science and technology make a persuasive case. Many of the fastest-growing careers, from software engineering to renewable energy, require strong scientific and mathematical foundations, and countries that want to compete in a knowledge economy need large numbers of skilled graduates in these fields. In addition, the most urgent challenges facing humanity, such as climate change and new diseases, will largely be solved through scientific research. From this point of view, every hour spent on the past is an hour not spent preparing for the future.

However, I believe this view underestimates what history teaches. Studying history is not simply memorising dates; it involves comparing different accounts of events, asking who wrote them and why, and reaching conclusions based on evidence. A student who has learned to compare a government announcement with a soldier's letter from the same war is far better equipped to recognise propaganda and misinformation online, a skill that is becoming more valuable in the digital age. History also explains how the present came to be. Debates about borders, inequality or international conflicts are impossible to understand without knowing their background, and citizens who lack this knowledge are more easily misled by simple slogans. A society full of skilled engineers who cannot think critically about power and politics would be poorly prepared for the future, however advanced its technology.

In conclusion, while science and technology are vital for economic progress, I believe history must remain part of every student's education, since it trains them to evaluate evidence and to understand the world they will shape.`,
        notes: {
          ta: "Both views are discussed with strong, relevant reasons, and the opinion (STEM central, history compulsory) is clear and consistent. Body 2 refutes the idea that history is backward-looking by explaining concrete, future-relevant skills, which makes the opinion highly persuasive.",
          cc: "Paragraphs are logically ordered and linked. 'From this point of view…' summarises View 1 neatly; 'However, I believe this view underestimates…' introduces the opinion. Sentences progress from claim to example to wider implication.",
          lr: "Precise, sophisticated vocabulary: 'persuasive case', 'a knowledge economy', 'underestimates', 'better equipped to recognise propaganda', 'misled by simple slogans', 'however advanced its technology'.",
          gra: "Highly varied and accurate: gerund subjects ('Studying history is not simply memorising dates'), indirect questions ('asking who wrote them and why'), passive ('are more easily misled'), and concessive 'however advanced'. No errors.",
        },
        study: {
          grammar: [
            ["Indirect question inside a list", "comparing different accounts of events, asking who wrote them and why, and reaching conclusions based on evidence", "Indirect questions use normal word order: 'who wrote them', not 'who did write them'."],
            ["'However' + adjective for concession", "would be poorly prepared for the future, however advanced its technology", "Means 'even if its technology is very advanced'."],
            ["Parallel 'every hour … is an hour not …'", "every hour spent on the past is an hour not spent preparing for the future", "A clear, persuasive way to express the opposing view."],
          ],
          vocab: [
            ["persuasive", "able to make people believe something"],
            ["underestimates", "thinks something is smaller or less important than it really is"],
            ["equipped", "having the skills or tools needed"],
            ["propaganda", "information used to make people support a political view, often misleading"],
            ["slogans", "short, easily remembered phrases used in politics or advertising"],
          ],
          phrases: ["make a persuasive case", "a knowledge economy", "better equipped to recognise", "how the present came to be", "misled by simple slogans", "evaluate evidence"],
          sentences: ["Studying history is not simply memorising dates; it involves comparing different accounts of events, asking who wrote them and why, and reaching conclusions based on evidence.", "From this point of view, every hour spent on the past is an hour not spent preparing for the future."],
        },
      },
      {
        approach: "Opinion: prioritise future subjects, teach history differently",
        text: `There is ongoing debate about whether schools should continue to give history a significant place in the timetable or devote more time to subjects that prepare students for future careers, such as science and technology. Although history has value, I believe schools should give priority to science and technology, while teaching history in a shorter, more skills-focused way.

Supporters of history argue that a society that forgets its past is likely to repeat its mistakes. By studying wars, revolutions and economic crises, students learn how decisions made by ordinary people and leaders shaped the world they live in. History also helps young people understand their national identity and cultural heritage, giving them a sense of belonging. These are genuine benefits, and no one would wish to produce citizens who know nothing about their country's past.

Nevertheless, school time is limited, and the demands of the modern world are changing rapidly. Young people will enter a job market in which digital skills, data analysis and scientific understanding are required in almost every sector, from agriculture to healthcare. Students who leave school with weak mathematics or no experience of coding will be at a serious disadvantage, and countries that fail to train enough scientists and engineers will struggle to compete economically. For these reasons, I believe science and technology deserve more teaching time than history. However, this does not mean abandoning history. Rather than covering long lists of events, history lessons could focus on a few key periods studied in depth, with an emphasis on analysing sources and evidence. This approach would keep the most valuable skills that history develops while freeing time for the subjects that most directly shape students' futures.

In conclusion, while history helps students understand their identity and learn from the past, I believe schools should prioritise science and technology and teach history more selectively.`,
        notes: {
          ta: "Both views are explained, with the history view described fairly. The opinion (prioritise STEM, teach history differently) is clear from the introduction and fully justified by the argument about limited time and job-market needs, with a practical proposal for history teaching.",
          cc: "Clear macro-structure and logical internal progression. 'These are genuine benefits…' closes the first view fairly; 'Nevertheless, school time is limited…' introduces the counter-view. 'However, this does not mean abandoning history. Rather than…' manages the nuance smoothly.",
          lr: "Accurate, varied vocabulary: 'repeat its mistakes', 'cultural heritage', 'a sense of belonging', 'in almost every sector', 'at a serious disadvantage', 'studied in depth', 'teach history more selectively'.",
          gra: "Accurate, complex grammar: relative clause with 'in which', reduced relative clauses ('decisions made by ordinary people'), 'Rather than + -ing', participle phrase ('giving them a sense of belonging'). Error-free.",
        },
        study: {
          grammar: [
            ["'Rather than' + -ing at the start of a sentence", "Rather than covering long lists of events, history lessons could focus on a few key periods studied in depth", "Rejects one approach and introduces a better one."],
            ["Reduced relative clause", "learn how decisions made by ordinary people and leaders shaped the world they live in", "'made by…' = 'which were made by…'."],
            ["'this does not mean' + -ing", "However, this does not mean abandoning history", "Stops the reader drawing an extreme conclusion from your argument."],
          ],
          vocab: [
            ["heritage", "traditions, buildings and culture passed down from the past"],
            ["identity", "who a person or group is; what makes them different"],
            ["sector", "a part of the economy, such as health or farming"],
            ["prioritise", "treat as more important than other things"],
            ["selectively", "choosing carefully only some things"],
          ],
          phrases: ["repeat its mistakes", "cultural heritage", "a sense of belonging", "in almost every sector", "at a serious disadvantage", "studied in depth"],
          sentences: ["Nevertheless, school time is limited, and the demands of the modern world are changing rapidly.", "However, this does not mean abandoning history."],
        },
      },
    ],
  },
  {
    id: "t2-discussion-15",
    task: 2,
    type: "discussion",
    topic: "work",
    title: "Should teachers be paid by results?",
    prompt: "Some people believe that teachers' salaries should depend on their students' exam results. Others think this is not a fair way to pay teachers.\n\nDiscuss both these views and give your own opinion.",
    plan: {
      thinking: [
        "View 1: accountability and motivation; rewarding effective teachers. View 2: results depend on many factors outside the teacher's control; side effects (teaching to the test, avoiding difficult classes).",
        "A precise opinion: reject pay by raw results; consider progress measures or broader evaluation.",
      ],
      thesis: "Linking pay to exam results is unfair and harmful, because results reflect students' backgrounds as much as teaching; teachers should be rewarded through broader, progress-based evaluation.",
      paragraphs: [
        { role: "Introduction", idea: "Both views + opinion.", develop: [] },
        { role: "Body 1", idea: "View 1: motivation and accountability.", develop: [] },
        { role: "Body 2", idea: "View 2 + opinion: unfairness and side effects.", develop: ["Example: teacher in a poor area vs selective school.", "Teaching to the test."] },
        { role: "Conclusion", idea: "Restate.", develop: [] },
      ],
      language: ["performance-related pay", "accountability", "teach to the test", "factors beyond their control", "disadvantaged areas", "classroom observation", "progress"],
    },
    samples: [
      {
        approach: "Opinion: unfair; use broader evaluation",
        text: `In some education systems, teachers receive bonuses when their students achieve high exam scores, and some people believe all teachers' salaries should be decided in this way. Others argue that such a system is unfair. In my opinion, linking pay directly to exam results would be both unjust and damaging to education, although teachers' performance should certainly be evaluated.

Supporters of performance-related pay argue that it would motivate teachers and make them accountable. In most professions, people who achieve better results are rewarded, and they see no reason why teaching should be different. If a teacher's salary rose when students' grades improved, they suggest, teachers would have a strong incentive to prepare lessons carefully, give useful feedback and support struggling pupils. Such a system might also help schools to recognise and keep their most effective staff.

However, I believe this approach is fundamentally unfair, because exam results depend on far more than the quality of teaching. A teacher in a school in a disadvantaged area may work extremely hard with students who arrive with weak reading skills, little support at home and many absences, yet still achieve lower results than a teacher in a selective school whose students are already high achievers. Paying the second teacher more would reward circumstances rather than skill and would discourage talented teachers from working where they are most needed. Moreover, tying pay to scores encourages teachers to 'teach to the test', drilling exam techniques instead of developing curiosity and deeper understanding. A fairer system would evaluate teachers through a combination of classroom observation, feedback from colleagues and students, and the progress students make over a year, rather than the final grades alone.

In conclusion, although rewarding effective teachers is a reasonable aim, I believe salaries should not depend on exam results, since they largely reflect students' backgrounds and would distort teaching; broader, progress-based evaluation is far fairer.`,
        notes: {
          ta: "Both views are presented clearly, and the writer's opinion is precise: against pay by results, but for evaluation. Body 2 develops two reasons (unfairness, side effects) with a vivid comparison and offers a constructive alternative. The opinion is consistent throughout.",
          cc: "View 1 is summarised logically ('If a teacher's salary rose…, they suggest, …'); Body 2 opens with the opinion and develops it with comparison, consequence and 'Moreover'. The conclusion mirrors the introduction while adding the alternative.",
          lr: "Precise, topic-specific vocabulary: 'performance-related pay', 'accountable', 'disadvantaged area', 'selective school', 'reward circumstances rather than skill', 'teach to the test', 'drilling exam techniques', 'distort teaching'.",
          gra: "Accurate, varied grammar: second conditional with reporting clause ('If a teacher's salary rose…, they suggest, teachers would…'), relative clause with 'whose', gerunds as subjects ('Paying the second teacher more would…'). Error-free.",
        },
        study: {
          grammar: [
            ["Reporting clause inserted into a conditional", "If a teacher's salary rose when students' grades improved, they suggest, teachers would have a strong incentive", "Inserting 'they suggest' shows you are reporting a view, not agreeing with it."],
            ["Gerund phrase as subject", "Paying the second teacher more would reward circumstances rather than skill", "Turns an action into the subject so you can judge it."],
            ["'yet still' for a surprising contrast", "may work extremely hard…, yet still achieve lower results than a teacher in a selective school", "Shows that effort and result do not match."],
          ],
          vocab: [
            ["accountable", "responsible for your actions and expected to explain them"],
            ["disadvantaged", "having fewer chances because of poverty or other problems"],
            ["selective", "choosing only the best students"],
            ["drilling", "repeating exercises again and again"],
            ["distort", "change something so it is no longer true or natural"],
          ],
          phrases: ["performance-related pay", "a strong incentive", "reward circumstances rather than skill", "where they are most needed", "teach to the test", "classroom observation"],
          idioms: [["teach to the test", "teach only what is needed to pass an exam"]],
          sentences: ["Paying the second teacher more would reward circumstances rather than skill and would discourage talented teachers from working where they are most needed.", "However, I believe this approach is fundamentally unfair, because exam results depend on far more than the quality of teaching."],
        },
      },
      {
        approach: "Opinion: results can count, if measured as progress",
        text: `How teachers should be paid is a controversial issue. Some argue that salaries should be linked to students' exam results, while others consider this unfair. I believe that results can fairly play a part in teachers' pay, but only if they are measured as the progress students make rather than the grades they finally achieve.

Opponents of results-based pay raise important objections. They point out that students differ enormously in ability, motivation and family support, so two equally skilled teachers can produce very different grades. They also fear that teachers would compete rather than cooperate, refuse to share their best materials with colleagues, and prefer to teach high-achieving classes. Some even worry that the pressure could lead to dishonesty, such as giving students too much help with assessed work. These concerns show that a crude system based on final grades could do real harm.

However, I do not think these problems mean that results should be ignored completely. In most schools, pay depends mainly on length of service, so an outstanding teacher and a weak one with the same experience earn exactly the same, which hardly encourages excellence. A fairer method is to measure progress. If each student's level is assessed at the start and end of the year, a teacher whose struggling students improve from very low marks to average ones can be recognised as highly effective, even if those students do not achieve top grades. Combined with lesson observations and the school's overall improvement, rather than individual competition, this approach would reward teachers who make the greatest difference, including those in the most challenging schools.

In conclusion, while paying teachers purely according to exam grades would be unfair, I believe students' progress can legitimately form part of how teachers are rewarded, provided it is measured carefully and combined with other evidence.`,
        notes: {
          ta: "Both views are presented, with the opposing view given full, fair treatment. The opinion (results can count only as progress) is precise, consistently maintained and supported with a logical argument about the weakness of seniority-based pay and a clear explanation of how progress measures work.",
          cc: "Logical organisation: objections → evaluation → alternative. 'These concerns show that…' links Body 1 to the opinion; 'However, I do not think these problems mean that…' introduces a nuanced turn. Ideas within paragraphs are tightly linked.",
          lr: "Varied and precise: 'controversial', 'raise important objections', 'a crude system', 'length of service', 'hardly encourages excellence', 'recognised as highly effective', 'legitimately form part of'.",
          gra: "Accurate range: noun clause as subject ('How teachers should be paid is…'), conditional with passive ('If each student's level is assessed…'), relative clause with 'whose', participle phrase ('Combined with lesson observations…'). Error-free.",
        },
        study: {
          grammar: [
            ["Participle phrase at the start ('Combined with …')", "Combined with lesson observations and the school's overall improvement, … this approach would reward teachers who make the greatest difference", "Adds conditions to your proposal before the main clause."],
            ["'hardly' as a negative for understatement", "which hardly encourages excellence", "'hardly' = almost not. A polite but strong criticism."],
            ["Zero/first conditional with passive", "If each student's level is assessed at the start and end of the year, a teacher… can be recognised as highly effective", "Explains how a system would work in practice."],
          ],
          vocab: [
            ["controversial", "causing strong disagreement"],
            ["objections", "reasons for disagreeing"],
            ["crude", "simple and not carefully planned"],
            ["outstanding", "extremely good"],
            ["legitimately", "fairly and reasonably"],
          ],
          phrases: ["a controversial issue", "raise important objections", "a crude system", "length of service", "make the greatest difference", "legitimately form part of"],
          sentences: ["These concerns show that a crude system based on final grades could do real harm.", "However, I do not think these problems mean that results should be ignored completely."],
        },
      },
    ],
  },
];
