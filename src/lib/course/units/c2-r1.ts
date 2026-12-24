/** C2 Review 1 (after Unit 6). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const C2_R1: CourseCheck = {
  level: "C2",
  kind: "review",
  code: "C2-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review covers Units 1–6: precise modality and stance, information structure (fronting and end-weight), idiomatic and figurative language, the subjunctive and complex conditionals, approximation and precise quantifiers, and rhetorical devices in narrative and description, with the vocabulary of knowledge and evidence, urban design, language change, bioethics, wellbeing and heritage. Work without the units, then check your answers and revisit any unit where you lost marks. Allow about 90 minutes: reading 20 minutes, language exercises 25 minutes and writing 45 minutes. The speaking and writing follow the Cambridge C2 Proficiency format. Practise the speaking questions with a partner in class.",

  reading: {
    title: "The village that measured itself",
    paras: [
      "When the people's committee of a commune in Nam Định decided to survey how satisfied its residents were with their lives, the results surprised almost everyone. Households in the poorest hamlet, a cluster of homes beside a slowly silting river, reported higher average satisfaction than those in the commune's prosperous market centre. The finding was seized on at once by both sides of a long-standing local argument about whether the commune should spend its modest budget on a new road or on restoring a crumbling communal house.",
      "Those who favoured the road read the survey as evidence that material improvements were not, in themselves, what made people content, and that the money could therefore be spent on infrastructure without any loss of wellbeing. Supporters of the communal house drew precisely the opposite conclusion: the riverside hamlet, they pointed out, was also the only one whose communal house was still in regular use, and it was this shared space, not poverty, that explained the residents' contentment.",
      "Neither interpretation, it must be said, could bear much weight. The survey had been completed by fewer than two hundred households, and the questions had been read aloud by volunteers, most of whom were well known to the respondents. People may well have been reluctant to complain to a neighbour. Moreover, a single question asking residents to rate their lives on a scale from one to ten is a crude instrument, and small differences between hamlets may reflect nothing more than chance.",
      "What the episode illustrates, rather, is the peculiar authority that numbers acquire once they are written down. A figure such as 7.4 looks objective in a way that a conversation with a neighbour does not, even when the figure is simply the average of many such conversations. It is precisely this appearance of precision that makes statistics so useful in public debate, and so easily misused.",
      "The committee, to its credit, did not settle the question on the strength of the survey alone. It insisted that a fuller study be carried out the following year, with questions about health, income, family and community life asked separately, and with the interviews conducted by researchers from outside the commune. The second survey found a far smaller gap between the hamlets, and suggested that the use of communal spaces mattered most to older residents, and rather less to the young.",
      "In the end, the commune did both, albeit on a smaller scale than either side had hoped. The road was resurfaced rather than rebuilt, and the communal house was repaired, though not fully restored. Some residents regard this as an unsatisfying compromise. Others see it as a rare example of a decision that waited for better evidence, rather than seizing on the first number that happened to support a cause.",
    ],
    tasks: [
      {
        kind: "tfng",
        title: "Reading skills: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "The first survey provided strong support for one side of the argument.", answer: "NO" },
          { q: "The way the first survey was carried out may have affected people's answers.", answer: "YES" },
          { q: "Numbers can seem more objective than the information they are based on.", answer: "YES" },
          { q: "The researchers in the second survey were from a university in Hà Nội.", answer: "NOT GIVEN" },
          { q: "The committee was wrong to delay its decision.", answer: "NO" },
        ],
      },
      {
        kind: "choice",
        title: "C2 Proficiency Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          { q: "Supporters of the communal house believed that the hamlet's residents were content because", options: ["they were less wealthy than others.", "they still made regular use of a shared space.", "their road had recently been improved.", "they had more young families than other hamlets."], answer: 1 },
          { q: "What did the second survey suggest?", options: ["Communal spaces mattered more to older residents than to younger ones.", "The poorest hamlet was much happier than the market centre.", "Income was the only factor that affected satisfaction.", "Most residents wanted the road more than the house."], answer: 0 },
          { q: "What is the writer's attitude to the final decision?", options: ["It was a waste of the commune's budget.", "It was forced on the committee by the road's supporters.", "It was a sensible result of waiting for better evidence.", "It ignored the views of older residents."], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "The first survey was completed by fewer than two hundred [[households]].",
          "The writer describes a single rating question as a [[crude instrument|crude]].",
          "In the end, the road was [[resurfaced]] rather than rebuilt.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar and stance: choose the best answer",
      instruction: "Choose the best answer.",
      items: [
        { q: "The committee insisted that a fuller study ___ carried out.", options: ["was", "be", "would be"], answer: 1 },
        { q: "Were the budget ___, both projects could be completed in full.", options: ["larger", "being larger", "to larger"], answer: 0 },
        { q: "The evidence is ___ suggestive, but it falls well short of proof.", options: ["conclusively", "certainly", "at best"], answer: 2 },
        { q: "What the survey actually showed ___ that the differences were small.", options: ["was", "were", "it was"], answer: 0 },
        { q: "___ of the residents, roughly two in five, said they used the communal house every week.", options: ["A substantial minority", "The vast majority", "Virtually none"], answer: 0 },
        { q: "Had the researchers asked separate questions, the results ___ far more useful now.", options: ["would have been", "would be", "will be"], answer: 1 },
        { q: "Which sentence uses fronting for emphasis?", options: ["Particularly worrying was the lack of reliable data.", "The lack of reliable data was particularly worrying.", "It was worrying, the lack of reliable data, particularly."], answer: 0 },
        { q: "The new phrase caught on, and before long it ___ into everyday speech.", options: ["had drifted", "has drifted", "drifts"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. One word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "It is essential that every participant [[be]] told exactly how their data will be used.",
        "The campaign was seized [[on|upon]] by critics as proof of the minister's failure.",
        "The old warehouse has been converted into flats, [[albeit]] at considerable cost.",
        "If the doctors had been consulted, the patient [[would|might]] still be alive today.",
        "The findings cannot bear much [[weight]]; the sample was far too small.",
        "Only after the second survey [[did]] the committee reach a decision.",
        "To lament the death of a language is one thing; to prevent it is [[another]].",
        "The figures should be taken with a pinch of [[salt]].",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–6",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: calibrate, conviction, sprawl, resilient, prescriptive, coinage, dilemma, autonomy, appraisal, humility, heritage, erase, caricature, inflate.",
      items: [
        "Good scientists [[calibrate]] their confidence to the strength of the evidence.",
        "Uncontrolled urban [[sprawl]] has swallowed much of the surrounding farmland.",
        "The new drainage system makes the district far more [[resilient]] to floods.",
        "Older dictionaries took a [[prescriptive]] approach, telling readers how words should be used.",
        "\"Selfie\" is a relatively recent [[coinage]] that spread very quickly.",
        "Doctors face a real [[dilemma]] when there are more patients than beds.",
        "Patients have a right to [[autonomy]] over decisions about their own treatment.",
        "Experts need the [[humility]] to admit what they do not know.",
        "The old quarter is part of the city's cultural [[heritage]].",
        "Developers wanted to [[erase]] all traces of the old market.",
        "The film offers a [[caricature]] of young people rather than a fair picture.",
        "Companies sometimes [[inflate]] their figures to attract investors.",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "The doctor recommended that she rests for a week.", answer: "The doctor recommended that she rest for a week. (also, less formal: … that she should rest for a week.)" },
        { q: "If he took the job, he would be living in Đà Nẵng since last year.", answer: "If he had taken the job, he would have been living in Đà Nẵng since last year. (also: If he had taken the job, he would be living in Đà Nẵng now.)" },
        { q: "Exactly about half of the respondents agreed.", answer: "Roughly half of the respondents agreed. (also: Exactly half …) Do not combine exactly with about." },
        { q: "What surprised the researchers were the size of the gap.", answer: "What surprised the researchers was the size of the gap." },
        { q: "He lost the sight of why he had started the project.", answer: "He lost sight of why he had started the project." },
        { q: "The evidence definitely might suggest a link.", answer: "The evidence might suggest a link. (also: The evidence strongly suggests a link.) Do not mix boosting and hedging." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Is there a word or expression that people of your generation use that your parents do not understand?",
    "Part 1 (interview): What would you miss most if you moved away from your home town?",
    "Part 2 (collaborative task, the pictures are described in words): Picture A shows a family visiting an old communal house in a village; picture B shows a new glass tower beside a row of old shophouses; picture C shows a doctor explaining a test result to a patient; picture D shows people answering a happiness survey on their phones. First, talk together about pictures A and B for about a minute: What do these places say about the way the city values its past? Then imagine that a magazine is preparing a special issue on “What really matters in modern life”. Talk together for about three minutes about what each picture suggests, and decide which picture should go on the cover.",
    "Part 3 (long turn): Can happiness be measured in a meaningful way? Ideas you can use: surveys, income, culture. Talk for about two minutes. Your partner then answers: Should governments try to make people happy? (about one minute)",
    "Part 3 (discussion): Should cities grow upwards or outwards? What would be lost in each case?",
    "Part 3 (discussion): Is it ever right for a doctor to override a patient's wishes?",
  ],

  writing: {
    prompt:
      "C2 Proficiency Part 2 (article). An international magazine is running a series called “The place that made me”. Write an article about a place in your town or city that has changed a great deal during your lifetime. Describe what it used to be like and what it is like now, and consider what has been gained and lost.\n\nWrite your article.",
    target: "280–320 words in about 45 minutes (C2 Proficiency Part 2: the model has about 305 words)",
    model:
      "The market that moved indoors\n\nWhen I was a child, Saturday mornings meant one thing: the open-air market at the end of our street. It occupied a dusty square shaded by two enormous tamarind trees, and it was, to my young eyes, the centre of the world. Women sold herbs from flat bamboo baskets, a man repaired watches on a folding table, and the air was thick with the smell of grilled meat, fresh coriander and diesel from the motorbikes that somehow squeezed between the stalls.\n\nThat square no longer exists. Ten years ago, the trees were cut down and the market was moved into a three-storey concrete building with numbered stalls, fluorescent lights and, on the top floor, a car park. The old traders were offered places inside, though many could not afford the rent and quietly disappeared.\n\nIt would be easy to describe this purely as a loss, and in some ways it is. The new market is cleaner and more hygienic, but it is also curiously lifeless. Stallholders sit behind counters rather than among their customers, and the chance encounters that made the old square a social space as much as a commercial one have largely vanished.\n\nYet honesty requires me to admit that the old market had its drawbacks. It flooded every rainy season, food safety was a matter of luck, and the narrow lanes were a genuine fire risk. My grandmother, who shopped there for forty years, insists that she does not miss wading through ankle-deep water to buy fish.\n\nWhat has been lost, I think, is not the buildings or even the trees, but a sense of a shared public space where people lingered. What has been gained is safety and comfort. The question for my city, and for many others, is whether the two have to be mutually exclusive.",
  },

  vnTip:
    "Ở C2, điểm Grammatical Range không đến từ việc nhồi cấu trúc khó, mà từ việc dùng đúng cấu trúc ở đúng chỗ: đảo ngữ để nhấn mạnh, câu chẻ (What … was …) để làm rõ trọng tâm, giả định (insist that it be) trong văn trang trọng. Khi tự chấm bài viết, hãy đánh dấu mỗi cấu trúc phức tạp và tự hỏi: nếu viết câu đơn giản hơn, ý có rõ hơn không?",
};
