/** B2 Unit 2, "Schools of thought". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_02: CourseUnit = {
  level: "B2",
  no: 2,
  code: "B2-02",
  title: "Schools of thought",
  theme: "Education systems",
  topic: "education",
  ielts: "Writing Task 1: comparing two charts; comparison language for data",
  goals: [
    "read an article that compares two schools and identify the writer's main points",
    "use the more …, the more … and show the size of a difference with far, much, slightly and a bit",
    "follow a discussion between two students and a tutor about data on school systems",
    "use contrastive stress to correct information and compare ideas",
    "describe and compare schools in IELTS Speaking Parts 1 to 3",
    "write a Task 1 report comparing two charts and a Task 2 essay on the age children start school",
  ],

  warmup: {
    intro: "Work in small groups. Think about the schools you have studied at.",
    questions: [
      "How many students were in your class at primary school? Was that too many?",
      "Which matters more in a school: good teachers or good buildings and equipment?",
      "Would you like to study in a different country's school system? Why or why not?",
    ],
  },

  reading: {
    title: "Two schools, one question",
    lead: "An education researcher spent a year in two very different secondary schools in Hà Nội. What she found surprised her, and some parents too.",
    paras: [
      "Ask a group of parents what makes a good school and you will hear a long list: small classes, experienced teachers, modern buildings, high exam results. Ask them which of these matters most, however, and the conversation becomes far more difficult. Education researcher Dr Phạm Thu Trang decided to look for an answer in the most practical way possible. For one school year, she divided her time between two state secondary schools in the same district of Hà Nội, which she calls Hillside and Lakeside. The real names have been changed.",
      "On paper, the two schools could hardly be more different. Hillside is a large school with around 1,800 students and classes of up to 45. Its teaching is traditional: teachers explain, students take notes, and the timetable is organised around regular tests. Lakeside is much smaller, with about 600 students and an average of 28 in each class. Students there spend a third of their week on group projects, and teachers are expected to act more like coaches than lecturers. Hillside's buildings are old but well kept, while Lakeside moved into a new building with a science lab and a small theatre five years ago.",
      "Many parents assume that the smaller the class, the better the results. Dr Trang's data suggest that the picture is more complicated. In the exams at the end of Year 9, Lakeside students scored only slightly higher than those at Hillside, by about two percent on average. In mathematics, Hillside students actually did a little better. 'Class size matters,' she says, 'but much less than people think. A skilled teacher with forty students can achieve more than an average teacher with twenty.'",
      "Where the two schools differed far more clearly was in how students felt about learning. In a questionnaire, 71% of Lakeside students said they enjoyed school, compared with 46% at Hillside. Lakeside students were also much more likely to say that they asked questions in class. Dr Trang believes the reason is simple: the more chances students have to talk, the more confident they become. At Hillside, she observed lessons in which only three or four students spoke at all. 'It wasn't that the others had nothing to say,' she adds. 'They simply never had the chance.'",
      "Yet Hillside had strengths of its own. Its students were considerably better at working independently and managing their time, skills which matter a great deal at university. 'They know how to sit down and study for three hours,' says Dr Trang. 'Some Lakeside students found that much harder.' Hillside students also did far less private tutoring after school than she had expected, because their teachers set clear revision plans and checked them every week. Several former Hillside students whom she interviewed said these habits had helped them in their first year at university.",
      "The biggest difference of all, she found, was not between the schools but within them. In both schools, the gap between the most and least motivated students was much wider than the gap between the two schools' averages. The strongest single factor linked to students' progress was not class size, teaching style or buildings, but whether a student had at least one teacher who knew them well. 'The more a teacher knows about a student's life,' she explains, 'the better they can help.'",
      "Dr Trang is careful not to name a winner. Instead, she hopes that parents will ask better questions when they choose a school. Rather than asking only about exam results, she suggests they find out how many students each teacher meets in a week and whether students are encouraged to speak. She also points out that a good school for one child is not always a good school for another. 'A school is not a factory,' she says. 'It's a community. The better the relationships, the better the learning.'",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          {
            q: "What does the writer say about parents in paragraph A?",
            options: ["They find it hard to say which feature of a school is most important.", "They usually prefer schools with modern buildings.", "They rarely ask about exam results."],
            answer: 0,
          },
          {
            q: "According to Dr Trang, why were Lakeside students more confident?",
            options: ["They had more experienced teachers.", "They had more opportunities to speak.", "They did more private tutoring."],
            answer: 1,
          },
          {
            q: "What is Dr Trang's advice to parents in paragraph G?",
            options: ["Choose the school with the best exam results.", "Avoid large schools if possible.", "Ask about how teachers and students work together."],
            answer: 2,
          },
        ],
      },
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information in the text? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.",
        items: [
          { q: "Hillside has about three times as many students as Lakeside.", answer: "TRUE" },
          { q: "Lakeside students did better than Hillside students in every exam subject.", answer: "FALSE" },
          { q: "Dr Trang thinks that class size has no effect on results.", answer: "FALSE" },
          { q: "Teachers at Hillside earn more than teachers at Lakeside.", answer: "NOT GIVEN" },
          { q: "Some Lakeside students found long periods of independent study difficult.", answer: "TRUE" },
          { q: "Dr Trang plans to repeat her study in other cities.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Sentence completion",
        instruction: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the text for each answer.",
        items: [
          "At Hillside, the timetable is organised around regular [[tests]].",
          "Lakeside students spend a third of their week on [[group projects]].",
          "Lakeside teachers are expected to act more like [[coaches]] than lecturers.",
          "Hillside students were better at working independently and managing their [[time]].",
          "Hillside teachers set clear [[revision plans]], so students needed less private tutoring.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["state school", "noun", "a school that is paid for by the government", "Both my parents went to the same state school in Hải Phòng."],
      ["timetable", "noun", "a plan that shows the times of lessons or events", "We have three English lessons on our timetable this term."],
      ["lecturer", "noun", "a person who teaches at a university, often by talking to large groups", "The lecturer spoke for an hour without stopping."],
      ["coach", "noun", "a person who trains and guides others", "A good coach helps you find the answer yourself."],
      ["questionnaire", "noun", "a set of written questions used to collect information", "Please fill in this short questionnaire about the course."],
      ["observe", "verb", "watch carefully, often in order to learn something", "New teachers observe experienced colleagues before they teach alone."],
      ["independently", "adv", "without help from other people", "At university, you are expected to study independently."],
      ["private tutoring", "noun", "extra lessons outside school that families pay for", "Private tutoring can be very expensive before the entrance exams."],
      ["revision", "noun", "studying again what you have learned, to prepare for an exam", "I'm doing my revision in the library this week."],
      ["motivated", "adj", "keen to work hard and achieve something", "The students in this club are highly motivated."],
      ["considerably", "adv", "by a large amount; much", "Prices are considerably higher in the city centre."],
      ["curriculum", "noun", "all the subjects and content that a school teaches", "The new curriculum includes more science and practical skills."],
      ["compulsory", "adj", "that must be done because of a rule", "Physical education is compulsory until the end of Year 12."],
      ["tuition fees", "noun", "money paid to a school or university for teaching", "Tuition fees at private universities have risen this year."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "Use the new words",
        instruction: "Complete each sentence with a word or phrase from the list above. Change the form if you need to.",
        items: [
          "Maths and literature are [[compulsory]] for all students, but art is optional.",
          "Many families in Hà Nội pay for [[private tutoring]] in the evenings.",
          "She's very [[motivated]]; she gets up at five every morning to study.",
          "The new [[curriculum]] has more science and less learning by heart.",
          "Students who can work [[independently]] usually find university easier.",
          "Our results this year were [[considerably]] better than last year: 85% passed instead of 60%.",
        ],
      },
    ],
  },

  grammar: {
    title: "Comparison: the more …, the more …; far, much, slightly",
    notice:
      "Find these phrases in the text. Which ones show a BIG difference and which show a SMALL one? much smaller / only slightly higher / a little better / far more clearly / considerably better. Then find two sentences that begin with The smaller or The more, and one that begins with The better.",
    rules: [
      ["much / far / a lot / considerably + comparative", "Lakeside is much smaller", "shows a big difference"],
      ["slightly / a little / a bit + comparative", "Lakeside students scored only slightly higher than those at Hillside", "shows a small difference"],
      ["the + comparative …, the + comparative …", "the more chances students have to talk, the more confident they become", "two things change together: when one changes, so does the other"],
      ["short form, no verb: the + comparative, the + comparative", "The better the relationships, the better the learning.", "short, memorable conclusions and sayings"],
      ["far less + uncountable noun / far fewer + plural noun", "Hillside students also did far less private tutoring", "far less time, far less tutoring; far fewer students, far fewer tests"],
    ],
    signals: {
      head: ["Big difference", "Small difference", "No difference"],
      rows: [
        ["much, far, a lot, considerably", "slightly, a little, a bit", "as big as, the same as"],
        ["far more students", "slightly fewer tests", "just as good as"],
        ["more than twice as many", "a little higher", "almost the same"],
      ],
    },
    vn: "Người Việt hay nói \"more better\" hoặc \"very better\" vì dịch từ \"tốt hơn nhiều\". Không dùng very hay more trước tính từ so sánh hơn: nói much better, far better, slightly better.",
    trap: [
      { wrong: "This school is very bigger than mine.", right: "This school is much bigger than mine.", why: "very cannot go before a comparative; use much, far or a lot." },
      { wrong: "The more you practise, you become more confident.", right: "The more you practise, the more confident you become.", why: "Both halves need the + comparative, and the subject and verb come after it." },
      { wrong: "There were far less students in my class.", right: "There were far fewer students in my class.", why: "students is a plural countable noun, so use fewer, not less." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. Choose the best answer",
        instruction: "Choose the word or phrase that fits the meaning best.",
        items: [
          { q: "Lakeside's classes are ___ smaller than Hillside's: 28 students compared with 45.", options: ["slightly", "much", "a bit"], answer: 1 },
          { q: "The results were ___ better this year: 72% passed, compared with 71% last year.", options: ["slightly", "far", "a lot"], answer: 0 },
          { q: "The more you read, ___ you will write.", options: ["better", "the best", "the better"], answer: 2 },
          { q: "There are ___ students in my class this year, only twenty-five.", options: ["far less", "far fewer", "very fewer"], answer: 1 },
          { q: "The earlier you start revising, ___.", options: ["the less stressed you will feel", "you will feel less stressed", "less you will feel stressed"], answer: 0 },
          { q: "My new school is ___ further from home, so I have to take the bus now.", options: ["a lot", "very", "more"], answer: 0 },
        ],
      },
      {
        kind: "gaps",
        title: "B. the …, the …",
        instruction: "Complete each sentence with the comparative form of the word in brackets.",
        items: [
          "The (big) [[bigger]] the class, the (difficult) [[more difficult]] it is for the teacher to know every student.",
          "The (much) [[more]] you read in English, the (fast) [[faster]] your vocabulary will grow.",
          "The (old) [[older]] students get, the (independent) [[more independent]] they usually become.",
          "The (good) [[better]] the teaching, the (little) [[less]] private tutoring students need.",
          "The (soon) [[sooner]] we finish the project, the (happy) [[happier]] we will be.",
        ],
      },
      {
        kind: "open",
        title: "C. Find and correct the mistake",
        instruction: "Each sentence has one mistake. Write the correct sentence.",
        items: [
          { q: "My sister's university is more bigger than mine.", answer: "My sister's university is (much) bigger than mine." },
          { q: "The more I study, I get more tired.", answer: "The more I study, the more tired I get." },
          { q: "Classes at Lakeside are slightly smallest than at Hillside.", answer: "Classes at Lakeside are slightly smaller than at Hillside." },
          { q: "Private schools usually have very fewer students in each class.", answer: "Private schools usually have far fewer students in each class." },
        ],
      },
    ],
  },

  listening: {
    title: "Comparing school systems: a tutorial",
    context:
      "You will hear two university students, Hà and Oliver, talking to their tutor, Dr Brooks, about a project that compares secondary education in two countries. They call them Country A and Country B (practice data).",
    speakers: {
      "Dr Brooks": "female, British, university tutor, friendly but precise",
      "Hà": "female, Vietnamese, university student, confident",
      Oliver: "male, Canadian, university student, relaxed",
    },
    script: [
      ["Dr Brooks", "Right, come in, both of you. So how's the comparison project going?"],
      ["Hà", "Quite well, I think. We've collected most of the data on the two countries, and we've started on the charts."],
      ["Dr Brooks", "Good. Remind me what you're comparing."],
      ["Oliver", "Mainly how the two systems are organised. So, in Country A, children start school at six, and in Country B they start at seven."],
      ["Hà", "Sorry, Oliver, it's the other way round. Country A starts at seven, and Country B starts at six."],
      ["Oliver", "Oh, yes, you're right. Sorry."],
      ["Dr Brooks", "Easy mistake. And class sizes?"],
      ["Hà", "They're quite similar, actually. Country A has twenty-six students in a class on average, and Country B has twenty-eight, so the classes in Country B are only slightly bigger."],
      ["Dr Brooks", "Fine. What about the school day?"],
      ["Hà", "That's where the difference is biggest. In Country B, the school day is far longer, about eight hours, including two hours of extra study at the end of the day. In Country A, it's only five and a half."],
      ["Dr Brooks", "And are the results much better in Country B?"],
      ["Oliver", "Only slightly better, actually. Their average maths score is a bit higher, but the reading scores are almost the same. So our main point is that the longer the day, the more tired the students are, not necessarily the cleverer."],
      ["Dr Brooks", "Hmm. Be careful there. Can you prove the students are more tired?"],
      ["Oliver", "Well, we've got a survey where students rated how tired they felt, out of ten."],
      ["Dr Brooks", "That's useful, but a survey only tells you how students feel. Say that clearly in the report."],
      ["Hà", "Okay. We also looked at the curriculum. Country A has a much wider range of subjects. Students choose four of their subjects from a list of about twenty."],
      ["Dr Brooks", "And in Country B?"],
      ["Hà", "Most subjects are compulsory until the age of sixteen."],
      ["Dr Brooks", "What about cost? Are all the schools state schools?"],
      ["Oliver", "In Country A, about ninety percent are. In Country B it's lower, about seventy-five percent, and the rest are private schools with quite high tuition fees."],
      ["Dr Brooks", "Interesting. That might explain part of the difference in results, but you'd need more evidence to say so. Right. Now, the report. The deadline's the fourteenth of May, isn't it?"],
      ["Oliver", "No, it's the twenty-fourth, I think."],
      ["Dr Brooks", "Ah, yes, the twenty-fourth. And I'd like about three thousand words, with no more than six charts. Make sure every chart has a clear title."],
      ["Hà", "Should we include our own experience? I went to school in Vietnam, and Oliver went to school in Canada."],
      ["Dr Brooks", "A short paragraph in the conclusion would be fine. But keep the main report on the data, and remember to say where every figure comes from."],
      ["Oliver", "Great. Thanks, Dr Brooks."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "IELTS Listening: Multiple choice",
        instruction: "Choose the correct letter, a, b or c.",
        items: [
          { q: "What mistake does Oliver make at the start?", options: ["He mixes up the starting ages in the two countries.", "He gives the wrong length for the school day.", "He forgets which country is which on the charts."], answer: 0 },
          { q: "What does Dr Brooks say about the survey on tiredness?", options: ["It is not reliable enough to use.", "It shows feelings, and the report should say so.", "It needs more students to answer it."], answer: 1 },
          { q: "How do the test results in the two countries compare?", options: ["Country B is much better in reading.", "Country A is better in maths.", "Country B is slightly better in maths."], answer: 2 },
          { q: "What does Dr Brooks say about the students' own school experience?", options: ["They should not mention it.", "It can go in a short paragraph in the conclusion.", "It should be the main part of the report."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Listening: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.",
        items: [
          "Length of the school day in Country B: about [[8|eight]] hours",
          "Country A: students choose [[4|four]] of their subjects from a list of about twenty",
          "Country B: most subjects are [[compulsory]] until the age of 16",
          "State schools in Country A: about [[90|ninety]]%",
          "Report deadline: [[24|24th|twenty-fourth]] May",
          "Maximum number of charts: [[6|six]]",
        ],
      },
    ],
  },

  pron: {
    title: "Contrastive stress",
    explain: [
      "When we correct someone or compare two things, we put extra stress on the word that carries the contrast: It starts at SEVEN, not SIX.",
      "The stressed word is louder, longer and higher. The words around it become quieter and quicker.",
      "In IELTS Speaking, contrastive stress makes your comparisons clear: My school had FORTY students in a class; my cousin's school had TWENTY.",
    ],
    drill: [
      "Country A starts at SEVEN, not SIX.",
      "It's the TWENTY-fourth, not the FOURteenth.",
      "Lakeside is SMALLER, but Hillside is BIGGER.",
      "I didn't say MATHS was harder. I said PHYSICS was.",
      "The results were SLIGHTLY better, not MUCH better.",
      "HE went to school in Canada; SHE went to school in Vietnam.",
      "The STUDENTS chose the subjects, not the TEACHERS.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which word carries the contrast?",
        instruction: "Read each mini-dialogue aloud. Which word in B's answer needs the strongest stress?",
        items: [
          { q: "A: Does school start at seven? B: No, it starts at eight.", options: ["it", "starts", "eight"], answer: 2 },
          { q: "A: Is Hillside the smaller school? B: No, Lakeside is the smaller school.", options: ["Lakeside", "smaller", "school"], answer: 0 },
          { q: "A: Did you study French at school? B: I studied German, not French.", options: ["studied", "German", "not"], answer: 1 },
          { q: "A: Do students choose all their subjects? B: They choose some subjects, not all of them.", options: ["some", "subjects", "them"], answer: 0 },
          { q: "A: Was your class bigger than mine? B: No, my class was smaller.", options: ["my", "class", "smaller"], answer: 2 },
          { q: "A: Is the deadline in June? B: No, the deadline is in May.", options: ["deadline", "May", "is"], answer: 1 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "What kind of school did you go to, or do you go to now?",
      "What was your favourite subject at school, and why?",
      "Were your classes large or small?",
      "Is there anything you would change about your school?",
    ],
    card: {
      cue: "Describe a school you have studied at.",
      points: ["where it was and what kind of school it was", "what the teachers and classes were like", "how it was different from other schools you know"],
      explain: "and explain whether you think it was a good school.",
    },
    notes: [
      "lower secondary, state school, Long Biên, age 11 to 15",
      "48 in a class: hot, noisy, strict teachers, copy from board",
      "far more tests than cousin's school in Đà Nẵng: stress, but time management",
      "English club, 15 students: the more I spoke, the more confident",
      "good? yes for exams, not for creativity; change: smaller classes",
    ],
    model: {
      band: "around Band 7",
      text:
        "I'm going to talk about my lower secondary school, which was a state school in Long Biên, on the other side of the Red River from the city centre. I studied there from the age of eleven to fifteen.\n\nThe first thing I'd say is that it was very crowded. There were about forty-eight students in my class, so the room was always hot and noisy, and the teachers had to be quite strict just to keep everyone quiet. Most lessons were pretty traditional: the teacher explained, we copied from the board, and then we did exercises.\n\nWhat made it different from other schools I know was the number of tests. My cousin went to a school in Đà Nẵng at the same time, and I think we had far more tests than she did, almost one every week in maths. It was stressful, but to be fair, it made me much better at managing my time.\n\nThe part I enjoyed most was actually the English club after school. It was optional and only about fifteen students joined, so we had a lot more chances to speak. I noticed that the more I spoke, the more confident I became, and that's probably when I started to really like English.\n\nSo was it a good school? I'd say yes and no. It was excellent if your goal was to pass exams, but it didn't really encourage us to be creative or to ask questions. If I could change one thing, I'd make the classes smaller.",
    },
    part3: [
      "Do you think class size is the most important factor in a good school? Why or why not?",
      "What are the advantages and disadvantages of a long school day?",
      "Should schools focus more on exam results or on practical skills?",
    ],
    phrases: [
      "What made it different from … was …",
      "far more / much less / slightly …",
      "The more I …, the more …",
      "To be fair, …",
      "I'd say yes and no.",
      "If I could change one thing, I'd …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · IELTS Task 1 (two charts)",
        task: 1,
        prompt:
          "The two charts below give information about secondary schools in five cities (practice data). Chart A shows the average number of students in a class, and Chart B shows the average number of hours students spend on homework each week. The figures from both charts are given in the table. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Secondary schools in five cities (practice data)",
          head: ["City", "Chart A: average class size (students)", "Chart B: homework per week (hours)"],
          rows: [
            ["Northport", "42", "14"],
            ["Riverside", "35", "11"],
            ["Hillcrest", "28", "7"],
            ["Lakeview", "24", "8"],
            ["Seaton", "20", "4"],
          ],
        },
        target: "160–190 words (at least 150 in the test)",
        plan: [
          { role: "Intro", idea: "Say what both charts show, in your own words", develop: ["compare … in terms of class size and homework"] },
          { role: "Overview", idea: "The link between the two charts", develop: ["the larger the classes, the more homework (generally)", "Northport highest in both, Seaton lowest in both"] },
          { role: "Body 1", idea: "Chart A: class size", develop: ["Northport 42: more than twice Seaton (20)", "Riverside 35; Hillcrest 28 and Lakeview 24"] },
          { role: "Body 2", idea: "Chart B: homework, and the exception", develop: ["Northport 14, Riverside 11, Seaton 4", "exception: Lakeview 8 vs Hillcrest 7"] },
        ],
        model:
          "The charts compare secondary schools in five cities in terms of average class size and the amount of homework students do each week.\n\nOverall, there is a clear link between the two: the larger the classes in a city, the more homework students generally do. Northport has both the biggest classes and the heaviest homework load, while Seaton has the lowest figures in both charts.\n\nClasses in Northport are by far the largest, with an average of 42 students, which is more than twice the figure for Seaton (20). Riverside comes second, at 35 students per class, followed by Hillcrest and Lakeview, where classes are considerably smaller, at 28 and 24 students respectively.\n\nThe homework figures follow a similar pattern. Students in Northport spend 14 hours a week on homework, three hours more than those in Riverside. By contrast, students in Seaton do only 4 hours. The one exception to the general trend is Lakeview: although its classes are smaller than those in Hillcrest, its students do slightly more homework, at 8 hours compared with 7.",
        trap: "With two charts, do not describe them one number at a time. Look for the link between them and put it in the overview, then mention any exception.",
      },
      {
        label: "Writing 2 · IELTS Task 2 (advantages and disadvantages)",
        task: 2,
        prompt:
          "In some countries, children start primary school at the age of five, while in others they start at seven. Do the advantages of starting school at an early age outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "260–300 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Paraphrase; say clearly which side is stronger", develop: ["some benefits, but the disadvantages are greater"] },
          { role: "Body 1", idea: "Advantages of an early start", develop: ["read and count sooner; classroom routines", "friends and social skills; parents can return to work"] },
          { role: "Body 2", idea: "Disadvantages (stronger side)", develop: ["not ready to sit still; may dislike learning", "less time for play; the early lead often disappears", "example: tired six-year-olds after extra classes"] },
          { role: "Conclusion", idea: "Repeat the position", develop: ["risks to motivation outweigh the gains"] },
        ],
        model:
          "Countries differ considerably in the age at which children begin formal education. Some start school at five, while others wait until seven. Although an early start has some clear benefits, I believe that, in most cases, its disadvantages are greater.\n\nStarting school early does have advantages. Children who begin at five usually learn to read and count sooner, and they get used to classroom routines such as listening to a teacher and following instructions. In addition, school gives them the chance to make friends and develop social skills, which is especially valuable for children with no brothers or sisters. There is also a practical benefit for families, as parents can return to full-time work earlier.\n\nHowever, these benefits seem much smaller when we consider the costs. Many five-year-olds are simply not ready to sit still for long periods, and forcing them to do so can make them dislike learning from the very beginning. Young children learn a great deal through play, such as building, drawing and inventing games, and a formal timetable leaves far less time for this. Moreover, the early lead in reading and maths often does not last, because children who start later tend to catch up within a few years. In my own country, where many parents send their children to extra classes even before Year 1, it is common to see six-year-olds who are already tired of studying.\n\nIn conclusion, while starting school at five can help children's early skills and support working parents, I believe the risks to their motivation and well-being outweigh these advantages. The later formal lessons begin, the more time children have to enjoy learning.",
        trap: "The question asks which side is greater. \"There are both advantages and disadvantages\" is not an answer: say which side outweighs the other in the introduction and again in the conclusion.",
      },
    ],
  },

  study: {
    grammar: [
      ["much + comparative", "Lakeside is much smaller", "a big difference"],
      ["only slightly + comparative", "Lakeside students scored only slightly higher than those at Hillside", "a small difference"],
      ["the more …, the more …", "the more chances students have to talk, the more confident they become", "two things that change together"],
      ["the + comparative, the + comparative (no verb)", "The better the relationships, the better the learning", "a short, memorable conclusion"],
    ],
    vocab: [
      ["curriculum", "all the subjects a school teaches"],
      ["compulsory", "that must be done because of a rule"],
      ["private tutoring", "extra lessons that families pay for"],
      ["motivated", "keen to work hard"],
      ["independently", "without help from others"],
      ["considerably", "by a large amount"],
    ],
    phrases: ["on paper", "could hardly be more different", "act more like coaches than lecturers", "on average", "compared with", "work independently", "manage your time", "set clear revision plans"],
    sentences: ["On paper, the two schools could hardly be more different.", "The biggest difference of all, she found, was not between the schools but within them.", "A school is not a factory."],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "My new school is [[much|far|a lot]] bigger than my old one: it has 2,000 students instead of 500.",
        "The more you practise, the [[more]] fluent you become.",
        "Maths is [[compulsory]] for every student, but music is optional.",
        "There are far [[fewer]] students in my class this year.",
        "Many parents pay for private [[tutoring]] after school.",
        "This year's results were [[slightly|a little|a bit]] better than last year's: 81% compared with 80%.",
      ],
    },
  ],

  vnTip: "Khi so sánh số liệu, đừng chỉ dùng \"more\" và \"less\". Hãy chọn từ theo mức chênh lệch: slightly, a little (chênh ít); much, far, considerably (chênh nhiều); more than twice (gấp hơn hai lần). Tập nói 5 câu so sánh trường cũ của bạn với một trường khác, nhấn mạnh từ đối lập.",
};
