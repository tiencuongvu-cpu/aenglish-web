/** Vocabulary book, Chapter 10: Education. */
import type { LangChapterBody } from "../types";

export const EDUCATION: LangChapterBody = {
  kicker: "Part D · Topic vocabulary",
  intro: [
    "Education is the topic IELTS returns to most often, in Task 2 and in all three parts of the Speaking test. You already know the basic words (school, teacher, exam). The words that raise your score are the precise ones: assessment instead of test, rote learning instead of learning by heart, tuition fees instead of money for university.",
    "V-30 covers schools, teachers and learning. V-31 covers universities, skills and the link between education and work. V-32 shows how the same ideas sound when you talk about your own studies in Speaking.",
  ],
  covers: [
    "Schools and learning: the curriculum, assessment, rote learning, class sizes, homework.",
    "Universities: tuition fees, graduates, a degree, vocational training, lifelong learning.",
    "Skills: critical thinking, teamwork, practical skills, employability.",
    "Online learning: flexibility, motivation, a teacher's physical presence.",
    "Speaking about your studies: subjects, lecturers, assignments, plans.",
  ],
  sources: [
    { label: "Writing Task 2", codes: ["T2-01", "T2-03", "T2-04", "T2-05", "T2-06", "T2-29", "T2-30", "T2-31"] },
    { label: "Speaking", codes: ["P1-39", "P1-40"] },
  ],
  units: [
    {
      code: "V-30",
      title: "Schools, teachers and learning",
      kicker: "Writing Task 2 · Education",
      topic: "Schools",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Improve this Band 6 sentence: **“Students learn by heart for the exam and forget everything, so exam is not good.”**" },
            { k: "p", text: "Compare with T2-05 · Model A: **“Exams also encourage rote learning: students memorise model answers, reproduce them on the day and forget much of the material soon afterwards.”**" },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["curriculum", "noun", "all the subjects taught in a school", "Typing should be added to the [[curriculum]]."],
                ["assessment", "noun", "the way students' work is judged", "exams and other forms of [[assessment]]"],
                ["rote learning", "noun", "learning by repeating, without understanding", "Exams encourage [[rote learning]]."],
                ["memorise", "verb", "learn something so you can remember it exactly", "students [[memorise]] model answers"],
                ["pupil", "noun", "a child at school (BrE)", "primary school [[pupils]]"],
                ["coursework", "noun", "work done during a course that counts towards the grade", "projects and [[coursework]]"],
                ["fall behind", "phrasal verb", "fail to keep up with others", "slower learners [[fall behind]]"],
                ["a level playing field", "idiom", "a situation that is fair to everyone", "Exams provide [[a level playing field]]."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T2-06",
                  where: "B",
                  quote: "In a large class, a teacher must aim lessons at the middle, so quick learners are often bored and slower ones fall behind.",
                  mark: ["aim lessons at the middle", "fall behind"],
                },
                {
                  code: "T2-05",
                  where: "B",
                  quote: "When a single exam decides a student's future, teachers feel pressure to spend months practising exam techniques and predicting likely questions, which leaves little time for discussion, experimentation or creative projects.",
                  mark: ["exam techniques"],
                },
                {
                  code: "T2-03",
                  where: "A",
                  quote: "Homework can also widen the gap between pupils, since a child whose parents have the time and education to help will complete it easily, while another may struggle alone or not do it at all.",
                  mark: ["widen the gap between pupils"],
                },
                {
                  code: "T2-05",
                  where: "A",
                  quote: "In conclusion, although exams are an incomplete measure of ability, I believe they should be kept alongside other forms of assessment, since they provide a level playing field that alternatives alone cannot guarantee.",
                  mark: ["an incomplete measure of ability", "other forms of assessment", "a level playing field"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "grammar",
          title: "Word families",
          body: [
            {
              k: "family",
              head: ["Noun", "Verb", "Adjective"],
              rows: [
                ["education", "educate", "educational, educated"],
                ["assessment", "assess", "assessed"],
                ["memory, memorisation", "memorise", "memorable"],
                ["knowledge", "know", "knowledgeable"],
                ["qualification", "qualify", "qualified"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["Students should study more knowledges.", "Students should gain more knowledge.", "knowledge is uncountable."],
                ["learn by heart (in an essay)", "memorise / rote learning", "Use the formal term in writing."],
                ["The education of Vietnam is improving.", "Education in Vietnam is improving.", "No the, and use in."],
                ["teachers teach students to be critical think", "teachers help students think critically", "think critically / critical thinking."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "10.1",
              title: "Education words",
              instr: "Complete each sentence with a word from this unit.",
              items: [
                "Financial skills should be part of the school __.",
                "In a class of forty-five, weaker students easily __ behind.",
                "Projects and __ can assess creativity better than exams.",
                "Memorising model answers is a form of __ learning.",
                "Exams are fair because they give everyone a level playing __.",
              ],
              answers: ["curriculum", "fall", "coursework", "rote", "field"],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "Exams also encourage rote learning: students memorise model answers, reproduce them on the day and forget much of the material soon afterwards.", code: "T2-05 A" },
                { text: "In a large class, a teacher must aim lessons at the middle, so quick learners are often bored and slower ones fall behind.", code: "T2-06 B" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-31",
      title: "Universities, skills and careers",
      kicker: "Writing Task 2 · Education",
      topic: "Higher education",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "What is the difference between **a graduate**, **an undergraduate** and **a postgraduate**?" },
            { k: "p", text: "An undergraduate is studying for a first degree. A graduate has finished a degree. A postgraduate is studying for a second degree, such as a master's." },
          ],
        },
        {
          k: "panel",
          tone: "vocab",
          title: "Key words",
          body: [
            {
              k: "words",
              rows: [
                ["tuition fees", "noun", "money paid for teaching at a university", "Those who support [[tuition fees]] make a reasonable point."],
                ["graduate", "noun / verb", "a person with a degree; finish a degree", "society depends on [[graduates]]"],
                ["higher education", "noun", "education at university or college", "[[Higher education]] should be free."],
                ["vocational training", "noun", "training for a particular job", "[[vocational training]] for electricians"],
                ["discipline", "noun", "an area of study", "problems rarely stay within one [[discipline]]"],
                ["lifelong learning", "noun", "learning throughout your life", "Online courses support [[lifelong learning]]."],
                ["qualify as", "verb", "pass the exams needed for a job", "[[qualify as]] an accountant"],
                ["flexibility", "noun", "the ability to change easily", "Supporters of online study emphasise its [[flexibility]]."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "T2-29",
                  where: "A",
                  quote: "Finally, the fairness problem largely solves itself: because graduates earn more, they also pay more income tax throughout their careers, which effectively repays the cost of their education.",
                  mark: ["graduates earn more", "repays the cost of their education"],
                },
                {
                  code: "T2-04",
                  where: "A",
                  quote: "The main argument in favour of this requirement is that the problems graduates will face rarely stay within one discipline.",
                  mark: ["rarely stay within one discipline"],
                },
                {
                  code: "T2-04",
                  where: "A",
                  quote: "Studying history, literature or ethics trains students to look at an issue from several angles, to read arguments critically and to express their own ideas clearly.",
                  mark: ["look at an issue from several angles", "read arguments critically"],
                },
                {
                  code: "T2-31",
                  where: "A",
                  quote: "A working adult who wants to qualify as an accountant, for instance, can study for two hours each evening after work, without travelling to a college.",
                  mark: ["qualify as an accountant"],
                },
                {
                  code: "T2-04",
                  where: "B",
                  quote: "In many countries, students pay high fees or borrow heavily to finance their degrees, and every compulsory course adds to that burden.",
                  mark: ["borrow heavily to finance their degrees", "adds to that burden"],
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "colloc",
          title: "Collocations",
          body: [
            {
              k: "colloc",
              items: [
                { before: ["take", "do", "complete"], word: "a degree", after: ["in economics", "at university"] },
                { before: ["pay", "charge", "abolish"], word: "tuition fees", after: [] },
                { before: ["acquire", "develop", "lack"], word: "skills", after: ["for the workplace"] },
                { before: ["gain", "lack"], word: "work experience", after: [] },
                { before: ["enrol on", "drop out of"], word: "a course", after: [] },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["She graduated university in 2020.", "She graduated from university in 2020.", "graduate from."],
                ["study a master", "do a master's degree", "master's is short for master's degree."],
                ["the university fee", "tuition fees", "Use the plural collocation."],
                ["students lack of skills", "students lack skills / there is a lack of skills", "lack (verb) has no of."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "10.2",
              title: "Choose the word",
              instr: "Choose the correct word.",
              items: [
                "Many students (borrow / lend) heavily to pay for university.",
                "She plans to (qualify / graduate) as a lawyer.",
                "Online courses offer great (flexibility / flexible).",
                "He dropped (out of / off) his course in the first year.",
                "Should universities (charge / pay) tuition fees?",
              ],
              answers: ["borrow", "qualify", "flexibility", "out of", "charge"],
            },
          ],
        },
        {
          k: "panel",
          tone: "learn",
          title: "Sentences to learn by heart",
          body: [
            {
              k: "learn",
              items: [
                { text: "Finally, the fairness problem largely solves itself: because graduates earn more, they also pay more income tax throughout their careers, which effectively repays the cost of their education.", code: "T2-29 A" },
                { text: "The main argument in favour of this requirement is that the problems graduates will face rarely stay within one discipline.", code: "T2-04 A" },
              ],
            },
          ],
        },
      ],
    },
    {
      code: "V-32",
      title: "Speaking about your studies",
      kicker: "Speaking Parts 1 to 3 · Education",
      topic: "Studies",
      blocks: [
        {
          k: "panel",
          tone: "try",
          title: "Try it first",
          body: [
            { k: "p", text: "Answer in two or three sentences: **Do you work or are you a student?** Then compare your answer with the models below. Did you add a detail and a feeling?" },
          ],
        },
        {
          k: "panel",
          tone: "exam",
          title: "From the Band 9 models",
          body: [
            {
              k: "cites",
              items: [
                {
                  code: "P1-39",
                  where: "Q1A",
                  quote: "I'm in my third year at university, studying to become an English teacher, so most of my week is split between lectures and teaching practice at a local school.",
                  mark: ["in my third year", "split between lectures and teaching practice"],
                },
                {
                  code: "P1-39",
                  where: "Q3A",
                  quote: "During teaching practice I have to plan lessons, mark homework and keep up with my own assignments, so it can get pretty overwhelming.",
                  mark: ["keep up with my own assignments", "pretty overwhelming"],
                },
                {
                  code: "P1-39",
                  where: "Q3B",
                  quote: "At school we mostly wrote short answers, but now we have to write long essays with proper references, and it took me a while to get used to it.",
                  mark: ["took me a while to get used to it"],
                },
                {
                  code: "P1-40",
                  where: "Q1B",
                  quote: "I was quite shy, and I found the big classes of forty-five students overwhelming.",
                  mark: ["overwhelming"],
                },
                {
                  code: "P1-40",
                  where: "Q4A",
                  quote: "A lot of exams reward students who can repeat information perfectly rather than those who can think critically.",
                  mark: ["think critically"],
                  note: "The same idea as rote learning in V-30, in plain spoken words.",
                },
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "idiom",
          title: "Written to spoken: say it naturally",
          body: [
            {
              k: "register",
              head: ["In a Task 2 essay", "In the Speaking test"],
              rows: [
                ["Students memorise model answers.", "We just learned things by heart."],
                ["Weaker students fall behind.", "If you miss a week, you can't catch up."],
                ["Higher education should be free.", "I think university should be free."],
                ["pupils experience considerable pressure", "it gets pretty overwhelming"],
                ["to qualify as a teacher", "to become a teacher"],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "trap",
          title: "Common mistakes",
          body: [
            {
              k: "mistakes",
              rows: [
                ["I am student.", "I'm a student.", "Use a / an with jobs and roles."],
                ["I study at university year three.", "I'm in my third year at university.", "in my + year."],
                ["My major is English Teaching Pedagogy.", "I'm studying to become an English teacher.", "Explain, do not translate the name."],
                ["I'm learning at Hanoi University.", "I'm studying at Hanoi University.", "study at a university."],
              ],
            },
          ],
        },
        {
          k: "panel",
          tone: "try",
          title: "Practice",
          body: [
            {
              k: "exercise",
              id: "10.3",
              title: "Your answers",
              instr: "Answer each question in two or three sentences. Use at least one phrase from the models. Sample answers are in the key.",
              lines: true,
              items: ["What do you find difficult about your studies?", "What was your favourite subject at school?", "How could schools in your country be improved?"],
              answers: [
                "Keeping up with all my assignments, honestly. In my final year there are deadlines almost every week, so it can get pretty overwhelming.",
                "Geography. Our teacher made it really interesting, and it was the first subject that made me realise how everything in the world is connected.",
                "Class sizes, definitely. With forty-five students in a room, teachers can't give anyone individual attention, so I'd like to see smaller classes and more projects.",
              ],
            },
          ],
        },
      ],
    },
  ],
  review: [
    {
      k: "panel",
      tone: "try",
      title: "Chapter review",
      body: [
        {
          k: "exercise",
          id: "10.4",
          title: "Topic paragraph",
          instr: "Question: Some people think university education should be free for everyone. Write a body paragraph that supports this view. Use at least five words from this chapter. A model answer is in the key.",
          lines: true,
          items: ["Free university education"],
          answers: [
            "The strongest argument for free higher education is that society as a whole depends on graduates. Doctors, engineers and teachers all need university training, and everyone benefits from their work. If tuition fees are high, talented students from poorer families may never enrol, or they may have to borrow heavily to finance their degrees. Moreover, because graduates tend to earn more, they pay more income tax throughout their careers, which effectively repays the cost of their education.",
          ],
        },
      ],
    },
  ],
};
