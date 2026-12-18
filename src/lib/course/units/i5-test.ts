/** Academic IELTS Band 5–7 (I5) End-of-course test (Units 1–12). Original material. */
import type { CourseCheck } from "../types";
import { BOOK_REVIEW } from "./ielts-book-review";

export const I5_TEST: CourseCheck = {
  level: "I5",
  kind: "test",
  code: "I5-T",
  title: "End-of-course test",
  covers: "Units 1–12",
  intro:
    "This test covers all twelve units of the Academic IELTS Band 5–7 course. Spend 20 minutes on the Reading passage and its 13 questions, 25 minutes on the language exercises and 40 minutes on the Writing task, then take a speaking test of about 12 minutes with your teacher. Work without a dictionary or your notes, and write your answers exactly as the instructions ask, because spelling and word limits count in the real test. The reading is at the level of an Academic IELTS passage, and the writing is marked with the four IELTS criteria, so your result gives a rough guide to your band score. If you score 65% or more in Reading and Language in use, and your essay reaches Band 6.5 or above, you are ready to move on to the Band 7–8 course.",

  reading: {
    title: "Cooler streets",
    paras: [
      "On a July afternoon in Hà Nội, the temperature on a busy road can be several degrees higher than in a park only a few hundred metres away. This difference, known as the urban heat island effect, occurs because concrete, asphalt and dark roofs soak up the sun's energy during the day and give it back as heat long after dark. Cars, motorbikes and air conditioners add even more heat. As a result, many city residents never get the cool night-time hours that the human body needs to recover from a hot day.",
      "The problem has grown as cities have expanded. According to a study by the Institute for City Climate, a research centre in Hà Nội, the area of the city covered by buildings and roads almost doubled between 2005 and 2025, while the area of lakes, rivers and green space fell by about a third. Over the same period, the number of nights when the temperature in the city centre stayed above 28°C rose from an average of 11 a year to 34. Satellite images show that the hottest neighbourhoods are usually the most crowded ones, with very few trees. Older people, outdoor workers and families in small, poorly ventilated homes are the most affected, because they have the fewest ways of escaping the heat.",
      "Heat is not only a health risk; it is also expensive. When temperatures rise, demand for electricity rises with them, mainly because of air conditioning. In many cities, the summer peak in demand now comes in the late afternoon and early evening, when offices are still open and people are arriving home and switching on their own machines. Ironically, every air conditioner pumps hot air into the street outside, which makes the street hotter still and encourages even more people to turn their units on. Engineers call this a feedback loop: the more people cool their homes, the harder it becomes for anyone to stay cool without a machine.",
      "The most familiar solution is to plant more trees. A mature tree with a wide canopy can lower the temperature of the pavement beneath it by more than ten degrees, and the water that evaporates from its leaves cools the surrounding air. Trees also give shade to pedestrians and to people waiting for buses, and they make streets more pleasant to walk along, which may persuade some residents to leave their motorbikes at home. However, trees take years to grow and need space for their roots, which is scarce in old districts where narrow streets are lined with houses on both sides. In these areas, planners are increasingly turning to other ideas.",
      "One of the simplest is to change the colour of roofs. A dark metal roof can reach 70°C on a summer afternoon, while a roof painted with a special white coating stays much cooler because it reflects most of the sunlight that falls on it. In a trial in an industrial zone near Bắc Ninh, factories that painted their roofs white reduced the temperature inside by an average of four degrees and cut their electricity bills by around 15%. The coating is relatively cheap, although it has to be cleaned regularly, since dust reduces the amount of light that it reflects.",
      "Other measures are more ambitious. Some cities have reopened rivers and canals that were covered over decades ago, because moving water cools the air around it. Others have introduced rules requiring new buildings above a certain size to include shaded walkways or planted roofs. Critics argue that such rules make housing more expensive at a time when many young people already cannot afford to buy a home. Supporters reply that the extra cost is small compared with the long-term savings in energy and health care.",
      "What almost everyone agrees on is that no single measure will be enough. A city that plants trees but keeps building dark roofs, or that paints its roofs white but fills every open space with car parks, will make little progress. The researchers behind the Hà Nội study recommend that each district should produce a heat map showing where temperatures are highest and who lives there. Such a map would also show where trees, white roofs or new water features would have the greatest effect, so that limited budgets could be spent where they would protect the most vulnerable residents first. If cities fail to plan for heat now, they warn, dealing with its effects later will cost far more.",
    ],
    tasks: [
      {
        kind: "tfng",
        title: "True / False / Not Given",
        instruction:
          "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. FALSE means the passage says the opposite; NOT GIVEN means the passage does not say. Do not use your own knowledge.",
        items: [
          { q: "The urban heat island effect is mainly caused by the large number of vehicles in cities.", answer: "FALSE" },
          { q: "Between 2005 and 2025, the area of water and green space in Hà Nội fell by roughly one third.", answer: "TRUE" },
          { q: "Most of the people taken to hospital during hot weather in the city are outdoor workers.", answer: "NOT GIVEN" },
          { q: "Air conditioners make the air outside buildings warmer.", answer: "TRUE" },
          { q: "It is easy to find room for new trees in the city's old districts.", answer: "FALSE" },
        ],
      },
      {
        kind: "choice",
        title: "Matching information",
        instruction:
          "Which paragraph, A–G, contains the following information? You may use any letter more than once. The information is usually a detail inside a paragraph, not its main idea, so scan for the same meaning in different words.",
        items: [
          { q: "a reason why the summer peak in electricity demand comes late in the day", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 2 },
          { q: "the results of a test carried out by businesses", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 4 },
          { q: "an objection to a new requirement for buildings", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
          { q: "a suggestion for deciding where money should be spent first", options: ["A", "B", "C", "D", "E", "F", "G"], answer: 6 },
        ],
      },
      {
        kind: "gaps",
        title: "Summary completion",
        instruction:
          "Complete the summary of paragraph E. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer. The answers come in the same order as the passage.",
        items: [
          "A roof painted with a special white coating stays cool because it [[reflects]] most of the sunlight that falls on it.",
          "This idea was tested by factories in an [[industrial zone]] near Bắc Ninh.",
          "The factories with white roofs reduced their electricity bills by around [[15%|15 per cent|15 percent]].",
          "The coating must be cleaned regularly, because [[dust]] makes it reflect less light.",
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
        { q: "Since 2020, the number of students taking the test ___ by almost 40%.", options: ["rose", "has risen", "is rising"], answer: 1 },
        { q: "Rents in the city centre are ___ those in the suburbs.", options: ["nearly twice as high as", "nearly twice higher than", "nearly as twice high as"], answer: 0 },
        { q: "There is ___ evidence that the diet works, so doctors do not recommend it.", options: ["few", "a few", "little"], answer: 2 },
        { q: "By 2035, the number of care workers is ___ to double.", options: ["expected", "expecting", "expects"], answer: 0 },
        { q: "The plastic is collected, ___ by colour and washed before it is recycled.", options: ["sort", "sorted", "sorting"], answer: 1 },
        { q: "Students ___ phones stay in their bags during lessons tend to concentrate better.", options: ["who", "whose", "which"], answer: 1 },
        { q: "When I was young, my grandfather ___ take me fishing every Sunday.", options: ["would", "was used to", "use to"], answer: 0 },
        { q: "If more visitors came in the off-season, the island ___ so crowded in summer.", options: ["won't be", "wouldn't be", "isn't"], answer: 1 },
        { q: "___ solar power is cheap, it is not available at night.", options: ["Despite", "Although", "However"], answer: 1 },
        { q: "The minister ___ that the new tax had been a mistake.", options: ["admitted", "told", "said us"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Grammar: one word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "Most candidates in my class have studied English [[for]] more than ten years.",
        "Only a small [[amount]] of the city's waste is recycled; most of it goes to landfill.",
        "The new metro line is [[set|due|expected|likely|going]] to open next year.",
        "Waste paper [[is]] collected from homes and then taken to the plant by truck.",
        "[[If]] I were the mayor, I would plant trees along every main road.",
        "The researchers warned [[that]] the results could be misleading.",
        "The temple, [[built|constructed]] in the seventeenth century, is the oldest in the province.",
        "Prevention saves money; [[however|nevertheless]], governments often ignore it.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–12",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: steadily, amenities, intake, automation, by-product, scam, privacy, authentic, consumption, deliberately.",
      items: [
        "Her scores have improved [[steadily]] since she started getting weekly feedback.",
        "The new suburb has excellent [[amenities]], including a park, a clinic and two schools.",
        "Doctors advise adults to reduce their daily sugar [[intake]].",
        "[[Automation]] has replaced many routine jobs on factory production lines.",
        "Rice husks, a [[by-product]] of rice milling, can be turned into building boards.",
        "My aunt lost money in an online [[scam]] that pretended to come from a delivery company.",
        "Teenagers who share a bedroom with their brothers or sisters often wish they had more [[privacy]].",
        "Energy [[consumption]] rises sharply in summer, when air conditioners run all day.",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "These sentences come from students' essays and Speaking answers. Each has one mistake. Write the correct sentence.",
      items: [
        { q: "I have visited Đà Nẵng last summer with my family.", answer: "I visited Đà Nẵng last summer with my family." },
        { q: "This is the most cheap way to travel to the airport.", answer: "This is the cheapest way to travel to the airport." },
        { q: "In the future, robots are likely replace many supermarket cashiers.", answer: "In the future, robots are likely to replace many supermarket cashiers." },
        { q: "The glass is crushed and is melt in a furnace.", answer: "The glass is crushed and melted in a furnace." },
        { q: "If the government will raise the fee, fewer people will visit the island.", answer: "If the government raises the fee, fewer people will visit the island." },
        { q: "The study suggests students to sleep for at least eight hours a night.", answer: "The study suggests that students (should) sleep for at least eight hours a night." },
        { q: "My village has many 200-years-old houses.", answer: "My village has many 200-year-old houses." },
        { q: "Because many roads are in poor condition. The council must spend more on maintenance.", answer: "Because many roads are in poor condition, the council must spend more on maintenance." },
      ],
    },
    ...BOOK_REVIEW["I5-T"],
  ],

  speaking: [
    "Part 1: What do you like most about the area where you live?",
    "Part 1: How do you usually keep cool in hot weather?",
    "Part 1: Do you prefer to read the news on your phone or watch it on television? Why?",
    "Part 1: Did you use to have a favourite place to play when you were a child?",
    "Part 2: Describe a change in your town or city that has made it a better place to live. You should say:",
    "• what the change was",
    "• when it happened",
    "• who it has helped",
    "• and explain why you think it has improved the place.",
    "Part 3: What are the biggest problems facing cities in your country today?",
    "Part 3: Should governments spend more on parks and trees, even if it means spending less on roads?",
    "Part 3: How might cities change if summers become much hotter?",
    "Part 3: Who should pay for improvements to a neighbourhood: the government, businesses or residents?",
  ],

  writing: {
    prompt:
      "Many people now learn new skills through online courses and videos rather than in a classroom with a teacher. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 7: the model has about 280 words)",
    model:
      "In recent years, learning has moved rapidly online. Many people now pick up skills ranging from coding to cooking through internet courses and short videos instead of attending classes. Although this trend has some real drawbacks, I believe its advantages are greater, particularly for adults who are already working.\n\nThe most obvious benefit is access. A young professional in a small town, who may live hours away from a good training centre, can now follow a course taught by an expert in another country. Online learning is also usually cheaper and far more flexible than a classroom. Learners can study late at night or during their commute, and they can replay a difficult explanation as many times as they need, which is impossible in a live lesson.\n\nHowever, studying alone has clear disadvantages. Without a teacher, learners receive little feedback, so they may keep making the same mistakes without realising it. This matters most for skills such as speaking a language or playing an instrument, where an expert can notice problems that the learner cannot hear. Motivation is another issue. Many people sign up for online courses enthusiastically but never finish them, because nobody checks their progress.\n\nEven so, these problems can be reduced. Many courses now include live sessions, online study groups and assignments marked by tutors, and learners who combine self-study with occasional lessons often get the best of both. By contrast, the main strengths of online learning, its low cost and flexibility, are difficult to provide in any other way.\n\nIn conclusion, while online learning cannot fully replace a good teacher, its advantages outweigh its disadvantages, provided that learners find ways to get feedback and stay motivated.",
  },

  vnTip:
    "Trong bài thi thật, hãy chia thời gian trước khi bắt đầu và giữ đúng kế hoạch: nếu một câu Reading mất quá hai phút, đánh dấu lại, đoán một đáp án rồi làm tiếp, vì bỏ trống chắc chắn mất điểm. Với Summary completion, kiểm tra giới hạn số từ và chép đúng chính tả từ bài đọc. Ở Writing Task 2, viết rõ quan điểm ngay trong mở bài và nhắc lại ở kết bài; giám khảo Band 7 cần thấy một quan điểm nhất quán từ đầu đến cuối, không chỉ một danh sách ý.",
};
