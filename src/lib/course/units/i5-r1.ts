/** Academic IELTS Band 5–7 (I5) Review 1 (after Unit 6). Original material. */
import type { CourseCheck } from "../types";
import { BOOK_REVIEW } from "./ielts-book-review";

export const I5_R1: CourseCheck = {
  level: "I5",
  kind: "review",
  code: "I5-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review covers Units 1–6: the present simple and present perfect, comparatives and as … as, countable and uncountable nouns with quantifiers, future forms for predictions, the passive in processes and relative clauses, with the vocabulary of learning, city life, food, work, waste and technology. The reading mixes three question types from these units: matching headings, True / False / Not Given and sentence completion. Work without the units, then check your answers and go back to any unit where you lost marks. Allow about 85 minutes: reading 20 minutes, language exercises 25 minutes and writing 40 minutes. Practise the speaking questions with a partner or your teacher.",

  reading: {
    title: "Growing food above the traffic",
    paras: [
      "Look up from almost any street in central Hà Nội and you will see a forest of water tanks, satellite dishes and drying laundry. On a growing number of roofs, however, you will also see something greener: rows of polystyrene boxes planted with morning glory, lettuce and chillies. Nobody knows exactly how many rooftop gardens the city now has, but a survey by the Green Roof Project, a small group of volunteers and researchers, counted 1,240 in four inner-city districts in 2024, compared with fewer than 300 in 2015. Most are small, and most are run by families rather than businesses. The boxes are cheap, light and easy to move, and a garden of twenty or thirty of them can be set up in a single weekend.",
      "The reasons behind this growth are partly practical and partly a matter of trust. In a city where land is the most expensive resource of all, a flat roof is often the only space that is not already in use. At the same time, many parents have become worried about the vegetables they buy at the market. \"I don't know where they come from or what has been sprayed on them,\" says Phạm Thu Hằng, a secondary school teacher who has grown her family's greens on the roof of a four-storey house for six years. \"Up here, I know exactly what goes into the soil, because I put it there.\" Her neighbours were doubtful at first, but several of them now grow their own herbs and share seedlings with her each spring.",
      "What goes into the soil, in many cases, is the household's own waste. Vegetable peelings and tea leaves are collected in a sealed bucket, mixed with dry leaves or rice husks and left to break down for about two months. The compost that is produced is lighter than ordinary soil, which matters on a roof that was never designed to carry a heavy load. Some families also collect rainwater from the roof itself and store it in plastic tanks, so that the garden uses less water from the city supply. Families who keep chickens or fish sometimes add a little of their waste as well, which makes the compost richer, although it also attracts flies if the bucket is not closed properly.",
      "Technology is beginning to play a part too. A start-up based in Cầu Giấy has developed a low-cost sensor that measures how wet the soil is and sends a message to the owner's phone when the plants need watering. Its founder, Đỗ Minh Khôi, admits that most of his first customers were young office workers who wanted a hobby rather than a harvest. \"They're far busier than retired people, so the reminder is the whole point,\" he explains. The company has sold around 3,000 sensors so far and is set to launch a version for schools next year. Teachers will be able to see the readings for every class garden on a single screen, and pupils will take turns to check them.",
      "Supporters claim that rooftop gardens could do much more than feed a few families. Plants help to cool the floors below them, and a pilot study at two primary schools found that classrooms under a planted roof were up to three degrees cooler on hot afternoons than classrooms under bare concrete. Gardens also give children who rarely visit the countryside a chance to watch food grow. One of the schools now uses its roof garden for science lessons, and pupils take home a small portion of what they harvest. Some residents also say that the gardens have brought neighbours together, because people meet on the roofs in the evening to water their plants and exchange advice.",
      "The obstacles, however, are real. Older buildings may not be strong enough, and a leaking roof can cost far more to repair than a garden saves. Few residents have any training in growing food, so a number of gardens are abandoned within a year. Others are given up when the family moves house, or when the person who started the garden becomes too busy to climb the stairs every day. Planners interviewed for the survey said that clear building rules and a small amount of advice from district authorities would probably make more difference than money. Rooftop farming is unlikely to replace the countryside as the city's main source of food, they concluded, but it may change the way people in the city think about where their food comes from.",
    ],
    tasks: [
      {
        kind: "headings",
        title: "Matching headings",
        instruction:
          "Choose the correct heading for paragraphs B–E from the list of headings. There are more headings than paragraphs, so you will not use them all. Read the whole paragraph and ask what it is mainly about; a heading that matches only one detail is usually wrong.",
        headings: [
          "Problems that slow the spread of roof gardens",
          "Benefits that go beyond feeding a family",
          "Home-made compost and collected rainwater",
          "The rising price of vegetables in city markets",
          "Space and trust: why families start growing food",
          "A digital reminder for busy gardeners",
          "Why roofs need to be made stronger",
          "Training children to become farmers",
        ],
        items: [
          { para: "Paragraph B", answer: 4 },
          { para: "Paragraph C", answer: 2 },
          { para: "Paragraph D", answer: 5 },
          { para: "Paragraph E", answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "True / False / Not Given",
        instruction:
          "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. NOT GIVEN means the passage does not say; do not use your own knowledge.",
        items: [
          { q: "In 2024, the survey area had more than four times as many rooftop gardens as in 2015.", answer: "TRUE" },
          { q: "Most of the rooftop gardens in the survey area are run by businesses.", answer: "FALSE" },
          { q: "Đỗ Minh Khôi worked as an engineer abroad before he started his company.", answer: "NOT GIVEN" },
          { q: "The company plans to offer a version of its sensor to schools.", answer: "TRUE" },
        ],
      },
      {
        kind: "gaps",
        title: "Sentence completion",
        instruction:
          "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer. Copy the words exactly as they are spelt in the passage.",
        items: [
          "To make compost, families mix their kitchen waste with dry leaves or [[rice husks]].",
          "Compost suits a roof garden because it is lighter than [[ordinary soil]].",
          "At one of the schools in the pilot study, the roof garden is now used for [[science lessons]].",
          "Planners believe that clear [[building rules]] and some advice from the authorities would help more than money.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar: choose the correct answer",
      instruction: "Choose the correct answer, A, B or C.",
      items: [
        { q: "I ___ IELTS for the first time last March.", options: ["have taken", "have took", "took"], answer: 2 },
        { q: "The number of candidates at our centre ___ steadily since 2020.", options: ["rises", "has risen", "rose"], answer: 1 },
        { q: "The journey from the new suburb is ___ the journey from the old quarter.", options: ["twice as long as", "twice longer as", "as twice long as"], answer: 0 },
        { q: "Office workers today eat ___ vegetables than their parents did.", options: ["less", "little", "fewer"], answer: 2 },
        { q: "Jobs that consist mainly of routine tasks are expected ___ over the next decade.", options: ["declining", "to decline", "decline"], answer: 1 },
        { q: "As the leaves break down, they slowly ___ soft and brown.", options: ["become", "are become", "are became"], answer: 0 },
        { q: "Mr Tuấn, ___ shop repairs old phones, has more customers than ever.", options: ["who", "whose", "which"], answer: 1 },
        { q: "Many students review vocabulary on the bus, ___ saves them a lot of time.", options: ["which", "that", "what"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Grammar: one word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "I have studied English [[since]] I was ten.",
        "Flats in the old quarter are not as large [[as]] those in the new suburb.",
        "Only a small [[number]] of the office workers in the study did any regular exercise.",
        "There isn't [[much]] room for vegetables in a delivery box.",
        "The number of jobs in health care is [[likely|expected|predicted|forecast|set]] to rise by 2035.",
        "The bottles [[are]] sorted by colour, washed and chopped into small flakes.",
        "Old batteries must [[be]] disposed of carefully.",
        "A farmer [[whose]] income has risen can afford better equipment.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–6",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: sedentary, affordable, congestion, retrain, landfill, user-friendly, feedback, portion, shortage, contaminate.",
      items: [
        "Detailed [[feedback]] from a teacher can make a big difference to a candidate's writing.",
        "Traffic [[congestion]] in the city centre adds almost an hour to many people's daily commute.",
        "People who sit at a desk all day and rarely exercise have a [[sedentary]] lifestyle.",
        "You don't need to skip meals to lose weight; just eat a smaller [[portion]] of rice.",
        "As factories automate, many older workers will need to [[retrain]] for new roles.",
        "There is a serious [[shortage]] of nurses and carers in many provinces.",
        "Food scraps in the recycling bin can [[contaminate]] paper and plastic.",
        "The banking app is so [[user-friendly]] that even my grandparents use it.",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "These sentences come from students' essays and Speaking answers. Each has one mistake. Write the correct sentence.",
      items: [
        { q: "The number of students who take IELTS in Vietnam have increased in recent years.", answer: "The number of students who take IELTS in Vietnam has increased in recent years." },
        { q: "Living in the suburbs is more cheaper than living in the city centre.", answer: "Living in the suburbs is cheaper (or: much cheaper) than living in the city centre." },
        { q: "My teacher gave me many useful advices before the test.", answer: "My teacher gave me a lot of useful advice (or: some useful advice) before the test." },
        { q: "In the future, people will can study for a degree entirely online.", answer: "In the future, people will be able to study for a degree entirely online." },
        { q: "The rubbish is collect every morning and taken to a sorting centre.", answer: "The rubbish is collected every morning and taken to a sorting centre." },
        { q: "Hà Nội which is the capital of Vietnam has many good universities.", answer: "Hà Nội, which is the capital of Vietnam, has many good universities." },
      ],
    },
    ...BOOK_REVIEW["I5-R1"],
  ],

  speaking: [
    "Part 1: Where do you usually study or work, and why do you like it there?",
    "Part 1: How often do you cook at home? What do you usually make?",
    "Part 2: Describe a useful skill that you learned outside school or university. You should say:",
    "• what the skill is",
    "• when and how you learned it",
    "• who helped you to learn it",
    "• and explain how this skill has been useful to you.",
    "Part 3: Do you think people in cities will grow more of their own food in the future? Why or why not?",
    "Part 3: Which jobs are likely to become more important in your country over the next twenty years?",
    "Part 3: Is it better for a growing city to build upwards, with tall buildings, or outwards, with new suburbs?",
  ],

  writing: {
    prompt:
      "In many cities, the amount of household rubbish is increasing every year. Some people believe that the best way to reduce it is to make each household pay according to how much rubbish it throws away. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 7: the model has about 285 words)",
    model:
      "Most large cities now produce far more household waste than they did twenty years ago, and much of it still ends up in landfill. One proposed solution is to charge each household according to the amount of rubbish it throws away. I largely agree that this would reduce waste, but only if it is combined with services that make the alternatives easy.\n\nThe main argument for such a charge is that it gives people a direct reason to change their habits. At present, most residents pay the same small fee however many bags they put out, so there is little incentive to buy fewer packaged goods or to separate food scraps. If every extra bag cost money, families would be likely to think twice before throwing away things that could be reused or recycled. Schemes of this kind have been tried in several countries, and the amount of mixed waste has usually fallen within a few years.\n\nHowever, a charge on its own could create new problems. Households on low incomes, which already spend a large share of their budgets on basic needs, may be hit hardest. There is also a risk that some people will simply dump rubbish in rivers or on empty land to avoid paying. For these reasons, the charge should be introduced gradually, and recyclable materials and food waste should be collected free of charge, so that the cheaper option is also the more responsible one.\n\nIn conclusion, paying by the amount of waste is likely to be an effective way of reducing rubbish, provided that the system is fair to poorer families and is supported by convenient recycling services. A charge that only punishes people, without helping them, will not work.",
  },

  vnTip:
    "Bài ôn này là lúc kiểm tra những lỗi bạn hay lặp lại nhất: quên chia \"has\" sau \"The number of …\", dùng \"more\" cùng đuôi \"-er\", thêm \"s\" vào danh từ không đếm được như \"advice\", \"information\", và quên \"be\" trong câu bị động. Với Reading, làm Matching headings trước khi đọc chi tiết, vì nó giúp bạn nắm ý chính từng đoạn; sau đó làm True / False / Not Given và điền câu theo thứ tự bài đọc. Câu nào sai, hãy mở lại đúng unit đó và làm lại phần Grammar practice.",
};
