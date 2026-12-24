/** Academic IELTS Band 7–8, Unit 8, "What schools are for". Original material. The essay, the programmes, the study, the people and all data are invented (practice data). */
import type { CourseUnit } from "../types";

export const I7_08: CourseUnit = {
  level: "I7",
  no: 8,
  code: "I7-08",
  title: "What schools are for",
  theme: "Education policy",
  topic: "education",
  ielts: "Reading argument (Passage 3) · Listening Part 4 · Task 2 advantages outweigh · Speaking Part 3",
  goals: [
    "follow the line of argument in a Passage 3 text and separate the writer's claims from the views the writer rejects",
    "answer Yes / No / Not Given, multiple-choice and sentence-ending questions on a writer's argument",
    "use linking adverbials precisely and punctuate them correctly (no comma splices)",
    "complete notes on a Part 4 lecture about assessment, catching corrections and contrasts",
    "pause naturally at linkers so long Part 3 answers are easy to follow",
    "write a Task 2 'do the advantages outweigh' essay with a clear judgement, and a Task 1 line graph report",
  ],

  warmup: {
    intro: "Work in small groups. Discuss the questions, then agree on one answer to share with the class.",
    questions: [
      "Think of three things you learned at school that you still use. Were they in the timetable?",
      "If you could add one subject to Vietnamese secondary schools and remove one, what would they be?",
      "Is the main job of a school to prepare students for exams, for work or for life?",
    ],
  },

  reading: {
    title: "The overloaded school",
    lead: "Every new social problem seems to arrive at the school gate with a request for a new subject. The writer argues that schools cannot be everything, and asks what they are really for.",
    paras: [
      "Whenever a society discovers a new problem, it seems to look first to its schools. If young people are thought to eat badly, nutrition is added to the curriculum; if they are said to be careless with money, financial education follows; if they spend too long on their phones, a unit on digital wellbeing appears. Each addition is reasonable on its own. Taken together, however, they have produced what one head teacher I spoke to called 'a curriculum designed by committee, in which everything is important and nothing has time'. The question this raises is not whether these topics matter, but whether schools are the right place, or the only place, to teach them.",
      "Broadly speaking, schools have been expected to serve three purposes at once. The first is academic: passing on the knowledge and skills, from literacy and numeracy to history and science, that a society regards as essential. The second is economic: preparing young people for work, and increasingly for jobs that do not yet exist. The third is civic and personal: helping children to become responsible citizens and, in a broader sense, rounded human beings. These aims are not necessarily in conflict. Nevertheless, they compete for the same limited resource, namely time, and when one is emphasised, the others tend to suffer.",
      "In practice, it is assessment, rather than any statement of purpose, that decides which aim wins. What is tested is taught, and what is taught intensively is usually what can be measured cheaply and reliably. As a result, the academic aim tends to dominate, and within it the parts most easily turned into marks: the recall of facts and the application of standard methods. Skills that are harder to assess, such as working in a team, sustaining an argument or judging the reliability of a source, receive warm praise in policy documents and comparatively little attention in classrooms. This is not because teachers undervalue them; it is because no one is held accountable for them.",
      "It has become fashionable to conclude from this that knowledge should give way to so-called twenty-first-century skills, such as creativity and critical thinking. I think this is a mistake, or at least a misunderstanding. Critical thinking is not a general ability that can be trained in isolation, like a muscle; it depends heavily on what one already knows. A student cannot evaluate a claim about climate, history or nutrition without some knowledge of the field it comes from. Schools that cut back on content in order to make room for skills therefore risk producing students who have learned the vocabulary of critical thinking but have nothing to think critically about.",
      "The better response, in my view, is not to choose between knowledge and skills but to change how both are assessed. Several education systems have experimented with this. In one programme in northern Portugal, secondary schools replaced part of the final geography examination with a project in which students investigated a local issue, such as flooding or waste collection, and presented their findings to members of the community. Teachers reported that the project demanded more knowledge, not less, because students had to defend their conclusions in front of people who would challenge them. The scheme was not without its problems: marking was time-consuming, and some parents worried that it was less fair than a written paper. Even so, most of the teachers involved wanted to continue.",
      "A second change concerns the narrowness of what counts as success. In most countries, the route through upper secondary school to university remains the only one that carries real prestige, even though many students would be better served by high-quality vocational education. Where vocational routes are well funded and lead to recognised qualifications, as they do in a number of European countries, they attract able students rather than being seen as a last resort. Where they are underfunded, by contrast, they confirm the very prejudice that makes families avoid them in the first place. Parents, understandably, are reluctant to send their children down a path that employers and universities treat as second best.",
      "None of this means that schools can or should absorb every responsibility that society hands them. Some of the topics added to the curriculum in recent years, from road safety to healthy eating, are learned far more effectively at home or in the community than in a forty-five-minute lesson. A single lesson on healthy eating, for instance, can hardly compete with what children see on their plates every evening. Asking schools to solve problems that originate elsewhere is not only unfair on teachers; it also allows the rest of society to avoid its own share of the work.",
      "What, then, are schools for? My answer is a modest one. Schools exist above all to give every child access to knowledge that they are unlikely to acquire anywhere else, and to teach them to use it: to question it, apply it and communicate it. If they do that well, many of the other aims will follow. If they try to do everything, they are likely to do very little of it thoroughly.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: Yes / No / Not Given",
        instruction:
          "Do the following statements agree with the claims of the writer? Write YES, NO or NOT GIVEN. In a Passage 3 argument, the writer often reports a view in order to reject it (It has become fashionable to …; I think this is a mistake). Decide what the WRITER believes before you answer.",
        items: [
          { q: "Each new topic added to the curriculum is unjustified when considered separately.", answer: "NO" },
          { q: "Teachers generally regard skills such as teamwork as unimportant.", answer: "NO" },
          { q: "Critical thinking cannot be developed effectively without subject knowledge.", answer: "YES" },
          { q: "Project-based assessment will eventually replace written examinations in most countries.", answer: "NOT GIVEN" },
          { q: "Schools are sometimes expected to deal with problems that begin outside them.", answer: "YES" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. For questions about the writer's purpose (Why does the writer mention …?), ask what the example PROVES in the argument, not what it describes.",
        items: [
          { q: "What point does the writer make in paragraph C?", options: ["Teachers resist new forms of assessment.", "What is examined determines what receives attention in class.", "Policy documents ignore skills such as teamwork."], answer: 1 },
          { q: "Why does the writer mention the geography project in paragraph E?", options: ["to show that assessment can change without reducing the importance of knowledge", "to prove that project marking is fairer than written examinations", "to argue that geography should be taught through local issues"], answer: 0 },
          { q: "According to the writer, vocational routes", options: ["are always less respected than the route to university.", "should replace upper secondary school for many students.", "attract strong students when they are properly funded."], answer: 2 },
          { q: "Which statement best summarises the writer's overall argument?", options: ["Schools should focus mainly on preparing students for employment.", "Schools should do fewer things, centred on knowledge and how to use it.", "Schools should replace subject knowledge with twenty-first-century skills."], answer: 1 },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Matching sentence endings",
        instruction: "Complete each sentence with the correct ending, A–F. There are more endings than sentences. Every ending is grammatical, so match the meaning, not the form.",
        items: [
          { q: "The curriculum described by the head teacher", options: ["reinforce negative attitudes towards them.", "contains too much for the time available.", "have replaced written examinations.", "are praised more than they are taught.", "doubted that the new assessment was as fair as an exam.", "are learned mainly at school."], answer: 1 },
          { q: "Skills that are difficult to assess", options: ["reinforce negative attitudes towards them.", "contains too much for the time available.", "have replaced written examinations.", "are praised more than they are taught.", "doubted that the new assessment was as fair as an exam.", "are learned mainly at school."], answer: 3 },
          { q: "Some parents in the geography programme", options: ["reinforce negative attitudes towards them.", "contains too much for the time available.", "have replaced written examinations.", "are praised more than they are taught.", "doubted that the new assessment was as fair as an exam.", "are learned mainly at school."], answer: 4 },
          { q: "Underfunded vocational routes", options: ["reinforce negative attitudes towards them.", "contains too much for the time available.", "have replaced written examinations.", "are praised more than they are taught.", "doubted that the new assessment was as fair as an exam.", "are learned mainly at school."], answer: 0 },
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["curriculum", "noun", "all the subjects and topics that are taught in a school or on a course", "The new curriculum gives more time to science and less to memorising dates."],
      ["numeracy", "noun", "the ability to understand and work with numbers", "Good numeracy is essential for reading a Task 1 chart quickly."],
      ["rounded", "adj", "having a good balance of knowledge, skills and qualities (also well-rounded)", "The school aims to produce rounded students, not just good test-takers."],
      ["intensively", "adv", "with a lot of effort and attention in a short time", "We studied intensively for six weeks before the exam."],
      ["recall", "noun / verb", "the act of remembering information; remember", "The test was mostly about the recall of dates and names."],
      ["sustain", "verb", "keep something going over a period of time", "It is hard to sustain an argument for 300 words without repeating yourself."],
      ["accountable", "adj", "responsible for something and expected to explain your results", "Head teachers are held accountable for their schools' exam results."],
      ["in isolation", "phrase", "separately, without connection to other things", "Grammar is easier to remember in context than in isolation."],
      ["cut back on", "phrasal verb", "reduce the amount of something", "The school had to cut back on music lessons to save money."],
      ["prestige", "noun", "respect and admiration that something receives", "Medicine still carries great prestige among Vietnamese parents."],
      ["vocational", "adj", "connected with skills needed for a particular job", "She took a vocational course in hotel management."],
      ["last resort", "noun", "something you do only when every other option has failed", "Repeating a year should be a last resort, not the first solution."],
      ["originate", "verb", "begin or come from a particular place or situation", "Many problems in class originate outside the school."],
      ["formative assessment", "noun", "checking learning during a course in order to guide the next steps", "Short weekly quizzes are a form of formative assessment."],
      ["attainment", "noun", "the level that someone has achieved, especially in education", "The report compares attainment in maths across the province."],
      ["rote learning", "noun", "learning by repeating something until you remember it, often without understanding", "Rote learning may help you pass a test, but you soon forget."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Every new topic makes the [[curriculum]] more crowded.",
          "Skills that cannot be tested are rarely taught, because no one is held [[accountable]] for them.",
          "Critical thinking cannot be trained [[in isolation]]; it needs knowledge.",
          "Some schools [[cut back on]] content to make room for skills.",
          "In many families, vocational courses are seen as a [[last resort]].",
          "The university route still carries far more [[prestige]].",
          "Repeating facts until you remember them is called [[rote learning]].",
          "The test measured [[attainment]] at the end of the year.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the correct word to complete each sentence.",
        items: [
          { q: "A good essay must ___ an argument from start to finish.", options: ["sustain", "maintain on", "hold up"], answer: 0 },
          { q: "Literacy and ___ are the foundation of every other subject.", options: ["numeric", "numeracy", "numerous"], answer: 1 },
          { q: "Many of these problems ___ at home, not at school.", options: ["originate", "original", "origin"], answer: 0 },
          { q: "Schools aim to produce well-___ young people.", options: ["round", "rounding", "rounded"], answer: 2 },
          { q: "What is taught ___ is usually what is easiest to measure.", options: ["intensive", "intensively", "intensity"], answer: 1 },
        ],
      },
    ],
  },

  grammar: {
    title: "Linking adverbials and their punctuation",
    notice:
      "Find these linkers in the passage. Where are they in the sentence, and what punctuation comes before and after them? Taken together, however, they have produced … / Nevertheless, they compete for the same limited resource, namely time … / As a result, the academic aim tends to dominate … / Where they are underfunded, by contrast, they confirm …",
    rules: [
      ["Adverbial at the start of a sentence + comma", "As a result, the academic aim tends to dominate", "However, / Nevertheless, / As a result, / In contrast, start a NEW sentence and refer back to the previous one. Put a comma after them."],
      ["Adverbial in the middle, between commas", "Taken together, however, they have produced", "Very common in academic writing: it lets the topic come first. Say it with a pause before and after."],
      ["Clause; adverbial, clause", "These risks are real; however, they can largely be managed", "To keep two clauses in one sentence, use a semicolon before however / therefore / nevertheless. A comma alone there is a comma splice."],
      ["Conjunction vs adverbial", "These aims are not necessarily in conflict. Nevertheless, they compete for the same limited resource", "although, whereas, while JOIN two clauses; however, nevertheless, therefore CANNOT. Never use although and but together."],
      ["Clarifying: namely, in other words, that is", "they compete for the same limited resource, namely time", "Introduce a more exact version of what you have just said. Precise linkers, not more linkers, raise Coherence and Cohesion."],
    ],
    signals: {
      head: ["Meaning", "Adverbials (new sentence or after a semicolon)", "Conjunctions (inside one sentence)"],
      rows: [
        ["contrast", "However, Nevertheless, By contrast, On the other hand", "although, whereas, while, but"],
        ["result", "As a result, Therefore, Consequently", "so, so that"],
        ["addition", "Moreover, In addition, Furthermore", "and, as well as"],
        ["clarifying", "In other words, That is, namely", "which means that"],
      ],
    },
    trap: [
      { wrong: "Exams are cheap to run, however they test only memory.", right: "Exams are cheap to run; however, they test only memory. / Exams are cheap to run. However, they test only memory.", why: "However is not a conjunction, so a comma cannot join the two clauses (a comma splice). Use a full stop or a semicolon, and a comma after however." },
      { wrong: "Although projects take more time, but they develop more skills.", right: "Although projects take more time, they develop more skills.", why: "Vietnamese says 'Mặc dù … nhưng …', but English uses only one: although OR but, never both." },
      { wrong: "Projects take more time. On the other hand, they need more marking.", right: "Projects take more time. Moreover, they need more marking.", why: "On the other hand introduces an OPPOSITE point. For a second point on the same side, use Moreover or In addition." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the linker that fits the logic",
        instruction: "Choose the best linker.",
        items: [
          { q: "Projects are harder to mark. ___, they reveal skills that exams cannot.", options: ["Therefore", "Nevertheless", "Moreover"], answer: 1 },
          { q: "Few schools assess teamwork. ___, it is rarely taught.", options: ["As a result", "In contrast", "Namely"], answer: 0 },
          { q: "Exams test recall; projects, ___, test the use of knowledge.", options: ["therefore", "moreover", "by contrast"], answer: 2 },
          { q: "Coursework reduces pressure on one day. ___, it rewards a wider range of skills.", options: ["On the other hand", "In addition", "However"], answer: 1 },
          { q: "They compete for the same resource, ___ time.", options: ["namely", "therefore", "however"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Conjunction or adverbial?",
        instruction: "Write ONE word in each gap: although, whereas, however, therefore or nevertheless.",
        items: [
          "[[Although]] the scheme was popular, marking took too long.",
          "The scheme was popular; [[however|nevertheless]], marking took too long.",
          "Exams measure recall, [[whereas]] projects measure the use of knowledge.",
          "Critical thinking depends on knowledge. Cutting content will [[therefore]] weaken it.",
          "Vocational routes lack prestige. [[Nevertheless|However]], many students would benefit from them.",
        ],
      },
      {
        kind: "open",
        title: "C. Add the punctuation",
        instruction: "Rewrite each sentence with correct punctuation (commas, semicolons or full stops). Do not change any words.",
        items: [
          { q: "Teachers value teamwork however no one is held accountable for it", answer: "Teachers value teamwork; however, no one is held accountable for it. (or: … teamwork. However, no one …)" },
          { q: "The project in other words required more knowledge not less", answer: "The project, in other words, required more knowledge, not less." },
          { q: "As a result the academic aim tends to dominate", answer: "As a result, the academic aim tends to dominate." },
          { q: "Where they are underfunded by contrast they confirm the prejudice", answer: "Where they are underfunded, by contrast, they confirm the prejudice." },
        ],
      },
      {
        kind: "open",
        title: "D. Correct the candidate's mistakes",
        instruction: "These sentences come from Band 6.5–7 essays. Each has one mistake with a linker. Write the correct sentence.",
        items: [
          { q: "Although coursework is useful, but it is hard to standardise.", answer: "Although coursework is useful, it is hard to standardise." },
          { q: "Exams are objective, however they cause a lot of stress.", answer: "Exams are objective; however, they cause a lot of stress. (or: Exams are objective. However, they …)" },
          { q: "Projects develop teamwork. On the other hand, they also improve presentation skills.", answer: "Projects develop teamwork. Moreover (In addition), they also improve presentation skills." },
          { q: "Despite exams are cheap, they measure only a narrow range of skills.", answer: "Despite being cheap, exams measure only a narrow range of skills. (or: Although exams are cheap, …)" },
          { q: "Exams are cheap to run. Moreover, they cause a great deal of stress.", answer: "Exams are cheap to run. However (On the other hand), they cause a great deal of stress." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: a lecture on assessment for learning",
    context: "You will hear part of a lecture in a teacher education course. The lecturer explains formative assessment and describes a study of it in primary schools. First you have some time to look at the notes.",
    speakers: {
      "Dr Patel": "male, British, education researcher in his forties, lively and clear",
    },
    script: [
      ["Dr Patel", "Good afternoon. In this final lecture on assessment, I want to look at what's often called assessment for learning, or formative assessment, and at what the evidence actually says about it. I'll finish with a few words on why it has proved harder to introduce than you might expect."],
      ["Dr Patel", "Let's start with a distinction. Summative assessment is the kind most of you grew up with: a test or exam at the end of a course that measures attainment, in other words, what a student has achieved by that point. Formative assessment happens during learning, and its purpose is different. It isn't there to judge; it's there to tell the teacher and the student what the next steps should be. The same test can be either, depending on how the results are used."],
      ["Dr Patel", "The evidence I'll draw on today comes from a study of forty primary schools in two, sorry, three provinces in northern Vietnam, carried out over two school years. Half the schools trained their teachers in formative techniques; the other half carried on as usual."],
      ["Dr Patel", "The two groups of schools were matched for size and for the backgrounds of their pupils, and neither the pupils nor their parents were told which group their school was in, so the comparison is a reasonably fair one."],
      ["Dr Patel", "The first technique is deceptively simple: giving comments without marks. When students received a mark and a comment together, most of them looked at the mark and ignored the comment. When they received only comments, they read them far more carefully, and their work improved more as a result. The grade, in other words, ends the conversation."],
      ["Dr Patel", "The second technique is what teachers call an exit ticket. In the last three minutes of the lesson, each student writes one question about the lesson on a card. Not a summary, which is what many teachers asked for at first, but a question. The teacher reads them that evening and uses them to plan the next lesson."],
      ["Dr Patel", "Third, peer assessment: students commenting on each other's work. This was the technique teachers were most doubtful about, and with good reason. Without clear criteria, students tend either to praise everything or to focus on handwriting and neatness. With criteria, a short checklist of what good work looks like, their comments became surprisingly useful."],
      ["Dr Patel", "Now, I want to address a common misunderstanding. Some people assume that formative assessment means no tests at all. In fact, one of the most effective techniques was frequent short quizzes. The key is that they were low-stakes: they didn't count towards students' final results. And this is quite different from rote learning. Rote learning means repeating information until it sticks; a quiz makes students recall information from memory, and it's that effort of recall that strengthens learning."],
      ["Dr Patel", "So what were the results? After two years, students in the trained schools outperformed the others in both mathematics and Vietnamese. But the most important finding, I think, concerns who gained most. The biggest gains were among lower-attaining students, the ones who had been falling behind. Formative assessment, in other words, narrowed the gap rather than widening it."],
      ["Dr Patel", "Why, then, isn't it everywhere? Partly because of workload. Teachers in the study reported that their workload rose sharply at first. Many expected it to settle down within a term, but in fact it only fell back to its usual level in the second year, once the new routines had become habits. Partly, too, because of expectations outside school. Parents are used to marks, and a report full of comments can look, to some families, like a report with nothing in it. Schools that explained the change to parents in advance received far fewer complaints."],
      ["Dr Patel", "Next week, we'll look at how these ideas apply to secondary schools, where, as you can imagine, the pressure of national examinations changes things considerably."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction:
          "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Lecturers signal new sections with words like first, now, so what were the results and why, then: use them to keep your place, and write the word you hear after a correction (two, sorry, three).",
        items: [
          "Summative assessment: measures [[attainment]] at the end of a course",
          "Formative assessment: shows teacher and student the next [[steps]]",
          "Study: 40 primary schools in [[three|3]] provinces, over two school years",
          "Comments without marks: the [[grade]] ends the conversation",
          "Exit ticket: each student writes one [[question]] on a card",
          "Peer assessment: useful only with clear [[criteria]]",
          "Quizzes: low-stakes, not counted towards final [[results]]",
          "Unlike rote learning, quizzes make students recall information from [[memory]]",
          "Biggest gains: among [[lower-attaining]] students",
          "Teachers' workload went back to normal in the second [[year]]",
        ],
      },
    ],
  },

  pron: {
    title: "Pausing at linkers",
    explain: [
      "A linking adverbial at the start of a sentence is usually followed by a short pause and said on its own small fall: However, | the evidence is clear. As a result, | marks went up.",
      "When the linker is in the middle of a sentence (Taken together, however, they …), say it a little faster and lower, with a short pause before and after it, like a comma you can hear.",
      "Conjunctions such as because, although and so are NOT followed by a pause: they belong to the clause after them. Pausing in the right places makes a long Part 3 answer easy to follow, which helps your Fluency and Coherence score as well as Pronunciation.",
    ],
    drill: [
      "However, | the evidence is clear.",
      "As a result, | the academic aim tends to dominate.",
      "Taken together, | however, | they leave no time.",
      "Exams are cheap to run; | however, | they test only memory.",
      "Where they are underfunded, | by contrast, | they confirm the prejudice.",
      "I'd say schools matter | because they give everyone the same start.",
      "That said, | I wouldn't get rid of exams altogether.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Where is the most natural pause?",
        instruction: "Read each version aloud. Choose the one with the pauses (|) in the most natural places.",
        items: [
          { q: "Nevertheless they compete for time.", options: ["Nevertheless | they compete for time.", "Nevertheless they | compete for time.", "Nevertheless they compete | for time."], answer: 0 },
          { q: "The project in other words required more knowledge.", options: ["The project in | other words required more knowledge.", "The project | in other words | required more knowledge.", "The project in other words required | more knowledge."], answer: 1 },
          { q: "I agree because exams are fair.", options: ["I agree because | exams are fair.", "I agree | because | exams are fair.", "I agree | because exams are fair."], answer: 2 },
          { q: "As a result many students avoid vocational courses.", options: ["As a result | many students avoid vocational courses.", "As a | result many students avoid vocational courses.", "As a result many | students avoid vocational courses."], answer: 0 },
          { q: "Coursework is useful; however it is hard to mark.", options: ["Coursework is useful; however it | is hard to mark.", "Coursework is useful; | however, | it is hard to mark.", "Coursework | is useful; however it is hard to mark."], answer: 1 },
          { q: "Although exams are stressful they are fair.", options: ["Although | exams are stressful they are fair.", "Although exams | are stressful they are fair.", "Although exams are stressful | they are fair."], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Are you studying at the moment, or did you finish school some time ago?",
      "What was your favourite part of the school day when you were younger?",
      "Did you have a lot of homework at secondary school?",
      "Is there a subject you wish you had studied more?",
    ],
    card: {
      cue: "Describe a lesson or activity at school that taught you something useful for life.",
      points: ["what the lesson or activity was", "when it happened", "who was involved"],
      explain:
        "and explain why it was useful. Plan one clear 'lesson learned' for the explain point, because the examiner's Part 3 questions will grow out of it. In Part 3 itself, aim for four or five sentences: a direct answer, a reason, an example, and a qualification (That said, … / It depends on …). Pause at your linkers; do not rush them.",
    },
    notes: [
      "Year 10 business project: a stationery stall at break time",
      "group of five; teacher Ms Hạnh only advised",
      "first month: lost money, too many pens nobody wanted",
      "kept a simple record of sales → changed stock",
      "useful: money, teamwork, learning from mistakes; no exam tests it",
    ],
    model: {
      band: "around Band 8",
      text:
        "The activity I'd like to talk about was a business project we did in Year 10, when I was about fifteen. Our class was divided into groups of five, and each group had to run a small stall at break time for two months, selling something to other students. My group chose stationery: notebooks, pens, that kind of thing.\n\nOur teacher, Ms Hạnh, made it very clear from the start that she would advise us but wouldn't make any decisions for us, which seemed quite exciting at first and then, frankly, rather terrifying. In the first month, we actually lost money. We'd bought far too many fancy pens that nobody wanted, and we'd completely underestimated how many cheap notebooks people would need before exams.\n\nWhat turned things around was something very simple. One of my classmates started keeping a record of everything we sold, day by day, and after a couple of weeks the pattern was obvious. So we stopped buying the expensive stock, ordered more of what was actually selling and, by the end of the second month, we'd made a modest profit.\n\nAs for why it was so useful, I'd say it taught me three things that no exam ever tested. First, how money actually works, that a profit isn't the same as the amount you take in. Second, how to work with people who disagree with you, because we argued constantly. And third, probably most importantly, that a mistake is only a disaster if you don't learn anything from it. I've used that last lesson far more often than most of the formulas I memorised that year.",
    },
    part3: [
      "What do you think is the main purpose of school: to prepare students for exams, for work or for life?",
      "Should schools teach practical skills such as managing money? Why or why not?",
      "Are national exams a fair way to measure what students have learned?",
      "How do you think schools will change in the next twenty years?",
    ],
    phrases: [
      "I'd argue that …, mainly because …",
      "There's a strong case for …",
      "On the face of it, …, but in practice …",
      "That said, I wouldn't go as far as to say …",
      "It depends to a large extent on …",
      "Whether … is another matter.",
      "The underlying issue, I think, is …",
      "To put it another way, …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Do the advantages outweigh the disadvantages?",
        task: 2,
        prompt:
          "In some countries, the national examination at the end of secondary school is being partly replaced by coursework and projects that are assessed by students' own teachers. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "280–320 words",
        plan: [
          { role: "Intro", idea: "Paraphrase the change; answer the question directly", develop: ["final exam no longer the only measure; coursework counts", "position: the advantages clearly outweigh the drawbacks"] },
          { role: "Body 1", idea: "The disadvantages, stated fairly", develop: ["less objective: teachers know their students", "standards vary between schools", "parents or tutors may do the work"] },
          { role: "Body 2", idea: "Why the disadvantages weigh less: they can be managed", develop: ["external checking of a sample of marked work (moderation)", "a short interview about the project"] },
          { role: "Body 3", idea: "Why the advantages weigh more: they cannot be achieved another way", develop: ["exams reward fast recall under pressure", "coursework assesses investigation, managing a long task, presenting", "less depends on one day"] },
          { role: "Conclusion", idea: "Restate the judgement and the reason for it", develop: ["weaknesses manageable; benefits unique"] },
        ],
        model:
          "In several countries, the final school examination is no longer the only measure of a student's achievement, as coursework and projects marked by teachers now make up part of the final grade. Although this change raises genuine concerns about fairness, I believe its advantages clearly outweigh its drawbacks.\n\nThe main argument against teacher assessment is that it may be less objective than a national exam. Teachers know their students personally, and even with the best intentions, their judgements may be influenced by a student's behaviour or effort rather than the quality of the work itself. Standards may also vary between schools, so that the same project could receive a high mark in one town and an average mark in another. In addition, coursework creates opportunities for parents or tutors to do much of the work.\n\nThese risks are real; however, they can largely be managed. Many systems already require a sample of marked projects from each school to be checked by external examiners, and marks are adjusted where a school proves too generous. Projects can also include a short interview in which students explain their work, which makes it difficult to submit something they have not produced themselves.\n\nThe benefits, by contrast, are difficult to achieve in any other way. A written exam rewards students who can recall information quickly under pressure, but it reveals little about whether they can investigate a question, manage a long task or present their findings to others. Coursework assesses exactly these abilities and, because it counts towards the final grade, encourages teachers to teach them rather than treat them as optional extras. It also means that a student's future no longer depends on a single day.\n\nIn conclusion, while teacher-assessed coursework is harder to standardise than an examination, careful checking can address most of its weaknesses. Its ability to reward a wider range of skills makes it, on balance, a change worth making.",
        trap:
          "This question asks you to WEIGH the two sides, not just list them. Say in the introduction which side is heavier, then explain WHY: the strongest technique is to show that the disadvantages can be managed while the advantages cannot be achieved any other way. An essay with one paragraph of advantages and one of disadvantages and no judgement cannot score above 6 for Task Response. Use linkers precisely (These risks are real; however, …), not at the start of every sentence.",
      },
      {
        label: "Writing Task 1 · Line graph",
        task: 1,
        prompt:
          "The line graph shows the percentage of upper-secondary students enrolled in vocational programmes in three countries between 2005 and 2025 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Upper-secondary students in vocational programmes (% of all upper-secondary students, practice data)",
          head: ["Country", "2005", "2010", "2015", "2020", "2025"],
          rows: [
            ["Country A", "48", "47", "45", "44", "44"],
            ["Country B", "22", "25", "30", "36", "41"],
            ["Country C", "35", "30", "26", "24", "25"],
          ],
        },
        target: "170–200 words",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; three different paths; A highest throughout", develop: ["B rose steadily; C fell then levelled off; A fell only slightly"] },
          { role: "Body 1", idea: "Countries A and C", develop: ["A: 48% → 44% by 2020, unchanged in 2025", "C: 35% → 26% (2015), then about a quarter (24%, 25%)"] },
          { role: "Body 2", idea: "Country B, the biggest change, and how the lines compare", develop: ["22% → 30% (2015) → 41% (2025)", "had overtaken C by 2015; three percentage points behind A in 2025"] },
        ],
        model:
          "The line graph shows the percentage of upper-secondary students enrolled in vocational programmes in three countries between 2005 and 2025.\n\nOverall, vocational enrolment followed very different paths in the three countries. It rose steadily in Country B, declined and then stabilised in Country C, and fell only slightly in Country A, which recorded the highest proportion throughout the period.\n\nIn 2005, almost half of all upper-secondary students in Country A (48%) were on vocational courses. This figure edged down to 44% by 2020 and remained unchanged in 2025. Country C began the period at 35%, but its share fell considerably over the next decade, to 26% in 2015, before levelling off at around a quarter, with 24% in 2020 and 25% in 2025.\n\nCountry B showed the most dramatic change. Starting from the lowest figure, 22%, its vocational enrolment increased in every five-year period, reaching 30% in 2015 and 41% in 2025. As a result, it had overtaken Country C by 2015, and by the end of the period it was only three percentage points behind Country A.",
      },
    ],
  },

  study: {
    grammar: [
      ["adverbial at the start + comma", "As a result, the academic aim tends to dominate", "refers back to the previous sentence and shows result"],
      ["adverbial in the middle, between commas", "Taken together, however, they have produced", "the topic comes first; the linker sits inside the clause"],
      ["semicolon + however + comma", "These risks are real; however, they can largely be managed", "two clauses in one sentence without a comma splice"],
      ["clarifying with namely", "they compete for the same limited resource, namely time", "names the exact thing just described"],
    ],
    vocab: [
      ["curriculum", "all the subjects and topics taught"],
      ["accountable", "responsible and expected to explain results"],
      ["in isolation", "separately, without connection to other things"],
      ["prestige", "respect and admiration"],
      ["vocational", "connected with skills for a particular job"],
      ["attainment", "the level someone has achieved"],
      ["formative assessment", "checking learning during a course to guide the next steps"],
      ["rote learning", "learning by repetition without understanding"],
    ],
    phrases: [
      "a curriculum designed by committee",
      "warm praise",
      "held accountable",
      "in isolation",
      "make room for",
      "a last resort",
      "not without its problems",
      "absorb every responsibility",
    ],
    sentences: [
      "What is tested is taught, and what is taught intensively is usually what can be measured cheaply and reliably.",
      "The grade, in other words, ends the conversation.",
      "If they try to do everything, they are likely to do very little of it thoroughly.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one word in each gap.",
      items: [
        "Exams are cheap to run; [[however]], they test only a narrow range of skills.",
        "[[Although]] the project was popular, marking took too long.",
        "Few schools assess teamwork. As a [[result]], it is rarely taught.",
        "They compete for the same resource, [[namely]] time.",
        "Critical thinking cannot be trained in [[isolation]].",
        "No one is held [[accountable]] for skills that are not tested.",
        "In many families, vocational courses are seen as a last [[resort]].",
        "The university route still carries more [[prestige]].",
        "Many problems [[originate]] outside the school.",
        "Low-stakes quizzes are a form of [[formative]] assessment.",
      ],
    },
  ],

  vnTip:
    "Bài Passage 3 dạng nghị luận thường nêu một quan điểm rồi bác bỏ nó (\"It has become fashionable to … I think this is a mistake\"). Khi làm Yes / No / Not Given, hãy xác định tác giả đồng ý hay phản đối trước khi trả lời. Khi viết, thí sinh Band 7 hay mắc hai lỗi: viết \"Although …, but …\" (tiếng Việt có \"Mặc dù … nhưng …\", tiếng Anh chỉ dùng một từ) và nối hai mệnh đề bằng dấu phẩy với however (\"…, however …\"). Hãy dùng dấu chấm phẩy hoặc dấu chấm trước however và dấu phẩy sau nó.",
};
