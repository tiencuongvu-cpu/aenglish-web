/** C1 Unit 6, "Learning machines". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C1_06: CourseUnit = {
  level: "C1",
  no: 6,
  code: "C1-06",
  title: "Learning machines",
  theme: "Education and AI",
  topic: "education",
  ielts: "C1 Advanced Writing: essay and review; C1 Advanced Speaking: long turn and collaborative task",
  goals: [
    "follow an argument about AI in education, find specific information and identify the writer's views",
    "use conditionals without if (Should…, Had…, Were it not for…, provided that, otherwise) in formal speech and writing",
    "follow a seminar discussion in which speakers agree, disagree and change their minds",
    "divide long answers into clear chunks and pause in natural places",
    "compare pictures of technology in education, and discuss with a partner how useful artificial intelligence could be in schools (C1 Advanced Speaking)",
    "write a C1 Advanced essay on the most useful uses of artificial intelligence in education and a review of an online course",
  ],

  warmup: {
    intro: "Work in pairs. Think about every piece of technology you have used to learn something: apps, videos, websites, chatbots.",
    questions: [
      "Which one helped you most, and which one wasted your time?",
      "Is it a good thing that students can get an answer to any question in a few seconds? Why or why not?",
      "What can a good teacher do that a machine cannot?",
    ],
  },

  reading: {
    title: "The tutor in the machine",
    lead: "Software that answers every question in seconds is arriving in classrooms. Does it make learning easier, or only make it look easier?",
    paras: [
      "For most of history, the private tutor was a luxury. A child who struggled with algebra could receive patient, individual attention only if the family could afford it, and for the majority of learners in crowded classrooms, the question they were too shy to ask in front of forty classmates simply went unanswered. Conversational AI systems appear to change this overnight. Available at any hour, never impatient and able to explain the same idea in five different ways, they promise every student something that was once reserved for the privileged few.",
      "There is little doubt that such systems do some things remarkably well. They can generate an almost unlimited number of practice exercises at exactly the right level, give feedback the moment an answer is submitted and keep track of which errors a learner makes repeatedly. In a year-long trial involving twelve secondary schools in Đà Nẵng, students who used an AI tutor for twenty minutes a day completed nearly three times as many maths exercises as their classmates. But for the software, the teachers involved admitted, they could never have marked so much work.",
      "Yet completing more exercises is not the same as learning more, and here the evidence becomes less straightforward. At the end of the trial, the students with AI tutors outperformed the others on routine questions, but on unfamiliar problems that required them to combine ideas, the difference disappeared. In one group, which had been allowed to ask the system for help at any point, results on these harder problems were actually slightly worse. The researchers' explanation was simple: given instant access to hints, students tended to ask for one the moment they felt stuck.",
      "This matters because, as many educators argue, a certain amount of difficulty is not an obstacle to learning but a condition for it. Psychologists sometimes call this \"productive struggle\": the period of confusion in which a learner tries, fails, adjusts and tries again, gradually building an understanding that is genuinely their own. A tutor that removes every difficulty may therefore produce students who are fluent at following explanations but helpless when none is available. Should a learner come to depend on the machine for every next step, the very skill that education is meant to develop will have been quietly outsourced.",
      "None of this means that the technology is harmful in itself. Much depends on how it is designed and used. In the same trial, a second version of the tutor was programmed to respond to requests for help with a question rather than an answer: \"What have you tried so far?\" or \"Which part of the problem do you understand?\" Students found this version noticeably more irritating, but they performed better on the unfamiliar problems than any other group. Had the designers chosen convenience over challenge, this result would never have been observed.",
      "The role of the human teacher, in this light, does not shrink; it shifts. Freed from much of the routine marking, teachers in the trial reported spending more time on discussion, on projects and on noticing which students had quietly stopped trying. Those were precisely the tasks the software could not perform. A machine can tell that a student has answered incorrectly; it is far less able to tell that the student is anxious, bored or has had a difficult week at home, and it cannot persuade a reluctant fifteen-year-old that a subject is worth caring about. Were it not for the human teacher, many of these warning signs would go unnoticed.",
      "There is also a question of fairness that is easily overlooked. The promise of a personal tutor for everyone assumes that everyone has a reliable device, a quiet place to study and an internet connection that does not fail. In the Đà Nẵng trial itself, students who could use the tutor only at school made noticeably less progress than those who could also use it at home. Provided that these conditions are met, AI tools may well narrow the gap between rich and poor learners. Otherwise, they risk widening it, giving yet another advantage to students who already had most of the advantages to begin with.",
      "In my view, the most useful question is therefore not whether machines can teach, but what we want students to be able to do when the machine is switched off. If the answer is to think independently, to persist with difficult problems and to explain their reasoning to others, then AI tutors should be judged by whether they strengthen those abilities, not by how many exercises they help students complete. Used thoughtfully, they could become a powerful assistant to good teaching. Used carelessly, they could become a very efficient way of avoiding the effort that learning requires.",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "Reading skills: Matching information",
        instruction: "The text has eight paragraphs, A–H. Which paragraph contains the following information? Choose the correct letter, A–H.",
        items: [
          { q: "a description of how one tutor was designed to reply to requests for help", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
          { q: "a reference to the kind of work teachers had more time for", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 5 },
          { q: "a contrast between the support some learners used to receive and the support most received", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 0 },
          { q: "an explanation of why some students did worse on harder problems", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 2 },
        ],
      },
      {
        kind: "match",
        title: "C1 Advanced Reading Part 8: Multiple matching",
        instruction: "For questions 1–8, choose from the paragraphs (A–H). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G", "Paragraph H"],
        items: [
          {
            q: "In which paragraph does the writer point out that individual help was once available only to wealthy families?",
            answer: 0,
          },
          {
            q: "list the strengths of computer tutoring systems?",
            answer: 1,
          },
          {
            q: "report that an advantage disappeared when students faced unfamiliar problems?",
            answer: 2,
          },
          {
            q: "explain why some difficulty can be good for learning?",
            answer: 3,
          },
          {
            q: "describe a version of the software that answered requests for help with a question?",
            answer: 4,
          },
          {
            q: "say how teachers used the time they saved?",
            answer: 5,
          },
          {
            q: "raise a concern about students who lack the right equipment at home?",
            answer: 6,
          },
          {
            q: "suggest what we should really want students to be able to do?",
            answer: 7,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Summary completion",
        instruction: "Complete the summary. Choose ONE WORD ONLY from the text for each answer.",
        items: [
          "In the Đà Nẵng trial, students with AI tutors did better than the others on [[routine]] questions.",
          "However, there was no difference on unfamiliar problems that required students to [[combine]] ideas.",
          "Many educators believe that some confusion, known as productive [[struggle]], is necessary for learning.",
          "Students found the tutor that replied with a question more [[irritating]], but it produced the best results.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["privileged", "adj", "having advantages that most people do not have, often because of money", "Only a privileged few could afford to study abroad in the 1990s."],
      ["generate", "verb", "produce or create something", "The app can generate a new set of questions every time you open it."],
      ["outperform", "verb", "do better than someone or something else", "Students who slept well outperformed those who stayed up revising."],
      ["straightforward", "adj", "simple and easy to understand", "The instructions looked straightforward, but the task was surprisingly hard."],
      ["productive struggle", "noun phrase", "useful difficulty that helps a learner build real understanding", "Good teachers allow a little productive struggle before they step in."],
      ["outsource", "verb", "give a task to someone or something else instead of doing it yourself", "If you outsource all your thinking to an app, you stop practising it."],
      ["convenience", "noun", "the quality of being easy and saving effort", "Many people choose online courses for convenience rather than quality."],
      ["shift", "verb", "change, especially from one position or role to another", "The teacher's role has shifted from giving information to guiding students."],
      ["reluctant", "adj", "not wanting to do something", "He was reluctant to ask questions in front of the whole class."],
      ["overlook", "verb", "fail to notice or consider something", "It is easy to overlook the quiet students in a large class."],
      ["narrow the gap", "phrase", "make the difference between two groups smaller", "Free online lessons may help narrow the gap between city and rural schools."],
      ["persist", "verb", "continue trying even though it is difficult", "Learners who persist with hard problems usually remember the solutions longer."],
      ["assessment", "noun", "the process of judging a student's work or ability", "Continuous assessment means that every project counts towards the final grade."],
      ["algorithm", "noun", "a set of rules a computer follows to solve a problem or make a decision", "The algorithm suggests videos based on what you have already watched."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Scholarships can help [[narrow the gap]] between students from rich and poor families.",
          "In the final test, the online group slightly [[outperformed]] the group taught in class.",
          "Many students are [[reluctant]] to admit that they do not understand.",
          "The report [[overlooked|overlooks]] one important problem: many families do not own a computer.",
          "Final grades are based on continuous [[assessment]] rather than a single exam.",
          "If you [[persist]] with the exercises for a few weeks, they will start to feel easier.",
        ],
      },
    ],
  },

  grammar: {
    title: "Conditionals without if",
    notice: "Find these sentences in the text. Each one has a conditional meaning, but none of them uses if. Rewrite each one with if. But for the software… (B) / Should a learner come to depend on the machine… (D) / Had the designers chosen convenience over challenge… (E) / Were it not for the human teacher… (F) / Provided that these conditions are met… (G) / Otherwise, they risk widening it. (G)",
    rules: [
      ["Should + subject + base verb", "Should a learner come to depend on the machine for every next step", "= If a learner comes to depend…, possibly but not very likely. Formal; common in instructions and warnings (Should you need help, …)."],
      ["Had + subject + past participle", "Had the designers chosen convenience over challenge, this result would never have been observed.", "= If the designers had chosen… A third conditional about an unreal past. The negative is Had they not chosen…"],
      ["Were it not for / But for + noun", "Were it not for the human teacher, many of these warning signs would go unnoticed.", "= If it were not for / Without. For the past, use Had it not been for or But for (But for the software, they could never have marked so much work)."],
      ["Were + subject + to + verb", "Were students to write mainly for the machine", "= If students wrote / were to write… An unlikely or imagined future. Very formal."],
      ["Provided that / Otherwise", "Provided that these conditions are met, AI tools may well narrow the gap", "provided (that), as long as, on condition that = only if. Otherwise = if not (in a new sentence or after a semicolon)."],
    ],
    signals: {
      head: ["With if", "Without if (formal)"],
      rows: [
        ["If you need any help, …", "Should you need any help, …"],
        ["If I had known, …", "Had I known, …"],
        ["If it were not for her, …", "Were it not for her, … / But for her, …"],
        ["If it had not been for the rain, …", "Had it not been for the rain, …"],
        ["If this happens / if not", "Provided that this happens / Otherwise"],
      ],
    },
    trap: [
      { wrong: "Should a student will need help, the tutor gives a hint.", right: "Should a student need help, the tutor gives a hint.", why: "After Should + subject, use the base form of the verb: need, not will need or needs." },
      { wrong: "Had I know about the course, I would have joined it.", right: "Had I known about the course, I would have joined it.", why: "Had + subject needs a past participle (known), exactly as in the third conditional." },
      { wrong: "If were it not for my teacher, I would give up maths.", right: "Were it not for my teacher, I would give up maths.", why: "The inversion replaces if. Do not use if and inversion together." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "___ you have any questions, please contact the course office.", options: ["Should", "Had", "Were"], answer: 0 },
          { q: "___ she studied harder, she would have passed the exam.", options: ["Should", "Had", "Were"], answer: 1 },
          { q: "___ it not for the scholarship, I could not afford the course.", options: ["Had", "Should", "Were"], answer: 2 },
          { q: "You can use the app in the exam room, ___ it is switched to offline mode.", options: ["otherwise", "provided that", "unless"], answer: 1 },
          { q: "Save your work every ten minutes; ___, you may lose it.", options: ["otherwise", "provided", "should"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete the sentences",
        instruction: "Write ONE word in each gap.",
        items: [
          "[[Had]] the school bought more computers, every student could have used the tutor.",
          "[[But]] for my older sister, I would never have learnt to code.",
          "[[Should]] the internet fail during the test, raise your hand immediately.",
          "Had it not [[been]] for the teacher's help, the project would have failed.",
          "[[Were]] the government to ban phones in schools, many parents would be relieved.",
        ],
      },
      {
        kind: "open",
        title: "C. Rewrite without if",
        instruction: "Rewrite each sentence so that it does not use if. Begin with the word given.",
        items: [
          { q: "If you need extra practice, you can download more exercises. (Should…)", answer: "Should you need extra practice, you can download more exercises." },
          { q: "If I had known the answer, I would have told you. (Had…)", answer: "Had I known the answer, I would have told you." },
          { q: "If it were not for online dictionaries, I would read much more slowly. (Were…)", answer: "Were it not for online dictionaries, I would read much more slowly." },
          { q: "If the students had not complained, nothing would have changed. (Had…)", answer: "Had the students not complained, nothing would have changed." },
        ],
      },
      {
        kind: "open",
        title: "D. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "Should you will need a laptop, the library lends them free of charge.", answer: "Should you need a laptop, the library lends them free of charge." },
          { q: "Had not the teacher noticed, the student would have given up.", answer: "Had the teacher not noticed, the student would have given up." },
          { q: "Provided that you will finish early, you can leave.", answer: "Provided that you finish early, you can leave." },
        ],
      },
    ],
  },

  listening: {
    title: "Seminar: should machines mark our essays?",
    context: "You will hear a university seminar. A tutor and two students, Lily and Marco, discuss a one-semester trial in which an AI system marked first-year essays.",
    speakers: {
      Tutor: "female, British, university tutor, encouraging but challenging",
      Lily: "female, Vietnamese accent, undergraduate student, precise and confident",
      Marco: "male, Italian accent, undergraduate student, sceptical, thoughtful",
    },
    script: [
      ["Tutor", "OK, let's make a start. Today I'd like to move on from the reading about AI tutors to a related question: should universities use AI to mark students' written work? Lily, you looked at the trial in the Faculty of Economics, didn't you?"],
      ["Lily", "Yes. So, for one semester, first-year essays were marked by an algorithm first, and then a lecturer checked a sample of them. The main finding was speed. Students got their feedback in two days instead of three weeks."],
      ["Marco", "Which sounds great, but I'm not sure speed is the point. If the feedback arrives quickly but nobody reads it, what's the benefit?"],
      ["Lily", "Well, actually, they did measure that. The proportion of students who opened their feedback went up from about forty per cent to over eighty. I think when it arrives while you still remember writing the essay, you're more likely to care."],
      ["Tutor", "That's an interesting point about timing. Marco, what's your main concern?"],
      ["Marco", "My worry is what the algorithm actually rewards. From what I've read, these systems are very good at spotting surface features: linking words, sentence length, academic vocabulary. So students learn to write essays that look sophisticated, but the argument underneath can be quite weak. In a sense, you end up writing for the machine rather than for a reader."],
      ["Lily", "I agree that's a risk, but in the trial the lecturers still checked one essay in five. And where the AI's grade and the lecturer's grade were more than ten marks apart, the lecturer's grade replaced it."],
      ["Tutor", "So there was a human safety net. Did that happen often?"],
      ["Lily", "In about twelve per cent of cases. Mostly with essays that were unusual, you know, creative structures, or arguments the system hadn't seen before."],
      ["Marco", "And that's exactly my point. The essays that disagreed with the machine were the original ones. Should universities rely on this widely, students might stop taking risks altogether."],
      ["Tutor", "Let me push you a bit on that, Marco. Human markers aren't perfectly consistent either. The same lecturer can give quite different grades on a Monday morning and a Friday afternoon."],
      ["Marco", "True. I suppose I'd accept it for formative assessment, the practice essays, as long as the final, graded work is marked by a person."],
      ["Lily", "That's more or less what the faculty decided, actually. Practice essays get AI feedback, and anything that counts towards the degree is marked by lecturers."],
      ["Tutor", "Good. And was there a fairness issue at all?"],
      ["Lily", "One. Students who'd studied at international schools seemed to get slightly higher scores from the AI, probably because their writing was closer to the texts the system had been trained on. The faculty's going to investigate that next semester."],
      ["Tutor", "That's a really important finding, and a good example of why we need to ask what a system has learnt from, not just how accurate it is. For next week, I'd like each of you to write a short reflection, around five hundred words, on one question: what is the purpose of feedback? Try to find an answer that would apply whether the marker is a person or a machine."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "C1 Advanced Listening Part 3: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which fits best according to what you hear.",
        items: [
          { q: "According to Lily, what was the main benefit of the AI marking trial?", options: ["Grades became more accurate.", "Students received feedback much sooner.", "Lecturers had fewer essays to read.", "Students wrote longer essays."], answer: 1 },
          { q: "What is Marco's main concern about AI marking?", options: ["It rewards how an essay looks more than the quality of its argument.", "It is too expensive for most universities.", "Students will stop reading their feedback.", "It cannot recognise copied work."], answer: 0 },
          { q: "What point does the tutor make about human markers?", options: ["They give more useful comments than machines.", "They are often too generous.", "Their grades can vary depending on when they mark.", "They find marking first-year essays difficult."], answer: 2 },
          { q: "What did the faculty decide to do?", options: ["stop using AI marking completely", "use AI feedback only for practice essays", "let AI mark all first-year essays", "run the trial again next year before deciding"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "C1 Advanced Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence with a word or short phrase. Write the words as you hear them.",
        items: [
          "Students received feedback in two days instead of three [[weeks]].",
          "The share of students who opened their feedback rose from about 40% to over [[80|eighty]]%.",
          "Lecturers checked one essay in every [[5|five]].",
          "The lecturer's grade replaced the AI grade in about [[12|twelve]]% of cases.",
          "Students from [[international]] schools received slightly higher AI scores.",
          "Next week, students will write a reflection on the purpose of [[feedback]].",
        ],
      },
    ],
  },

  pron: {
    title: "Chunking and pausing in long turns",
    explain: [
      "Fluent speakers divide long answers into thought groups (chunks) of about three to seven words. Each chunk has one main stressed word, and there is a short pause, or a slight lengthening of the last word, at the end of it.",
      "Pause at natural boundaries: after an opening phrase (Looking back, /), between clauses (/ which meant…), and before and after a phrase in commas. Do not pause between an article and its noun, a preposition and its object, or a verb and a short object.",
      "Pausing in the right places makes you sound thoughtful, not slow. Pausing in the wrong places, or never pausing at all, makes a long Part 3 answer hard to follow.",
    ],
    drill: [
      "Looking back, / I'd say / it was a brilliant tool / for memorising.",
      "Words you find hard / come back the next day, / while words you know well / only reappear / after a few weeks.",
      "Had I stuck with the notebook, / I think I'd have given up / by the second month.",
      "On a broader level, / the real question / is not whether machines can teach, / but what we want students to do / when the machine is switched off.",
      "That said, / it couldn't teach me / how to actually hold a conversation.",
      "Were that to happen, / I think teachers / would have more time / for the things that really matter.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the most natural pause?",
        instruction: "Say each version aloud. Choose the one with the pause (/) in the most natural place.",
        items: [
          { q: "To be honest I doubt it", options: ["To be / honest I doubt it", "To be honest / I doubt it", "To be honest I / doubt it"], answer: 1 },
          { q: "In the long run technology will change how we learn", options: ["In the long run / technology will change how we learn", "In the / long run technology will change how we learn", "In the long run technology / will change how we / learn"], answer: 0 },
          { q: "Students who rely on apps may forget how to think", options: ["Students who / rely on apps may forget how to think", "Students who rely on apps may / forget how to think", "Students who rely on apps / may forget how to think"], answer: 2 },
          { q: "Had I known about the test I would have studied harder", options: ["Had I known about the test / I would have studied harder", "Had I / known about the test I would have studied harder", "Had I known about / the test I would have studied harder"], answer: 0 },
          { q: "The teacher who helped me most was my maths teacher", options: ["The teacher who helped / me most was my maths teacher", "The teacher who helped me most / was my maths teacher", "The / teacher who helped me most was my maths teacher"], answer: 1 },
          { q: "On the other hand machines never get tired", options: ["On the other / hand machines never get tired", "On the other hand machines / never get tired", "On the other hand / machines never get tired"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    exam: "C1 Advanced",
    part1: [
      "Do you use any apps or websites to help you study?",
      "Which subject did you find hardest at school, and why?",
      "Do you prefer studying on your own or with other people?",
      "How has technology changed the way you learn compared with five years ago?",
    ],
    pictures: [
      "A teenager is doing maths homework at night while an AI tutor on her laptop explains each step.",
      "A teacher is marking a pile of exam papers by hand at her kitchen table late in the evening.",
      "A class of young children are wearing virtual reality headsets during a history lesson about ancient cities.",
    ],
    longTurn: {
      task: "Your pictures show technology being used, or not used, in education. Look at two of the pictures.",
      question: "How might technology be helping or limiting learning in these situations? How might the people be feeling?",
      partner: "Which of these situations would you have liked when you were at school? Why?",
    },
    collab: {
      task: "Here are some ways in which artificial intelligence could be used in schools, and a question for you to discuss.",
      question: "How useful would these uses of artificial intelligence be in schools?",
      prompts: ["marking homework", "personal tutoring", "planning lessons", "translating for new students", "spotting students who are struggling"],
      decide: "Which use should schools be most careful about?",
    },
    model: {
      band: "C1 Advanced: a strong answer (Grade A)",
      text:
        "I'll talk about the girl with the AI tutor and the teacher marking by hand. In the first picture, the technology is clearly helping in one sense: the girl gets an explanation the moment she's stuck, which she wouldn't get otherwise at that time of night. Were she to rely on it for every step, though, she might never learn to struggle with a problem on her own, and that's an important part of learning maths.\n\nThe teacher, on the other hand, isn't using technology at all, and she looks exhausted. Marking by hand means she knows exactly what each student can do, which no program can fully replace. But had she been able to outsource some of the routine marking, she'd probably have more energy for actually teaching.\n\nSo in a way, the girl may have too much help and the teacher too little. The real question is how to find the balance between the two.",
    },
    part4: [
      "In what ways might artificial intelligence change the role of teachers in the future?",
      "Some people say that if information is always available online, there is no need to memorise anything. What is your view?",
      "Who should be responsible when an AI system gives students wrong or unfair information: the company, the school or the student?",
    ],
    phrases: [
      "the technology is clearly helping in one sense",
      "Were she to rely on it for every step, …",
      "Had she been able to outsource …, she'd …",
      "which no program can fully replace",
      "The real question is …",
      "Should it happen, …",
      "I'm a bit reluctant to agree there.",
      "Let's not overlook …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · C1 Advanced Part 1 (essay)",
        task: 2,
        prompt:
          "Your class has attended a panel discussion on artificial intelligence in education. You have made the notes below.\n\nWhich uses of artificial intelligence would benefit students most?",
        notes: ["marking homework and giving feedback", "personal tutoring", "helping teachers plan lessons"],
        opinions: [
          "Instant feedback is better than a mark two weeks later.",
          "A tutor that never gets tired could help every student.",
          "Students will stop thinking for themselves.",
        ],
        instruction:
          "Write an essay discussing two of the uses in your notes. You should explain which use you think would benefit students more, giving reasons in support of your answer.\n\nYou may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        target: "Write your essay in 220–260 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "AI already here; feedback and tutoring", develop: [] },
          { role: "Use 1", idea: "Marking and feedback", develop: ["instant, frequent; but misses originality"] },
          { role: "Use 2", idea: "Personal tutoring", develop: ["explains at each student's pace; risk of dependence"] },
          { role: "Which benefits more", idea: "Feedback, with conditionals without if", develop: ["Were tutors to replace effort…"] },
          { role: "Conclusion", idea: "Feedback, with teachers checking", develop: [] },
        ],
        model:
          "Artificial intelligence is already present in many classrooms, whether schools have planned for it or not. Two of its most promising applications are marking homework and acting as a personal tutor, and both could transform the way students learn.\n\nAutomated marking and feedback has the advantage of speed. Instead of waiting a fortnight for a teacher to return an essay, a student can receive comments within seconds and correct mistakes while the task is still fresh in their mind. Because feedback is instant, students can also practise far more often. That said, current programs tend to reward correct, conventional answers and may overlook originality, so a teacher's judgement remains essential for more creative work.\n\nAI tutoring promises something even more ambitious: an explanation tailored to each student, available at any hour. For a student who is reluctant to ask questions in class, this could be invaluable. The risk, however, is dependence. Were students to ask the tutor whenever a problem became difficult, they would never develop the persistence that real learning requires.\n\nOn balance, I believe feedback would benefit students more. It responds to work that students have already done themselves, so it supports their effort rather than replacing it. Should schools adopt AI marking, though, they ought to ensure that teachers review a sample of the feedback, both to catch errors and to keep track of how their students are progressing. Used in this way, AI could give students more practice and teachers more time.",
        trap: "\"Were students to …\" and \"Should schools …\" are conditionals without if. Check that the main clause still uses would or a modal, just as an if-sentence would.",
      },
      {
        label: "Writing 2 · C1 Advanced Part 2 (review)",
        task: 2,
        prompt:
          "An education website has asked readers to send in reviews of online courses. Write a review of an online course you have taken. Describe what the course offered, explain how effective you found the teaching methods, and say who you would recommend it to.\n\nWrite your review.",
        target: "Write your answer in 220–260 words in an appropriate style.",
        plan: [
          { role: "Title", idea: "Name and verdict", develop: ["Data for Beginners: clear, but lonely"] },
          { role: "What it offered", idea: "Facts", develop: ["eight weeks, videos, weekly projects, AI feedback"] },
          { role: "Methods", idea: "What worked and didn't", develop: ["short videos and projects: excellent", "no contact with other learners; feedback repetitive"] },
          { role: "Recommendation", idea: "Who for", develop: ["self-disciplined learners; not complete beginners in English"] },
        ],
        model:
          "Data for Beginners: clear, practical, but rather lonely\n\nLast spring, I decided to learn the basics of data analysis and signed up for Data for Beginners, an eight-week online course aimed at people with no technical background. It consists of short video lessons, weekly practical projects and a final assignment, all marked by an automated feedback system.\n\nThe greatest strength of the course is its practical focus. Each video lasts no more than ten minutes, and it is immediately followed by a task using real data, such as analysing a city's bus timetables. This approach meant that I was applying each new technique before I had time to forget it, and by the end I had a portfolio of small projects to show for my effort.\n\nThe feedback system was less impressive. It was quick and helpful for spotting technical errors, but its comments soon became repetitive, and it rarely said anything about whether my conclusions actually made sense. More importantly, there was almost no contact with other learners. The discussion forum was practically empty, and I sometimes felt that I was studying in a vacuum, which made it hard to stay motivated in the middle weeks.\n\nOverall, I would recommend the course to self-disciplined learners who want a practical introduction to the subject and are comfortable working alone. Anyone who needs the encouragement of a teacher or a group, however, might be better off choosing a course with live classes.",
      },
    ],
  },

  study: {
    grammar: [
      ["Should + subject + base verb", "Should a learner come to depend on the machine for every next step", "a possible but less likely condition; formal"],
      ["Had + subject + past participle", "Had the designers chosen convenience over challenge, this result would never have been observed", "an unreal past condition without if"],
      ["Were it not for + noun", "Were it not for the human teacher, many of these warning signs would go unnoticed", "= without; for a present or general situation"],
      ["Provided that + present simple", "Provided that these conditions are met, AI tools may well narrow the gap between rich and poor learners", "= only if; the condition must be true first"],
    ],
    vocab: [
      ["outperform", "do better than others"],
      ["straightforward", "simple and easy to understand"],
      ["outsource", "give a task to someone or something else"],
      ["reluctant", "not wanting to do something"],
      ["overlook", "fail to notice something"],
      ["persist", "keep trying when it is difficult"],
    ],
    phrases: [
      "reserved for the privileged few",
      "give feedback the moment an answer is submitted",
      "a condition for it",
      "productive struggle",
      "convenience over challenge",
      "narrow the gap between rich and poor learners",
      "the routine marking",
      "on balance",
    ],
    sentences: [
      "The role of the human teacher, in this light, does not shrink; it shifts.",
      "Were students to ask the tutor whenever a problem became difficult, they would never develop the persistence that real learning requires.",
      "Should schools adopt AI marking, though, they ought to ensure that teachers review a sample of the feedback, both to catch errors and to keep track of how their students are progressing.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "[[Should]] you need any help with the software, please ask the teacher.",
        "[[Had]] I known about the app earlier, I would have used it from the start.",
        "[[Were]] it not for my tutor, I would find maths impossible.",
        "Students with AI tutors [[outperformed]] the others on routine questions.",
        "It is easy to [[overlook]] students who quietly stop trying.",
        "Cheap devices could help to narrow the [[gap]] between rich and poor learners.",
      ],
    },
  ],

  vnTip:
    "Câu điều kiện đảo ngữ (Should you…, Had I known…, Were it not for…) làm bài viết trang trọng hơn, nhưng đừng lạm dụng: một bài luận chỉ cần một hoặc hai câu như vậy là đủ. Khi luyện Speaking Part 4, hãy ghi âm câu trả lời, rồi nghe lại và đánh dấu chỗ ngắt nghỉ (/). Người Việt hay nói liền một mạch hoặc ngắt giữa \"the\" và danh từ; hãy ngắt sau mỗi cụm ý, không ngắt giữa cụm.",
};
