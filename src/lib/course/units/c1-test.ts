/** C1 End-of-level test (Units 1–12). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const C1_TEST: CourseCheck = {
  level: "C1",
  kind: "test",
  code: "C1-T",
  title: "End-of-level test",
  covers: "Units 1–12",
  intro:
    "This test covers all twelve units of Level C1. It takes about 2 hours: Reading (30 minutes), Language in use (40 minutes) and Writing (45 minutes), followed by a speaking test of about 15 minutes with a partner and your teacher. Work without a dictionary or your notes. The pass mark is 65%. The speaking and writing follow the Cambridge C1 Advanced format, and the writing is marked for content, communicative achievement, organisation and language. The reading follows C1 Advanced Reading Parts 5 and 8.",

  reading: {
    title: "The night shift economy",
    paras: [
      "Long after the offices of central Glasgow have emptied, a second city wakes up. Delivery riders queue outside restaurants that open only after dark, call-centre staff take calls from customers on the other side of the world, and hospital laboratories process the day's samples. Economists have begun to call this the night-time economy, and in many large cities it now accounts for a substantial share of employment. Yet it remains remarkably poorly understood, partly because the people who plan cities tend to work during the day.",
      "The growth of night work is driven by several forces at once. Global supply chains mean that a factory in Birmingham may need to respond to orders placed during the working day in Europe or North America. Online shopping has created expectations of next-day, or even same-day, delivery, which can only be met if warehouses operate around the clock. And in a city where daytime traffic is severely congested, some businesses have simply concluded that it is more efficient to move goods when the roads are clear.",
      "For many workers, night shifts offer genuine advantages. Pay is often higher, and for students or parents with young children, working at night can make it possible to study or care for family during the day. Mr Leo Harris, who has sorted parcels in a suburban warehouse for four years, is clear about why he chose the job. \"The extra money paid for my sister's university fees,\" he says. \"I wouldn't have been able to do that on a day shift.\"",
      "The costs, however, are considerable, albeit harder to see. Research on shift work has repeatedly linked long-term night work to poor sleep, digestive problems and a higher risk of several chronic conditions, although the precise causes are still debated. Social costs are less often discussed. Workers describe missing family meals, festivals and the ordinary conversations that hold households together. \"In hindsight, I should have asked for day shifts sooner,\" admits Ms Rachel Lambert, a former call-centre supervisor. \"By the time I did, I barely knew my own children's friends.\"",
      "Cities, too, have been slow to adapt. Public transport in most British cities runs mainly on daytime timetables, which leaves night workers dependent on cars and taxis, sometimes after twelve hours on their feet. Street lighting, cafés and health services are often concentrated in areas that are busy in the evening rather than in the industrial zones where night workers actually are. Some urban planners argue that cities should appoint officials with specific responsibility for the night, as London and a number of other European cities have done, so that these needs are considered systematically rather than case by case.",
      "Not everyone is convinced. Critics contend that planning for the night-time economy risks normalising working patterns that ought instead to be limited. Were cities to make night work more convenient, they argue, employers would face even less pressure to reorganise their operations so that fewer people need to work at night at all. On this view, the priority should be stronger rules on rest periods and pay, rather than better buses.",
      "The two positions are not, perhaps, as incompatible as they first appear. Few would argue that hospitals or emergency services can close at night, and few would defend a system in which warehouse staff work through the night simply because it is cheaper than investing in better roads. What both sides share is a recognition that night work has, until recently, been largely invisible to policymakers. Making it visible, through reliable data on who works at night, where and why, would be a sensible first step, whichever direction policy eventually takes.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "Questions 1–5: C1 Advanced Reading Part 5 (multiple choice)",
        instruction: "For questions 1–5, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          { q: "According to paragraph A, why is the night-time economy poorly understood?", options: ["It employs very few people.", "The people who plan cities mostly work in the daytime.", "Night workers refuse to take part in surveys.", "It has only existed for a few years."], answer: 1 },
          { q: "Which reason for the growth of night work is given in paragraph B?", options: ["Workers prefer the quieter conditions at night.", "Factories are cheaper to run when it is cool.", "Goods can be moved more efficiently when the roads are clear.", "Governments pay extra to companies that open at night."], answer: 2 },
          { q: "What does Ms Bennett's comment in paragraph D show?", options: ["Night work can damage family relationships.", "Supervisors earn more than other night workers.", "Call centres treat their staff unfairly.", "Day shifts are harder to get than night shifts."], answer: 0 },
          { q: "What do critics argue in paragraph F?", options: ["Night workers should be given better buses.", "Hospitals should not stay open at night.", "Cities should copy European night officials.", "Making night work easier may reduce pressure on employers to limit it."], answer: 3 },
          { q: "What is the writer's main conclusion?", options: ["Night work should be banned except in hospitals.", "Better data on night work would be a sensible first step.", "Critics of night planning are completely wrong.", "Most people prefer working during the day."], answer: 1 },
        ],
      },
      {
        kind: "match",
        title: "Questions 6–13: C1 Advanced Reading Part 8 (multiple matching)",
        instruction: "For questions 6–13, choose from the paragraphs (A–G). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        items: [
          { q: "In which paragraph does the writer describe the kinds of work that happen after dark?", answer: 0 },
          { q: "link night work to the demands of online shoppers?", answer: 1 },
          { q: "give an example of someone who used higher pay to support a relative?", answer: 2 },
          { q: "mention that the causes of some health problems are still debated?", answer: 3 },
          { q: "say that services are located where night workers are not?", answer: 4 },
          { q: "refer to a role that some European cities have created?", answer: 4 },
          { q: "suggest that rules on rest and pay matter more than transport?", answer: 5 },
          { q: "argue that two opposing views share some common ground?", answer: 6 },
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar: choose the best answer",
      instruction: "Choose the best answer.",
      items: [
        { q: "Not only ___ the deadline, but they also went over budget.", options: ["they missed", "did they miss", "they did miss"], answer: 1 },
        { q: "___ the risks, the board approved the project.", options: ["Having considered", "Considered", "Having been considering"], answer: 0 },
        { q: "___ you need any further information, please contact the office.", options: ["Should", "Would", "Unless"], answer: 0 },
        { q: "The findings ___ that the policy has had a modest effect, although more data is needed.", options: ["prove", "appear to suggest", "definitely show"], answer: 1 },
        { q: "I ___ more attention in the meeting; now I have no idea what we agreed.", options: ["must have paid", "should have paid", "needn't have paid"], answer: 1 },
        { q: "The museum was popular, ___ expensive to run.", options: ["albeit", "whereas", "despite"], answer: 0 },
        { q: "Which is the most academic way to express the idea?", options: ["Because people moved to cities so fast, there were problems.", "Rapid urbanisation led to a number of problems.", "People moved fast and this was a problem."], answer: 1 },
        { q: "Some participants completed the survey online; others ___ by phone.", options: ["did so", "did it so", "so did"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Open cloze: one word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "Rarely [[has|have]] a government policy been so widely criticised.",
        "[[Had]] the factory closed, hundreds of people would have lost their jobs.",
        "The report sheds new light [[on]] the causes of the crisis.",
        "There is a disproportionate number of young people [[in|among]] the unemployed.",
        "The new rules are intended to narrow the [[gap]] between rich and poor schools.",
        "She resigned, [[having]] worked for the company for over twenty years.",
        "The researcher was accused [[of]] overstating the importance of her results.",
        "In hindsight, we [[should|could]] have planned the project more carefully.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–12",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: scrutiny, viable, remittance, infrastructure, burnout, subsidy, verify, scepticism, biodiversity, rigorous, sponsorship, cognitive, calculated, disruption.",
      items: [
        "Ageing roads and bridges show how badly the city's [[infrastructure]] needs investment.",
        "Without a government [[subsidy]], the theatre would have to close.",
        "Journalists should always [[verify]] a story before they publish it.",
        "Every [[remittance]] sent home by workers abroad helps families pay for school.",
        "The drug was approved only after [[rigorous]] testing.",
        "Months of overtime left her suffering from [[burnout]].",
        "Clearing the forest has caused a serious loss of [[biodiversity]].",
        "Opening a second shop was a [[calculated]] risk, but it paid off.",
        "The proposal is not financially [[viable]] without more investors.",
        "The floods caused major [[disruption]] to supply chains.",
        "Public officials should expect their spending to face close [[scrutiny]].",
        "Many readers now treat online health advice with healthy [[scepticism]].",
      ],
    },
    {
      kind: "gaps",
      title: "D. Word formation",
      instruction: "Use the word in capitals to form a word that fits the gap.",
      items: [
        "The rapid [[urbanisation|urbanization]] of the region has put pressure on water supplies. (URBAN)",
        "Many people find the [[unpredictability]] of shift work hard to manage. (PREDICT)",
        "The study was criticised because its sample was [[unrepresentative]] of the population. (REPRESENT)",
        "There has been a [[disproportionate]] increase in the cost of housing compared with wages. (PROPORTION)",
        "[[Paradoxically]], the more information we have, the less we seem to trust it. (PARADOX)",
        "Workers' [[participation]] in decision-making tends to improve morale. (PARTICIPATE)",
      ],
    },
    {
      kind: "open",
      title: "E. Rewrite the sentences",
      instruction: "Complete the second sentence so that it means the same as the first. Use the words given.",
      items: [
        { q: "We had never seen such a crowd at the festival before. → Never before …", answer: "Never before had we seen such a crowd at the festival." },
        { q: "If the company had not invested in training, it would have lost its best staff. → Had …", answer: "Had the company not invested in training, it would have lost its best staff." },
        { q: "The population grew quickly, and this caused housing shortages. → The rapid …", answer: "The rapid growth of the population caused housing shortages." },
        { q: "It was a mistake for the manager not to consult the team. → The manager should …", answer: "The manager should have consulted the team." },
        { q: "The results definitely prove that the scheme works. (Make it more cautious.) → The results would …", answer: "The results would seem to suggest that the scheme works. (also: The results would appear to indicate that the scheme may work.)" },
        { q: "Although the film was praised by critics, it lost money. → Despite …", answer: "Despite being praised by critics, the film lost money. (also: Despite the fact that the film was praised by critics, it lost money.)" },
      ],
    },
    {
      kind: "open",
      title: "F. Find and correct the mistake",
      instruction: "Each sentence has one mistake in grammar, word choice or register. Write the correct sentence.",
      items: [
        { q: "Seldom the government has admitted that it was wrong.", answer: "Seldom has the government admitted that it was wrong." },
        { q: "Walking to the station, the rain started to fall heavily.", answer: "As I was walking to the station, it started to rain heavily. (A participle clause must describe the subject.)" },
        { q: "Despite of the high cost, the project went ahead.", answer: "Despite the high cost, the project went ahead. (also: In spite of the high cost, …)" },
        { q: "The researchers did a lot of experiments to find out about the virus.", answer: "The researchers conducted numerous experiments to investigate the virus." },
        { q: "She must have told us earlier; it was unfair to tell us on the day.", answer: "She should have told us earlier; it was unfair to tell us on the day." },
        { q: "The number of people who are working from home have doubled.", answer: "The number of people who are working from home has doubled." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Do you prefer working or studying in the morning or at night? Why?",
    "Part 1 (interview): How has the area where you live changed in recent years?",
    "Part 1 (interview): Where do you usually get your news from?",
    "Part 2 (long turn, the pictures are described in words): Picture A shows a nurse starting a night shift in a hospital; picture B shows a delivery rider waiting for an order at midnight; picture C shows a young programmer working late at home. Choose two of the pictures and say why these people might be working at night and how it might affect their lives. Talk for about a minute. Your partner then answers: Would you be willing to work at night? (about 30 seconds)",
    "Part 3 (collaborative task): Here are some things that could make life better for people who work at night: night buses, health checks, extra pay, quiet housing and childcare. Talk together for two minutes about how helpful each one would be. Then you have one minute to decide which one employers should provide.",
    "Part 4 (discussion): Should cities do more to support people who work at night, or should night work be limited?",
    "Part 4 (discussion): Has technology made it harder or easier for people to judge whether information is true?",
    "Part 4 (discussion): To what extent should governments, rather than individuals, be responsible for people's wellbeing?",
  ],

  writing: {
    prompt:
      "C1 Advanced Part 1 (essay). Your class has attended a panel discussion on the growth of night work in cities. You have made the notes below.\n\nWhat are the most serious effects of more people working at night?\n\nNotes:\n1. health\n2. family life\n3. the city's economy\n\nSome opinions expressed in the discussion:\n“Our bodies were simply not designed to be awake all night.”\n“My parents worked nights and I hardly saw them.”\n“A city that never sleeps creates thousands of jobs.”\n\nWrite an essay discussing two of the effects in your notes. You should explain which effect you think is more important, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
    target: "220–260 words in about 45 minutes (C1 Advanced Part 1: the model has about 250 words)",
    model:
      "As cities increasingly operate around the clock, a growing number of people work while others sleep. Of the many consequences of this trend, its effects on health and on the urban economy deserve particular attention.\n\nThe health risks of night work are well documented. Humans are biologically programmed to sleep at night, and those who repeatedly reverse this pattern tend to suffer from poorer sleep, digestive problems and a higher risk of long-term illness. Delivery riders and security guards, who often combine night shifts with long hours, are especially vulnerable, since they rarely have access to the health checks that larger employers provide.\n\nThe economic effects, by contrast, are largely positive. A city that functions at night creates employment in transport, health care, logistics and hospitality, and allows businesses to serve customers in other time zones. For many young people, night work offers a first job or a way to earn extra income while studying during the day.\n\nWeighing the two, I believe the effect on health is the more important, precisely because the economic benefits depend on it. A workforce that is chronically exhausted will be less productive, more prone to accidents and more likely to need medical care, eroding the very gains that night work is supposed to bring. Rather than limiting night work, therefore, cities and employers should take responsibility for reducing its harm, through regular health checks, limits on consecutive night shifts and safe transport home. Only then will the economic advantages prove sustainable.",
  },

  vnTip:
    "Đề \"Do the advantages outweigh the disadvantages?\" bắt buộc bạn phải trả lời rõ: lợi lớn hơn hay hại lớn hơn, ngay trong mở bài và kết bài. Bài chỉ liệt kê lợi và hại mà không cân nhắc sẽ khó vượt band 6 ở tiêu chí Task Response. Sau bài kiểm tra này, nếu đạt từ 65% trở lên, bạn đã sẵn sàng cho C2 và cho bộ sách Academic IELTS.",
};
