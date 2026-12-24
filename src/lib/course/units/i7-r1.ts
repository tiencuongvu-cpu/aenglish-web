/** Academic IELTS Band 7–8, Review 1 (after Unit 6). Original material. The city, the survey, the pilot scheme, the people and all data are invented (practice data). */
import type { CourseCheck } from "../types";
import { BOOK_REVIEW } from "./ielts-book-review";

export const I7_R1: CourseCheck = {
  level: "I7",
  kind: "review",
  code: "I7-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review covers Units 1–6: prepositions and approximation for data, participle phrases, stating and hedging a position, mixed conditionals, nominalisation and cleft sentences, with the vocabulary of population and ageing, urban planning, science and the public, health spending, water and language. The reading mixes three question types from those units: matching headings, True / False / Not Given and summary completion. Work without the units, then check your answers and go back to any unit where you lost marks. Allow about 90 minutes: Reading 20 minutes, language exercises 25 minutes and Writing 40 minutes. Practise the speaking questions with a partner or your teacher in class.",

  reading: {
    title: "Growing old above the street",
    paras: [
      "When the port city of Westhaven drew up its first master plan in the 1990s, its planners were designing for a young population. Just under 6% of residents were aged 65 or over, and the priority was to house the thousands of workers arriving from the countryside. Thirty years later, that share has more than doubled, to 13.4%, and it is projected to reach roughly one in five by 2045. Many of the people who moved into the city's first apartment towers as young parents are now growing old in them, and the buildings, it seems, were not designed with that in mind. Families were expected to move on to larger homes as their incomes rose; in practice, most stayed, and the towers aged along with them.",
      "The difficulties are rarely dramatic, but they accumulate. A lift that breaks down for a week can leave a resident on the twelfth floor effectively confined to her flat. Pavements blocked by parked motorbikes push older pedestrians into the road. Clinics, markets and pharmacies, built for a population that travelled by motorbike, tend to be clustered along main roads rather than within walking distance of home. A survey of 1,200 residents aged over 70, carried out by the city's university in 2024, found that almost 40% left their building fewer than three times a week, and that it was not illness but the difficulty of the journey that kept most of them indoors.",
      "Isolation of this kind has costs that extend well beyond the individual. Older people who rarely go out tend to become less active, and inactivity is linked to falls, weaker muscles and a faster decline in memory. Dr Laura Bennett, a public health researcher who worked on the survey, estimates that a single fall requiring hospital treatment costs the health system more than a year of weekly home visits. 'If the city had built step-free entrances thirty years ago,' she says, 'we would be spending far less on emergency care today.' Her figures are approximate, and she is careful to say so, but the direction of her argument is hard to dispute.",
      "Rebuilding the towers is out of the question. What the city has tried instead is a series of small, incremental changes. In one pilot district, a car park left empty after a market moved away was repurposed as a shaded courtyard with benches, a pharmacy and a health station. Pavements on three streets were widened and cleared of parking, and the bus company agreed to add stops within 300 metres of every tower. Handrails were fitted at the entrance to each tower, and lift repairs were given priority over other maintenance. Residents were consulted at each stage, and it was their suggestion, rather than the planners', that the courtyard should stay open in the evening, when the heat has eased.",
      "The early results are encouraging, though modest. A year after the changes, the proportion of older residents in the pilot district who went out every day had risen from 31% to 44%, an increase of thirteen percentage points, while in a comparison district it barely changed. Attendance at the health station's free blood pressure checks was well over the planners' target. However, the pilot covered only four towers, and the researchers acknowledge that the residents who took part may have been more motivated than average.",
      "Not everyone is persuaded that the scheme should be extended. Mr Robert Hale, who chairs the city's transport committee, argues that removing parking from busy streets simply moves congestion elsewhere, and that the cost of the courtyard, if repeated across the city, would put a strain on a budget that is already stretched. Others worry about gentrification: once a district becomes more pleasant to live in, rents tend to rise, and the older tenants the changes were meant to help may be the first to be displaced.",
      "These objections deserve to be taken seriously, but they are arguments about how to expand the scheme, not about whether to do so. A city in which a fifth of the population may soon be over 65 cannot afford to plan as though its residents will always be thirty. What the pilot shows is not that a courtyard can solve the problems of an ageing population. It is that small, well-placed changes, designed with the people who will use them, can make a measurable difference at relatively little cost. It also suggests where to begin: with the routes that older residents already take every day, and with the people who know those routes best.",
    ],
    tasks: [
      {
        kind: "headings",
        title: "Matching headings",
        instruction:
          "Choose the correct heading for paragraphs B–E from the list of headings. There are more headings than paragraphs. Read the whole paragraph and decide its MAIN idea; a heading that matches one detail or one repeated word is usually the trap.",
        headings: [
          "Residents' opposition to a pilot scheme",
          "Promising findings, with some limitations",
          "Practical obstacles that keep people at home",
          "A housing shortage caused by an ageing population",
          "Modest adjustments instead of large-scale rebuilding",
          "The financial case for building more hospitals",
          "Why isolation is a public problem, not only a private one",
          "Why older residents prefer high-rise living",
        ],
        items: [
          { para: "Paragraph B", answer: 2 },
          { para: "Paragraph C", answer: 6 },
          { para: "Paragraph D", answer: 4 },
          { para: "Paragraph E", answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True / False / Not Given",
        instruction:
          "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. Check every number and every limiting word (just under, almost, most): a statement that is nearly right is FALSE.",
        items: [
          { q: "When the city's first master plan was drawn up, more than 6% of residents were aged 65 or over.", answer: "FALSE" },
          { q: "According to the 2024 survey, poor health was the main reason why most older residents stayed indoors.", answer: "FALSE" },
          { q: "The courtyard in the pilot district was created on land that had previously been used for parking.", answer: "TRUE" },
          { q: "Residents of the comparison district were older on average than those in the pilot district.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "Summary completion",
        instruction: "Complete the summary of paragraphs E and F. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
        items: [
          "A year after the changes, the share of older residents who went out every day had risen by thirteen [[percentage points]].",
          "Attendance at the free [[blood pressure]] checks was higher than the planners had aimed for.",
          "The chair of the transport committee believes that taking parking away from busy streets only moves [[congestion]] to other places.",
          "Some people fear that rising rents could mean the older tenants the scheme was designed for are [[displaced]].",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar: choose the best answer",
      instruction: "Choose the best answer, A, B or C.",
      items: [
        { q: "The proportion of residents aged over 65 rose ___ 6% ___ 13% between 1995 and 2025.", options: ["by … to", "from … to", "from … at"], answer: 1 },
        { q: "The table shows 41%. Which description is accurate?", options: ["Nearly 40% of the residents were over 60.", "Well over 40% of the residents were over 60.", "Just over 40% of the residents were over 60."], answer: 2 },
        { q: "The share of residents who went out daily rose from 31% to 44%. This was an increase of ___.", options: ["thirteen percentage points", "thirteen per cent", "thirteen percentages"], answer: 0 },
        { q: "___ in 1998, the tower now houses more than 400 residents aged 65 or over.", options: ["Building", "Built", "Having built"], answer: 1 },
        { q: "Which sentence makes a claim that is suitably cautious for a Task 2 essay?", options: ["Public health campaigns always change people's behaviour.", "Public health campaigns may possibly perhaps change behaviour.", "Public health campaigns tend to change behaviour only when they are repeated."], answer: 2 },
        { q: "If the city ___ step-free entrances in the 1990s, fewer older people would be housebound now.", options: ["had built", "built", "would have built"], answer: 0 },
        { q: "Farmers have noticed a sharp increase ___ the cost of pumping groundwater.", options: ["of", "in", "for"], answer: 1 },
        { q: "___ keeps a family language alive is regular contact with other young speakers.", options: ["It is", "That", "What"], answer: 2 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Vocabulary from Units 1–6",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: outpace, negligible, derelict, consultation, replicate, caveat, adherence, uptake, replenish, attrition.",
      items: [
        "Demand for care places is growing so fast that it is likely to [[outpace]] supply within a decade.",
        "The effect of the new tax on fuel prices was [[negligible]]: prices rose by less than 0.1%.",
        "The warehouse had stood [[derelict]] for twenty years before it was turned into a library.",
        "Three other laboratories have failed to [[replicate]] the results, which casts doubt on the original study.",
        "The main finding came with an important [[caveat]]: the sample included only city hospitals.",
        "[[Adherence]] to the treatment fell sharply once patients had to pay for their own medicine.",
        "Heavy rain in the wet season helps to [[replenish]] the aquifer, but not as quickly as farmers pump water out of it.",
        "Without regular practice, language [[attrition]] can begin surprisingly early in childhood.",
      ],
    },
    {
      kind: "choice",
      title: "C. Collocation and word form",
      instruction: "Choose the word that completes each sentence correctly.",
      items: [
        { q: "The money saved through prevention is partly ___ by the cost of the screening programme.", options: ["outpaced", "offset", "outnumbered"], answer: 1 },
        { q: "Most demographers ___ the fall in population growth to lower fertility rates.", options: ["attribute", "contribute", "distribute"], answer: 0 },
        { q: "The rapid ___ of the aquifer has caused the ground to sink in several districts.", options: ["deplete", "depleted", "depletion"], answer: 2 },
        { q: "Many residents feared that the redevelopment would ___ them from the neighbourhood where they had grown up.", options: ["repurpose", "displace", "pedestrianise"], answer: 1 },
        { q: "There is now a broad scientific ___ that the warming trend is real.", options: ["caveat", "candour", "consensus"], answer: 2 },
        { q: "The researchers were ___ of drawing firm conclusions from such a small sample.", options: ["wary", "decisive", "shaky"], answer: 0 },
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "Each sentence was written by a candidate and has one mistake. Write the correct sentence.",
      items: [
        { q: "The proportion of residents over 80 increased 4% from 6% to 10%.", answer: "The proportion of residents over 80 increased by four percentage points, from 6% to 10%." },
        { q: "Located near the river, many tourists visit the old market every weekend.", answer: "Located near the river, the old market is visited by many tourists every weekend. (The participle phrase must describe the subject that follows it.)" },
        { q: "If the city had invested in buses twenty years ago, the roads would not have been so congested now.", answer: "If the city had invested in buses twenty years ago, the roads would not be so congested now. (past condition, present result)" },
        { q: "There was a significant increase of the use of groundwater for farming.", answer: "There was a significant increase in the use of groundwater for farming." },
        { q: "What worried the researchers most it was the low response rate.", answer: "What worried the researchers most was the low response rate." },
        { q: "In my opinion, I think that the data definitely proves the policy failed.", answer: "In my view, the data suggests that the policy largely failed. (also: I would argue that the data indicates the policy failed.)" },
      ],
    },
    ...BOOK_REVIEW["I7-R1"],
  ],

  speaking: [
    "Part 1: Are there many older people living in your neighbourhood? What do they usually do during the day?",
    "Part 1: Would you rather live on a high floor of an apartment building or close to the ground? Why?",
    "Part 2: Describe a place in your town or city that has been changed to make it better for the people who use it. You should say:",
    "where it is and what it was like before",
    "what was changed and who made the change",
    "who uses the place now",
    "and explain whether you think the change has been a success.",
    "Part 3: Should cities spend more on adapting housing for older people, or on building new hospitals?",
    "Part 3: Why do you think some people are sceptical about scientific advice on health?",
    "Part 3: If your grandparents' generation had learned more foreign languages, how might life in Vietnam be different today?",
  ],

  writing: {
    prompt:
      "In many growing cities, old low-rise neighbourhoods are being demolished to make way for high-rise apartment buildings. Some people think this is necessary to house a growing population, while others believe that these neighbourhoods should be preserved. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 8: the model has about 310 words)",
    model:
      "As cities across Asia grow upwards, neighbourhoods of narrow lanes and family houses are increasingly being cleared to make way for apartment towers. Some regard this as the only realistic way to house a rising population, while others believe such districts are worth protecting. In my view, the case for preservation is stronger than it first appears, although it cannot be absolute.\n\nThose who support redevelopment make a serious point. Land in a growing city is scarce, and a single tower can house several hundred families on land that once held twenty houses. Many older houses, moreover, lack proper drainage or fire safety, so their residents may well be living in worse conditions than they would in a modern flat. Seen in this light, preservation can look less like protecting heritage than like protecting poor housing.\n\nWhat this argument tends to overlook, however, is the function these neighbourhoods perform. Their density is often similar to that of a tower estate, but it is achieved at street level, where shops, workshops and neighbours are within walking distance. Demolishing them destroys not only buildings but the informal networks that allow older residents to live independently and small businesses to survive on low rents. If more cities had protected such districts thirty years ago, they would arguably have fewer problems with isolation and traffic today.\n\nThe most sensible approach, I would argue, is a selective one. Buildings that are structurally unsafe should be replaced, but the street pattern can be kept, and derelict sites can be repurposed for new homes on a similar scale. Above all, residents should be consulted before any plan is approved, since it is they who understand what makes a neighbourhood work.\n\nIn conclusion, although redevelopment is sometimes unavoidable, wholesale demolition is rarely the best answer. Cities are likely to gain more by improving their old neighbourhoods than by erasing them.",
  },

  vnTip:
    "Ba lỗi hay gặp nhất ở Unit 1–6 với học viên Band 7: (1) viết \"increased 3%\" khi hai con số đều là phần trăm; hãy viết \"increased by three percentage points, from 9% to 12%\". (2) Mệnh đề phân từ đứng đầu câu phải nói về đúng chủ ngữ ngay sau dấu phẩy: \"Built in 1998, the tower…\", không phải \"Built in 1998, residents…\". (3) Câu điều kiện hỗn hợp: quá khứ dẫn đến hiện tại là \"If + had + V3, would + V nguyên mẫu + now\". Khi tự chữa bài, đọc lại riêng từng câu có số liệu và từng câu điều kiện trước khi nộp.",
};
