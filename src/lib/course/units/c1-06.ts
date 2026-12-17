/** C1 Unit 6, "Learning machines". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const C1_06: CourseUnit = {
  level: "C1",
  no: 6,
  code: "C1-06",
  title: "Learning machines",
  theme: "Education and AI",
  topic: "education",
  ielts: "Speaking Part 3: abstract ideas",
  goals: [
    "follow an argument about AI in education, find specific information and identify the writer's views",
    "use conditionals without if (Should…, Had…, Were it not for…, provided that, otherwise) in formal speech and writing",
    "follow a seminar discussion in which speakers agree, disagree and change their minds",
    "divide long answers into clear chunks and pause in natural places",
    "talk about technology and learning, and discuss abstract questions in Speaking Part 3",
    "describe a bar chart with clear comparisons, and weigh advantages against disadvantages in an essay",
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
        title: "IELTS Reading: Matching information",
        instruction: "The text has eight paragraphs, A–H. Which paragraph contains the following information? Choose the correct letter, A–H.",
        items: [
          { q: "a description of how one tutor was designed to reply to requests for help", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
          { q: "a reference to the kind of work teachers had more time for", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 5 },
          { q: "a contrast between the support some learners used to receive and the support most received", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 0 },
          { q: "an explanation of why some students did worse on harder problems", options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 2 },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the views of the writer? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.",
        items: [
          { q: "AI tutors are clearly very effective at certain tasks.", answer: "YES" },
          { q: "Learners should be protected from difficulty wherever possible.", answer: "NO" },
          { q: "Teachers will need less professional training in the future.", answer: "NOT GIVEN" },
          { q: "Under the right conditions, AI tools could reduce inequality between learners.", answer: "YES" },
          { q: "The second version of the tutor in the trial should be used in all secondary schools.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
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
    context: "You will hear a university seminar. A tutor and two students, Linh and Marco, discuss a one-semester trial in which an AI system marked first-year essays.",
    speakers: {
      Tutor: "female, British, university tutor, encouraging but challenging",
      Linh: "female, Vietnamese accent, undergraduate student, precise and confident",
      Marco: "male, Italian accent, undergraduate student, sceptical, thoughtful",
    },
    script: [
      ["Tutor", "OK, let's make a start. Today I'd like to move on from the reading about AI tutors to a related question: should universities use AI to mark students' written work? Linh, you looked at the trial in the Faculty of Economics, didn't you?"],
      ["Linh", "Yes. So, for one semester, first-year essays were marked by an algorithm first, and then a lecturer checked a sample of them. The main finding was speed. Students got their feedback in two days instead of three weeks."],
      ["Marco", "Which sounds great, but I'm not sure speed is the point. If the feedback arrives quickly but nobody reads it, what's the benefit?"],
      ["Linh", "Well, actually, they did measure that. The proportion of students who opened their feedback went up from about forty per cent to over eighty. I think when it arrives while you still remember writing the essay, you're more likely to care."],
      ["Tutor", "That's an interesting point about timing. Marco, what's your main concern?"],
      ["Marco", "My worry is what the algorithm actually rewards. From what I've read, these systems are very good at spotting surface features: linking words, sentence length, academic vocabulary. So students learn to write essays that look sophisticated, but the argument underneath can be quite weak. In a sense, you end up writing for the machine rather than for a reader."],
      ["Linh", "I agree that's a risk, but in the trial the lecturers still checked one essay in five. And where the AI's grade and the lecturer's grade were more than ten marks apart, the lecturer's grade replaced it."],
      ["Tutor", "So there was a human safety net. Did that happen often?"],
      ["Linh", "In about twelve per cent of cases. Mostly with essays that were unusual, you know, creative structures, or arguments the system hadn't seen before."],
      ["Marco", "And that's exactly my point. The essays that disagreed with the machine were the original ones. Should universities rely on this widely, students might stop taking risks altogether."],
      ["Tutor", "Let me push you a bit on that, Marco. Human markers aren't perfectly consistent either. The same lecturer can give quite different grades on a Monday morning and a Friday afternoon."],
      ["Marco", "True. I suppose I'd accept it for formative assessment, the practice essays, as long as the final, graded work is marked by a person."],
      ["Linh", "That's more or less what the faculty decided, actually. Practice essays get AI feedback, and anything that counts towards the degree is marked by lecturers."],
      ["Tutor", "Good. And was there a fairness issue at all?"],
      ["Linh", "One. Students who'd studied at international schools seemed to get slightly higher scores from the AI, probably because their writing was closer to the texts the system had been trained on. The faculty's going to investigate that next semester."],
      ["Tutor", "That's a really important finding, and a good example of why we need to ask what a system has learnt from, not just how accurate it is. For next week, I'd like each of you to write a short reflection, around five hundred words, on one question: what is the purpose of feedback? Try to find an answer that would apply whether the marker is a person or a machine."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "According to Linh, what was the main benefit of the AI marking trial?", options: ["Grades became more accurate.", "Students received feedback much sooner.", "Lecturers had fewer essays to read."], answer: 1 },
          { q: "What is Marco's main concern about AI marking?", options: ["It rewards how an essay looks more than the quality of its argument.", "It is too expensive for most universities.", "Students will stop reading their feedback."], answer: 0 },
          { q: "What point does the tutor make about human markers?", options: ["They give more useful comments than machines.", "They are often too generous.", "Their grades can vary depending on when they mark."], answer: 2 },
          { q: "What did the faculty decide to do?", options: ["stop using AI marking completely", "use AI feedback only for practice essays", "let AI mark all first-year essays"], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Time to receive feedback: two days instead of three [[weeks]]",
          "Students who opened their feedback: from about 40% to over [[80|eighty]]%",
          "Lecturers checked one essay in every [[5|five]]",
          "Lecturer's grade replaced the AI grade in about [[12|twelve]]% of cases",
          "Slightly higher AI scores: students from [[international]] schools",
          "Next week: a reflection on the purpose of [[feedback]]",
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
    part1: [
      "Do you use any apps or websites to help you study?",
      "Which subject did you find hardest at school, and why?",
      "Do you prefer studying on your own or with other people?",
      "How has technology changed the way you learn compared with five years ago?",
    ],
    card: {
      cue: "Describe a piece of technology that helped you learn something.",
      points: ["what it was", "what you used it to learn", "how you used it"],
      explain: "and explain whether you think you would have learnt it as well without it.",
    },
    notes: [
      "flashcard app, Japanese elective at uni",
      "notebook method: exhausting, not effective",
      "hard words come back next day; known words after weeks",
      "15 min on the bus; about 800 words in a term",
      "without it: probably given up; but people taught me to speak",
    ],
    model: {
      band: "around Band 8",
      text:
        "I'd like to talk about a fairly simple piece of technology, a flashcard app, which helped me get through the vocabulary side of a Japanese course I took at university a couple of years ago.\n\nI'd chosen Japanese as an elective, mainly out of curiosity, and I completely underestimated how much memorising it involved. In the first month, I was trying to learn new words by writing them out again and again in a notebook, which was exhausting and, frankly, not very effective. A classmate suggested this app, so I gave it a go.\n\nThe way it works is actually quite clever. You see a word, try to recall the meaning, and then tell the app how easy it was. Words you find hard come back the next day, while words you know well only reappear after a few weeks. So rather than revising everything all the time, you're always working on the things you're about to forget. I used it on the bus every morning, maybe fifteen minutes a day, and within a term I'd built up a vocabulary of around eight hundred words.\n\nAs for whether I'd have learnt as well without it, honestly, I doubt it. Had I stuck with the notebook, I think I'd have given up by the second month. That said, the app only helped with one part of the language. It couldn't teach me how to actually hold a conversation, and for that, nothing really replaced my teacher and those slightly embarrassing practice sessions with classmates. So I'd say it was a brilliant tool for memorising, but it was the people who taught me to use what I'd memorised.",
    },
    part3: [
      "In what ways might artificial intelligence change the role of teachers in the future?",
      "Some people say that if information is always available online, there is no need to memorise anything. What is your view?",
      "Who should be responsible when an AI system gives students wrong or unfair information: the company, the school or the student?",
    ],
    phrases: [
      "It depends to a large extent on …",
      "On a broader level, …",
      "Were that to happen, …",
      "Had I …, I think I'd have …",
      "That said, …",
      "The real question is not whether …, but …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (bar chart)",
        task: 1,
        prompt:
          "The bar chart shows the percentage of students in three age groups at a language centre in Hà Nội who used AI tools for four study purposes in 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Students using AI tools for each purpose, by age group, 2025 (%, practice data)",
          head: ["Purpose", "Aged 13–15", "Aged 16–18", "Aged 19–25"],
          rows: [
            ["Checking grammar", "42", "58", "71"],
            ["Generating ideas for writing", "18", "35", "52"],
            ["Practising speaking", "25", "22", "30"],
            ["Translating texts", "55", "48", "33"],
          ],
        },
        target: "170–200 words (the test asks for at least 150)",
        plan: [
          { role: "Intro", idea: "Paraphrase the chart", develop: ["shows the percentage → compares the proportion of students … who used AI tools for …"] },
          { role: "Overview", idea: "Two contrasting patterns + one stable use", develop: ["grammar and ideas rise with age", "translation highest among the youngest", "speaking fairly uncommon at every age"] },
          { role: "Body 1", idea: "Uses that rise with age", develop: ["grammar 42 → 58 → 71 (top for the two older groups)", "ideas 18 → 52 (almost tripled)"] },
          { role: "Body 2", idea: "Uses that fall or stay stable", develop: ["translation 55 → 48 → 33 (top for 13–15)", "speaking 22–30%"] },
        ],
        model:
          "The bar chart compares the proportion of students in three age groups at a Hà Nội language centre who used AI tools for four different study purposes in 2025.\n\nOverall, older students were considerably more likely to use AI for checking grammar and generating ideas, whereas translation was most popular among the youngest group. Speaking practice was relatively uncommon at every age.\n\nChecking grammar showed the clearest upward trend, rising from 42% of students aged 13–15 to 58% of those aged 16–18 and 71% of those aged 19–25, which made it the most common use in the two older groups. A similar pattern can be seen for generating ideas for writing, which almost tripled from 18% among the youngest learners to 52% among the oldest.\n\nBy contrast, the use of AI for translating texts declined with age. More than half of the 13–15 group (55%) used it for this purpose, the highest figure for that age group, but the proportion fell to 48% and then to just 33% among students aged 19–25. Speaking practice remained fairly stable, ranging only between 22% and 30%.",
        trap: "Do not describe age groups as if they were years: the figures did not \"rise over time\". Write \"rose with age\" or \"was higher among older students\". Every percentage you mention must match the table exactly.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (advantages and disadvantages)",
        task: 2,
        prompt:
          "Many schools now use artificial intelligence programs to mark students' homework and give them feedback. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "270–320 words (the test asks for at least 250)",
        plan: [
          { role: "Introduction", idea: "Paraphrase; clear answer with a condition", develop: ["advantages outweigh, provided AI supports teachers rather than replaces them"] },
          { role: "Body 1", idea: "Advantages", develop: ["speed: feedback while the task is fresh", "teachers freed for discussion and for noticing struggling students"] },
          { role: "Body 2", idea: "Disadvantages", develop: ["rewards surface features, not argument", "hidden bias against different writing"] },
          { role: "Body 3", idea: "Weigh them", develop: ["risks manageable: practice tasks only, teachers check a sample"] },
          { role: "Conclusion", idea: "Restate the judgement", develop: ["a tool, not a substitute"] },
        ],
        model:
          "A growing number of schools now rely on artificial intelligence to mark homework and provide feedback. Although this development raises genuine concerns about the quality and fairness of assessment, I believe its advantages outweigh its drawbacks, provided that the technology is used to support teachers rather than replace them.\n\nThe most obvious benefit is speed. Traditionally, students might wait a week or more for marked homework, by which time they have often forgotten the reasoning behind their answers. An AI system can return detailed comments within minutes, while the task is still fresh, which makes it far more likely that students will read the feedback and act on it. Equally importantly, freeing teachers from hours of routine marking gives them more time for the work that only a human can do: leading discussions, explaining difficult concepts face to face and noticing students who are struggling.\n\nThere are, however, real risks. AI programs tend to reward features that are easy to measure, such as sentence length or the use of linking words, rather than the quality of an argument or the originality of an idea. Were students to write mainly for the machine, they might learn to produce work that appears sophisticated but says very little. There is also a danger of hidden bias, since a system trained on a narrow range of texts may unfairly penalise students whose writing differs from that norm.\n\nNevertheless, these problems seem manageable rather than fatal. Should schools limit AI marking to practice tasks and ensure that teachers check a proportion of the results, most of the risks would be greatly reduced, while the benefits of rapid feedback would remain.\n\nIn conclusion, AI marking is no substitute for a teacher's judgement, but as a tool for routine practice it offers clear advantages that, on balance, outweigh its disadvantages.",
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
      "Had I stuck with the notebook, I think I'd have given up by the second month.",
      "Nevertheless, these problems seem manageable rather than fatal.",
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
    "Câu điều kiện đảo ngữ (Should you…, Had I known…, Were it not for…) làm bài viết trang trọng hơn, nhưng đừng lạm dụng: một bài Task 2 chỉ cần một hoặc hai câu như vậy là đủ. Khi luyện Speaking Part 3, hãy ghi âm câu trả lời, rồi nghe lại và đánh dấu chỗ ngắt nghỉ (/). Người Việt hay nói liền một mạch hoặc ngắt giữa \"the\" và danh từ; hãy ngắt sau mỗi cụm ý, không ngắt giữa cụm.",
};
