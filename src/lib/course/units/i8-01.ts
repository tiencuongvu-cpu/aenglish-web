/** Academic IELTS Band 8+, Unit 1, "What Band 9 really means". Original material. All researchers, studies, people and data are invented. */
import type { CourseUnit } from "../types";

export const I8_01: CourseUnit = {
  level: "I8",
  no: 1,
  code: "I8-01",
  title: "What Band 9 really means",
  theme: "Talent and expertise",
  topic: "education",
  ielts: "Reading TFNG traps · Listening Part 4 · Task 2 opinion · Speaking Part 1",
  goals: [
    "explain the difference between Band 7, Band 8 and Band 9 performance in each of the four skills",
    "answer True / False / Not Given questions on a dense Passage 3 text without falling for qualifier and inference traps",
    "follow a Part 4 lecture at speed and catch corrected figures and contrasts",
    "use complex structures only where they serve meaning, and control the small systems (articles, agreement, tense) that decide Band 9",
    "speak in natural connected speech, linking and reducing sounds without losing key words",
    "write a Band 9 opinion essay with a precise, qualified position and a Task 1 report on a bar chart",
  ],

  warmup: {
    intro: "Discuss these questions in pairs. Try to give a precise answer, not a general one: say exactly what you mean and why.",
    questions: [
      "Think of someone who is outstanding at something. Do you think they were born with it, or did they build it?",
      "What do you think separates a Band 8 answer from a Band 9 answer in Speaking or Writing?",
      "Have you ever practised something for a long time without improving? Why do you think that happened?",
    ],
  },

  reading: {
    title: "Born or made? The long argument about expertise",
    lead: "Decades of research have weakened the belief that great performers are simply born gifted. They have not yet explained what talent is.",
    paras: [
      "Few ideas are as durable as the belief that outstanding performers are born rather than made. Biographies of composers and athletes routinely begin with a childhood marvel: the four-year-old who picks out melodies by ear, the schoolgirl who outruns grown adults. Such stories appeal to us partly because they are consoling. If excellence is a gift distributed at birth, then the failure of most people to achieve it requires no further explanation. Over the past half-century, however, researchers who study expertise have assembled a less flattering picture, in which what matters most is not what people start with but what they do, for how long and under what conditions. That picture has itself come under sustained attack, and the argument is far from settled.",
      "The case against innate talent rests largely on studies of practice. In one investigation that is still widely cited, the psychologist Henrik Aalto asked 180 piano students at three music colleges to reconstruct, using old diaries and interviews with their parents, how many hours they had practised alone each week since they first began lessons. Their teachers had already placed them in three groups according to their likely careers. By the age of eighteen, the most accomplished group had accumulated, on average, almost twice as many hours of solitary practice as the weakest. The differences between the groups were striking, and Aalto drew a bold conclusion from them: what we call talent, he argued, is largely practice that nobody has bothered to count.",
      "Critics were quick to point out what the averages concealed. The groups overlapped considerably: several students in the middle group had practised more than some of those in the top group, and one of the most admired pianists in the study reported a total close to the average for the weakest. Moreover, estimates of practice made years after the event are notoriously unreliable, and students who had been successful may have remembered, or presented, their childhood as more disciplined than it was. None of this showed that practice was unimportant. It did suggest, though, that Aalto's conclusion went considerably further than his data allowed.",
      "The most serious challenge came from a review of 57 studies conducted by a team led by Ruth Okonkwo. Pooling data from games, music, sport and several professions, the team estimated how much of the difference between stronger and weaker performers could be attributed to the amount of practice they had done. The answer varied by field, but it was nowhere close to the whole story: roughly a quarter in games such as chess, about a fifth in music, somewhat less in sport, and very little in professions such as programming or medicine. Okonkwo was careful to stress that these figures did not measure the value of practice for any one individual. A student who stops practising will not improve, whatever their gifts.",
      "Part of the difficulty lies in what counts as practice. Researchers in Aalto's tradition never claimed that time alone produces skill; they distinguished between simply repeating a familiar activity and deliberate practice, in which a learner works at the edge of their ability on specific weaknesses, usually under the guidance of a teacher and with immediate information about their errors. An amateur who has played the same pieces at weekends for thirty years has spent a great deal of time at the piano, but very little of it in deliberate practice. Unfortunately, deliberate practice is far harder to measure than hours, and studies that rely on hours may therefore understate its effect.",
      "Feedback, in particular, seems to separate fields in which experience produces expertise from those in which it does not. In a comparison of two groups of professionals, researchers found that hospital radiologists became markedly more accurate over their first ten years in the job, while university admissions officers, asked to predict which applicants would succeed, were scarcely more accurate after a decade than in their first year. The explanation offered was not that one group was more talented than the other. Radiologists usually learn, within days, whether a diagnosis was confirmed; admissions officers seldom find out how the students they rejected would have performed. Without that information, years of experience can produce confidence rather than skill.",
      "Nor is practice independent of the qualities it is supposed to replace. Children who find an activity easy at first tend to be praised for it, enjoy it more and therefore practise more, so that a small initial advantage can grow into a large one. Selection makes the effect stronger. In one youth football academy, 61 per cent of the players were born in the first three months of the selection year, and only 9 per cent in the last three. These children were not more gifted; they were simply older and physically more mature than team-mates born almost a year later, at an age when a few months make a visible difference. Having been selected, they then received better coaching, which in turn widened the gap.",
      "What emerges from this research is less a victory for either side than a recognition that the original question was badly framed. Asking whether talent or practice matters more is rather like asking whether the length or the width of a field contributes more to its area. Genetic differences in aptitude plainly exist, and they may limit how far some people can go in some fields. Yet those differences express themselves only through years of training, and the quality of that training depends heavily on teachers, money and luck.",
      "For teachers, the practical lesson may be to treat early promise with caution. Labelling a child as gifted at the age of eight can open doors, but it can also close them for classmates who develop later, and it may lead the child to believe that effort is a sign of weakness. The more useful question is not who has talent, but which conditions allow practice to become expertise: clear goals, honest feedback and enough time for improvement to show.",
    ],
    words: 0,
    tasks: [
      {
        kind: "tfng",
        title: "IELTS Reading: True / False / Not Given",
        instruction:
          "Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this. Band 9 traps: a statement can repeat the passage's words and still be FALSE because one qualifier (every, most, only, never) has changed; and a NOT GIVEN statement often sounds like a sensible conclusion that the passage itself never draws. Check the whole statement, word by word, against the sentence it paraphrases.",
        items: [
          { q: "Aalto's estimates of practice time were based partly on what the students' parents remembered.", answer: "TRUE" },
          { q: "In Aalto's study, every student in the top group had practised more than every student in the middle group.", answer: "FALSE" },
          { q: "Aalto later accepted that his conclusion about talent had been too strong.", answer: "NOT GIVEN" },
          { q: "Okonkwo's review found that practice accounted for most of the difference between strong and weak chess players.", answer: "FALSE" },
          { q: "The admissions officers in the comparison rarely discovered how the applicants they turned down would have done.", answer: "TRUE" },
          { q: "The football academy has since changed the way it selects young players.", answer: "NOT GIVEN" },
        ],
      },
      {
        kind: "choice",
        title: "IELTS Reading: Multiple choice",
        instruction: "Choose the correct letter, A, B or C. The right option usually paraphrases the writer's point; the wrong ones are often true in part, or go further than the text.",
        items: [
          {
            q: "What is the writer's main point in paragraph C?",
            options: [
              "Aalto's data were too unreliable to be of any use.",
              "Aalto's evidence supported a weaker claim than the one he made.",
              "Practice matters less than Aalto's critics believed.",
            ],
            answer: 1,
          },
          {
            q: "According to the writer, why may studies based on hours understate the effect of deliberate practice?",
            options: [
              "Amateurs tend to exaggerate how long they practise.",
              "Teachers rarely keep records of their students' errors.",
              "Many of the hours counted are not spent in deliberate practice.",
            ],
            answer: 2,
          },
          {
            q: "Why does the writer compare the talent-or-practice question to the length and width of a field?",
            options: [
              "to show that the two factors work together, so separating their contributions makes little sense",
              "to suggest that genetic factors are easier to measure than training",
              "to argue that practice contributes more than is generally believed",
            ],
            answer: 0,
          },
        ],
      },
      {
        kind: "gaps",
        title: "IELTS Reading: Summary completion",
        instruction: "Complete the summary. Choose NO MORE THAN TWO WORDS from the passage for each answer. Copy the words exactly; check spelling and whether the gap needs a noun or an adjective.",
        items: [
          "Researchers distinguish ordinary repetition from [[deliberate practice]], in which learners work on specific weaknesses with a teacher's guidance.",
          "Where people never learn the results of their decisions, experience may lead to [[confidence]] rather than skill.",
          "Footballers born early in the selection year were older and physically more [[mature]] than their team-mates.",
          "The writer advises teachers to treat [[early promise]] with caution.",
        ],
      },
    ],
  },

  vocab: {
    items: [
      ["innate", "adj", "present from birth, not learned", "Few linguists now believe that the ability to read is innate in the way that speech is."],
      ["aptitude", "noun", "a natural ability to learn or do something well", "Her aptitude for statistics became obvious in her first term."],
      ["accomplished", "adj", "highly skilled after long training", "He is an accomplished interpreter who works at international conferences."],
      ["accumulate", "verb", "gradually collect more and more of something", "Over two years she accumulated a folder of more than a hundred marked essays."],
      ["conceal", "verb", "hide something so that it is not seen or known", "A high average score can conceal a serious weakness in one skill."],
      ["notoriously", "adv", "in a way that is well known for being bad or difficult", "Self-reported study hours are notoriously unreliable."],
      ["attribute (to)", "verb", "say or believe that something is caused by something else", "The school attributes its improved results to smaller classes."],
      ["understate", "verb", "make something seem smaller or less important than it really is", "The official figures probably understate the number of students who study abroad."],
      ["markedly", "adv", "clearly and noticeably", "His pronunciation was markedly better after a month of recording himself."],
      ["frame (a question)", "verb", "express a question or problem in a particular way", "How a survey question is framed can change the answers people give."],
      ["criteria (sing. criterion)", "noun", "the standards used to judge something", "Each answer is judged against four criteria, not compared with other candidates."],
      ["holistic", "adj", "dealing with the whole thing rather than its separate parts", "A holistic impression is quick, but it is easily influenced by one striking feature."],
      ["calibration", "noun", "adjusting your judgement against a fixed standard so that it is accurate", "Regular calibration keeps different markers' scores close to one another."],
      ["halo effect", "noun", "when one good or bad feature changes how we judge everything else", "A confident first sentence can create a halo effect that lifts the whole essay."],
      ["register", "noun", "the level of formality in language, chosen to suit the situation", "Writing 'kids' in an academic essay is a slip of register."],
      ["idiomatic", "adj", "natural and typical of how fluent speakers express things", "Her English is idiomatic without being full of idioms."],
    ],
    practice: [
      {
        kind: "gaps",
        title: "A. Use the new words",
        instruction: "Complete each sentence with a word from the list. Change the form if you need to.",
        items: [
          "Her essays were [[markedly]] better after a month of detailed feedback.",
          "The success of the project cannot be [[attributed]] to luck alone.",
          "Figures that people report about themselves are [[notoriously]] unreliable, so treat them with caution.",
          "An average can [[conceal]] huge differences between individuals.",
          "Before marking began, the assessors held a [[calibration]] session using sample scripts.",
          "A message to a friend and a university essay need a very different [[register]].",
          "Examiners judge each answer against published [[criteria]], not against other candidates.",
          "Headline figures often [[understate]] the true cost of a problem.",
        ],
      },
      {
        kind: "choice",
        title: "B. Collocation and word form",
        instruction: "Choose the word that is precise and correct in each sentence.",
        items: [
          { q: "He showed a remarkable ___ for mathematics from an early age.", options: ["aptitude", "attitude", "altitude"], answer: 0 },
          { q: "The survey question was badly ___, so the results were hard to interpret.", options: ["formed", "framed", "built"], answer: 1 },
          { q: "Rather than scoring each criterion separately, she gave a ___ judgement of the whole essay.", options: ["whole", "wholesome", "holistic"], answer: 2 },
          { q: "Fluent listeners rarely notice ___ language; they notice when it is missing.", options: ["idiom", "idiomatic", "idiomatically"], answer: 1 },
          { q: "After fifteen years of training, she was an ___ violinist.", options: ["accomplished", "accomplishing", "accomplishment"], answer: 0 },
        ],
      },
    ],
  },

  grammar: {
    title: "Range and accuracy: from Band 7 to Band 9",
    notice:
      "Find these in the passage: what matters most is not what people start with but what they do / By the age of eighteen, the most accomplished group had accumulated / Having been selected, they then received better coaching / Nor is practice independent of the qualities it is supposed to replace / the quality of that training depends heavily on teachers, money and luck. Band 7 writers use complex structures with some errors; Band 9 writers use them flexibly and almost never slip on the small systems: articles, agreement and tense. Which word in each example would a Band 7 writer be most likely to get wrong?",
    rules: [
      ["what-clause as subject or complement (pseudo-cleft)", "what matters most is not what people start with but what they do", "moves the key contrast to the end of the sentence, where the reader notices it; once or twice in an essay is enough"],
      ["past perfect with by + a past time", "By the age of eighteen, the most accomplished group had accumulated, on average, almost twice as many hours of solitary practice as the weakest", "an action completed before a past point; Band 7 writers often use the past simple here"],
      ["perfect participle clause (Having + past participle)", "Having been selected, they then received better coaching", "shows one event before another; the subject of both parts must be the same person or thing"],
      ["negative inversion (Nor / Not only / Rarely + auxiliary + subject)", "Nor is practice independent of the qualities it is supposed to replace", "adds a further point with emphasis and links it to the last one; use it where emphasis is real, not as decoration"],
      ["agreement with the head noun in a long subject", "the quality of that training depends heavily on teachers, money and luck", "the verb agrees with quality, not with the nearest noun; general uncountable ideas (practice, talent, training in general) take no article"],
    ],
    trap: [
      { wrong: "The number of candidates who reach Band 9 are very small.", right: "The number of candidates who reach Band 9 is very small.", why: "The head noun is number (singular). Compare: A number of candidates are … , which means several candidates." },
      { wrong: "The practice is more important than the talent.", right: "Practice is more important than talent.", why: "Vietnamese has no articles, so many candidates add the to sound formal. General, uncountable ideas take no article; use the only for a specific practice or talent already identified." },
      { wrong: "Having practised for years, the competition was easy for her.", right: "Having practised for years, she found the competition easy.", why: "A participle clause takes the subject of the main clause. The competition did not practise, so the sentence 'dangles'." },
    ],
    practice: [
      {
        kind: "choice",
        title: "A. The precise form",
        instruction: "Choose the form that a Band 9 writer would use.",
        items: [
          { q: "By the time she entered the competition, she ___ for over a decade.", options: ["practised", "had been practising", "has practised"], answer: 1 },
          { q: "The range of skills that the examiners assess ___ wider than most candidates expect.", options: ["is", "are", "have been"], answer: 0 },
          { q: "___ is not how many rare words you use but how precisely you use them.", options: ["What examiners reward", "That examiners reward", "Examiners reward"], answer: 0 },
          { q: "___ the essay twice, she noticed two small article errors.", options: ["Read", "Having been read", "Having reread"], answer: 2 },
          { q: "Not only ___ more accurate, but she also spoke more naturally.", options: ["was she", "she was", "she has been"], answer: 0 },
          { q: "___ generally improves when learners receive honest feedback.", options: ["A performance", "The performance", "Performance"], answer: 2 },
        ],
      },
      {
        kind: "gaps",
        title: "B. Complete with control",
        instruction: "Complete each sentence with the correct form of the words in brackets. Use two to four words.",
        items: [
          "The strongest group [[had accumulated]] more hours by the age of eighteen than the weakest. (accumulate)",
          "Rarely [[do examiners reward]] rare words that are used imprecisely. (examiners / reward)",
          "[[Having been trained]] by an expert, he made fewer mistakes than his classmates. (train)",
          "The quality of the answers [[depends]] on the quality of the feedback. (depend)",
          "[[What surprised]] the researchers was how much the groups overlapped. (surprise)",
          "Nor [[did the data show]] that practice was unimportant. (the data / show)",
        ],
      },
      {
        kind: "open",
        title: "C. Edit the candidate's sentences",
        instruction: "Each sentence comes from a Band 7.5 essay and has one error that would stop it reaching Band 9. Write the corrected sentence.",
        items: [
          { q: "The number of people who achieve Band 9 in Writing are extremely small.", answer: "The number of people who achieve Band 9 in Writing is extremely small." },
          { q: "Having finished the test, the results were sent to me two weeks later.", answer: "Having finished the test, I received the results two weeks later." },
          { q: "Not only practice improves skill, but it also builds confidence.", answer: "Not only does practice improve skill, but it also builds confidence." },
          { q: "By the time I started university, I studied English for ten years.", answer: "By the time I started university, I had studied (or had been studying) English for ten years." },
          { q: "The talent alone cannot explain the success of the top players.", answer: "Talent alone cannot explain the success of the top players." },
        ],
      },
    ],
  },

  listening: {
    title: "IELTS Listening Part 4: How expert judges judge",
    context: "You will hear part of a lecture on the psychology of assessment, given to first-year students. In Part 4 there is no break in the middle, so read all ten questions before the lecture starts and follow the signposts (first, the second problem, which brings me to the remedies).",
    speakers: {
      Lecturer: "female, British, university lecturer in psychology, clear and lively",
    },
    script: [
      ["Lecturer", "Good morning. Last week we looked at how expertise develops. Today I want to turn the question round and ask how experts judge the performance of other people: the judges at a piano competition, the panel at a diving championship, the person marking your essay. We like to think of these judgements as objective. The research suggests they're rather more fragile than that, but also, and this is the encouraging part, that they can be made considerably more reliable."],
      ["Lecturer", "Let me start with consistency, or what researchers call inter-rater reliability. In a study at a music college that I'll call Northbridge, a panel of experienced judges listened to recordings of forty pianists. What they weren't told was that six of the recordings appeared twice, about an hour apart. You'd expect an expert to give the same performance the same mark. In fact, the two marks differed by more than a full grade in about a third of cases. Sorry, I should be precise: it was just over a quarter, twenty-seven per cent. Still a remarkable figure for people who'd been judging for an average of fifteen years."],
      ["Lecturer", "So what goes wrong? The first problem is what's known as the halo effect. One striking feature of a performance, good or bad, colours the judgement of everything else. In music, it might be a confident opening. In essay marking, studies have found that an impressive first paragraph raises the marks given to the rest of the essay, even when the later paragraphs are quite ordinary. Interestingly, the effect wasn't caused by vocabulary. You might assume that a few rare words at the start would do it, and that was the researchers' assumption too. But the strongest trigger, in one experiment, was a clear, well-organised introduction."],
      ["Lecturer", "The second problem is order. A perfectly good performance heard straight after an outstanding one tends to be marked down, and the same performance heard after a weak one is marked up. Judges are, in effect, comparing each candidate with the last one rather than with a fixed standard. Diving competitions found an elegant partial solution to this: they use several judges and discard the highest and lowest scores. That doesn't remove the bias, but it limits the damage a single judge can do."],
      ["Lecturer", "Which brings me to the remedies. The most important is the use of explicit criteria. Rather than asking 'how good was this?', which invites a holistic impression, assessors are given descriptors for separate aspects of the performance. In writing, for example, that might be the organisation of ideas, the range of vocabulary and the accuracy of grammar, and assessors score each one before arriving at an overall mark. The second remedy is calibration. Before a marking session, assessors mark a set of benchmark samples whose scores have already been agreed, and they discuss any differences. In one programme for training language assessors, a single morning of calibration reduced disagreement between markers by almost half."],
      ["Lecturer", "Now, you might ask what trained assessors actually reward once these safeguards are in place. And here the findings are, I think, quite reassuring for anyone being judged. When researchers asked experienced writing assessors to explain their highest marks, the word that came up most often wasn't 'sophisticated', and it wasn't 'advanced'. It was 'precise'. Assessors rewarded vocabulary that was exactly right for the context, a register that suited the task, and idiomatic language that sounded natural rather than memorised. What they penalised most heavily, apart from errors that obscured meaning, was language that seemed to have been inserted to impress: long, rare words used slightly wrongly, or set phrases that didn't fit."],
      ["Lecturer", "Let me give you one concrete example. In a study of two hundred scripts, essays that opened with a memorised sentence, the kind of phrase that could begin any essay on any topic, received lower marks for vocabulary, on average, than essays that started directly with the topic. The assessors weren't instructed to do this. They simply recognised the phrase for what it was."],
      ["Lecturer", "For next week, I'd like you to read the chapter on rater training, and in particular to think about one question: if experts can be inconsistent, should we rely more on automated scoring? We'll start there."],
    ],
    tasks: [
      {
        kind: "gaps",
        title: "IELTS Listening Part 4: Note completion",
        instruction: "Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Listen for the final version when a speaker corrects a figure.",
        items: [
          "Northbridge study: experienced judges heard recordings of [[forty|40]] pianists",
          "marks for the same recording differed by more than a grade in [[twenty-seven|27]] per cent of cases",
          "halo effect: an impressive first [[paragraph]] raises the marks for the rest of an essay",
          "order effect: judges compare each candidate with the [[last]] one, not with a fixed standard",
          "diving competitions [[discard]] the highest and lowest scores",
          "calibration: assessors first mark [[benchmark]] samples with agreed scores",
          "word used most often by assessors to explain their highest marks: [[precise]]",
        ],
      },
      {
        kind: "choice",
        title: "IELTS Listening Part 4: Multiple choice",
        instruction: "Choose the correct letter, A, B or C.",
        items: [
          { q: "In the essay-marking experiment, the strongest trigger of the halo effect was", options: ["a few rare words in the first lines", "a confident tone throughout", "a clear, well-organised introduction"], answer: 2 },
          { q: "What does the lecturer say about the method used in diving competitions?", options: ["It removes the order effect completely.", "It reduces the influence of any one judge.", "It allows each judge to score more quickly."], answer: 1 },
          { q: "Essays that opened with a memorised sentence", options: ["received lower vocabulary marks on average", "were marked down only when assessors were told to", "scored higher for organisation"], answer: 0 },
        ],
      },
    ],
  },

  pron: {
    title: "Features of natural connected speech",
    explain: [
      "At Band 9, examiners expect speech that flows. Fluent speakers do not say every word separately: they link a final consonant to a following vowel (look‿at‿it), and use weak forms for small grammar words: to /tə/, of /əv/, for /fə/, and /ən/.",
      "Two further changes are normal in natural speech. Elision: /t/ or /d/ between two consonants often disappears (next week /neks wiːk/, last night /lɑːs naɪt/). Assimilation: a sound changes to suit the next one (ten pounds /tem paʊndz/, good boy /ɡʊb bɔɪ/).",
      "Never force these features, and never let them swallow your key words. Vietnamese speakers often drop final consonants altogether; that is not elision. Keep final sounds in content words clear, and let only the small words and the in-between sounds relax.",
    ],
    drill: [
      "What I'm interested‿in | is how it works‿out in practice.",
      "It's a kind‿of skill | you have to work‿at.",
      "I practised for an hour‿a day | for about‿a year.",
      "I just didn't think | I'd be good‿at it.",
      "It was the first time | I'd ever played in public.",
      "Ten people came‿in | and sat‿at the back.",
      "Most people | don't notice it‿at all.",
    ],
    practice: [
      {
        kind: "choice",
        title: "Which feature of connected speech?",
        instruction: "Say each phrase aloud as a fluent speaker would. Which feature does the pronunciation in brackets show?",
        items: [
          { q: "next door (/neks dɔː/)", options: ["linking", "elision", "assimilation"], answer: 1 },
          { q: "ten pounds (/tem paʊndz/)", options: ["assimilation", "weak form", "elision"], answer: 0 },
          { q: "look at it (/lʊkətɪt/)", options: ["elision", "assimilation", "linking"], answer: 2 },
          { q: "a cup of tea (/ə kʌp əv tiː/)", options: ["weak form", "elision", "assimilation"], answer: 0 },
          { q: "good boy (/ɡʊb bɔɪ/)", options: ["linking", "assimilation", "weak form"], answer: 1 },
          { q: "last night (/lɑːs naɪt/)", options: ["weak form", "linking", "elision"], answer: 2 },
        ],
      },
    ],
  },

  speaking: {
    part1: [
      "Is there a skill you've spent a long time trying to improve?",
      "Were you particularly good at anything when you were a child?",
      "Do you prefer to learn new things by yourself or with a teacher?",
      "How do you usually react when someone criticises your work?",
    ],
    card: {
      cue: "Describe a person you know who is exceptionally good at something.",
      points: ["who the person is", "what they are good at", "how they became so skilled"],
      explain:
        "and explain what you have learned from them. In your minute, note one or two words per point and one concrete moment you saw yourself: a precise scene does more for Band 9 than a list of adjectives. In Part 1 the same principle works in miniature: a direct answer, one precise detail or reason, then stop. Do not turn Part 1 into a speech.",
    },
    notes: [
      "uncle Tuấn, watch repairer, tiny workshop near Old Quarter",
      "skill = diagnosis: listens to the tick, watches second hand",
      "not gifted; apprenticed at 16, clumsy at first",
      "teacher: same cheap watch, again and again; find source of every mistake",
      "lesson: expertise = small corrections; changed how I review tests",
    ],
    model: {
      band: "Band 9",
      text:
        "I'd like to talk about my uncle, Tuấn, who repairs mechanical watches in a tiny workshop near the Old Quarter. It's barely wider than a corridor, but people bring him watches from all over the city, some of them older than he is.\n\nWhat he's good at, essentially, is diagnosis. Plenty of repairers can replace a broken part; what's unusual about him is that he can often tell what's wrong before he's even opened the case, just by listening to the tick and watching how the second hand moves. I once watched him hold a watch to his ear for about ten seconds and say, quite casually, that someone had already tried to fix it and bent a spring in the process. He was right, of course.\n\nThe interesting thing is that he wasn't a gifted child in any obvious sense. He was apprenticed to an old repairer when he was sixteen, largely because the family needed him to earn a living, and for the first couple of years he was, by his own account, pretty clumsy. What changed things was the way he was taught. His teacher made him take apart and reassemble the same cheap watch over and over again, and every time he made a mistake, he had to work out exactly where it had come from before he was allowed to carry on. So by the time he was in his twenties, he'd seen almost every fault you could imagine.\n\nWhat I've taken from him, I suppose, is that expertise looks like instinct from the outside, but it's really thousands of small corrections that nobody else sees. It's changed the way I study, actually. When I get something wrong in a practice test now, I don't just note the right answer; I try to work out why I chose the wrong one, which is far less comfortable, but far more useful.",
    },
    part3: [
      "Do you think schools should try to identify talented children at an early age?",
      "Why do people often prefer to explain success by talent rather than by effort?",
      "Are there jobs in which experience doesn't necessarily make people better? Why?",
      "How might technology change the kind of expertise people need in the future?",
    ],
    phrases: [
      "What he's good at, essentially, is …",
      "What's unusual about her is that …",
      "The interesting thing is that …",
      "by her own account, …",
      "What I've taken from it, I suppose, is that …",
      "It's changed the way I …, actually.",
      "It depends less on … than on …",
      "That's partly true, but I'd add that …",
    ],
  },

  writing: {
    tasks: [
      {
        label: "Writing Task 2 · Opinion",
        task: 2,
        prompt:
          "Some people believe that exceptional achievement in areas such as sport, music or science depends far more on natural ability than on effort. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
        target: "290–330 words (at least 250 in the test)",
        plan: [
          { role: "Introduction", idea: "Reframe the claim and give a precise, qualified position", develop: ["largely disagree", "ability sets the limits; effort of the right kind decides where a person ends up within them"] },
          { role: "Body 1", idea: "Concede what natural ability does explain", develop: ["physical traits decide some sports: height in basketball, reach in swimming", "early ease → praise → more practice, so ability and effort are tangled"] },
          { role: "Body 2", idea: "Main reason: deliberate, uncomfortable effort", develop: ["many people repeat an activity for decades without improving", "the best work on weaknesses and seek honest criticism", "example: a chess player who studies every lost game"] },
          { role: "Conclusion", idea: "Restate exactly the same balance", develop: ["innate qualities matter at the top of some physical disciplines", "elsewhere, well-directed effort decides, and it is the factor people can control"] },
        ],
        model:
          "It is tempting to explain extraordinary achievement as the product of a gift, not least because the most celebrated performers often seem to do effortlessly what others cannot do at all. In my view, however, this account greatly overstates the role of natural ability. Ability may set the limits of what a person can achieve, but where they end up within those limits depends overwhelmingly on effort, and specifically on effort of the right kind.\n\nThere are, admittedly, fields in which innate characteristics are decisive. No amount of training will turn an adult of average height into an elite basketball player, and a long reach is a genuine advantage in swimming. Even outside sport, children who find an activity easy at the outset tend to be encouraged, enjoy it more and therefore practise more, so what later looks like talent is often a small early advantage that years of work have multiplied. Ability and effort, in other words, are not truly separable.\n\nWhat distinguishes the exceptional from the merely competent, though, is rarely raw ability. Countless people play an instrument or a game for decades without improving, because they keep repeating what they can already do. Those who reach the highest levels typically work on their weaknesses, seek out demanding teachers and expose themselves to honest criticism. A chess player who analyses every game she has lost will, over time, outstrip a more naturally gifted rival who only replays his victories. It is this deliberate and often uncomfortable effort, far more than inborn talent, that produces outstanding results.\n\nIn conclusion, I largely disagree with the view that achievement depends mainly on natural ability. Innate qualities matter at the very top of some physical disciplines, but in most fields, science and music included, sustained and well-directed effort is the decisive factor, and it is also the one factor that individuals and their teachers can actually control.",
        trap: "To what extent invites a position on a scale, not a list of both sides. A Band 8 essay often says 'both are important' and stops there; a Band 9 essay says how much each matters and why (here: ability sets limits, effort decides the outcome), and keeps exactly that balance from the first paragraph to the last. Avoid famous names and invented statistics you cannot support: a precise, plausible general example is safer and reads as more mature.",
      },
      {
        label: "Writing Task 1 · Bar chart",
        task: 1,
        prompt:
          "The bar chart below shows the average number of hours per week that students at three performance levels at a music academy spent on solo practice at the ages of 10, 14 and 18 (practice data). Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
        table: {
          caption: "Average hours of solo practice per week, by performance level and age (bar chart data)",
          head: ["Performance level", "Age 10", "Age 14", "Age 18"],
          rows: [
            ["Top level", "6", "16", "28"],
            ["Middle level", "5", "11", "17"],
            ["Lowest level", "4", "7", "9"],
          ],
        },
        target: "180–200 words (at least 150 in the test)",
        plan: [
          { role: "Intro + overview", idea: "Paraphrase; practice rose with age at every level, but a small gap at 10 became a very wide one by 18", develop: ["no figures in the overview"] },
          { role: "Body 1", idea: "Ages 10 and 14", develop: ["10: broadly similar, 6 / 5 / 4", "14: top 16, middle 11, lowest only 7"] },
          { role: "Body 2", idea: "Age 18: the widest gap", develop: ["top 28: more than four times its figure at 10, two hours more than the other two combined (17 + 9)", "lowest: up by only 5 hours over eight years"] },
        ],
        model:
          "The bar chart compares the average weekly time that students at three performance levels in a music academy spent practising alone at the ages of 10, 14 and 18.\n\nOverall, practice time rose with age at every level, but it rose far faster among the strongest students, so that a modest difference at the age of 10 had become a very wide gap by 18.\n\nAt the age of 10, the three groups practised for broadly similar amounts of time: 6 hours a week for the top-level students, 5 for the middle level and 4 for the lowest. By the age of 14, however, the top group's figure had increased to 16 hours, compared with 11 for the middle group and only 7 for the lowest.\n\nThe divergence was greatest at 18. Top-level students were then practising for 28 hours a week, more than four times their figure at the age of 10 and two hours more than the other two groups combined, which recorded 17 and 9 hours respectively. Practice among the lowest-level students, by contrast, had risen by only 5 hours over the eight-year period.",
      },
    ],
  },

  study: {
    grammar: [
      ["pseudo-cleft (what-clause)", "what matters most is not what people start with but what they do", "puts the key contrast at the end, where the reader notices it"],
      ["perfect participle clause", "Having been selected, they then received better coaching", "the same subject in both parts; one event before another"],
      ["negative inversion for cohesion", "Nor is practice independent of the qualities it is supposed to replace", "adds a further point with emphasis and links it to the last one"],
      ["agreement with the head noun", "the quality of that training depends heavily on teachers, money and luck", "the verb agrees with quality, not with training"],
    ],
    vocab: [
      ["innate", "present from birth"],
      ["aptitude", "a natural ability to learn something"],
      ["attributed", "said to be caused by"],
      ["notoriously", "well known for being bad or difficult"],
      ["markedly", "clearly and noticeably"],
      ["calibration", "adjusting your judgement against a fixed standard"],
      ["register", "the level of formality of language"],
      ["idiomatic", "natural, as a fluent speaker would say it"],
    ],
    phrases: [
      "far from settled",
      "come under sustained attack",
      "drew a bold conclusion",
      "went considerably further than his data allowed",
      "nowhere close to the whole story",
      "at the edge of their ability",
      "treat early promise with caution",
      "colours the judgement of everything else",
    ],
    sentences: [
      "Without that information, years of experience can produce confidence rather than skill.",
      "Ability may set the limits of what a person can achieve, but where they end up within those limits depends overwhelmingly on effort, and specifically on effort of the right kind.",
      "expertise looks like instinct from the outside, but it's really thousands of small corrections that nobody else sees.",
    ],
  },

  review: [
    {
      kind: "gaps",
      title: "Unit review",
      instruction: "Complete the sentences. Use one or two words in each gap.",
      items: [
        "By the end of the study, the top group [[had accumulated]] far more hours than the others.",
        "[[What]] examiners reward is precision, not rarity.",
        "[[Nor]] does experience always lead to expertise.",
        "[[Having]] marked the benchmark scripts, the assessors began the real session.",
        "The number of candidates who reach Band 9 [[is]] small.",
        "Figures that people report about themselves are [[notoriously]] unreliable.",
        "An impressive opening can create a [[halo]] effect.",
        "A chat with friends and a formal essay require a different [[register]].",
        "Very little of the difference could be [[attributed]] to practice.",
      ],
    },
  ],

  vnTip:
    "Từ Band 7.5 lên Band 9, vấn đề hiếm khi là thiếu cấu trúc phức tạp mà là những lỗi nhỏ lặp đi lặp lại: thêm \"the\" trước danh từ chung (\"the society\", \"the talent\"), chia động từ theo danh từ gần nhất thay vì danh từ chính (\"The number of students … are\"), và những câu mở bài học thuộc lòng mà giám khảo nhận ra ngay. Sau mỗi bài viết, hãy dành năm phút chỉ để soát đúng ba lỗi này. Khi nói, hãy nối phụ âm cuối với nguyên âm của từ sau (\"look‿at it\"), nhưng đừng nuốt mất phụ âm cuối của từ khóa: nối âm khác với bỏ âm.",
};
