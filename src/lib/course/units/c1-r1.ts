/** C1 Review 1 (after Unit 6). Original material, written to the CEFR. */
import type { CourseCheck } from "../types";

export const C1_R1: CourseCheck = {
  level: "C1",
  kind: "review",
  code: "C1-R1",
  title: "Review 1: Units 1–6",
  covers: "Units 1–6",
  intro:
    "This review covers Units 1–6: tense and aspect for stance and distance, nominalisation, inversion for emphasis, hedging and boosting, participle clauses and conditionals without if, with the vocabulary of cognition and communication, urban growth, research ethics, the economy, healthcare policy and AI in education. Work without the units, then check your answers and revisit any unit where you lost marks. Allow about 90 minutes: reading 20 minutes, language exercises 25 minutes and writing 45 minutes. The speaking and writing follow the Cambridge C1 Advanced format. Practise the speaking questions with a partner in class.",

  reading: {
    title: "Thinking with the machine",
    paras: [
      "When pocket calculators first appeared in classrooms, many teachers predicted that a generation would grow up unable to add. That fear proved largely unfounded: pupils still learn arithmetic, and the calculator simply took over the tedious part. It is tempting to assume that artificial intelligence will follow the same pattern. I am not convinced that it will, and the reason has less to do with the technology than with what we believe learning actually is.",
      "A calculator performs a narrow, well-defined operation. An AI writing assistant, by contrast, can carry out the very activities through which understanding is built: summarising an argument, choosing an example, deciding what to leave out. These are not merely tasks to be completed; they are, arguably, the means by which a student comes to think clearly. Were a student to hand all of them to a machine, the finished essay might be excellent, yet the student would have learned remarkably little.",
      "Supporters of AI in education rightly point out that the tools can be extraordinarily patient. A learner in a rural district with no specialist teacher can ask the same question ten times without embarrassment and receive a tailored explanation each time. For students who have been let down by overcrowded classrooms, this is no small benefit, and it would be careless to dismiss it. Not only can such tools widen access, but they can also free teachers from routine marking.",
      "The difficulty lies in how the tools are used rather than in the tools themselves. Cognitive effort, it seems, is not a cost to be minimised but an ingredient of memory. Information that a learner has struggled to retrieve tends to be retained for longer than information that was simply presented. An assistant designed to remove every difficulty may therefore produce students who feel confident but remember little, a combination that is arguably worse than honest uncertainty.",
      "What, then, should schools do? Banning the tools outright seems both impractical and short-sighted, given that students will meet them in almost every workplace. A more promising approach would be to redesign tasks so that the thinking is visible. Students could be asked to submit their notes, explain their choices orally, or critique an answer the machine has produced. Having done this, they would be using AI as a sparring partner rather than a ghostwriter.",
      "I was hoping, when I began writing this piece, to reach a neat conclusion. I cannot quite do so. The technology is changing faster than our understanding of how people learn with it, and any confident prediction is likely to look foolish within a few years. What seems certain is that the question is no longer whether students will use AI, but whether we will teach them to use it in a way that leaves them more capable, rather than less.",
    ],
    tasks: [
      {
        kind: "tfng",
        title: "Reading skills: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "Teachers' early concerns about calculators turned out to be mostly mistaken.", answer: "YES" },
          { q: "AI is likely to affect learning in much the same way as calculators did.", answer: "NO" },
          { q: "AI tools can offer real advantages to learners who have no access to specialist teachers.", answer: "YES" },
          { q: "Most students who use AI tools do so in order to avoid homework.", answer: "NOT GIVEN" },
          { q: "Schools should prohibit AI tools completely.", answer: "NO" },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary of paragraphs D and E. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "The writer believes that mental effort is not a cost but an [[ingredient]] of memory.",
          "Information that learners have had to struggle to retrieve is usually [[retained]] for longer.",
          "An assistant that removes every difficulty may produce students who feel [[confident]] but remember little.",
          "Instead of banning AI, schools could redesign tasks so that students' thinking is [[visible]].",
          "Students would then treat AI as a [[sparring partner]] rather than a ghostwriter.",
        ],
      },
    ],
  },

  exercises: [
    {
      kind: "choice",
      title: "A. Grammar: meaning and form",
      instruction: "Choose the best answer.",
      items: [
        { q: "\"I was hoping you might help me.\" Why does the speaker use the past continuous?", options: ["The request happened in the past.", "To sound less direct and more polite.", "The speaker no longer needs help."], answer: 1 },
        { q: "\"We had intended to publish the results in May.\" This means that", options: ["the results were published in May", "the results will be published soon", "the plan did not happen as intended"], answer: 2 },
        { q: "Not only ___ the project late, but it was also over budget.", options: ["was", "it was", "did"], answer: 0 },
        { q: "Rarely ___ such a clear example of scientific misconduct.", options: ["we have seen", "have we seen", "we saw"], answer: 1 },
        { q: "Which sentence makes the most cautious claim?", options: ["Automation will undoubtedly destroy millions of jobs.", "Automation destroys millions of jobs.", "Automation may well lead to the loss of some jobs."], answer: 2 },
        { q: "___ the report, the minister announced new funding for rural clinics.", options: ["Having read", "Had read", "Being read"], answer: 0 },
        { q: "___ the government provide more funding, schools could buy new equipment.", options: ["If", "Should", "Were"], answer: 1 },
        { q: "___ for the internet, many students in remote areas would have no access to good teaching.", options: ["Were it not", "Had it not", "Should it not"], answer: 0 },
      ],
    },
    {
      kind: "gaps",
      title: "B. Grammar: one word",
      instruction: "Complete each sentence with ONE word.",
      items: [
        "The city grew rapidly, which put pressure on its roads. → The rapid [[growth]] of the city put pressure on its roads.",
        "Because the population increased, more housing was needed. → An [[increase]] in the population meant that more housing was needed.",
        "No sooner [[had]] we launched the trial than the first problems appeared.",
        "Under no circumstances [[should|must|can|may]] patient data be shared without consent.",
        "It could be [[argued|said|claimed]] that the policy has done more harm than good.",
        "[[Built|Constructed]] in 1925, the hospital is the oldest in the province.",
        "Patients [[waiting]] more than four hours will be offered a free meal.",
        "[[Had]] the hospital been closer, the patient might have recovered faster.",
      ],
    },
    {
      kind: "gaps",
      title: "C. Vocabulary from Units 1–6",
      instruction:
        "Complete each sentence with a word from the box. There are two extra words. Box: cognitive, articulate, sprawl, infrastructure, consent, integrity, fiscal, volatile, outpatient, provision, algorithm, plagiarism, dialect, density.",
      items: [
        "Memory and attention are both [[cognitive]] processes.",
        "She is a highly [[articulate]] speaker who can explain complex ideas simply.",
        "Urban [[sprawl]] has swallowed up farmland on the edge of the city.",
        "Without investment in [[infrastructure]] such as roads and drains, the new district will flood every rainy season.",
        "Participants must give their informed [[consent]] before the study begins.",
        "Copying data from another laboratory would damage the [[integrity]] of the research.",
        "The government's [[fiscal]] policy includes higher taxes on luxury goods.",
        "Prices on the stock market have been highly [[volatile]] this year.",
        "Most minor operations are now carried out as [[outpatient]] procedures, so patients go home the same day.",
        "The [[provision]] of free health checks for the over-sixties has been extended to rural areas.",
        "The app uses an [[algorithm]] to choose the next exercise for each learner.",
        "The university uses software to detect [[plagiarism]] in students' essays.",
      ],
    },
    {
      kind: "open",
      title: "D. Find and correct the mistake",
      instruction: "Each sentence has one mistake. Write the correct sentence.",
      items: [
        { q: "Not only the city has grown, but it has also become more polluted.", answer: "Not only has the city grown, but it has also become more polluted." },
        { q: "Seldom we see such a generous donation to research.", answer: "Seldom do we see such a generous donation to research." },
        { q: "Walking into the clinic, the smell of disinfectant was overwhelming.", answer: "Walking into the clinic, I noticed the overwhelming smell of disinfectant." },
        { q: "Should you will need further information, please contact the office.", answer: "Should you need further information, please contact the office." },
        { q: "Had it not been the scholarship, she could not have studied abroad.", answer: "Had it not been for the scholarship, she could not have studied abroad." },
        { q: "The economy will undoubtedly possibly recover next year.", answer: "The economy will possibly recover next year. (or, with a strong claim: The economy will undoubtedly recover next year.)" },
        { q: "The government's decide to cut funding was widely criticised.", answer: "The government's decision to cut funding was widely criticised." },
        { q: "It tends that prices rise in the dry season.", answer: "Prices tend to rise in the dry season." },
      ],
    },
  ],

  speaking: [
    "Part 1 (interview): Do you think the way you speak changes depending on who you are talking to?",
    "Part 1 (interview): How has technology changed the way you study?",
    "Part 2 (long turn, the pictures are described in words): Picture A shows a student revising with an AI tutor on a laptop; picture B shows a group of students arguing about a problem in a library; picture C shows a teacher helping one student after class. Choose two of the pictures and say what the students might be learning in these situations and how effective this way of learning might be. Talk for about a minute. Your partner then answers: Which way of learning suits you best? (about 30 seconds)",
    "Part 3 (collaborative task): Here are some things a city could spend money on: public transport, parks, housing, research centres and hospitals. Talk together for two minutes about how each one might improve life in the city. Then you have one minute to decide which one should come first.",
    "Part 4 (discussion): Should a city's growth be planned centrally, or should it be left to develop naturally?",
    "Part 4 (discussion): Were AI to replace teachers in some subjects, what might be lost?",
    "Part 4 (discussion): To what extent should scientists be free to research whatever they choose?",
  ],

  writing: {
    prompt:
      "C1 Advanced Part 2 (proposal). Your college has received money from a local company to improve the way students learn. The director has asked students to send in proposals. Your proposal should describe one way of using technology to help students learn, explain how it would benefit them, and suggest how to avoid any problems it might cause.\n\nWrite your proposal.",
    target: "220–260 words in about 45 minutes (C1 Advanced Part 2: the model has about 245 words)",
    model:
      "Proposal: an AI study coach for every student\n\nIntroduction\nThe aim of this proposal is to recommend how the company's donation could be used to support learning. I suggest providing all students with access to an AI study coach, linked to the college's own course materials.\n\nWhat the coach would do\nThe coach would be available at any time through a simple app. Students could ask it to explain a difficult point again, set them practice questions on a topic and give instant feedback on short answers. Crucially, it would be limited to the content of our courses, so that its explanations matched what teachers actually teach.\n\nBenefits\nThe main advantage would be personalised support outside class hours, when most students do their revision. Those who are reluctant to ask questions in front of others would be able to do so privately. Teachers, in turn, would receive a weekly summary of the topics students found hardest, allowing them to plan lessons more effectively.\n\nAvoiding problems\nThere is, admittedly, a risk that some students would use the coach to do their work for them. To prevent this, it should be designed to guide students towards answers rather than supply them, and assignments should continue to be written in class. Students' data should also be stored securely and never shared with third parties.\n\nConclusion\nIf introduced carefully, an AI study coach would make expert help available to every student, at a fraction of the cost of individual tutoring.",
  },

  vnTip:
    "Ở trình độ C1, điểm Writing không đến từ việc nhồi thật nhiều cấu trúc khó mà từ việc dùng chúng đúng chỗ. Một hoặc hai câu đảo ngữ hay câu điều kiện không có \"if\", đặt ở chỗ cần nhấn mạnh, hiệu quả hơn nhiều so với dùng ở mọi đoạn. Khi tự sửa bài, gạch chân mọi câu khẳng định tuyệt đối và tự hỏi: mình có đủ bằng chứng để nói chắc chắn như vậy không? Nếu không, thêm từ rào đón như \"arguably\", \"tend to\", \"may well\".",
};
