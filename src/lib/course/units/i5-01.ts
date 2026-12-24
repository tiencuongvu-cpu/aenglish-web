/** Academic IELTS Band 5–7, Unit 1, "How IELTS works". Original material. The language centre, its study, its people and all data are invented. */
import type { CourseUnit } from "../types";

export const I5_01: CourseUnit = {
  level: "I5",
  no: 1,
  code: "I5-01",
  title: "How IELTS works",
  theme: "Education and learning",
  topic: "education",
  ielts: "Reading TFNG · Listening Part 1 · Task 2 opinion · Speaking Part 1",
  goals: [
    "explain how the four Academic papers work and what the band descriptors measure",
    "answer True / False / Not Given questions by matching meaning, not single words",
    "use the present simple for facts and the present perfect for change and experience",
    "complete a Listening Part 1 form and catch the corrections that speakers make",
    "put the stress in the right place in long academic words",
    "give Part 1 answers with a reason and an example, and write a Task 2 opinion essay and a Task 1 table report",
  ],

  warmup: {
    intro: "Work in pairs. Talk about the test you are preparing for, then tell the class one thing your partner said.",
    questions: [
      "What band score do you need, and what do you need it for?",
      "Which of the four papers worries you most? Why?",
      "How do you usually prepare for an important exam: alone, with friends or with a teacher?",
    ],
  },

  reading: {
    title: "Inside the band score",
    lead: "Every year, thousands of students in Vietnam sit the Academic IELTS test. What does each paper really measure, and why do some candidates improve faster than others?",
    paras: [
      "For many young people in Hà Nội, a band score has become a kind of passport. Universities abroad use it to decide who can join a degree course, and a growing number of employers at home now ask for it too. Yet a surprising number of candidates sit the test without a clear idea of how it works. They know the score they need, but they have never looked closely at what the examiners are actually measuring. This is a pity, because the test is far more predictable than its reputation suggests.",
      "The Academic test has four papers, and every candidate takes all four. Listening lasts about thirty minutes and has four parts, which move from an everyday conversation to a university lecture. Reading lasts sixty minutes and contains three long passages taken from books, journals and magazines. Writing, which also lasts sixty minutes, has two tasks: a report on visual information such as a graph or a table, and an essay in response to an opinion or a problem. Speaking is a face-to-face interview with an examiner and takes between eleven and fourteen minutes. Each paper receives a band from 0 to 9, and the overall score is the average of the four, rounded to the nearest half band.",
      "Listening and Reading are marked by counting correct answers, so the key skill there is accuracy under time pressure. Writing and Speaking work differently. Examiners use public band descriptors, which describe performance at each level under four headings. In Writing, these are how well the task is answered, how clearly the ideas are organised, the range and accuracy of vocabulary, and the range and accuracy of grammar. In Speaking, the four headings are fluency, vocabulary, grammar and pronunciation. The descriptors are available to anyone, yet in a survey by one Hà Nội language centre, only one student in five had ever read them.",
      "That centre, which has prepared students for the test since 2015, has tracked the progress of more than 600 learners over the past four years. Its findings are simple but striking. Students who studied the descriptors and checked their own essays against them improved their Writing score by an average of 1.0 band in six months. Those who simply wrote more practice essays, without any feedback, improved by only 0.5. \"Many students believe that writing a hundred essays will guarantee a higher score,\" says Ms Nguyễn Thu Hà, who leads the centre's research. \"In fact, ten essays with careful feedback are usually worth more.\"",
      "The study has also changed the way the centre teaches Reading. In the past, teachers encouraged students to search the passage for the exact words in each question. However, the test seldom repeats the same words; instead, it tends to paraphrase them. This matters most in True, False, Not Given questions, which confuse more candidates than any other type. A statement is false only when the passage says the opposite. When the passage simply says nothing about it, the answer is Not Given, even if the statement seems likely to be true in real life. The centre now asks students to underline the words in the passage that prove each answer, and accuracy on this question type has risen from 58% to 71%.",
      "Speaking is another area where small changes make a big difference. Part 1 consists of short questions about familiar topics such as home, work, studies and hobbies. Many candidates answer in a single sentence, which gives the examiner very little to assess. The centre's teachers have found that a simple pattern helps: answer the question, give a reason, and add an example or a small detail. An answer of two or three sentences sounds natural and shows a wider range of language without turning into a speech.",
      "None of this means that there is a shortcut to Band 7. The students who made the most progress in the study were not the ones who learned tricks, but those who worked steadily, read in English every day and used every practice test to find their weaknesses. As Ms Hà puts it, the test rewards real English. Understanding how it works simply makes sure that the English you have is counted.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. FALSE means the passage says the opposite; NOT GIVEN means the passage does not say. Do not use your own knowledge, and look for the same meaning in different words.",
        items: [
          { q: "Some employers in Vietnam now want job applicants to have a band score.", answer: "TRUE" },
          { q: "Candidates can choose to take only the papers they need.", answer: "FALSE" },
          { q: "The overall score is calculated from the results of all four papers.", answer: "TRUE" },
          { q: "The centre's study included learners from several different cities.", answer: "NOT GIVEN" },
          { q: "Students who wrote practice essays without feedback made no progress at all.", answer: "FALSE" },
          { q: "True, False, Not Given questions cause difficulty for more candidates than any other question type.", answer: "TRUE" },
          { q: "The Speaking interview is recorded.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "According to Ms Hà, what helps students most in Writing?", options: ["writing a very large number of essays", "a smaller number of essays with careful feedback", "learning model essays by heart"], answer: 1 },
          { q: "Why did the centre change the way it teaches Reading?", options: ["Students were reading the passages too slowly.", "Teachers wanted students to read in English every day.", "The questions usually express ideas in different words from the passage."], answer: 2 },
          { q: "What is the writer's main point in the last paragraph?", options: ["Knowing how the test works helps your real English to be counted.", "Learning a few tricks is the quickest way to reach Band 7.", "Practice tests are less useful than most students think."], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
        items: [
          "In the Speaking paper, each candidate has a face-to-face interview with an [[examiner]].",
          "Students who checked their essays against the descriptors improved by an average of [[1.0 band|1.0]] in six months.",
          "The centre now asks students to [[underline]] the words in the passage that prove each answer.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["predictable", "adj", "happening in the way you expect", "The weather in Hà Nội in July is fairly predictable: hot and wet."],
      ["reputation", "noun", "the opinion that people generally have about someone or something", "The school has an excellent reputation for science."],
      ["assess", "verb", "judge the level or quality of something", "Teachers assess our progress at the end of each term."],
      ["descriptor", "noun", "a short statement that describes what a level of performance looks like", "Read the descriptor for Band 7 and compare it with your own essay."],
      ["accuracy", "noun", "the quality of being correct, with no mistakes", "In the Listening paper, spelling accuracy really matters."],
      ["track", "verb", "follow and record how something develops over time", "I use a notebook to track the new words I learn each week."],
      ["striking", "adj", "very noticeable or surprising", "There is a striking difference between her first and last essays."],
      ["feedback", "noun", "comments on your work that help you to improve it", "My speaking partner gave me useful feedback on my pronunciation."],
      ["guarantee", "verb", "promise that something will certainly happen", "Hard work cannot guarantee a scholarship, but it certainly helps."],
      ["paraphrase", "verb", "express the same idea in different words", "In your introduction, paraphrase the question instead of copying it."],
      ["consist of", "phrasal verb", "be made up of particular parts", "The course consists of twelve units and three tests."],
      ["range", "noun", "a variety of different things of the same general type", "Try to use a wider range of linking words in your essays."],
      ["shortcut", "noun", "a quicker way of doing something", "There is no shortcut to learning a language well."],
      ["steadily", "adv", "gradually and regularly, without stopping", "The number of students at our centre has grown steadily since 2018."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list above. Change the form if you need to.",
        items: [
          "Don't panic about the format: the test is more [[predictable]] than most people think.",
          "My teacher gives detailed [[feedback]] on every essay I write.",
          "There is no [[shortcut]] to a high score; you have to practise regularly.",
          "The examiner will [[assess]] your pronunciation as well as your grammar.",
          "The questions often [[paraphrase]] the words in the passage, so look for the same meaning.",
          "Her English has improved [[steadily]] over the past year.",
          "This app helps you [[track]] your progress week by week.",
          "The Speaking test [[consists]] of three parts.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "The centre has a good ___ for exam preparation.", options: ["reputation", "reputable", "reputed"], answer: 0 },
          { q: "Examiners look for a wide ___ of vocabulary.", options: ["amount", "range", "number"], answer: 1 },
          { q: "___ is just as important as speed in the Reading paper.", options: ["Accurate", "Accurately", "Accuracy"], answer: 2 },
          { q: "The difference between the two groups was ___.", options: ["strike", "struck", "striking"], answer: 2 },
          { q: "Students ___ more progress when they get regular feedback.", options: ["do", "make", "have"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Present simple and present perfect for facts and change",
    notice:
      "Find these sentences in the passage. Which ones describe how the test always works? Which ones describe a change or an experience up to now? Listening lasts about thirty minutes and has four parts. / A band score has become a kind of passport. / They have never looked closely at what the examiners are actually measuring. / Accuracy on this question type has risen from 58% to 71%.",
    rules: [
      ["present simple: subject + verb (+ -s)", "Each paper receives a band from 0 to 9.", "Facts that are always true and how something works. Use it to describe the test, a process or a general truth in Task 1 and Task 2."],
      ["present simple for habits", "Many candidates answer in a single sentence.", "Things people usually or regularly do. Good for Speaking Part 1: I usually study in the evening."],
      ["present perfect: have / has + past participle", "Accuracy on this question type has risen from 58% to 71%.", "A change from the past up to now, when the result matters now. Common in Task 2 introductions: Technology has changed the way we learn."],
      ["present perfect + since / for / over the past …", "That centre has tracked the progress of more than 600 learners over the past four years.", "An action or situation that started in the past and continues now. since + a point in time, for + a length of time."],
      ["present perfect + ever / never (experience)", "They have never looked closely at what the examiners are actually measuring.", "Life experience with no time given. If you say WHEN (in March, last year), use the past simple: I took the test in March."],
    ],
    signals: {
      head: ["Tense", "Common signal words"],
      rows: [
        ["present simple", "always, usually, often, every day, generally, in general"],
        ["present perfect", "since 2015, for two years, over the past decade, recently, so far, ever, never, already, yet"],
        ["past simple (not present perfect)", "last year, in 2019, two months ago, when I was at school"],
      ],
    },
    vn: "Tiếng Việt dùng \"đã\" cho cả hai thì, nên người học hay viết \"I have taken the test last year\". Nếu có mốc thời gian đã kết thúc (last year, in March, ago) thì phải dùng quá khứ đơn: \"I took the test last year\". Còn với since hoặc for (đến bây giờ vẫn còn) thì dùng hiện tại hoàn thành: \"I have studied English since 2020\".",
    trap: [
      { wrong: "I have taken the test two months ago.", right: "I took the test two months ago.", why: "ago, last year and in March name a finished time, so use the past simple, not the present perfect." },
      { wrong: "The number of candidates have increased in recent years.", right: "The number of candidates has increased in recent years.", why: "The subject is the number (singular), not candidates, so use has." },
      { wrong: "I study English since I was ten.", right: "I have studied English since I was ten.", why: "With since or for for a situation that continues now, use the present perfect, not the present simple." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the correct form",
        instruction: "Choose the best answer.",
        items: [
          { q: "The Listening paper ___ about thirty minutes.", options: ["lasts", "has lasted", "is lasting"], answer: 0 },
          { q: "Since 2020, the number of candidates in our city ___ steadily.", options: ["rises", "has risen", "rose"], answer: 1 },
          { q: "I ___ the test for the first time in March.", options: ["have taken", "take", "took"], answer: 2 },
          { q: "___ you ever read the band descriptors?", options: ["Has", "Have", "Are"], answer: 1 },
          { q: "Each Writing script ___ by a trained examiner.", options: ["is marked", "has marked", "marks"], answer: 0 },
          { q: "My Writing score ___ by a whole band since I started getting feedback.", options: ["improves", "improved", "has improved"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Present simple, present perfect or past simple?",
        instruction: "Complete each sentence with the correct form of the verb in brackets.",
        items: [
          "Speaking [[takes]] between eleven and fourteen minutes. (take)",
          "Our centre [[has prepared]] students for the test since 2015. (prepare)",
          "Accuracy on this question type [[has risen]] from 58% to 71% this year. (rise)",
          "Most universities in Australia [[accept]] the Academic test. (accept)",
          "I [[have never studied]] abroad, but my sister has. (never / study)",
          "Last year, my cousin [[got]] 6.0 in Writing. (get)",
        ],
      },
      {
        kind: "open",
        title: "C. Correct the candidate's mistakes",
        instruction: "These sentences come from students' essays and Speaking answers. Each has one mistake with tense or verb form. Write the correct sentence.",
        items: [
          { q: "I have taken my first IELTS test two months ago.", answer: "I took my first IELTS test two months ago." },
          { q: "The number of students at my school have increased a lot.", answer: "The number of students at my school has increased a lot." },
          { q: "I learn English since I was ten years old.", answer: "I have learned (have been learning) English since I was ten years old." },
          { q: "The Academic test is consisting of four papers.", answer: "The Academic test consists of four papers." },
          { q: "My speaking has improved since I have joined this class.", answer: "My speaking has improved since I joined this class." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 1: enrolling on a course",
    context: "You will hear a young man phoning a language centre to join an IELTS preparation course. First you have some time to look at the form and the questions.",
    speakers: {
      Sarah: "female, British, friendly receptionist at a language centre",
      Lucas: "male, British accent, young professional in his twenties",
    },
    script: [
      ["Sarah", "Good afternoon, Riverside Language Centre, Sarah speaking. How can I help?"],
      ["Lucas", "Oh, hi. I'm ringing about your IELTS preparation courses. I'd like to sign up, if there are still places."],
      ["Sarah", "Of course. I'll take a few details and fill in the enrolment form for you. Could I have your name first?"],
      ["Lucas", "Sure. My first name is Lucas, that's L-U-C-A-S, and my family name is Moreno."],
      ["Sarah", "Is that M-O-R-E-N-O?"],
      ["Lucas", "Yes, that's right. Moreno."],
      ["Sarah", "Thank you. And are you a student at the moment, or are you working?"],
      ["Lucas", "I'm working. I finished university last year, and now I'm a trainee accountant at a company in Croydon."],
      ["Sarah", "And what's the best number to contact you on?"],
      ["Lucas", "My mobile, please. It's 07912 384 715."],
      ["Sarah", "Thank you. We'll text you if a class is ever cancelled, so please keep your phone on during the day."],
      ["Sarah", "Great. And why are you taking the test? Is it for university?"],
      ["Lucas", "Sort of. I'm applying for a scholarship to do a master's degree in Australia. The deadline is in May, so I haven't got much time."],
      ["Sarah", "I see. Have you taken the test before?"],
      ["Lucas", "Yes, once, in March. I got 5.5 overall."],
      ["Sarah", "And what score do you need for the scholarship?"],
      ["Lucas", "Well, it used to be 6.0, but they've changed the rules this year, so now I need 6.5 overall, with at least 6.0 in every paper."],
      ["Sarah", "OK, 6.5. And which paper was your lowest last time?"],
      ["Lucas", "Writing, definitely. I got 5.0. My Listening was actually quite good, but I ran out of time in the Writing paper."],
      ["Sarah", "That's very common, don't worry. Now, we have two kinds of course. There's a weekend course, on Saturday and Sunday mornings, and an evening course, two evenings a week."],
      ["Lucas", "The weekend one would suit me best, I think."],
      ["Sarah", "I'm afraid the weekend course has been very popular this term, and it's already full."],
      ["Lucas", "Oh, that's a pity. The evening course, then. Which evenings is it?"],
      ["Sarah", "Let me see. It's Mondays and Thursdays. Oh, sorry, I'm looking at last term's timetable. It's Tuesdays and Thursdays now, from six to eight."],
      ["Lucas", "Tuesdays and Thursdays. That's fine. When does it start?"],
      ["Sarah", "The next group starts on the 7th of January. No, sorry, that group has filled up as well. The one after that starts on the 14th of January."],
      ["Lucas", "The 14th. Perfect."],
      ["Sarah", "Before you join, you'll need to do a short placement test, so we can put you in the right group. They're on Saturday mornings, and we've got places at eight thirty or half past nine."],
      ["Lucas", "Eight thirty's a bit early for me. Could I do half past nine?"],
      ["Sarah", "Of course. Half past nine this Saturday, then. And please bring your passport with you. We need to check your identity before the test."],
      ["Lucas", "My passport? Not my ID card?"],
      ["Sarah", "No, we need the same document you'll use on the test day, so it has to be your passport."],
      ["Lucas", "OK, no problem."],
      ["Sarah", "Now, the course fee includes the course book and four full practice tests, which you take in the centre under exam conditions."],
      ["Lucas", "That's good. Can I pay in two parts? I'd rather not pay it all at once."],
      ["Sarah", "Yes, plenty of students do that. You pay half before the course starts and the other half in the sixth week. You can pay at reception or by bank transfer."],
      ["Sarah", "And one last question for our records. How did you hear about us?"],
      ["Lucas", "Well, I've seen your adverts on social media, but actually it was my cousin who told me about you first. She studied here two years ago and got a 7."],
      ["Sarah", "Oh, that's lovely to hear. Right, Lucas, that's everything. You'll get an email with all the details later today."],
      ["Lucas", "Great. Thanks very much for your help."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 1: Form completion",
        instruction:
          "Complete the form. Write ONE WORD AND/OR A NUMBER for each answer. Before you listen, read the form and predict the kind of answer (a name, a job, a number, a date). Be ready for corrections: speakers often change an answer.",
        items: [
          "Name: Lucas [[Moreno]]",
          "Occupation: trainee [[accountant]]",
          "Reason for taking the test: applying for a [[scholarship]]",
          "Score needed: [[6.5]] overall, at least 6.0 in every paper",
          "Course: evening, because the weekend course is [[full]]",
          "Classes: Tuesdays and [[Thursdays|Thursday]], 6 to 8 pm",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 1: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "When does Lucas's course start?", options: ["7th January", "14th January", "21st January"], answer: 1 },
          { q: "When will Lucas take the placement test?", options: ["Saturday at 8.30 am", "Sunday at 9.30 am", "Saturday at 9.30 am"], answer: 2 },
          { q: "What must Lucas bring to the placement test?", options: ["his ID card", "his passport", "a photo"], answer: 1 },
          { q: "Who first told Lucas about the centre?", options: ["his cousin", "a colleague at work", "an advert on social media"], answer: 0 },
        ],
      },
    ],
    pause: 24,
  },

  pron: {
    title: "Word stress in academic words",
    explain: [
      "Long academic words have one main stress. Many endings tell you where it goes: the stress falls on the syllable just before -ic, -ical, -tion, -sion, -ity and -ian: aCADemic, PRACtical, preparAtion, uniVERsity, liBRARian.",
      "With -ogy, -graphy and -ometry, the stress falls on the third syllable from the end: techNOLogy, geOGraphy, phoTOGraphy.",
      "In word families the stress can move: PHOtograph, phoTOGraphy, photoGRAPHic. Wrong stress can make a word hard to recognise even when every sound is correct, and this lowers your Pronunciation score.",
    ],
    drill: [
      "aCADemic · ecoNOMic · scienTIFic",
      "preparAtion · examiNAtion · presenTAtion",
      "uniVERsity · aBILity · opporTUnity",
      "techNOLogy · geOGraphy · psyCHOLogy",
      "PHOtograph · phoTOGraphy · photoGRAPHic",
      "I'm preparing for the aCADemic examiNAtion.",
      "My uniVERsity has a good repuTAtion for techNOLogy.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the main stress?",
        instruction: "Say each word aloud. Choose the version with the stress in the right place.",
        items: [
          { q: "vocabulary", options: ["VO-ca-bu-la-ry", "vo-CA-bu-la-ry", "vo-ca-BU-la-ry"], answer: 1 },
          { q: "education", options: ["ed-u-CA-tion", "ED-u-ca-tion", "e-DU-ca-tion"], answer: 0 },
          { q: "analysis", options: ["a-na-LY-sis", "AN-a-ly-sis", "a-NAL-y-sis"], answer: 2 },
          { q: "biology", options: ["bi-OL-o-gy", "BI-o-lo-gy", "bi-o-LO-gy"], answer: 0 },
          { q: "economic", options: ["e-CON-o-mic", "ec-o-NOM-ic", "EC-o-no-mic"], answer: 1 },
          { q: "accuracy", options: ["ac-CU-ra-cy", "AC-cu-ra-cy", "ac-cu-RA-cy"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Do you work, or are you a student?",
      "What subject are you studying, and why did you choose it?",
      "Do you prefer to study alone or with other people? Why?",
      "Is there anything new you would like to learn in the future?",
    ],
    card: {
      cue: "Describe a subject you enjoyed studying at school.",
      points: ["what the subject was", "who taught it", "what you did in the lessons"],
      explain:
        "and explain why you enjoyed it. In your minute, write one or two key words for each point, not full sentences, and choose one real story you can tell. In Part 1, use the same idea on a small scale: answer, give a reason, add an example.",
    },
    notes: [
      "geography, secondary school, Hải Phòng",
      "expected: memorising rivers and capitals",
      "Mr Tuấn: old maps, photos, rainfall data",
      "flooding project: walk, photos, presentation",
      "practical + discussions → urban planning abroad",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'd like to talk about geography, which was my favourite subject at secondary school in Hải Phòng. To be honest, before I started, I thought geography was just about memorising the names of rivers and capital cities, so I didn't expect to like it very much.\n\nThat changed because of our teacher, Mr Tuấn. He was one of those teachers who make you feel that everything is connected. Instead of just reading from the textbook, he brought in old maps, newspaper photos and even data about rainfall in our city, and he asked us to explain what we could see. I remember one project where we studied why some streets near our school flooded every rainy season. We walked around the area, took photos and then presented our ideas to the class. It was the first time I felt like a real researcher.\n\nI think I enjoyed it so much for two reasons. First, it was practical. I could see geography in my everyday life, in the weather, in the traffic and in the way the city has grown. Second, Mr Tuấn always asked for our opinions, so the lessons felt more like discussions than lectures.\n\nActually, it has influenced my plans quite a lot. I've become really interested in urban planning, and that's one of the reasons I'm preparing for IELTS now, because I'd like to study it at a university abroad. So I'd say geography is the subject that has shaped my future the most.",
    },
    part3: [
      "Do you think exams are the best way to test what students know?",
      "How has the way people learn changed in recent years?",
      "What makes a good teacher, in your opinion?",
      "Is it better to learn a language with a teacher or online? Why?",
    ],
    phrases: [
      "To be honest, …",
      "Mainly because …",
      "For example, …",
      "I'd like to talk about …, which was …",
      "I remember one … where we …",
      "It was the first time I felt …",
      "I think I enjoyed it so much for two reasons.",
      "It has influenced my plans quite a lot.",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Opinion",
        task: 2,
        prompt:
          "Some people believe that written examinations are the best way to measure what students have learned. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–290 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the question and give a clear position", develop: ["exams = main way of judging progress", "position: largely disagree, because exams show only part of what students can do"] },
          { role: "Body 1", idea: "Concession: what exams do well", develop: ["fair: same questions, same conditions", "efficient for large systems such as university entrance"] },
          { role: "Body 2", idea: "Main reason: what exams cannot show", develop: ["one day, under pressure: illness, nerves", "teamwork, research, presenting cannot be tested on paper"] },
          { role: "Body 3 + conclusion", idea: "A better approach", develop: ["combine exams with projects and coursework", "example: marks for a group presentation", "restate the position"] },
        ],
        model:
          "In many countries, written examinations have long been the main way of judging students' progress. Some people believe that they are the best way to measure what students have learned. While I accept that exams have certain advantages, I largely disagree with this view, because they show only part of what a student can do.\n\nIt is true that examinations are fair and efficient in some respects. Every candidate answers the same questions under the same conditions, so the results can be compared easily, and it is difficult to cheat when an exam is properly supervised. For large systems such as national university entrance, this kind of standard measure is probably necessary.\n\nHowever, a timed exam mainly tests what a student can remember and how well they perform under pressure on one particular day. A student who is ill or extremely nervous may receive a low score even though they have studied hard for months. Moreover, many important skills, such as working in a team, carrying out research or presenting ideas to an audience, cannot be measured in a two-hour written paper.\n\nFor these reasons, I believe that exams should be combined with other forms of assessment. Projects, presentations and coursework allow teachers to see how students apply their knowledge over a longer period. At my school, for example, our English teacher gave marks for a group presentation as well as for the final test, and several classmates who had always struggled in exams achieved their best results.\n\nIn conclusion, although examinations have a role to play, they are not the best way to measure learning on their own. A mixture of exams and continuous assessment gives a far more accurate picture of what students know and can do.",
        trap: "To what extent do you agree? needs a clear position in the introduction, the same position in every body paragraph and again in the conclusion. Many Band 5–6 essays describe both sides and never say what the writer thinks; at Band 7, the examiner must never have to guess your opinion.",
      },
      {
        label: "Writing Task 1 · Table",
        task: 1,
        prompt:
          "The table below shows the average number of hours per week that students at a language centre in Hà Nội spent practising each of the four IELTS skills in 2020 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Average weekly practice time per skill (hours)",
          head: ["Skill", "2020", "2025"],
          rows: [
            ["Listening", "3.5", "3.0"],
            ["Reading", "4.0", "3.5"],
            ["Writing", "2.0", "4.5"],
            ["Speaking", "1.5", "3.0"],
            ["Total", "11.0", "14.0"],
          ],
        },
        target: "170–190 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; more time overall, Writing and Speaking up sharply, receptive skills slightly down", develop: ["shows → how many hours per week", "no figures in the overview"] },
          { role: "Body 1", idea: "2020 and the two skills that fell", develop: ["Reading 4.0 highest, Listening 3.5", "both down by half an hour"] },
          { role: "Body 2", idea: "The biggest changes and the total", develop: ["Writing 2.0 → 4.5, now the highest", "Speaking 1.5 → 3.0", "total 11.0 → 14.0"] },
        ],
        model:
          "The table shows how many hours per week, on average, students at a language centre in Hà Nội spent practising each of the four IELTS skills in 2020 and 2025.\n\nOverall, students spent more time studying in 2025 than in 2020, and the balance between the skills changed considerably. While Listening and Reading received slightly less attention, the time given to Writing and Speaking rose sharply.\n\nIn 2020, Reading was the skill that students practised most, at 4.0 hours a week, followed by Listening at 3.5 hours. Writing and Speaking received much less time, at only 2.0 and 1.5 hours respectively. By 2025, both Reading and Listening had fallen by half an hour, to 3.5 and 3.0 hours.\n\nThe most striking change was in Writing, which more than doubled from 2.0 to 4.5 hours and became the most practised skill. Time spent on Speaking also doubled, from 1.5 to 3.0 hours, so that it was equal to Listening. As a result, the total weekly study time increased from 11.0 hours to 14.0 hours.",
      },
    ],
  },

  study: {
    grammar: [
      ["present simple for how the test works", "Each paper receives a band from 0 to 9", "facts that are always true"],
      ["present perfect for a change up to now", "For many young people in Hà Nội, a band score has become a kind of passport.", "the change happened before now and matters now"],
      ["present perfect + since / over the past", "That centre, which has prepared students for the test since 2015, has tracked the progress of more than 600 learners over the past four years.", "a situation that started in the past and continues"],
      ["present perfect + never (experience)", "they have never looked closely at what the examiners are actually measuring", "experience with no time given"],
    ],
    vocab: [
      ["predictable", "happening in the way you expect"],
      ["reputation", "what people generally think about something"],
      ["assess", "judge the level or quality of something"],
      ["feedback", "comments that help you improve"],
      ["paraphrase", "say the same idea in different words"],
      ["shortcut", "a quicker way of doing something"],
      ["steadily", "gradually and regularly"],
    ],
    phrases: [
      "sit the test",
      "rounded to the nearest half band",
      "accuracy under time pressure",
      "track the progress of",
      "careful feedback",
      "make a big difference",
      "a wider range of language",
      "under pressure on one particular day",
    ],
    sentences: [
      "A statement is false only when the passage says the opposite.",
      "Understanding how it works simply makes sure that the English you have is counted.",
      "A mixture of exams and continuous assessment gives a far more accurate picture of what students know and can do.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "The Reading paper [[lasts]] sixty minutes.",
        "Since 2015, the centre [[has prepared]] hundreds of students for the test.",
        "I [[took]] the test for the first time last March.",
        "[[Have]] you ever read the band descriptors?",
        "Ten essays with careful [[feedback]] are worth more than a hundred without it.",
        "The questions usually [[paraphrase]] the words in the passage.",
        "There is no [[shortcut]] to Band 7.",
        "The Speaking test [[consists]] of three parts.",
        "Examiners [[assess]] your range and accuracy of grammar.",
      ],
    },
  ],

  vnTip:
    "Với câu True / False / Not Given, đừng chỉ tìm từ giống câu hỏi. Hãy gạch chân câu trong bài có cùng ý. Nếu bài nói điều ngược lại thì là FALSE; nếu bài không nhắc đến thì là NOT GIVEN, kể cả khi ngoài đời điều đó có vẻ đúng. Ở Speaking Part 1, đừng trả lời một câu rồi dừng: trả lời, nêu lý do, thêm một ví dụ.",
};
