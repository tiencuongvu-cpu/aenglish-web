/** Academic IELTS Band 7–8, End-of-course test (Units 1–12). Original material. The study, the programme, the people and all data are invented (practice data). */
import type { CourseCheck } from "../types";
import { BOOK_REVIEW } from "./ielts-book-review";

const WORDS = ["evening", "confidence", "considerably", "salary", "workplace", "productivity", "marginally", "supervision", "volunteers"];

export const I7_TEST: CourseCheck = {
  level: "I7",
  kind: "test",
  code: "I7-T",
  title: "End-of-course test",
  covers: "Units 1–12",
  intro:
    "This test covers all twelve units of the Band 7–8 course. Allow about 1 hour 25 minutes for the written part: Reading 20 minutes, language 25 minutes and Writing 40 minutes, followed by a speaking test of 11–14 minutes with your teacher. Work without a dictionary or your notes. The reading is at the level of Academic IELTS Passage 3, with 13 questions of three types; the writing and speaking are marked with the four IELTS criteria, so your result gives a rough guide to your band score. Aim for at least 10 of 13 in the reading and 75% in the language section before you sit the real test.",

  reading: {
    title: "Learning at fifty",
    paras: [
      "For most of the twentieth century, a working life followed a predictable pattern: education until the early twenties, a career of forty years, then retirement. That pattern is now breaking down at both ends. People are living longer and, in many countries, being asked to work longer, while the tasks that make up their jobs are changing faster than ever. A factory worker who left school in 1995 may well find, by the age of fifty-five, that half of what she was trained to do has been automated. The idea that learning belongs to the first quarter of life is beginning to look not just old-fashioned but expensive.",
      "Yet adults over forty-five are, by some distance, the group least likely to take part in any form of training. Surveys in several Asian economies suggest that participation falls by roughly half between the ages of thirty and fifty-five. The reasons are not hard to find. Older workers often have family responsibilities, and evening courses compete with time that is already committed. Many have not studied formally for decades and doubt that they still can; some also fear that asking for training will be read as a sign that they are no longer up to the job. And employers, who pay for most workplace training, tend to invest in younger staff, on the assumption that they will stay long enough to repay the cost.",
      "It was this last assumption that a five-year study led by Dr Karen Holloway set out to test. Her team followed 2,400 workers aged between 45 and 60 in three industrial provinces, roughly half of whom took part in a subsidised retraining programme, while the rest did not. The programme was deliberately practical. Courses were held at the workplace during paid hours, lasted no more than twelve weeks and focused on skills that could be applied at once, such as maintaining new machinery or using digital stock systems. Workers were not selected by their managers; those who wished to take part simply put their names forward.",
      "The results challenged several pieces of received wisdom. Older trainees were no more likely to drop out than younger ones, and their test scores at the end of the courses were only marginally lower. More strikingly, they were considerably less likely to leave their employer in the following three years: 9% did so, compared with 23% of trainees under thirty-five. If the fear is that training will be wasted when staff move on, Dr Holloway argues, older workers are in fact the safer investment. Nor was the programme especially expensive: the cost per trainee was roughly equal to two months of an average production-line wage, a sum that most firms in the study recovered within a year through lower staff turnover.",
      "What surprised the researchers most, however, was not the effect on productivity but the effect on confidence. Participants who completed one course were far more likely than non-participants to enrol in a second, often in a field unrelated to their job. Several described the first course as the moment they stopped thinking of themselves as 'too old to learn'. A substantial minority went on to change roles within their company, moving from manual work on the production line into supervision or quality control, positions for which they would previously not have applied. One woman of fifty-two, who had operated the same packing machine for nineteen years, now trains new staff on the digital system that replaced it.",
      "Not everyone is persuaded that these findings can be generalised. Critics point out that the workers in the study were employed by large firms with the resources to release staff during working hours; in the small businesses that employ most of the workforce, such arrangements are rarely feasible. Others note that the participants were volunteers, so they may have been more motivated from the outset than those who chose not to take part. Dr Holloway accepts both points, but adds that the drop-out and retention figures were similar across firms of different sizes within the sample.",
      "These caveats matter, but they should not obscure the central lesson. The obstacles to adult learning are largely practical rather than intellectual: the problem is not that people of fifty cannot learn, but that the way training is organised assumes they will not. Courses that are held in the evening, assessed by written examination and paid for by the learner are, in effect, designed for twenty-five-year-olds. It is hardly surprising that older workers stay away. Equally, the belief that older staff will soon retire, and so cannot repay the investment, looks increasingly out of date when many of them have fifteen working years ahead.",
      "What follows is less a single policy than a change of assumption. Governments that are raising the retirement age might reasonably accept some responsibility for ensuring that people remain employable for those extra years, for instance by subsidising training in small firms that cannot afford to release staff. Employers, for their part, would do well to look again at where their training budgets go. By the time today's school leavers reach fifty, most of them will have changed occupation several times. Whether they are still learning at that age may depend on decisions that are taken now.",
    ],
    tasks: [
      {
        kind: "headings",
        title: "Matching headings",
        instruction:
          "Choose the correct heading for paragraphs B–F from the list of headings. There are more headings than paragraphs. Decide the main idea of each paragraph before you look at the list, and be careful with headings that repeat a word from the paragraph but change its meaning.",
        headings: [
          "A government plan to raise the retirement age",
          "Questions about how widely the findings apply",
          "Why older employees seldom take courses",
          "Older workers who outperform younger colleagues",
          "An unexpected benefit for participants' self-belief",
          "The rising cost of training in small firms",
          "Results that challenge a common belief among employers",
          "A study designed around the realities of work",
        ],
        items: [
          { para: "Paragraph B", answer: 2 },
          { para: "Paragraph C", answer: 7 },
          { para: "Paragraph D", answer: 6 },
          { para: "Paragraph E", answer: 4 },
          { para: "Paragraph F", answer: 1 },
        ],
      },
      {
        kind: "tfng",
        title: "Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN. The writer's own views are mainly in paragraphs A, G and H; what Dr Holloway or her critics say is not automatically the writer's view.",
        items: [
          { q: "Older workers avoid training mainly because they are less able to learn.", answer: "NO" },
          { q: "Most existing training courses are better suited to younger people.", answer: "YES" },
          { q: "Small firms are less willing than large firms to train their older staff.", answer: "NOT GIVEN" },
          { q: "Employers generally direct their training budgets at the right workers.", answer: "NO" },
        ],
      },
      {
        kind: "choice",
        title: "Summary completion with a word list",
        instruction:
          "Complete the summary of paragraphs C–E using the list of words: evening, confidence, considerably, salary, workplace, productivity, marginally, supervision, volunteers. Choose ONE word for each gap. There are more words than gaps, and some words in the list appear in the passage but answer a different question, so check the exact meaning of each sentence.",
        items: [
          { q: "In Dr Holloway's programme, courses took place at the ___ during paid hours.", options: WORDS, answer: 4 },
          { q: "At the end of the courses, older trainees' test scores were ___ lower than those of younger trainees.", options: WORDS, answer: 6 },
          { q: "In the three years after training, older trainees were ___ less likely than younger ones to leave their employer.", options: WORDS, answer: 2 },
          { q: "The researchers were most surprised by the programme's effect on participants' ___.", options: WORDS, answer: 1 },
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
        { q: "Participation in training fell ___ 38% in 2015 ___ 21% in 2025.", options: ["from … to", "by … to", "at … to"], answer: 0 },
        { q: "___ in three provinces, the study followed 2,400 workers for five years.", options: ["Conducting", "Conducted", "Having conducted"], answer: 1 },
        { q: "Which sentence states the writer's position most effectively for a Task 2 essay?", options: ["In my opinion, I think that adult training is maybe important.", "Adult training is always the answer to unemployment.", "I would argue that adult training deserves far more public funding than it receives."], answer: 2 },
        { q: "If my mother ___ computing in her forties, she would be able to work from home now.", options: ["learned", "had learned", "would have learned"], answer: 1 },
        { q: "___ was not the cost but the timing of the courses that kept older workers away.", options: ["It", "What", "This"], answer: 0 },
        { q: "Older trainees were ___ likely to leave: 9% compared with 23%.", options: ["slightly less", "far less", "twice as"], answer: 1 },
        { q: "Courses are often held in the evening. ___, many parents cannot attend.", options: ["Although", "Whereas", "As a result"], answer: 2 },
        { q: "The question of ___ older workers should be retrained is rarely discussed.", options: ["whether", "if", "that"], answer: 0 },
        { q: "The workers, ___ were over fifty, completed the course.", options: ["most of them", "most of whom", "most of which"], answer: 1 },
        { q: "By 2040, most of today's school leavers ___ occupation at least once.", options: ["will change", "will be changing", "will have changed"], answer: 2 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Vocabulary from Units 1–12",
      instruction:
        "Complete each sentence with a word or phrase from the box. Change the form if you need to. There are two extra items. Box: longevity, gentrification, anecdotal, stumbling block, extraction, assimilation, splurge, vocational, credibility, custodian, obsolete, turnout.",
      items: [
        "Better diet and health care have greatly increased [[longevity]] in most countries.",
        "As rents rose, [[gentrification]] forced many long-term residents out of the old district.",
        "The claim was based on [[anecdotal]] evidence from a few patients rather than on a proper trial.",
        "Cost, rather than a lack of interest, is the main [[stumbling block]] for adults who want to retrain.",
        "Uncontrolled [[extraction]] of groundwater has lowered the water table across the plain.",
        "Students who choose [[vocational]] courses often start work two or three years earlier than university graduates.",
        "Once a newspaper is caught publishing a false story, its [[credibility]] is very hard to rebuild.",
        "The museum sees itself as a [[custodian]] of the town's history rather than its owner.",
        "Many of the skills taught twenty years ago have become [[obsolete]].",
        "[[Turnout]] at the public meeting was low: only 8% of residents attended.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Word formation",
      instruction: "Use the word in capitals to form a word that fits the gap.",
      items: [
        "Residents complained that there had been no proper [[consultation]] before the plan was approved. (CONSULT)",
        "The [[depletion]] of underground water has caused parts of the city to sink. (DEPLETE)",
        "Water [[scarcity]] is expected to become more serious as the climate warms. (SCARCE)",
        "The [[feasibility]] of the project depends on whether private investors take part. (FEASIBLE)",
        "Machines are more likely to [[augment]] than to replace the work of skilled nurses. (AUGMENTATION)",
        "The council has been criticised for the [[allocation]] of so little money to rural roads. (ALLOCATE)",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "Each sentence was written by a candidate and has one mistake. Write the correct sentence.",
      items: [
        { q: "The share of workers in agriculture fell from 40% to 30%, a decrease of 10%.", answer: "The share of workers in agriculture fell from 40% to 30%, a decrease of ten percentage points." },
        { q: "Having been closed for repairs, visitors could not enter the museum.", answer: "Having been closed for repairs, the museum could not be visited. (also: Because the museum had been closed for repairs, visitors could not enter it.)" },
        { q: "The reason why many adults avoid training is because courses are held in the evening.", answer: "The reason why many adults avoid training is that courses are held in the evening." },
        { q: "The number of people who work past seventy are rising.", answer: "The number of people who work past seventy is rising." },
        { q: "Although automation creates new jobs, but it also destroys old ones.", answer: "Although automation creates new jobs, it also destroys old ones. (also: Automation creates new jobs, but it also destroys old ones.)" },
        { q: "This is the town which my grandparents grew up.", answer: "This is the town in which my grandparents grew up. (also: … where my grandparents grew up / … which my grandparents grew up in.)" },
        { q: "Robots may will replace many factory jobs.", answer: "Robots may replace many factory jobs. (also: Robots will probably replace many factory jobs.)" },
        { q: "The money that is lost to cost overruns, could be spent on schools.", answer: "The money that is lost to cost overruns could be spent on schools. (No comma between a subject and its verb.)" },
      ],
    },
    ...BOOK_REVIEW["I7-T"],
  ],

  speaking: [
    "Part 1: Is there a skill you would like to learn in the next few years? Why?",
    "Part 1: How often do you learn something new outside work or school?",
    "Part 1: Do you prefer to learn with a teacher or on your own?",
    "Part 1: Do you think you will still be studying something when you are fifty? Why or why not?",
    "Part 2: Describe an older person you know who learned something new later in life. You should say who the person is, what they learned and how they learned it, and explain what you think about what they did.",
    "Part 3: Why are adults often less willing than children to try learning something new?",
    "Part 3: Who should pay for adults to retrain when their jobs change: employers, the government or the workers themselves?",
    "Part 3: How might the way people learn have changed by the time today's children are adults?",
    "Part 3: Some people say that a country's future depends more on adult education than on its schools. What do you think?",
  ],

  writing: {
    prompt:
      "Because people now live and work for longer, many will need to change careers several times during their lives. Some people think this means universities should offer more short, flexible courses for adults instead of concentrating on three- or four-year degrees for school leavers. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
    target: "at least 250 words in 40 minutes (around Band 8: the model has about 310 words)",
    model:
      "As working lives lengthen and the tasks within jobs change, the idea that a single degree at eighteen can prepare someone for a forty-year career is becoming harder to defend. It has therefore been suggested that universities should shift their attention from long degrees towards short, flexible courses for adults. I agree that such courses deserve a far larger place than they have at present, but I would not go so far as to say that they should replace the traditional degree.\n\nThe case for expanding adult provision is strong. A worker of fifty whose job has been partly automated cannot easily spend three years in full-time study, yet he or she may need new skills within months. Short courses offered at weekends or online are the only realistic way for such people to retrain, and adults who complete one course are often considerably more likely to enrol in another. If universities had taken this need seriously a generation ago, many countries would arguably have fewer workers trapped in declining industries today.\n\nWhat a short course cannot do, however, is provide the broad foundation that a full degree offers. Several years of study give young people time to master the principles of a discipline, namely the theory and methods that allow them to understand later changes rather than simply react to them. It is this foundation that makes retraining possible: an engineer who understands the principles of electronics will learn a new system far faster than one who has only been taught to operate the old one.\n\nThe most sensible approach, in my view, is for universities to do both. Degrees for school leavers should remain, while short courses for adults should be expanded, properly recognised by employers and, where possible, subsidised.\n\nIn conclusion, flexible courses for adults are no longer an optional extra, but they should complement the traditional degree rather than replace it.",
  },

  vnTip:
    "Bài kiểm tra cuối khoá cho bạn một bức tranh gần đúng về band hiện tại. Khi chấm lại, đừng chỉ đếm số câu sai: ghi từng lỗi vào ba cột Reading (bẫy diễn đạt lại, NOT GIVEN, từ gần nghĩa), Ngữ pháp (số liệu, mệnh đề, dấu câu) và Từ vựng (kết hợp từ, dạng từ). Cột nào nhiều lỗi nhất thì quay lại đúng unit đó trước. Trong phòng thi thật, Reading khoảng 20 phút mỗi bài; ở Writing Task 2 dành 5 phút lập dàn ý và 3–4 phút cuối để soát mạo từ, số nhiều, động từ và dấu câu.",
};
