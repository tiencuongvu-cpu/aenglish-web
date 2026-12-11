import type { Task2Prompt } from "../types";

const CAUSE_SOLUTION =
  "This question has two parts. Answer BOTH, one per body paragraph. The best essays link them: each solution should fix a cause you explained, so the essay reads as one logical argument.";

export const TASK2_PROBLEM: Task2Prompt[] = [
  {
    id: "t2-problem-01",
    task: 2,
    type: "problem",
    topic: "environment",
    title: "Food waste",
    prompt:
      "In many countries, a large amount of food is thrown away by shops, restaurants and households.\n\nWhy does this happen? What can be done to reduce food waste?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: shops' high standards for appearance, oversized portions, 'best before' confusion, buying too much because food is cheap.",
        "Choose the MAIN cause for each part and fix it with a matching solution.",
      ],
      thesis:
        "Food is wasted mainly because shops reject imperfect produce and households buy more than they need; clearer date labels and redistributing surplus food could reduce this.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; preview causes and solutions.", develop: [] },
        { role: "Body 1", idea: "Causes: cosmetic standards and over-buying.", develop: ["Example: misshapen carrots rejected; '3 for 2' offers; date label confusion."] },
        { role: "Body 2", idea: "Solutions matched to causes.", develop: ["Sell 'ugly' produce cheaply; ban supermarkets from throwing away edible food (donate it).", "Clear labels: 'use by' vs 'best before'."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["surplus food", "cosmetic standards", "misshapen", "multi-buy offers", "'best before' dates", "food banks", "donate"],
    },
    samples: [
      {
        approach: "Causes in shops and homes → matching solutions",
        text: `A surprisingly large proportion of the food produced in many countries is never eaten, ending up instead in the rubbish bins of supermarkets, restaurants and homes. This waste is caused largely by the standards and sales methods of retailers and by the shopping habits of consumers, but it could be greatly reduced through simple changes in rules and labelling.

One of the main causes of food waste lies in the way supermarkets operate. Large retailers often reject fruit and vegetables that are the wrong shape or size, even though they are perfectly safe and nutritious, because they believe customers will only buy produce that looks perfect. Supermarkets also encourage shoppers to buy more than they need through offers such as 'buy two, get one free'. At home, this extra food is often forgotten at the back of the fridge until it goes bad. Confusion about date labels makes the problem worse: many people throw away food on the date marked 'best before', not realising that this refers to quality rather than safety and that the food is usually still fine to eat.

These causes suggest several practical solutions. Supermarkets could be encouraged, or required, to sell imperfect produce at lower prices instead of rejecting it, which would give shoppers cheaper food and farmers more income. Governments could also replace multi-buy offers with simple price reductions on single items, so that customers save money without buying extra. In addition, shops should be legally prevented from throwing away food that is still edible; instead, they could donate it to food banks and charities, as some countries already require. Finally, clearer labelling, with a single 'use by' date for safety and better explanations of 'best before', would help households avoid throwing away good food.

In conclusion, food waste is mainly the result of supermarket practices and consumer confusion, and it could be reduced by changing sales methods, redistributing surplus food and making labels clearer.`,
        notes: {
          ta: "Both parts of the question (why and what can be done) are answered fully, one per paragraph. The solutions directly match the causes (imperfect produce, multi-buy offers, label confusion), which shows clear, logical thinking and makes the answer fully relevant.",
          cc: "'These causes suggest several practical solutions' is an excellent link between paragraphs because it connects the two parts logically. Within Body 1, the chain shop → home → label confusion is easy to follow. Linking is varied and precise.",
          lr: "Precise topic vocabulary: 'retailers', 'perfectly safe and nutritious', 'goes bad', 'refers to quality rather than safety', 'multi-buy offers', 'food banks', 'redistributing surplus food'.",
          gra: "Range and control: participle clause ('ending up instead in…'), 'even though', 'not realising that…', passive ('could be encouraged, or required, to sell…'), 'so that…'. No errors.",
        },
      },
      {
        approach: "Focus on households: causes → education and planning",
        text: `In many wealthy countries, households throw away a large share of the food they buy, and restaurants and shops add to the problem. In my view, the root cause is that food has become so cheap and plentiful that many people no longer value it, and the most effective solutions are those that help people to plan, store and reuse food more carefully.

The main reason why so much food is wasted is that, for most people in developed countries, food takes up a much smaller share of their income than it did for previous generations. When something is cheap, people buy it without careful planning and throw it away without much guilt. Busy lifestyles make this worse: people shop quickly, buy ready meals or fresh ingredients for dishes they intend to cook, and then eat out instead because they are tired. Meanwhile, many young adults were never taught how to use leftovers or how long different foods can safely be kept, so they throw away anything that looks slightly old. In restaurants, large portions mean that much of what is served is left on customers' plates.

Since the problem is largely one of habits and knowledge, education is an important part of the solution. Schools could teach practical cooking skills, including how to plan meals for a week and turn leftovers into new dishes. Public campaigns and smartphone apps can also help households to keep track of what is in their fridge and remind them to use food before it spoils. Restaurants, for their part, could offer smaller portions at lower prices and encourage customers to take home what they do not finish. Such measures cost little but can change everyday behaviour significantly.

In conclusion, food waste is caused mainly by cheap food and poor planning, and it can best be tackled by teaching practical skills and encouraging more careful habits at home and in restaurants.`,
        notes: {
          ta: "Both parts are answered fully. The writer identifies a deeper 'root cause' (food is cheap, so it is not valued) and develops it through several connected effects. The solutions in Body 2 are explicitly linked to the cause ('Since the problem is largely one of habits and knowledge…').",
          cc: "The thesis previews both the cause and the type of solution, and each body paragraph follows that plan. 'Busy lifestyles make this worse', 'Meanwhile', 'for their part' and 'Such measures' are used naturally to build cohesion.",
          lr: "Accurate, varied: 'the root cause', 'cheap and plentiful', 'without much guilt', 'ready meals', 'leftovers', 'before it spoils', 'tackled'.",
          gra: "Accurate complex forms: comparison 'a much smaller share of their income than it did for previous generations', passive ('were never taught', 'can safely be kept'), 'what is served', 'Since…'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-problem-02",
    task: 2,
    type: "problem",
    topic: "cities",
    title: "Traffic congestion in cities",
    prompt:
      "Traffic congestion is becoming a serious problem in many large cities.\n\nWhat are the causes of this problem, and what measures could be taken to solve it?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: more private vehicles as incomes rise; weak public transport; cities designed around cars; everyone travelling at the same times.",
        "Solutions: invest in fast public transport; congestion charges; flexible working hours.",
      ],
      thesis:
        "Congestion is caused mainly by rising car ownership combined with poor public transport, so cities need better mass transit and charges that make driving at peak times less attractive.",
      paragraphs: [
        { role: "Introduction", idea: "Paraphrase; preview.", develop: [] },
        { role: "Body 1", idea: "Causes: rising incomes, weak alternatives.", develop: ["Example: a commuter who drives because the bus is slow and crowded."] },
        { role: "Body 2", idea: "Solutions: public transport + congestion charge.", develop: ["Example: metro lines, bus lanes; charging at peak hours.", "Result: driving becomes the slower, more expensive option."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["traffic congestion", "car ownership", "rush hour", "mass transit", "congestion charge", "bus lanes", "staggered working hours"],
    },
    samples: [
      {
        approach: "Causes → transport investment + pricing",
        text: `In many of the world's largest cities, roads are blocked by traffic for hours every day. This congestion is caused mainly by the rapid growth in private car ownership and the lack of good alternatives, and it can only be solved by improving public transport while making driving less attractive.

The most obvious cause of congestion is the rising number of private vehicles. As incomes increase, many families buy a car or motorbike for the first time, and roads that were built for far fewer vehicles quickly become overcrowded. This growth is driven partly by the weakness of public transport. If buses are slow, crowded and unpredictable because they are stuck in the same traffic as everyone else, commuters naturally prefer the comfort and flexibility of their own vehicle. The problem is made worse by the fact that most people start and finish work at the same times, so the roads are overloaded during rush hours and relatively empty for much of the day.

To tackle these causes, governments need to make public transport faster and more reliable than driving. Building metro lines and creating dedicated bus lanes would allow public transport to move freely even when the roads are full, giving commuters a genuine reason to leave their cars at home. At the same time, cities could introduce congestion charges, requiring drivers to pay a fee to enter the city centre at peak times, as London and Singapore have done. The money raised could then be invested in further public transport improvements. Finally, employers could be encouraged to offer flexible working hours or allow some staff to work from home, which would spread journeys more evenly across the day.

In conclusion, congestion results from growing car use and inadequate public transport, and it can be reduced through investment in mass transit, charges for driving at busy times and more flexible working patterns.`,
        notes: {
          ta: "Both parts of the question are fully addressed, and each solution targets a cause explained in Body 1 (weak public transport → metro and bus lanes; car growth → charges; same working hours → flexible hours). Examples (London, Singapore) are accurate and relevant.",
          cc: "'To tackle these causes, governments need to…' directly links the solutions to the causes. Within Body 1, the logic builds from the obvious cause to its underlying reason and then to an aggravating factor. Referencing is accurate throughout.",
          lr: "Precise transport vocabulary: 'rush hours', 'dedicated bus lanes', 'move freely', 'congestion charges', 'peak times', 'spread journeys more evenly', 'mass transit', 'inadequate'.",
          gra: "Varied and accurate: passive ('is driven partly by', 'is made worse by the fact that…'), conditional, participle phrases ('giving commuters…', 'requiring drivers…'). No errors.",
        },
      },
      {
        approach: "Cause in city design → long-term planning",
        text: `Traffic jams waste time, increase pollution and cause stress for millions of city residents. While rising car ownership is part of the reason, I believe the deeper cause of congestion is the way many cities have been planned, and the most lasting solutions therefore involve changing urban design.

In many cities, homes, workplaces and shops have been built in separate areas, often far apart. New housing estates are built on the edge of the city, while offices remain concentrated in the centre and large shopping centres are placed beside motorways. As a result, almost every daily activity requires a long journey, and because these areas are spread out, they are difficult to serve efficiently with public transport. Residents therefore depend on cars for commuting, shopping and taking children to school. Simply building wider roads does not help; experience in many cities shows that new road space quickly fills with additional traffic, as driving becomes more attractive.

A long-term solution is to plan cities so that people need to travel less. Governments could encourage mixed-use neighbourhoods, where apartments, offices, schools and shops are located close together, allowing many trips to be made on foot or by bicycle. New housing should be built near railway stations and metro lines rather than in areas that can only be reached by car. Cities can also make walking and cycling safer and more pleasant by creating wide pavements, protected cycle lanes and tree-lined streets. Although these changes take years to complete, they reduce the need to drive in the first place, which is more effective than trying to manage traffic once it has formed.

In conclusion, traffic congestion is largely a result of cities designed around long car journeys, and the best solution is to create compact neighbourhoods where daily needs can be met without driving.`,
        notes: {
          ta: "Both parts are answered, and the writer offers an original, deeper analysis (city design as the root cause). The explanation that building wider roads does not help shows thorough understanding. Solutions follow logically from the cause and are explained in detail.",
          cc: "The essay is built on a clear cause-effect chain: separated land uses → long journeys → hard to serve with public transport → car dependence. 'A long-term solution is to plan cities so that people need to travel less' links Body 2 directly to Body 1.",
          lr: "Sophisticated planning vocabulary used accurately: 'housing estates', 'concentrated in the centre', 'mixed-use neighbourhoods', 'protected cycle lanes', 'tree-lined streets', 'compact neighbourhoods'.",
          gra: "A full range with control: passive ('have been built', 'are placed', 'can only be reached'), relative clause with 'where', 'so that…', 'once it has formed'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-problem-03",
    task: 2,
    type: "problem",
    topic: "health",
    title: "Overweight children",
    prompt:
      "The number of children who are overweight is increasing in many countries.\n\nWhat are the causes of this? What can be done to solve this problem?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: processed food and sugary drinks; less physical activity (screens, cars, unsafe streets).",
        "Solutions: schools (healthy meals, daily activity), families and limits on advertising.",
      ],
      thesis:
        "Children are becoming overweight because they eat more processed food and move less than before, so schools and families need to make healthy food and daily exercise normal again.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: diet and inactivity.", develop: ["Example: sugary drinks; hours on screens; driven to school."] },
        { role: "Body 2", idea: "Solutions: schools and families.", develop: ["Example: healthy school meals, water instead of soft drinks, daily PE; walking to school."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["childhood obesity", "processed food", "sedentary", "physical education", "screen time", "portion sizes"],
    },
    samples: [
      {
        approach: "Diet + inactivity → schools and families",
        text: `In many parts of the world, a growing proportion of children are overweight, which increases their risk of serious health problems later in life. This trend is caused mainly by changes in diet and a decline in physical activity, and it can be addressed most effectively through schools and families working together.

The first cause is the type of food that many children now eat. Processed snacks, fast food and sugary drinks have become cheap, widely available and heavily advertised, and they often replace home-cooked meals in busy families. A single large soft drink can contain more sugar than a child should have in a whole day, yet many children drink several a week without realising it. At the same time, children are far less active than previous generations. Instead of playing outside after school, many spend hours on phones, tablets and games consoles, and because parents are worried about traffic and safety, children are often driven to school rather than walking or cycling. As a result, they consume more energy than they use, and the extra energy is stored as fat.

Schools are in a strong position to reverse this trend, since children spend much of their day there. They can provide healthy, balanced lunches, remove vending machines selling sugary drinks and make water freely available. They can also guarantee at least an hour of physical activity every day, through sports, active games and physical education lessons. Families, meanwhile, can limit screen time, cook simple meals together and walk or cycle with their children for short journeys. Governments can support both by restricting the advertising of unhealthy food during children's programmes.

In conclusion, childhood obesity results from unhealthy diets and inactive lifestyles, and it can be reduced if schools, parents and governments make healthy eating and daily exercise a normal part of children's lives.`,
        notes: {
          ta: "Both parts of the question are answered in depth. Body 1 explains two connected causes and how they combine to produce the problem ('they consume more energy than they use'). Body 2 offers practical, specific solutions that directly target those causes.",
          cc: "The introduction previews the structure, and each body paragraph follows it. 'At the same time' joins the two causes; 'As a result' draws the conclusion. 'Schools are in a strong position to reverse this trend, since…' links the solutions to the problem clearly.",
          lr: "Accurate health vocabulary: 'processed snacks', 'heavily advertised', 'games consoles', 'consume more energy than they use', 'vending machines', 'physical education lessons', 'restricting the advertising'.",
          gra: "Complex structures are accurate: comparison ('more sugar than a child should have in a whole day'), 'without realising it', passive ('are often driven to school', 'is stored as fat'), participle phrase ('vending machines selling sugary drinks'). No errors.",
        },
      },
      {
        approach: "Environment as the cause → government action",
        text: `Rising rates of childhood obesity are causing concern in many countries. Although parents are often blamed, I believe the main causes lie in the environment in which children grow up, and governments therefore have a central role in solving the problem.

Children today are surrounded by influences that encourage unhealthy habits. Food companies spend vast sums advertising sweets, crisps and soft drinks on television, online and in mobile games, often using cartoon characters and celebrities that children admire. These products are also cheaper and easier to find than healthy alternatives: in many neighbourhoods, there are several fast-food outlets but no shop selling fresh fruit. Meanwhile, cities have become less suitable for active play. Parks have been replaced by buildings, roads are busy and dangerous, and parents understandably keep their children indoors. In such conditions, even well-informed parents find it difficult to ensure that their children eat well and stay active.

Because the problem is largely environmental, the most effective solutions involve changing that environment. Governments could ban advertisements for unhealthy food aimed at children and introduce taxes on sugary drinks, which in several countries have led manufacturers to reduce the sugar content of their products. Planning rules could limit the number of fast-food shops near schools, while city authorities could create safe play areas, traffic-free streets near schools and cycle paths that allow children to travel independently. Such measures would make the healthy choice the easy choice for every family, rather than relying on parents to resist constant pressure on their own.

In conclusion, childhood obesity is mainly caused by an environment that promotes unhealthy food and discourages activity, and governments can tackle it by regulating advertising and food sales and by designing safer, more active cities.`,
        notes: {
          ta: "Both parts are answered with a clear, insightful focus: the environment is the main cause, so government action is the main solution. This tight link between cause and solution shows the rigorous thinking that Band 9 requires. Claims are realistic and accurately expressed.",
          cc: "'Because the problem is largely environmental, the most effective solutions involve changing that environment' connects the two parts with perfect logic. Within Body 1, ideas are grouped (advertising, availability, city design) and summarised in the final sentence.",
          lr: "Precise and varied: 'surrounded by influences', 'fast-food outlets', 'understandably', 'well-informed parents', 'sugar content', 'traffic-free streets', 'make the healthy choice the easy choice'.",
          gra: "A full range: passive ('are often blamed', 'have been replaced'), colon use, relative clauses ('which in several countries have led…'), 'rather than relying on…'. All accurate.",
        },
      },
    ],
  },
  {
    id: "t2-problem-04",
    task: 2,
    type: "problem",
    topic: "work",
    title: "School leavers lack job skills",
    prompt:
      "Many employers say that young people leaving school or university do not have the skills needed for the workplace.\n\nWhy is this the case? What can be done to solve this problem?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: education focuses on exams and memorising; little contact with real workplaces; soft skills (teamwork, communication) not taught.",
        "Solutions: project-based learning, internships, cooperation between employers and schools.",
      ],
      thesis:
        "Young people lack workplace skills because education focuses on exams rather than practical tasks, so schools and employers should work together through projects and internships.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Cause: exam-focused education and no workplace experience.", develop: ["Example: a graduate who can recite theory but cannot write a clear email or work in a team."] },
        { role: "Body 2", idea: "Solutions: project work, internships, employer partnerships.", develop: ["Example: students solving a real problem for a local business."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["soft skills", "rote learning", "exam-oriented", "internship", "project-based learning", "work placements", "employability"],
    },
    samples: [
      {
        approach: "Exam focus → projects and internships",
        text: `Employers in many countries complain that young people who have just finished their education are poorly prepared for working life. In my view, the main reason is that education systems focus too narrowly on examinations, and the solution is for schools, universities and employers to cooperate more closely.

The root of the problem is that success in education is measured almost entirely by written examinations. To achieve high scores, students spend much of their time memorising information and practising the kinds of questions that appear in tests, which leaves little time for the skills that workplaces actually require. A graduate may be able to explain economic theories in detail, yet struggle to write a clear email to a client, present an idea to a group or cooperate with colleagues who disagree with them. In addition, many students complete their studies without any experience of a real workplace, so they do not understand basic expectations such as punctuality, taking responsibility for a task or communicating with managers.

To solve this, education needs to include more practical, team-based learning. Schools could set projects in which groups of students research a real issue, divide the work between them and present their findings, which develops communication and teamwork far better than individual tests. Universities, for their part, could work with local businesses to offer internships or work placements as a required part of every degree. A business student who spends three months helping a small company plan its marketing, for example, will learn lessons that no textbook can provide. Employers would also benefit, since they could identify talented future staff and help shape what is taught.

In conclusion, young people often lack workplace skills because of an exam-focused education system, and this can be addressed by introducing project-based learning and closer links between education and employers.`,
        notes: {
          ta: "Both parts of the question are fully addressed. The cause is analysed precisely (what exams reward and what they leave out), and each solution responds to a specific gap identified in Body 1 (teamwork and communication → projects; no workplace experience → internships).",
          cc: "'The root of the problem is that…' and 'To solve this, education needs to…' clearly connect the parts. The contrast 'may be able to… yet struggle to…' is very effective. Referencing ('for their part', 'Employers would also benefit') is natural.",
          lr: "Precise and natural vocabulary: 'poorly prepared', 'measured almost entirely by', 'punctuality', 'taking responsibility for a task', 'work placements', 'help shape what is taught'.",
          gra: "Accurate range: 'which leaves little time for…', contrast with 'yet', relative clause with 'in which', 'no textbook can provide', 'since they could…'. No errors.",
        },
      },
      {
        approach: "Fast-changing workplaces → lifelong learning",
        text: `It is a common complaint among employers that young people leave education without the skills they need at work. While schools are often blamed, I believe the problem is caused largely by the speed at which the workplace is changing, and the solution lies in shared responsibility for training between educators and employers.

The skills that employers want are changing faster than education systems can adapt. New technologies and software appear every year, and entire jobs, such as social media management or data analysis, did not exist when many of today's teachers were trained. Courses and textbooks, however, take years to update, so students may be taught tools and methods that are already out of date by the time they graduate. Moreover, every company uses its own systems and procedures, and no school could prepare students for all of them. It is therefore unrealistic to expect young people to arrive at their first job fully prepared.

Rather than expecting schools to do everything, a better approach is to divide the responsibility. Schools and universities should focus on lasting abilities that are useful in any job: clear writing and speaking, problem-solving, digital confidence and the ability to learn new things independently. Employers, in turn, should accept that some training is their responsibility and invest in it, for example through structured induction programmes and mentoring for new staff. Governments could encourage this by offering tax benefits to companies that run apprenticeships or training schemes for young workers. In this way, young people would bring adaptable skills from education and then learn job-specific skills where they are actually used.

In conclusion, the gap between education and work is largely the result of rapid change in the workplace, and it can best be closed if schools teach transferable skills while employers take responsibility for specific training.`,
        notes: {
          ta: "Both parts are addressed with an original, well-argued cause (the pace of change) and a solution that follows logically from it (shared responsibility). The writer shows critical thinking by questioning the assumption that schools alone are to blame.",
          cc: "Body 1 develops one cause through a clear sequence and ends with a logical conclusion ('It is therefore unrealistic…'). Body 2 begins 'Rather than expecting schools to do everything…', linking directly back. 'In turn' and 'In this way' structure the solution clearly.",
          lr: "Precise and varied: 'adapt', 'out of date', 'procedures', 'lasting abilities', 'induction programmes', 'apprenticeships', 'transferable skills', 'job-specific skills'.",
          gra: "Wide range with accuracy: comparison ('faster than education systems can adapt'), passive ('were trained', 'may be taught'), 'by the time they graduate', 'it can best be closed if…'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-problem-05",
    task: 2,
    type: "problem",
    topic: "society",
    title: "Loneliness in big cities",
    prompt:
      "Although people in big cities are surrounded by others, many of them feel lonely and isolated.\n\nWhat are the causes of this, and what can be done to solve the problem?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: long working hours, frequent moving, living alone, small apartments, online life replacing face-to-face contact.",
        "Solutions: shared spaces and community activities; design that brings neighbours together.",
      ],
      thesis:
        "City loneliness comes mainly from busy, mobile lifestyles and a lack of shared spaces, so cities should create places and activities that bring neighbours together.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: busy lives, moving often, no meeting places.", develop: ["Example: a young worker who moves to the city and knows nobody in the building."] },
        { role: "Body 2", idea: "Solutions: community spaces and events.", develop: ["Example: community gardens, clubs, libraries; neighbourhood events."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["isolation", "anonymous", "long working hours", "community centres", "a sense of belonging", "face-to-face contact"],
    },
    samples: [
      {
        approach: "Busy, mobile lives → shared spaces",
        text: `It may seem strange that people living among millions of others can feel deeply lonely, yet this is a common experience in large cities. In my view, this loneliness is caused mainly by busy, constantly changing lifestyles and the lack of places where people naturally meet, and it can be reduced by creating more opportunities for community life.

One major cause is the pace and mobility of city life. Many residents work long hours and commute for an hour or more each way, leaving them with little time or energy to build friendships. People also move frequently, for new jobs or cheaper rent, so they rarely stay in one neighbourhood long enough to get to know their neighbours. A young graduate who moves to a capital city for work, for example, may live in an apartment block for two years without exchanging more than a greeting with anyone in the building. Furthermore, as more people live alone and spend their free time online, everyday face-to-face contact becomes less frequent, and many people have no one to talk to when they need support.

To address this, cities need to provide spaces and activities that bring people together. Community centres, public libraries and parks with sports facilities give residents a reason to meet regularly, and shared projects such as community gardens allow neighbours to work towards a common goal. Local councils can also organise street festivals, volunteer programmes and clubs for different age groups, which make it easier for newcomers to join in. Even the design of housing matters: apartment buildings with shared courtyards, rooftop gardens or common rooms encourage the casual conversations that often lead to friendships.

In conclusion, loneliness in cities results mainly from busy, mobile lifestyles and a lack of shared spaces, and it can be reduced by designing neighbourhoods and activities that help residents connect with each other.`,
        notes: {
          ta: "Both parts of the question are answered fully and relevantly. Body 1 explains the main cause through connected points and a vivid example (the young graduate). The solutions in Body 2 directly respond to the lack of meeting places identified in the thesis.",
          cc: "The introduction previews both causes and solutions. 'One major cause is…' and 'To address this…' structure the essay clearly. Linking words are varied and natural ('Furthermore', 'Even the design of housing matters').",
          lr: "Natural and precise: 'the pace and mobility of city life', 'exchanging more than a greeting', 'work towards a common goal', 'newcomers', 'shared courtyards', 'casual conversations'.",
          gra: "Accurate complex structures: 'It may seem strange that…', participle phrase ('leaving them with little time…'), 'long enough to…', relative clauses. No errors.",
        },
      },
      {
        approach: "Technology and individualism → personal and public action",
        text: `Despite being surrounded by people, many city dwellers report feeling lonely. I believe this is mainly because modern urban life allows people to meet their needs without depending on others, and solving the problem requires both public initiatives and changes in individual habits.

In the past, daily life naturally involved other people. Families often lived close together, people bought food from local shopkeepers who knew them, and neighbours relied on each other for help. In modern cities, by contrast, almost every need can be met without personal contact. Groceries are ordered through apps, entertainment is streamed at home, and many people work alone at a computer. Individually, each of these changes is convenient, but together they remove many of the small, regular encounters that once created a sense of belonging. As a result, people can go for days speaking only to colleagues or delivery drivers, and when they face a difficult period, such as illness or job loss, they discover that they have no one close by to turn to.

Since technology and convenience have reduced natural contact, people need deliberate opportunities to connect. Local governments can fund clubs, sports teams and classes that meet weekly, because regular contact with the same people is what turns strangers into friends. Schemes that match lonely older residents with volunteer visitors or young people seeking shared housing have also been successful in several countries. At the same time, individuals can make small choices that rebuild community, such as shopping at local markets, joining a volunteer group or simply introducing themselves to their neighbours. These actions may seem minor, but they recreate the everyday connections that modern life has removed.

In conclusion, urban loneliness is largely the result of lifestyles that no longer require contact with others, and it can be reduced through community programmes and conscious efforts by individuals to connect.`,
        notes: {
          ta: "Both parts of the task are answered with an insightful, original cause (modern life removes the need for contact) developed through comparison with the past. Solutions are logically connected ('Since technology and convenience have reduced natural contact, people need deliberate opportunities…').",
          cc: "Body 1 is built on a clear contrast ('In the past… In modern cities, by contrast…') and ends with consequences. 'Individually… but together…' shows skilful logical linking. Body 2 moves from public to individual action, mirroring the thesis.",
          lr: "Sophisticated and precise: 'city dwellers', 'meet their needs', 'streamed at home', 'small, regular encounters', 'a sense of belonging', 'turn to', 'deliberate opportunities', 'conscious efforts'.",
          gra: "Varied and accurate: 'Despite being surrounded…', passive ('are ordered', 'is streamed'), cleft-like 'regular contact… is what turns strangers into friends', present perfect. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-problem-06",
    task: 2,
    type: "problem",
    topic: "work",
    title: "Stress at work",
    prompt:
      "Many people today experience high levels of stress at work.\n\nWhat are the causes of work-related stress, and what can be done to reduce it?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: heavy workloads and long hours; always being connected (emails at night); job insecurity.",
        "Solutions: employers set realistic workloads and 'right to disconnect' rules; individuals set boundaries.",
      ],
      thesis:
        "Work stress is caused mainly by heavy workloads and constant digital contact, so employers should set realistic targets and protect employees' time off.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: workload and always being reachable.", develop: ["Example: staff cuts → more work; emails at 11 p.m."] },
        { role: "Body 2", idea: "Solutions: workload management and the right to disconnect.", develop: ["Example: no emails after 7 p.m.; managers check workloads."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["workload", "deadlines", "burnout", "job insecurity", "the right to disconnect", "switch off", "realistic targets"],
    },
    samples: [
      {
        approach: "Workload + constant contact → employer action",
        text: `Stress at work has become a widespread problem, contributing to illness, absence and low productivity. In my opinion, the main causes are excessive workloads and the expectation that employees should always be available, and these can best be addressed by changes in how organisations manage work.

The first major cause is the amount of work many employees are expected to complete. To reduce costs, companies often cut staff numbers without reducing the work that needs to be done, so the remaining employees must cover the duties of those who have left. Tight deadlines and ambitious targets add to the pressure, and many people feel that they can never finish their work in normal hours. This problem is made worse by technology. Because smartphones allow employees to receive emails and messages at any time, the working day no longer ends when they leave the office. A manager who sends a request at eleven o'clock at night may not expect an immediate reply, but many employees feel they must respond, and so they never fully rest.

Since these causes lie mainly in the way work is organised, employers have the greatest power to reduce stress. Managers should regularly review the workloads of their teams and either hire additional staff or adjust deadlines when people are clearly overloaded. Companies could also introduce clear rules about communication outside working hours, for example by not sending emails after seven in the evening or at weekends, as some firms and even some countries have done. Training managers to recognise the early signs of stress, such as tiredness or frequent mistakes, would allow problems to be addressed before they lead to illness.

In conclusion, work-related stress is caused mainly by heavy workloads and constant connection, and employers can reduce it by setting realistic expectations and protecting employees' time away from work.`,
        notes: {
          ta: "Both parts of the question are answered fully. Body 1 explains two linked causes in depth with a realistic example. Body 2 offers specific solutions that address those exact causes, and the writer justifies why employers are the key actors.",
          cc: "'This problem is made worse by technology' connects the second cause to the first. 'Since these causes lie mainly in the way work is organised, employers have the greatest power…' is a precise logical bridge between the two body paragraphs.",
          lr: "Accurate workplace vocabulary: 'absence', 'excessive workloads', 'cut staff numbers', 'cover the duties', 'tight deadlines', 'overloaded', 'early signs of stress'.",
          gra: "A full range of structures with accuracy: passive ('are expected to complete', 'is made worse by'), 'either… or…', gerund subject ('Training managers… would allow…'), conditional clauses. Error-free.",
        },
      },
      {
        approach: "Insecurity and lack of control → individual and collective solutions",
        text: `Work-related stress now affects a large proportion of employees, from factory workers to senior managers. Although heavy workloads play a part, I believe the most damaging causes are job insecurity and a lack of control over one's work, and both employers and employees can take steps to reduce these pressures.

Research on workplace health suggests that stress is not simply a matter of how much people work, but of how much control they have over it. An employee who works long hours on a project they have planned themselves may feel tired but satisfied, whereas someone who must follow strict instructions, constantly monitored by software that measures their speed, often feels anxious and powerless. Insecurity adds to this pressure. Many people now work on short-term contracts or in industries where redundancies are common, so they worry constantly about losing their income. Fear of being replaced makes them reluctant to refuse extra work or to take sick leave, even when they need it, which can lead to exhaustion.

Reducing stress therefore requires giving employees more control and security. Employers can involve staff in planning their own tasks and schedules, set clear goals rather than monitoring every minute, and offer longer contracts where possible. Regular conversations between managers and team members can also help problems to be discussed before they become serious. For their part, employees can protect their well-being by setting boundaries, such as taking proper breaks and avoiding work emails at home, and by seeking support from colleagues or professional counsellors. Governments can help by strengthening employment protections so that workers are less afraid of sudden job loss.

In conclusion, work-related stress stems largely from insecurity and a lack of control, and it can be reduced if employers give staff more autonomy and stability, while individuals learn to protect their own boundaries.`,
        notes: {
          ta: "Both parts are answered fully with a sophisticated main idea: control and security matter more than hours. The contrast between two employees makes the idea concrete. The solutions follow directly from this analysis ('Reducing stress therefore requires giving employees more control and security').",
          cc: "Body 1 develops one central idea and adds a related one ('Insecurity adds to this pressure'). Body 2 moves logically from employers to employees to governments. 'therefore', 'For their part', 'so that' create clear logical links.",
          lr: "Precise and sophisticated: 'constantly monitored', 'powerless', 'short-term contracts', 'redundancies', 'sick leave', 'exhaustion', 'autonomy', 'employment protections', 'stems from'.",
          gra: "Accurate and varied: 'not simply a matter of… but of…', reduced relative/participle clause ('constantly monitored by software that…'), gerund subjects ('Fear of being replaced makes…'), 'help problems to be discussed'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-problem-07",
    task: 2,
    type: "problem",
    topic: "media",
    title: "The spread of fake news",
    prompt:
      "False information, often called 'fake news', spreads quickly online.\n\nWhat problems does this cause? What can be done to solve these problems?",
    plan: {
      thinking: [
        "This is a PROBLEMS + SOLUTIONS question (not causes). Explain the harm first, then the solutions.",
        "Problems: harm to health (false cures), loss of trust, violence or panic.",
        "Solutions: platform design (slow sharing, labels), education in checking sources.",
      ],
      thesis:
        "Fake news endangers public health and weakens trust in reliable sources, so platforms must slow its spread and schools must teach people to check information.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Problems: health and trust.", develop: ["Example: false medical advice; people stop trusting doctors and journalists."] },
        { role: "Body 2", idea: "Solutions: platforms and education.", develop: ["Example: warning labels, limits on forwarding; lessons on checking sources."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["misinformation", "go viral", "public health", "erode trust", "fact-check", "media literacy", "forward a message"],
    },
    samples: [
      {
        approach: "Problems for health and trust → platforms + education",
        text: `False stories, rumours and misleading claims can now reach millions of people within hours through social media and messaging apps. This causes serious harm to public health and to trust in society, and it can only be reduced if technology companies and schools both play their part.

The most immediate danger of fake news is that it leads people to make harmful decisions. During health emergencies, for instance, false claims about miracle cures or dangerous vaccines have spread rapidly online, and some people have followed this advice instead of seeking proper medical treatment. Beyond such direct harm, fake news also weakens trust in reliable sources of information. When people are exposed to many contradictory stories, they often conclude that nobody can be believed, so they become suspicious of doctors, scientists and journalists as well as of rumours. A society in which citizens cannot agree on basic facts finds it very difficult to make decisions together, whether about public health, elections or the environment.

Tackling this problem requires action at two levels. Firstly, social media companies should change the design of their platforms, since these systems currently reward content that provokes strong emotions, regardless of whether it is true. Platforms could add warning labels to posts that independent fact-checkers have found to be false, reduce the visibility of such posts and limit how many times a message can be forwarded, a measure that has already slowed the spread of rumours on some messaging apps. Secondly, schools should teach media literacy, showing students how to check the source of a story, compare it with reliable news outlets and recognise manipulated images. People who have these habits are far less likely to believe or share false information.

In conclusion, fake news threatens public health and trust, and it can be reduced by changing how platforms promote content and by teaching people to evaluate information critically.`,
        notes: {
          ta: "The writer correctly identifies this as a problems-and-solutions question and answers both parts fully. Body 1 develops two connected problems, moving from direct harm to the wider effect on society. Solutions are specific, realistic and linked to the platform design problem mentioned in Body 2.",
          cc: "'Beyond such direct harm, fake news also…' moves smoothly from one problem to a deeper one. 'Tackling this problem requires action at two levels' introduces Body 2 clearly, and 'Firstly'/'Secondly' then organise it. Cohesion is achieved without overusing linkers.",
          lr: "Precise and topical: 'misleading claims', 'miracle cures', 'contradictory stories', 'provokes strong emotions', 'independent fact-checkers', 'reduce the visibility', 'manipulated images'.",
          gra: "Varied and accurate: present perfect ('have spread', 'have followed'), 'A society in which…', appositive ('a measure that has already slowed…'), 'regardless of whether it is true'. Error-free.",
        },
      },
      {
        approach: "Problems for democracy and individuals → law + individuals",
        text: `The rapid spread of false information online has become one of the defining problems of the digital age. In my view, fake news damages both democratic decision-making and the lives of individuals, and it should be tackled through clear legal responsibilities for platforms combined with greater caution from users.

One serious consequence of fake news is its effect on elections and public debate. False stories about candidates, often created deliberately and shared through thousands of fake accounts, can influence how people vote, especially when they appear just before an election and there is no time to correct them. Even when such stories are later exposed, the damage is often done, because people tend to remember the original claim more clearly than the correction. Fake news can also ruin individual lives. A false accusation against a teacher, a shop owner or a private citizen can be shared so widely that the person receives threats and loses their job before the truth emerges.

To address these problems, governments should make large platforms legally responsible for acting quickly against clearly false and harmful content. Companies could be required to remove fake accounts, respond to complaints within a fixed time and publish reports on how they deal with misinformation, with fines if they fail to do so. Such rules must be carefully designed to protect free speech, so decisions about what is false should be based on independent fact-checking rather than government opinion. However, laws alone are not enough. Individuals also have a responsibility to pause before sharing a shocking story, check whether it comes from a trustworthy source and avoid forwarding anything they cannot verify.

In conclusion, fake news harms democracy and can destroy reputations, and reducing it requires both legal obligations for technology companies and more responsible behaviour from users.`,
        notes: {
          ta: "Both parts are answered fully and the problems are different from Sample 1 (elections and individual reputations), showing that there are several valid approaches. The solution is balanced: the writer recognises the risk to free speech and explains how to avoid it, which shows mature, careful reasoning.",
          cc: "Body 1 presents two problems in a logical order. Body 2 moves from governments to platforms to individuals, with 'However, laws alone are not enough' marking a clear shift. Referencing ('such stories', 'Such rules') is consistent.",
          lr: "Accurate, sophisticated vocabulary: 'defining problems of the digital age', 'created deliberately', 'exposed', 'a false accusation', 'legally responsible', 'free speech', 'verify', 'reputations'.",
          gra: "A full range: passive participles ('created deliberately and shared through…'), 'Even when such stories are later exposed…', 'so widely that…', 'could be required to…', 'with fines if they fail to do so'. No errors.",
        },
      },
    ],
  },
  {
    id: "t2-problem-08",
    task: 2,
    type: "problem",
    topic: "culture",
    title: "Disappearing traditional crafts",
    prompt:
      "In many countries, traditional skills and crafts, such as weaving, pottery and woodcarving, are disappearing.\n\nWhy is this happening? What could be done to keep these skills alive?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: cheap factory goods; young people leave for better-paid jobs; skills take years to learn.",
        "Solutions: make crafts economically viable (online sales, tourism, design partnerships); teach them in schools/apprenticeships.",
      ],
      thesis:
        "Traditional crafts are disappearing because they no longer earn a decent living, so the best way to protect them is to create new markets and support young apprentices.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Cause: crafts cannot compete with factory goods; young people leave.", develop: ["Example: a hand-woven basket vs a cheap plastic one."] },
        { role: "Body 2", idea: "Solutions: new markets + training.", develop: ["Example: selling online, working with modern designers; paid apprenticeships."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["mass-produced goods", "craftspeople", "earn a living", "apprenticeship", "handmade", "cultural heritage", "economically viable"],
    },
    samples: [
      {
        approach: "Economic cause → new markets and apprenticeships",
        text: `Skills such as hand weaving, pottery and woodcarving were once passed down through families for generations, but in many places they are now at risk of disappearing. The main reason is that these crafts no longer provide a decent income, and the most effective way to save them is to make them economically worthwhile again.

The decline of traditional crafts is largely the result of competition from mass-produced goods. A hand-woven basket may take a skilled weaver a whole day to make, while a factory can produce hundreds of similar plastic baskets in an hour and sell them for a fraction of the price. Most customers naturally choose the cheaper option, so craftspeople struggle to earn enough to support their families. Young people in craft villages see this clearly and choose instead to move to cities, where factory, office and service jobs offer steadier wages. Because many crafts take years of practice to master, once one generation stops learning them, the knowledge can disappear permanently with the death of the older masters.

Since the problem is mainly economic, solutions must create new sources of income for craftspeople. The internet now allows small workshops to sell directly to customers around the world who are willing to pay more for unique, handmade products. Governments and charities could help artisans to set up online shops, photograph their work and arrange shipping. Partnerships with modern designers can also adapt traditional techniques to products that suit contemporary tastes, such as fashionable bags or home furnishings. At the same time, paid apprenticeships, in which young people receive a wage while learning from experienced masters, would make it possible for them to train without sacrificing their income.

In conclusion, traditional crafts are disappearing because they cannot compete with cheap factory goods, but they can survive if they are connected to new markets and if young people are supported while they learn.`,
        notes: {
          ta: "Both parts of the question are fully answered, and the solutions follow logically from the economic cause identified ('Since the problem is mainly economic, solutions must create new sources of income'). Body 1 shows the full chain of cause and effect, ending with a precise consequence (knowledge disappearing permanently).",
          cc: "The essay is tightly connected: competition → low income → young people leave → skills lost. 'Since the problem is mainly economic…' links the parts perfectly. Referencing and linkers ('so', 'Because', 'At the same time') are used precisely.",
          lr: "Accurate and natural vocabulary: 'passed down through families', 'for a fraction of the price', 'steadier wages', 'master', 'artisans', 'contemporary tastes', 'home furnishings', 'paid apprenticeships'.",
          gra: "Varied and accurate: passive ('were once passed down'), comparison, 'once one generation stops learning them…', relative clause 'in which young people receive…', 'without sacrificing their income'. No errors.",
        },
      },
      {
        approach: "Changing values → education and recognition",
        text: `Across the world, many traditional crafts are being lost as fewer people learn the skills needed to practise them. While economic pressures are important, I believe this is also happening because modern society no longer values these skills, and restoring their status is essential to keeping them alive.

Part of the problem is that traditional crafts are often seen as old-fashioned. Young people grow up surrounded by global brands and digital entertainment, and they rarely encounter crafts except as cheap souvenirs. Education systems reinforce this view by focusing on academic subjects and treating practical skills as suitable only for those who do not succeed at school. As a result, a teenager who might enjoy pottery or carving is unlikely to consider it a respectable career, and parents may actively discourage it. When a skill loses its status in this way, even a reasonable income may not be enough to attract new learners.

To change this, crafts must be presented as valuable parts of a nation's cultural heritage and as skilled professions. Schools could invite local craftspeople to demonstrate their work and give students the chance to try it themselves, which often sparks genuine interest. Governments could follow the example of countries such as Japan, which officially honours outstanding craftspeople as living national treasures, giving them public recognition and financial support to teach their skills. Museums, festivals and television programmes can also celebrate traditional crafts, showing the creativity and years of training behind each piece. Once young people see master craftspeople being admired rather than pitied, they are far more likely to want to follow them.

In conclusion, traditional crafts are disappearing partly because they have lost social status, and they can be preserved if education, public recognition and cultural events restore respect for these skills.`,
        notes: {
          ta: "Both parts are answered with a thoughtful, less obvious cause (loss of status), and the solutions directly address it. The Japan example ('living national treasures') is accurate and relevant, showing well-supported ideas.",
          cc: "'Part of the problem is…' and 'To change this…' create clear links. Body 1 ends with a general principle ('When a skill loses its status in this way…'), which connects to the solutions. Cohesion is achieved through logic and reference.",
          lr: "Precise and varied: 'old-fashioned', 'reinforce this view', 'a respectable career', 'restoring their status', 'sparks genuine interest', 'living national treasures', 'admired rather than pitied'.",
          gra: "Accurate range: present progressive passive ('are being lost'), 'treating practical skills as suitable only for…', 'which officially honours…', 'Once young people see… being admired…'. Error-free.",
        },
      },
    ],
  },
  {
    id: "t2-problem-09",
    task: 2,
    type: "problem",
    topic: "government",
    title: "Young people not voting",
    prompt:
      "In many democratic countries, fewer and fewer young people vote in elections.\n\nWhat are the reasons for this? How can young people be encouraged to vote?",
    plan: {
      thinking: [
        CAUSE_SOLUTION,
        "Causes: feel politicians ignore their issues; do not understand the system; voting is inconvenient (registration, moving for study/work).",
        "Solutions: civic education in schools; easier registration and voting; politicians addressing youth issues (housing, jobs, climate).",
      ],
      thesis:
        "Many young people do not vote because they feel ignored and find voting inconvenient, so schools should teach how politics affects them and voting should be made easier.",
      paragraphs: [
        { role: "Introduction", idea: "Preview.", develop: [] },
        { role: "Body 1", idea: "Causes: feel ignored; practical barriers.", develop: ["Example: a student who moved cities and is not registered."] },
        { role: "Body 2", idea: "Solutions: civic education + easier voting.", develop: ["Example: automatic registration, voting at universities, mock elections."] },
        { role: "Conclusion", idea: "Summarise.", develop: [] },
      ],
      language: ["voter turnout", "disillusioned", "civic education", "register to vote", "polling stations", "have a say", "engage with politics"],
    },
    samples: [
      {
        approach: "Feeling ignored + practical barriers → education and easier voting",
        text: `In many democracies, young adults are far less likely to vote than older citizens, and in some countries their turnout is falling. This happens mainly because many young people feel that politics has little to do with their lives and because voting can be surprisingly inconvenient for them, so both of these barriers need to be removed.

The first reason is a sense of disconnection from politics. Many young people believe that politicians focus on the concerns of older voters, who vote in larger numbers, and pay little attention to issues such as housing costs, insecure jobs or climate change. This creates a vicious circle: because young people do not vote, politicians have little reason to listen to them, and because they are not listened to, young people become even less interested in voting. In addition, there are practical obstacles. Students and young workers often move home, sometimes several times in a few years, and they may forget to register at their new address or find that they are registered in a town hundreds of kilometres away on election day.

To break this cycle, schools should teach students how political decisions affect their daily lives, for example by showing how local councils decide on bus fares or how national budgets fund universities. Activities such as mock elections and debates can also make voting feel familiar before students reach the voting age. At the same time, governments could make voting much easier by registering citizens automatically when they turn eighteen, allowing online registration and setting up polling stations at universities. When young people both understand why their vote matters and can cast it without difficulty, they are far more likely to take part.

In conclusion, young people often avoid voting because they feel ignored and face practical obstacles, and they can be encouraged through better civic education and simpler voting procedures.`,
        notes: {
          ta: "Both parts are answered in depth. The 'vicious circle' explanation shows clear, rigorous logic, and the practical example (moving home and registration) is realistic. Each solution responds to a cause in Body 1, making the answer coherent and fully relevant.",
          cc: "The colon introducing the vicious circle, and the mirrored structure ('because young people do not vote… because they are not listened to…'), create excellent cohesion. 'To break this cycle' links Body 2 back to Body 1 precisely.",
          lr: "Accurate political vocabulary: 'turnout', 'a sense of disconnection', 'a vicious circle', 'register at their new address', 'mock elections', 'polling stations', 'cast it without difficulty', 'civic education'.",
          gra: "A wide range of accurate structures: comparative ('far less likely to vote than…'), non-defining relative clause ('who vote in larger numbers'), mirrored causal clauses, passive ('are not listened to'), 'When young people both understand… and can…'. No errors.",
        },
      },
      {
        approach: "Distrust of politics → new forms of participation",
        text: `Low voter turnout among young people is a growing concern in many democracies. In my view, this trend reflects a deep distrust of traditional politics rather than a lack of interest in society, and the most effective way to encourage young people to vote is to involve them more directly in political decisions.

It would be wrong to conclude that young people do not care about public issues. Many of them sign petitions, take part in campaigns on social media and volunteer for environmental or social causes. What they often reject is the formal political system. They see politicians breaking promises, parties that seem very similar to each other and decisions made far away by people of a different generation, and they conclude that voting once every few years changes very little. As a result, they prefer forms of action in which they can see a direct effect, such as joining a campaign to protect a local park, even though these rarely influence national policy in the way that elections do.

To bring young people back to the ballot box, political systems need to show them that participation produces results. Local governments could create youth councils with real budgets, allowing young people to decide how money is spent on facilities such as sports centres or public transport. Participatory budgeting, in which residents vote directly on local projects, has been used successfully in a number of cities and could be extended to schools and universities. Political parties, meanwhile, could select more young candidates and engage seriously with issues such as affordable housing and climate change. When young people see that their choices lead to visible changes, voting becomes a more meaningful act.

In conclusion, young people's reluctance to vote stems largely from distrust of formal politics, and they can be encouraged to vote by being given real influence over decisions that affect them.`,
        notes: {
          ta: "Both parts are answered with a nuanced main idea: young people are not uninterested but distrustful. This challenge to a common assumption shows critical thinking. The solutions (youth councils, participatory budgeting) are specific and logically connected to the cause.",
          cc: "'It would be wrong to conclude that…' is an effective opening that sets up the argument. 'What they often reject is the formal political system' focuses the paragraph. 'To bring young people back to the ballot box…' links the solution to the problem clearly.",
          lr: "Precise and sophisticated: 'distrust', 'sign petitions', 'breaking promises', 'the ballot box', 'youth councils', 'participatory budgeting', 'a meaningful act', 'reluctance'.",
          gra: "Complex structures used accurately: cleft sentence ('What they often reject is…'), 'in which they can see a direct effect', 'even though…', passive present perfect ('has been used successfully'), 'by being given real influence'. No errors.",
        },
      },
    ],
  },
];
