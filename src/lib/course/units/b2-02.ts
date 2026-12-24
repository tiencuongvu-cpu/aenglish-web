/** B2 Unit 2, "Schools of thought". Original material, written to the CEFR. */
import type { CourseUnit } from "../types";

export const B2_02: CourseUnit = {
  level: "B2",
  no: 2,
  code: "B2-02",
  title: "Schools of thought",
  theme: "Education systems",
  topic: "education",
  ielts: "B2 First Writing: essay and email; B2 First Speaking: long turn and collaborative task",
  goals: [
    "read an article that compares two schools and identify the writer's main points",
    "use the more …, the more … and show the size of a difference with far, much, slightly and a bit",
    "follow a discussion between two students and a tutor about data on school systems",
    "use contrastive stress to correct information and compare ideas",
    "compare photographs of students learning in different ways, and discuss with a partner what makes a good school (B2 First Speaking)",
    "write a B2 First essay on the best age to start school and an email helping a friend choose a school",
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
      "Ask a group of parents what makes a good school and you will hear a long list: small classes, experienced teachers, modern buildings, high exam results. Ask them which of these matters most, however, and the conversation becomes far more difficult. Education researcher Dr Rachel Johnson decided to look for an answer in the most practical way possible. For one school year, she divided her time between two state secondary schools in the same district of Hà Nội, which she calls Hillside and Lakeside. The real names have been changed.",
      "On paper, the two schools could hardly be more different. Hillside is a large school with around 1,800 students and classes of up to 45. Its teaching is traditional: teachers explain, students take notes, and the timetable is organised around regular tests. Lakeside is much smaller, with about 600 students and an average of 28 in each class. Students there spend a third of their week on group projects, and teachers are expected to act more like coaches than lecturers. Hillside's buildings are old but well kept, while Lakeside moved into a new building with a science lab and a small theatre five years ago.",
      "Many parents assume that the smaller the class, the better the results. Dr Bennett's data suggest that the picture is more complicated. In the exams at the end of Year 9, Lakeside students scored only slightly higher than those at Hillside, by about two percent on average. In mathematics, Hillside students actually did a little better. 'Class size matters,' she says, 'but much less than people think. A skilled teacher with forty students can achieve more than an average teacher with twenty.'",
      "Where the two schools differed far more clearly was in how students felt about learning. In a questionnaire, 71% of Lakeside students said they enjoyed school, compared with 46% at Hillside. Lakeside students were also much more likely to say that they asked questions in class. Dr Bennett believes the reason is simple: the more chances students have to talk, the more confident they become. At Hillside, she observed lessons in which only three or four students spoke at all. 'It wasn't that the others had nothing to say,' she adds. 'They simply never had the chance.'",
      "Yet Hillside had strengths of its own. Its students were considerably better at working independently and managing their time, skills which matter a great deal at university. 'They know how to sit down and study for three hours,' says Dr Bennett. 'Some Lakeside students found that much harder.' Hillside students also did far less private tutoring after school than she had expected, because their teachers set clear revision plans and checked them every week. Several former Hillside students whom she interviewed said these habits had helped them in their first year at university.",
      "The biggest difference of all, she found, was not between the schools but within them. In both schools, the gap between the most and least motivated students was much wider than the gap between the two schools' averages. The strongest single factor linked to students' progress was not class size, teaching style or buildings, but whether a student had at least one teacher who knew them well. 'The more a teacher knows about a student's life,' she explains, 'the better they can help.'",
      "Dr Bennett is careful not to name a winner. Instead, she hopes that parents will ask better questions when they choose a school. Rather than asking only about exam results, she suggests they find out how many students each teacher meets in a week and whether students are encouraged to speak. She also points out that a good school for one child is not always a good school for another. 'A school is not a factory,' she says. 'It's a community. The better the relationships, the better the learning.'",
    ],
    words: 0,
    tasks: [
      {
        kind: "choice",
        title: "B2 First Reading Part 5: Multiple choice",
        instruction: "For each question, choose the answer (A, B, C or D) which you think fits best according to the text.",
        items: [
          {
            q: "What does the writer say about parents in paragraph A?",
            options: ["They find it hard to say which feature of a school is most important.", "They usually prefer schools with modern buildings.", "They rarely ask about exam results.", "They trust teachers to choose the right school."],
            answer: 0,
          },
          {
            q: "According to Dr Bennett, why were Lakeside students more confident?",
            options: ["They had more experienced teachers.", "They had more opportunities to speak.", "They did more private tutoring.", "They had better science facilities."],
            answer: 1,
          },
          {
            q: "What is Dr Bennett's advice to parents in paragraph G?",
            options: ["Choose the school with the best exam results.", "Avoid large schools if possible.", "Ask about how teachers and students work together.", "Visit both schools before deciding."],
            answer: 2,
          },
        ],
      },
      {
        kind: "match",
        title: "B2 First Reading Part 7: Multiple matching",
        instruction: "For questions 1–6, choose from the paragraphs (A–G). The paragraphs may be chosen more than once.",
        list: "Paragraphs",
        options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"],
        items: [
          {
            q: "In which paragraph does the writer mention a finding that goes against what many parents believe?",
            answer: 2,
          },
          {
            q: "describe how differently the two schools organise their teaching?",
            answer: 1,
          },
          {
            q: "report that many students in some lessons never spoke?",
            answer: 3,
          },
          {
            q: "describe study habits that helped some students after they left school?",
            answer: 4,
          },
          {
            q: "identify the factor most closely linked to students' progress?",
            answer: 5,
          },
          {
            q: "suggest questions that parents could ask when choosing a school?",
            answer: 6,
          },
        ],
      },
      {
        kind: "gaps",
        title: "Reading skills: Sentence completion",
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
      "You will hear two university students, Hannah and Oliver, talking to their tutor, Dr Brooks, about a project that compares secondary education in two countries. They call them Country A and Country B (practice data).",
    speakers: {
      "Dr Brooks": "female, British, university tutor, friendly but precise",
      "Hannah": "female, Vietnamese, university student, confident",
      Oliver: "male, Canadian, university student, relaxed",
    },
    script: [
      ["Dr Brooks", "Right, come in, both of you. So how's the comparison project going?"],
      ["Hannah", "Quite well, I think. We've collected most of the data on the two countries, and we've started on the charts."],
      ["Dr Brooks", "Good. Remind me what you're comparing."],
      ["Oliver", "Mainly how the two systems are organised. So, in Country A, children start school at six, and in Country B they start at seven."],
      ["Hannah", "Sorry, Oliver, it's the other way round. Country A starts at seven, and Country B starts at six."],
      ["Oliver", "Oh, yes, you're right. Sorry."],
      ["Dr Brooks", "Easy mistake. And class sizes?"],
      ["Hannah", "They're quite similar, actually. Country A has twenty-six students in a class on average, and Country B has twenty-eight, so the classes in Country B are only slightly bigger."],
      ["Dr Brooks", "Fine. What about the school day?"],
      ["Hannah", "That's where the difference is biggest. In Country B, the school day is far longer, about eight hours, including two hours of extra study at the end of the day. In Country A, it's only five and a half."],
      ["Dr Brooks", "And are the results much better in Country B?"],
      ["Oliver", "Only slightly better, actually. Their average maths score is a bit higher, but the reading scores are almost the same. So our main point is that the longer the day, the more tired the students are, not necessarily the cleverer."],
      ["Dr Brooks", "Hmm. Be careful there. Can you prove the students are more tired?"],
      ["Oliver", "Well, we've got a survey where students rated how tired they felt, out of ten."],
      ["Dr Brooks", "That's useful, but a survey only tells you how students feel. Say that clearly in the report."],
      ["Hannah", "Okay. We also looked at the curriculum. Country A has a much wider range of subjects. Students choose four of their subjects from a list of about twenty."],
      ["Dr Brooks", "And in Country B?"],
      ["Hannah", "Most subjects are compulsory until the age of sixteen."],
      ["Dr Brooks", "What about cost? Are all the schools state schools?"],
      ["Oliver", "In Country A, about ninety percent are. In Country B it's lower, about seventy-five percent, and the rest are private schools with quite high tuition fees."],
      ["Dr Brooks", "Interesting. That might explain part of the difference in results, but you'd need more evidence to say so. Right. Now, the report. The deadline's the fourteenth of May, isn't it?"],
      ["Oliver", "No, it's the twenty-fourth, I think."],
      ["Dr Brooks", "Ah, yes, the twenty-fourth. And I'd like about three thousand words, with no more than six charts. Make sure every chart has a clear title."],
      ["Hannah", "Should we include our own experience? I went to school in Vietnam, and Oliver went to school in Canada."],
      ["Dr Brooks", "A short paragraph in the conclusion would be fine. But keep the main report on the data, and remember to say where every figure comes from."],
      ["Oliver", "Great. Thanks, Dr Brooks."],
    ],
    tasks: [
      {
        kind: "choice",
        title: "B2 First Listening Part 4: Multiple choice",
        instruction: "For each question, choose the best answer (A, B or C).",
        items: [
          { q: "What mistake does Oliver make at the start?", options: ["He mixes up the starting ages in the two countries.", "He gives the wrong length for the school day.", "He forgets which country is which on the charts."], answer: 0 },
          { q: "What does Dr Brooks say about the survey on tiredness?", options: ["It is not reliable enough to use.", "It shows feelings, and the report should say so.", "It needs more students to answer it."], answer: 1 },
          { q: "How do the test results in the two countries compare?", options: ["Country B is much better in reading.", "Country A is better in maths.", "Country B is slightly better in maths."], answer: 2 },
          { q: "What does Dr Brooks say about the students' own school experience?", options: ["They should not mention it.", "It can go in a short paragraph in the conclusion.", "It should be the main part of the report."], answer: 1 },
        ],
      },
      {
        kind: "gaps",
        title: "B2 First Listening Part 2: Sentence completion",
        instruction: "For each question, complete the sentence. Write ONE WORD AND/OR A NUMBER, or a short phrase, as you hear it.",
        items: [
          "In Country B, the school day lasts about [[8|eight]] hours.",
          "In Country A, students choose [[4|four]] of their subjects from a list of about twenty.",
          "In Country B, most subjects are [[compulsory]] until the age of 16.",
          "About [[90|ninety]] per cent of schools in Country A are state schools.",
          "The report must be handed in by [[24|24th|twenty-fourth]] May.",
          "The report can include no more than [[6|six]] charts.",
        ],
      },
    ],
  },

  pron: {
    title: "Contrastive stress",
    explain: [
      "When we correct someone or compare two things, we put extra stress on the word that carries the contrast: It starts at SEVEN, not SIX.",
      "The stressed word is louder, longer and higher. The words around it become quieter and quicker.",
      "In the Speaking test, contrastive stress makes your comparisons clear: My school had FORTY students in a class; my cousin's school had TWENTY.",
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
    exam: "B2 First",
    part1: [
      "What kind of school did you go to, or do you go to now?",
      "What was your favourite subject at school, and why?",
      "Were your classes large or small?",
      "Is there anything you would change about your school?",
    ],
    pictures: [
      "A large class of about forty students are sitting in rows and listening to a teacher who is writing on the board.",
      "Two students are working with a private tutor at a kitchen table at home in the evening. There are books and a laptop on the table.",
    ],
    longTurn: {
      task: "Your photographs show students learning in different ways. Compare the photographs, and say what the advantages of learning in each situation might be.",
      question: "What might the advantages of learning in each situation be?",
      partner: "Have you ever had a private tutor? Did it help?",
    },
    collab: {
      task: "Here are some things that might make a school a good place to study, and a question for you to discuss.",
      question: "How important are these things in making a school a good place to study?",
      prompts: ["small classes", "modern equipment", "friendly teachers", "after-school clubs", "a short journey from home"],
      decide: "Which one would make the biggest difference to students?",
    },
    model: {
      band: "B2 First: a strong answer (Grade A)",
      text:
        "Both photographs show students learning, but the situations are very different. The first one shows a big class in a school, while in the second, two students are having a lesson with a tutor at home.\n\nOne advantage of the big class is that students can hear lots of different opinions, and they probably make friends more easily. It's also much cheaper for families. However, with so many students, the teacher can't give much attention to each person.\n\nIn the second picture, the tutor can see exactly what each student finds difficult, so they can probably make progress far more quickly. The atmosphere also looks much more relaxed than in the classroom. On the other hand, the students are working late in the evening, so they might be quite tired.\n\nOverall, I'd say the tutor is better for solving a particular problem, but the classroom is better for learning to think and discuss.",
    },
    part4: [
      "Do you think class size is the most important factor in a good school? Why or why not?",
      "What are the advantages and disadvantages of a long school day?",
      "Should schools focus more on exam results or on practical skills?",
    ],
    phrases: [
      "The situations are very different.",
      "One advantage of … is that …",
      "far more quickly / much more relaxed",
      "On the other hand, …",
      "That's a good point, but …",
      "Shall we move on to …?",
      "I'd go for … because …",
      "So, are we agreed that …?",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing 1 · B2 First Part 1 (essay)",
        task: 2,
        prompt:
          "In your English class you have been talking about the best age to start school. Now, your English teacher has asked you to write an essay.\n\nWrite an essay using all the notes and giving reasons for your point of view.\n\nIs it better for children to start school at five rather than at seven?\n\nNotes. Write about:",
        notes: ["learning to read and write", "time to play and be with family", "your own idea"],
        target: "Write your essay in 140–190 words in an appropriate style.",
        plan: [
          { role: "Intro", idea: "Say that countries do it differently, then give your view", develop: ["I think seven is the better age"] },
          { role: "Note 1", idea: "Reading and writing", develop: ["five-year-olds can learn, but children who start at seven catch up quickly"] },
          { role: "Note 2", idea: "Play and family", develop: ["play teaches sharing and problem-solving", "the more time with family, the more secure they feel"] },
          { role: "Own idea", idea: "Working parents", develop: ["the main argument for five: parents need childcare"] },
          { role: "Conclusion", idea: "Seven, with good pre-school care for families who need it", develop: [] },
        ],
        model:
          "In some countries, children start school at five, while in others they start two years later. In my opinion, seven is the better age.\n\nIt is true that five-year-olds can learn to read and write. However, research suggests that children who start formal lessons later catch up with the others very quickly, and they are often more motivated because they are ready to learn.\n\nPlay is also far more important than many people think. When young children play, they learn how to share, solve problems and use their imagination. Moreover, the more time they spend with their families, the more secure they feel when they finally go to school.\n\nOn the other hand, many parents work full-time and need somewhere for their children to go. This is probably the strongest argument for an early start, but it could be solved with good pre-school centres where children learn through play.\n\nTo sum up, I believe children benefit from starting school at seven, as long as families who need help with childcare can get it.",
        trap: "Do not write \"In my opinion\" and then sit on the fence. B2 First essays need a clear point of view, given in the introduction and repeated in the conclusion.",
      },
      {
        label: "Writing 2 · B2 First Part 2 (email)",
        task: 2,
        prompt:
          "You have received this email from your English-speaking friend, Sam.\n\nMy family is moving to your city next year, and my parents can't decide between two schools for me: a big school in the city centre and a smaller one in the suburbs. You know both of them. Which one do you think would suit me better, and why? Is there anything I should know before I start?\n\nWrite your email.",
        target: "Write your answer in 140–190 words in an appropriate style.",
        plan: [
          { role: "Opening", idea: "React to the news", develop: ["great news, can't wait"] },
          { role: "The two schools", idea: "Compare them", develop: ["city school: far bigger, more clubs, classes of 40", "suburb school: slightly smaller, teachers know everyone"] },
          { role: "Advice", idea: "Which one and why", develop: ["you love football and music, so the city school"] },
          { role: "Tips", idea: "Something to know before starting", develop: ["school starts at 7 am", "bring a raincoat in summer"] },
          { role: "Close", idea: "Friendly ending", develop: ["let me know when you arrive"] },
        ],
        model:
          "Hi Sam,\n\nThat's fantastic news! I can't wait to have you here.\n\nI know both schools quite well, because my cousin goes to the one in the suburbs and I'm at the city one. The city school is far bigger, with around forty students in each class, but it has much better facilities, including a swimming pool and lots of clubs. The school in the suburbs is slightly smaller, and the teachers know every student by name, which makes it feel friendlier.\n\nTo be honest, I think the city school would suit you better. You love football and music, and its football team and orchestra are the best in the area. Also, the bigger the school, the easier it is to find people with the same interests as you.\n\nOne thing you should know is that lessons start at seven in the morning, so get used to early nights! And bring a raincoat, because it rains a lot in summer.\n\nLet me know when you arrive.\n\nBest wishes,\nLily",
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
