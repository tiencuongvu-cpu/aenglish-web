/** C1 End-of-level test (Units 1–12). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const C1_TEST: CourseCheck = {
  level: "C1",
  kind: "test",
  code: "C1-T",
  title: "End-of-level test",
  covers: "Units 1–12",
  intro:
    "This test covers all twelve units of Level C1. It takes about 2 hours: Reading (30 minutes), Language in use (40 minutes) and Writing (40 minutes), followed by a speaking test of about 14 minutes with your teacher. Work without a dictionary or your notes. The pass mark is 65%. The reading is at the level of IELTS Academic Passage 2 or 3, and the writing is marked with the four IELTS criteria, so your result gives a rough guide to your band score.",

  reading: {
    title: "The night shift economy",
    paras: [
      "Long after the offices of central Hồ Chí Minh City have emptied, a second city wakes up. Delivery riders queue outside restaurants that open only after dark, call-centre staff take calls from customers on the other side of the world, and hospital laboratories process the day's samples. Economists have begun to call this the night-time economy, and in many large cities it now accounts for a substantial share of employment. Yet it remains remarkably poorly understood, partly because the people who plan cities tend to work during the day.",
      "The growth of night work is driven by several forces at once. Global supply chains mean that a factory in Bình Dương may need to respond to orders placed during the working day in Europe or North America. Online shopping has created expectations of next-day, or even same-day, delivery, which can only be met if warehouses operate around the clock. And in a city where daytime traffic is severely congested, some businesses have simply concluded that it is more efficient to move goods when the roads are clear.",
      "For many workers, night shifts offer genuine advantages. Pay is often higher, and for students or parents with young children, working at night can make it possible to study or care for family during the day. Mr Võ Quốc Bảo, who has sorted parcels in a suburban warehouse for four years, is clear about why he chose the job. \"The extra money paid for my sister's university fees,\" he says. \"I wouldn't have been able to do that on a day shift.\"",
      "The costs, however, are considerable, albeit harder to see. Research on shift work has repeatedly linked long-term night work to poor sleep, digestive problems and a higher risk of several chronic conditions, although the precise causes are still debated. Social costs are less often discussed. Workers describe missing family meals, festivals and the ordinary conversations that hold households together. \"In hindsight, I should have asked for day shifts sooner,\" admits Ms Lâm Thu Trang, a former call-centre supervisor. \"By the time I did, I barely knew my own children's friends.\"",
      "Cities, too, have been slow to adapt. Public transport in most Vietnamese cities runs on daytime timetables, which leaves night workers dependent on motorbikes, sometimes after twelve hours on their feet. Street lighting, food stalls and health services are often concentrated in areas that are busy in the evening rather than in the industrial zones where night workers actually are. Some urban planners argue that cities should appoint officials with specific responsibility for the night, as a number of European cities have done, so that these needs are considered systematically rather than case by case.",
      "Not everyone is convinced. Critics contend that planning for the night-time economy risks normalising working patterns that ought instead to be limited. Were cities to make night work more convenient, they argue, employers would face even less pressure to reorganise their operations so that fewer people need to work at night at all. On this view, the priority should be stronger rules on rest periods and pay, rather than better buses.",
      "The two positions are not, perhaps, as incompatible as they first appear. Few would argue that hospitals or emergency services can close at night, and few would defend a system in which warehouse staff work through the night simply because it is cheaper than investing in better roads. What both sides share is a recognition that night work has, until recently, been largely invisible to policymakers. Making it visible, through reliable data on who works at night, where and why, would be a sensible first step, whichever direction policy eventually takes.",
    ],
    tasks: [
      {
        kind: "headings",
        title: "Questions 1–5: Matching headings",
        instruction: "Choose the correct heading for paragraphs B–F from the list of headings. There are more headings than paragraphs.",
        headings: [
          "Hidden costs to health and family life",
          "The reasons behind the growth of night work",
          "Why some people prefer to work at night",
          "A city designed for daytime",
          "A ban on night work in Europe",
          "An objection to planning for the night",
          "The history of shift work in factories",
          "Night work as an opportunity for students only",
        ],
        items: [
          { para: "Paragraph B", answer: 1 },
          { para: "Paragraph C", answer: 2 },
          { para: "Paragraph D", answer: 0 },
          { para: "Paragraph E", answer: 3 },
          { para: "Paragraph F", answer: 5 },
        ],
      },
      {
        kind: "tfng",
        title: "Questions 6–10: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "The night-time economy is not well understood by city planners.", answer: "YES" },
          { q: "The health effects of night work have been fully explained by research.", answer: "NO" },
          { q: "Night workers in Vietnam earn more than night workers in Europe.", answer: "NOT GIVEN" },
          { q: "The views of planners and their critics have nothing in common.", answer: "NO" },
          { q: "Collecting better information about night work would be a useful start.", answer: "YES" },
        ],
      },
      {
        kind: "gaps",
        title: "Questions 11–14: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "Some businesses move goods at night because daytime traffic is severely [[congested]].",
          "Mr Bảo used his extra pay to cover his sister's university [[fees]].",
          "Night workers often rely on [[motorbikes]] because public transport follows daytime timetables.",
          "Critics prefer stronger rules on [[rest periods]] and pay.",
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
    "Part 1: Do you prefer working or studying in the morning or at night? Why?",
    "Part 1: How has the area where you live changed in recent years?",
    "Part 1: Where do you usually get your news from?",
    "Part 2: Describe a risk you took that turned out well. You should say what the risk was, when you took it and why you decided to take it, and explain how you felt about the result.",
    "Part 3: Should cities do more to support people who work at night, or should night work be limited?",
    "Part 3: Has technology made it harder or easier for people to judge whether information is true?",
    "Part 3: To what extent should governments, rather than individuals, be responsible for protecting endangered species?",
  ],

  writing: {
    prompt:
      "In many cities, more and more people work at night, in jobs such as delivery, health care and customer service. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 8: the model has about 320 words)",
    model:
      "In large cities across Asia, a growing proportion of the workforce now starts work when most people are going to bed. While this trend brings real economic benefits, I believe that, as it is currently managed, its disadvantages outweigh them.\n\nThe case for night work is not difficult to make. Some services, such as hospitals and emergency response, simply cannot stop at night, and their staff perform work that society depends on. In addition, global trade and online shopping have created demand that operates around the clock, and night shifts allow businesses to meet it. For individual workers, the higher pay that night work usually attracts can make a significant difference, and the flexibility it offers may allow students to attend classes or parents to care for young children during the day.\n\nHowever, these benefits come at a considerable cost, much of which is borne by the workers themselves. Research has consistently associated long-term night work with poor sleep and a range of chronic health problems. The social consequences are less visible but no less serious: night workers frequently miss family meals, festivals and the everyday contact that sustains relationships. Moreover, cities are rarely designed with night workers in mind. Public transport typically stops in the late evening, which leaves exhausted employees to travel home by motorbike on poorly lit roads.\n\nIt could be argued that these problems can be solved through better planning, and to some extent this is true. Yet much night work exists not because it is essential, but because it is cheaper than the alternatives. Unless rules on pay, rest periods and safe transport are strengthened, the benefits of the night-time economy will continue to accrue mainly to employers.\n\nIn conclusion, although night work is sometimes unavoidable and can benefit individual workers, its overall costs currently outweigh its advantages, and governments should act to limit it where it is not genuinely necessary.",
  },

  vnTip:
    "Đề \"Do the advantages outweigh the disadvantages?\" bắt buộc bạn phải trả lời rõ: lợi lớn hơn hay hại lớn hơn, ngay trong mở bài và kết bài. Bài chỉ liệt kê lợi và hại mà không cân nhắc sẽ khó vượt band 6 ở tiêu chí Task Response. Sau bài kiểm tra này, nếu đạt từ 65% trở lên, bạn đã sẵn sàng cho C2 và cho bộ sách Academic IELTS.",
};
