/** C1 Review 2 (after Unit 12). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const C1_R2: CourseCheck = {
  level: "C1",
  kind: "review",
  code: "C1-R2",
  title: "Review 2: Units 7–12",
  covers: "Units 7–12",
  intro:
    "This review covers Units 7–12: collocation and register, concession and contrast, modals for criticism and regret, complex noun phrases, reporting and evaluating sources, and cohesion and ellipsis, with the vocabulary of conservation, arts funding, wellbeing at work, migration, the media and innovation. Work without the units, then check your answers and revisit any unit where you lost marks. Allow about 90 minutes: reading 20 minutes, language exercises 30 minutes and writing 40 minutes. Practise the speaking questions with a partner in class. The speaking and writing in this review use the IELTS format, so you can see how your C1 skills transfer to the IELTS test.",

  reading: {
    title: "Who speaks for the lagoon?",
    paras: [
      "When a regional newspaper announced last spring that a coastal lagoon in central Vietnam was \"dying\", the story spread quickly online. Within a week, the headline had been shared tens of thousands of times, usually accompanied by the same photograph of a dried-up channel. Few readers noticed that the photograph had been taken during an unusually dry month three years earlier, or that the article quoted only one source.",
      "The lagoon is, admittedly, under pressure. Shrimp farms have expanded along its northern shore, and the number of migratory birds recorded there each winter has fallen. Dr Lauren Smith, an ecologist who has surveyed the area for over a decade, is cautious about the cause. \"The decline is real, albeit smaller than the reports suggest,\" she says. \"What we lack is long-term data. Without it, anyone can tell whatever story suits them.\"",
      "And the stories that have been told are strikingly different. A tourism company contends that a boardwalk and visitor centre would pay for the lagoon's protection. Campaigners counter that construction would disturb the very birds the visitors would come to see. Ruth Okafor, an economist who advises coastal communities, believes both sides have overstated their case. \"Eco-tourism can generate income for conservation,\" she argues, \"but only when the community has a genuine say in how that income is spent. Otherwise, it simply moves the profits elsewhere.\"",
      "Largely missing from the coverage were the voices of the people who live there. Mr Henry Wilson left the village at nineteen to work in a factory near Hồ Chí Minh City, and returned twelve years later to take over his father's boat. \"When I came back, I felt like a stranger,\" he recalls. \"The young people had gone, and the older ones didn't trust me.\" He now leads a group of fishing families who monitor water levels and record bird numbers, data they share freely with researchers. \"Journalists should have asked us first,\" he says. \"We needn't have argued with each other online if anyone had come to look.\"",
      "The episode illustrates a wider problem in environmental reporting. A dramatic claim travels faster than a careful one, and corrections, when they come, rarely reach the same audience. Readers are not blameless either: few of those who shared the original story checked its sources or the date of its photograph.",
      "None of this means the lagoon is safe. It means that protecting it will require patient, shared evidence rather than competing headlines. The fishing families' records, modest as they are, may yet prove more valuable than any campaign, precisely because they belong to no side.",
    ],
    tasks: [
      {
        kind: "choice",
        title: "Reading skills: Matching features",
        instruction: "Which person expresses each of the following views? Choose Dr Mike, Ms Okafor or Mr Wilson. You may choose any person more than once.",
        items: [
          { q: "Local people should control how money from visitors is used.", options: ["Dr Palmer", "Ms Okafor", "Mr Wilson"], answer: 1 },
          { q: "The fall in bird numbers has been exaggerated.", options: ["Dr Palmer", "Ms Okafor", "Mr Wilson"], answer: 0 },
          { q: "Reporters failed to consult the local community.", options: ["Dr Palmer", "Ms Okafor", "Mr Wilson"], answer: 2 },
          { q: "Without records collected over many years, the situation can easily be misrepresented.", options: ["Dr Palmer", "Ms Okafor", "Mr Wilson"], answer: 0 },
        ],
      },
      {
        kind: "choice",
        title: "C1 Advanced Reading Part 8: Multiple matching",
        instruction: "For each question, choose from the paragraphs (A–F). The paragraphs may be chosen more than once.",
        items: [
          { q: "a description of how one person was received when he returned home", options: ["A", "B", "C", "D", "E", "F"], answer: 3 },
          { q: "a reference to a misleading image", options: ["A", "B", "C", "D", "E", "F"], answer: 0 },
          { q: "the idea that mistaken reports are seldom fully corrected", options: ["A", "B", "C", "D", "E", "F"], answer: 4 },
        ],
      },
      {
        kind: "choice",
        title: "Reading skills: Writer's purpose and opinion",
        instruction: "Choose the correct answer.",
        items: [
          { q: "What is the writer's main purpose in the text?", options: ["to argue that the tourism project should be stopped", "to show how incomplete reporting distorted a local environmental issue", "to describe the birds that visit the lagoon"], answer: 1 },
          { q: "What does the writer suggest about the readers who shared the story?", options: ["They were partly responsible for spreading inaccurate information.", "They were mostly local campaigners.", "They later corrected the story themselves."], answer: 0 },
          { q: "Why does the writer think the fishing families' records may prove valuable?", options: ["They are more detailed than scientific surveys.", "They were collected by trained experts.", "They are not connected to either side of the dispute."], answer: 2 },
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar and register: choose the best answer",
      instruction: "Choose the best answer.",
      items: [
        { q: "___ the gallery receives public funding, it still charges for entry.", options: ["Despite", "Even though", "However"], answer: 1 },
        { q: "The festival was a success, ___ a costly one.", options: ["albeit", "whereas", "although it"], answer: 0 },
        { q: "Some cities spend heavily on museums, ___ others prefer to fund street festivals.", options: ["despite", "albeit", "whereas"], answer: 2 },
        { q: "You ___ booked a taxi; I could have driven you to the station.", options: ["needn't have", "mustn't have", "shouldn't"], answer: 0 },
        { q: "The manager ___ warned us about the changes earlier. It was unfair to tell us on Friday afternoon.", options: ["needn't have", "should have", "must have"], answer: 1 },
        { q: "The minister is ___ to have accepted gifts from the company, although he denies it.", options: ["allegedly", "alleged", "alleging"], answer: 1 },
        { q: "Which sentence is most appropriate in a formal report?", options: ["Loads of species are in big trouble.", "A significant number of species are under threat.", "Tons of animals are kind of disappearing."], answer: 1 },
        { q: "Some participants found the training useful, but most ___.", options: ["didn't", "weren't", "haven't"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Grammar and collocation: one word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "Several species of turtle are now on the [[brink|verge]] of extinction.",
        "The new law aims to [[protect|conserve|preserve]] endangered habitats along the coast.",
        "There has been a steady rise in the number of people moving [[from]] rural areas to the cities.",
        "The company's decision [[to]] relocate the factory surprised its workers.",
        "Critics [[contend|argue|claim|maintain]] that the report ignores important evidence.",
        "The documentary has been accused [[of]] presenting only one side of the story.",
        "The first trial failed. [[This|That]] did not, however, discourage the team.",
        "I [[should]] have taken a break; I was exhausted by the end of the day.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 7–12",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: habitat, endangered, patron, subsidise, burnout, workload, diaspora, integrate, credible, bias, venture, mitigate, dialect, erosion.",
      items: [
        "Draining the wetland destroyed the [[habitat]] of several rare birds.",
        "The [[endangered]] turtles that nest on this beach are now protected by law.",
        "A wealthy [[patron]] paid for the restoration of the old theatre.",
        "Should the state [[subsidise|subsidize]] opera tickets so that more people can afford them?",
        "Months of long hours and constant pressure led to [[burnout]], and she had to take time off work.",
        "A heavy [[workload]] is one of the main causes of stress at work.",
        "The Vietnamese [[diaspora]] in Europe keeps many traditions alive.",
        "It can take years for new arrivals to [[integrate]] fully into a new community.",
        "The website is not a [[credible]] source; it gives no evidence for its claims.",
        "The report showed a clear [[bias]] towards the company's point of view.",
        "The new business [[venture]] carries high risks but could be very profitable.",
        "Companies test products on small groups first to [[mitigate]] the risks of a failed launch.",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "Despite the museum is free, few people visit it.", answer: "Although the museum is free, few people visit it. (or: Despite the museum being free, few people visit it.)" },
        { q: "I mustn't have bought so many tickets; only three friends came.", answer: "I needn't have bought so many tickets; only three friends came." },
        { q: "The company is alleged that it polluted the river.", answer: "The company is alleged to have polluted the river." },
        { q: "The number of migrants who they arrived last year was higher than expected.", answer: "The number of migrants who arrived last year was higher than expected." },
        { q: "Albeit the risks were high, the investors went ahead.", answer: "Although the risks were high, the investors went ahead." },
        { q: "She should have took a holiday before she became exhausted.", answer: "She should have taken a holiday before she became exhausted." },
        { q: "The government made a research into the causes of species loss.", answer: "The government carried out research into the causes of species loss." },
        { q: "Some critics praised the exhibition, whereas others did.", answer: "Some critics praised the exhibition, whereas others did not." },
      ],
    },
  ],

  speaking: [
    "Part 1: Do you prefer to get your news from a single source or from several? Why?",
    "Part 2: Describe a natural place in your country that you think should be protected. You should say where it is, what it is like and what threatens it, and explain why you think it is worth protecting.",
    "Part 3: Whereas some people see migration as a loss for their home town, others see it as an opportunity. Which view do you find more convincing?",
    "Part 3: Should employers be held responsible for their employees' mental wellbeing?",
    "Part 3: How can ordinary people judge whether a news story is credible?",
  ],

  writing: {
    prompt:
      "Some people believe that public money should be spent on the arts, such as theatres, museums and music. Others argue that this money would be better spent on services such as health care and education. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 8: the model has about 310 words)",
    model:
      "Whenever public budgets are tight, spending on the arts is among the first items to be questioned. While I understand why many people would rather see that money directed towards hospitals and schools, I believe that a modest, well-targeted arts budget is a legitimate and even necessary use of public funds.\n\nThose who oppose arts funding make a persuasive moral case. When patients wait months for treatment and rural schools lack basic equipment, subsidising an orchestra or a gallery can appear indefensible. Essential services, they argue, meet needs that people cannot meet for themselves, whereas the arts are largely enjoyed by those who could afford to pay. On this view, every đồng spent on a theatre is a đồng taken away from a hospital ward.\n\nHowever, this argument rests on a sharp division between essential and optional spending that does not survive closer examination. Without public support, the arts would not disappear, but they would become the preserve of the wealthy, since only commercially profitable work would survive. Public funding is precisely what allows a free museum to welcome schoolchildren, or a provincial theatre to stage traditional forms such as chèo that might otherwise be lost. Cultural institutions also generate tourism and local employment, albeit on a smaller scale than their supporters sometimes claim.\n\nIn my view, the real question is therefore one of proportion. The arts typically receive a tiny fraction of national budgets, and reallocating that fraction would make little difference to hospitals while doing considerable damage to cultural life. Governments should, however, ensure that funded projects are accessible to the whole population rather than a privileged few.\n\nIn conclusion, although essential services must remain the priority, a society that funds only what is immediately useful risks losing much of what makes it worth living in.",
  },

  vnTip:
    "Với dạng Matching features, đừng chỉ tìm tên người rồi đọc câu ngay sau đó: ý kiến của một người có thể nằm ở nhiều chỗ, và câu hỏi thường dùng từ đồng nghĩa (ví dụ \"exaggerated\" thay cho \"smaller than the reports suggest\"). Trước khi làm bài, gạch chân mọi chỗ nhắc đến từng người, kể cả khi bài viết chỉ dùng \"she\" hoặc \"he\".",
};
