/** Chapter workshops for Writing Task 2. Original material written for Aenglish. See ./types.ts. */
import type { ErrorItem, Workshop } from "./types";

const T2_TEACHER = (warm: string, focus: string): Workshop["teacher"] => [
  ["0–10", "Warm-up", `${warm} Pairs underline the key words of the question and say exactly what it asks them to do.`],
  ["10–30", "The ladder", "Give out the Band 6, 7 and 8 essays without their bands. Groups rank them, then compare the introductions and one body paragraph of each. Reveal the bands and the examiner's notes; ask what single change lifts each essay a band."],
  ["30–40", "Errors", "Students correct the error sentences alone, then compare. Ask each student to choose the two mistakes they make most often and write them in their error log."],
  ["40–50", "Plan", `Students complete the planning frame for the 'Your turn' question in 7 minutes. ${focus}`],
  ["50–80", "Write", "Students write the essay in 30 minutes (40 minutes in the exam includes planning). The sentence bank may be open in the first two weeks only."],
  ["80–90", "Self-check and homework", "Students tick the self-check list and underline their position in the introduction and conclusion. Homework: rewrite one body paragraph after reading Model answer A, then write a second essay from the chapter, timed."],
].map(([time, stage, what]) => ({ time, stage, what }));

/** Mistakes that appear in every kind of essay; each chapter adds its own. */
const COMMON: ErrorItem[] = [
  { wrong: "Nowadays, with the development of society, technology is more and more popular.", right: "(Begin with the topic of the question itself.)", why: "A memorised opening that could start any essay says nothing; examiners notice it." },
  { wrong: "In my opinion, I think that …", right: "In my view, … / I believe that …", why: "'In my opinion' and 'I think' say the same thing: use one." },
  { wrong: "Children can learn many knowledge at school.", right: "Children can gain a great deal of knowledge at school.", why: "'Knowledge' is uncountable: much / a great deal of, not many." },
];

export const TASK2_WORKSHOPS: Record<string, Workshop> = {
  opinion: {
    ladder: [
      {
        band: 6,
        text: "Nowadays, technology is developing very fast and computers are used everywhere. Some people think schools should stop teaching handwriting and teach typing instead. I partly agree with this opinion.\n\nOn the one hand, typing is very important in modern life. Most people use computers at work and they need to type quickly. If students can type fast, they can do their homework faster and find a job easier. Moreover, many exams are on the computer now so typing is necessary.\n\nOn the other hand, handwriting is also important. When children write by hand, they can remember words better. Also, sometimes there is no computer, for example when the electricity is cut or when we write a letter. Handwriting is also a part of our culture and we should keep it.\n\nIn conclusion, typing and handwriting are both important. Schools should teach both of them for students.",
        notes: [
          "Addresses the question, but the position ('partly agree') is not developed consistently and the conclusion does not match it clearly.",
          "Clear paragraphs and linking ('On the one hand', 'Moreover'), but ideas are listed rather than developed.",
          "Adequate but general ('very important', 'faster', 'easier'); some errors ('find a job easier').",
          "Mix of simple and complex sentences; errors do not stop communication.",
        ],
        lift: "Take one clear position in the introduction, keep it to the end, and develop each main idea with an explanation and an example instead of adding more ideas.",
      },
      {
        band: 7,
        text: "Some people believe that schools should replace handwriting lessons with keyboard training, since most writing today is done on computers. Although I accept that typing is an essential skill, I disagree that it should replace handwriting completely.\n\nThe main reason is that handwriting helps young children learn. When children form letters with a pen, they have to concentrate on the shape and order of the letters, which helps them remember how words are spelt. For example, a child who copies out new vocabulary is likely to remember it longer than a child who simply types it. Removing handwriting could therefore make it harder for children to learn to read and spell.\n\nOn the other hand, it is true that typing is necessary in the modern world. Almost every job requires people to use a computer, and many tests are now taken online. However, this does not mean that handwriting must disappear. Schools could teach handwriting in the early years and introduce typing lessons later, so that children have both skills.\n\nIn conclusion, while keyboard skills are important, schools should teach them in addition to handwriting rather than instead of it.",
        notes: [
          "Clear position throughout; main ideas are relevant and extended, with a supporting example.",
          "Logical organisation; the concession is handled well ('However, this does not mean').",
          "Sufficient range with some less common items ('concentrate', 'essential'), mostly precise.",
          "Variety of complex structures; frequent error-free sentences.",
        ],
        lift: "Develop the ideas more fully (why the slow, physical process helps memory; when typing should start) and use more precise, less common vocabulary.",
      },
      {
        band: 8,
        text: "With most writing now produced on screens, some argue that handwriting lessons have become unnecessary and that schools should teach keyboard skills instead. While typing is undeniably essential, I disagree that it should replace handwriting, because writing by hand plays an important part in how children learn.\n\nThe strongest argument for keeping handwriting is its effect on memory. Forming each letter by hand forces a child to slow down and notice the shape of letters and the order in which they appear, and this physical effort helps words stay in the mind. A young pupil who writes out a list of spelling words is therefore likely to remember them better than one who taps them on a tablet. Abandoning handwriting would thus remove a valuable learning tool rather than an outdated habit.\n\nAdmittedly, schools cannot ignore typing. The vast majority of adult writing, from emails to reports, is done on a keyboard, and many examinations are now computer-based, so slow typists may be disadvantaged. Yet this is an argument for adding keyboard skills to the curriculum, not for removing handwriting. Children could master handwriting in their first years at school and begin touch-typing at around nine, leaving school with both abilities.\n\nIn conclusion, although typing is indispensable today, it should complement handwriting rather than replace it, since writing by hand supports much of the learning that follows.",
        notes: [
          "Fully addresses the question with a well-developed, consistent position.",
          "Ideas sequenced logically; paragraphing and referencing are skilful.",
          "Wide, precise vocabulary ('undeniably', 'disadvantaged', 'complement'), with natural collocations.",
          "Wide range of structures, the majority error-free.",
        ],
        lift: "Make the examples sharper and the final link complete, as the Band 9 model does ('the learning that every other skill depends on').",
      },
    ],
    errors: [
      ...COMMON,
      { wrong: "I partly agree and partly disagree with this statement because both sides have advantages.", right: "While I accept that typing is essential, I disagree that it should replace handwriting.", why: "A partial view is fine, but say exactly which part you agree with." },
      { wrong: "Typing is important. Because most jobs use computers.", right: "Typing is important because most jobs require computers.", why: "A 'because' clause cannot stand alone as a sentence." },
      { wrong: "Handwriting help children to remember.", right: "Handwriting helps children remember.", why: "Third-person -s; 'help + verb' is more natural." },
      { wrong: "Students can type more faster than write.", right: "Students can type faster than they can write.", why: "No 'more' with a one-syllable comparative." },
      { wrong: "In conclusion, typing and handwriting both have pros and cons.", right: "In conclusion, typing should complement handwriting rather than replace it.", why: "The conclusion must repeat your position, not stay neutral." },
      { wrong: "The government should force all schools teach typing.", right: "The government should require all schools to teach typing.", why: "'Force / require + object + to + verb'." },
      { wrong: "If schools stop teaching handwriting, children will lose their culture.", right: "(Explain the link or leave it out.)", why: "An overgeneralised claim with no explanation weakens Task Response." },
    ],
    frame: [
      { step: "1. Read the question", prompt: "Topic: …   Opinion asked: to what extent do you agree?   Key word that limits it (e.g. 'instead'): …" },
      { step: "2. Your position", prompt: "One sentence: I agree / disagree / agree only that … because …" },
      { step: "3. Body 1: main reason", prompt: "Point → explanation (why?) → example (who, where, what happens?) → link back to the question." },
      { step: "4. Body 2: concession or second reason", prompt: "The other side in one sentence → why it does not change your view (or a second reason, developed the same way)." },
      { step: "5. Conclusion", prompt: "Repeat the position in new words + the main reason. No new ideas." },
    ],
    bank: [
      { job: "Introduction", items: ["Some argue that …, since …", "While I accept that …, I disagree that it should …, because …", "I strongly agree with this view, for two main reasons."] },
      { job: "Developing a point", items: ["The strongest reason to … is …", "This is because …, which means that …", "A child who … is therefore likely to … than one who …"] },
      { job: "Concession", items: ["Admittedly, …", "It would be unrealistic to ignore …", "However, this is an argument for …, not for …"] },
      { job: "Conclusion", items: ["In conclusion, although …, it should … rather than …, since …", "For these reasons, I firmly believe that …"] },
    ],
    teacher: T2_TEACHER("Write the statement on the board and ask students to stand on an 'agree – disagree' line.", "Check that every plan has a one-sentence position and an example for the main reason."),
  },

  discussion: {
    ladder: [
      {
        band: 6,
        text: "Nowadays, many people go to university. Some people think that university should be free but other people think students should pay. In this essay I will discuss both views and give my opinion.\n\nSome people think students should pay. This is because they will get a good job and a high salary after they graduate. So they should pay for their education. Also, if they pay money, they will study harder.\n\nOther people think university should be free. Education is very important for the country. If university is free, poor students can also study. The country will have more doctors, engineers and teachers. This is good for everyone.\n\nIn my opinion, I think university should be free because education is a right of everyone and it helps the country develop.",
        notes: [
          "Both views discussed and an opinion given, but ideas are brief and the opinion appears only at the end.",
          "Organisation is clear, but many short sentences with simple links ('So', 'Also').",
          "Limited range ('good job', 'very important'); little topic vocabulary.",
          "Mainly simple sentences; few errors but little variety.",
        ],
        lift: "State your opinion in the introduction and extend each view with an explanation and a concrete example.",
      },
      {
        band: 7,
        text: "There is ongoing debate about whether university education should be funded by the government or by students themselves. While some believe that graduates should pay because they benefit personally, I would argue that higher education should be free.\n\nThose who support tuition fees argue that a degree is a personal investment. Graduates usually earn much more than people without degrees, so it seems fair that they should pay for the education that leads to these higher salaries. In addition, paying fees may make students more serious about their studies, as they do not want to waste money.\n\nHowever, I believe that society as a whole benefits from university graduates. Doctors, engineers and teachers all need a degree, and their work improves life for everyone. If fees are high, talented students from poor families may decide not to study, which is a loss for the whole country. Moreover, graduates pay higher taxes during their careers, so in a way they repay the cost of their education.\n\nIn conclusion, although there are some reasonable arguments for tuition fees, I believe free university education is better for both individuals and society.",
        notes: [
          "Both views presented and the opinion is clear from the introduction; ideas are relevant and extended.",
          "Logically organised, with a range of cohesive devices, some slightly mechanical.",
          "Good range of topic vocabulary ('tuition fees', 'personal investment').",
          "Complex sentences used accurately in most cases.",
        ],
        lift: "Give the other side a stronger, more specific example and connect the two views directly (the 'fairness' argument answered by the tax point).",
      },
      {
        band: 8,
        text: "Whether higher education should be financed by the state or by students is a divisive question. Although some argue that graduates should bear the cost because they gain most from their degrees, I believe university should be free, as its benefits reach far beyond the individual.\n\nSupporters of tuition fees raise a legitimate point about fairness. Graduates typically earn substantially more over their lifetimes, so a degree can be regarded as a personal investment that pays for itself. On this view, it seems unjust for a shop assistant who never attended university to fund, through taxes, the education of a future surgeon who will earn many times more. Fees, they add, also encourage students to value their studies.\n\nNevertheless, this argument underestimates how much society relies on graduates. Everyone, including that shop assistant, depends on trained doctors, engineers and teachers. Fees also deter able students from low-income families, who are understandably reluctant to take on heavy debts, and every such student who gives up represents lost talent for the nation. Furthermore, the fairness problem is largely self-correcting: because graduates earn more, they pay more income tax, effectively repaying the cost of their degrees over time.\n\nIn conclusion, while asking graduates to pay has a certain logic, free higher education is the fairer and more productive policy, since it widens opportunity and serves society as a whole.",
        notes: [
          "Both views fully developed; the opinion is clear and sustained.",
          "Excellent progression; the example in paragraph 2 is reused to answer it in paragraph 3.",
          "Wide, precise and natural ('divisive', 'deter', 'self-correcting').",
          "Wide range of structures, virtually error-free.",
        ],
        lift: "Add one more vivid, specific consequence (a talented student who does not study medicine) to make the support fully extended.",
      },
    ],
    errors: [
      ...COMMON,
      { wrong: "In this essay, I will discuss both views and give my opinion.", right: "While some argue that …, I believe that …", why: "Announcing what you will do wastes words; state your position instead." },
      { wrong: "Some people think students should pay. Other people think it should be free.", right: "Those who support tuition fees argue that …", why: "Show who holds the view and why, in a more academic way." },
      { wrong: "On the one hand … On the other hand … In my opinion …", right: "Put your opinion in the introduction, the paragraph you agree with, and the conclusion.", why: "Your view must be clear throughout, not only at the end." },
      { wrong: "Graduates earn more money than non-graduate.", right: "Graduates earn more than people without degrees.", why: "A singular countable noun needs an article; 'non-graduates' is also possible." },
      { wrong: "If university is free, the government will be lack of money.", right: "If university is free, the government will have less money for other services.", why: "'Lack' is a verb (lack money) or a noun (a lack of); not 'be lack of'." },
      { wrong: "Education is the right of everyone person.", right: "Education is everyone's right.", why: "'Every person' or 'everyone', not both." },
      { wrong: "Students who pay fees will study hard, so free university is bad.", right: "(Weigh the point, don't jump to a conclusion.)", why: "One reason alone does not prove a whole view." },
    ],
    frame: [
      { step: "1. Read the question", prompt: "View A: …   View B: …   Task: discuss both + give your opinion." },
      { step: "2. Your position", prompt: "Which view do you support (or which parts of each)? One sentence." },
      { step: "3. Body 1: the view you agree with less", prompt: "Why people hold it → explanation → example." },
      { step: "4. Body 2: the view you support", prompt: "Why it is stronger → explanation → example → answer the other side if you can." },
      { step: "5. Conclusion", prompt: "Both views in a clause + your position and main reason." },
    ],
    bank: [
      { job: "Introduction", items: ["Whether … or … is a question that divides opinion.", "Although some argue that …, I believe that …, as …"] },
      { job: "Presenting a view", items: ["Those who support … make a reasonable point about …", "From this perspective, it seems unjust that …", "Supporters of … also point out that …"] },
      { job: "Answering it", items: ["However, this argument overlooks …", "Nevertheless, this view underestimates …", "The problem of … largely solves itself, because …"] },
      { job: "Conclusion", items: ["In conclusion, although there is some logic in …, I believe … is the better policy, since …"] },
    ],
    teacher: T2_TEACHER("Give pairs one minute each to argue View A and View B.", "Check that the opinion appears in the introduction and is the subject of Body 2."),
  },

  advantages: {
    ladder: [
      {
        band: 6,
        text: "Nowadays, many countries let children learn a foreign language from primary school. This has both advantages and disadvantages, which I will discuss in this essay.\n\nThe first advantage is children can learn faster when they are young. They can copy the pronunciation well. Another advantage is they have more time to learn the language before they finish school. So their English will be better.\n\nHowever, there are also some disadvantages. Many teachers in primary schools cannot speak English well, so they teach wrong pronunciation. Also, children have to study many subjects, so learning a foreign language makes them tired and stressed.\n\nIn conclusion, learning a foreign language at primary school has advantages and disadvantages. I think the advantages are more than the disadvantages.",
        notes: [
          "Covers both sides, but the question asks whether advantages outweigh disadvantages, and the answer only appears at the very end.",
          "Clear paragraphing, but linking is repetitive ('another advantage is').",
          "Adequate but simple ('learn faster', 'tired and stressed').",
          "Some complex sentences; errors with clause structure ('The first advantage is children can …').",
        ],
        lift: "Answer 'outweigh?' in the introduction and explain why the advantages are more important, not just that they exist.",
      },
      {
        band: 7,
        text: "In many countries, children now start learning a foreign language in primary school rather than waiting until secondary school. In my view, the benefits of this policy outweigh the drawbacks.\n\nThe main advantage is that young children learn to speak a new language more naturally. At six or seven, children are good at imitating sounds, so they often develop better pronunciation than older learners. They are also less shy: young pupils are happy to sing and repeat words aloud, while teenagers are often too worried about making mistakes in front of their friends.\n\nHowever, there are some disadvantages. Many primary schools do not have teachers who speak the language well, and lessons may focus too much on grammar, which young children find boring. In addition, time spent on a foreign language may reduce time for other important subjects such as maths. These problems are real, but they can be solved by training teachers and making lessons short and enjoyable.\n\nIn conclusion, although early language teaching needs good teachers and suitable methods, I believe its advantages are greater than its disadvantages.",
        notes: [
          "Clear position from the start; both sides developed and weighed.",
          "Logical, with a good final sentence in Body 2 that weighs the problems.",
          "Good range for the topic ('imitating', 'drawbacks'), mostly precise.",
          "Variety of complex structures with few errors.",
        ],
        lift: "Explain more fully why the disadvantages are less important (they concern how, not when, the language is taught).",
      },
      {
        band: 8,
        text: "A growing number of countries now introduce a foreign language in the early years of primary school instead of at secondary level. Although this approach can fail if it is poorly delivered, I believe its advantages clearly outweigh its disadvantages.\n\nThe most significant benefit is that young children acquire spoken language with remarkable ease. Six- and seven-year-olds are natural mimics, which helps them develop more accurate pronunciation than learners who start in their teens. Equally important, they are not yet self-conscious: a class of young children will happily sing, play games and repeat phrases aloud, whereas many adolescents hardly speak for fear of embarrassment. An early start therefore builds confidence before shyness sets in and provides years of extra practice.\n\nThe chief drawback is that early lessons can be ineffective if they are badly taught. Many primary schools lack fluent teachers, and grammar-heavy lessons can confuse and bore young learners. Some also worry that the time involved reduces literacy and numeracy in the mother tongue. Crucially, however, these are problems of method rather than timing, and they can be addressed through teacher training and short, playful lessons focused on listening and speaking.\n\nIn conclusion, provided that schools invest in suitable teachers and methods, starting a foreign language at primary school offers benefits that far exceed its drawbacks.",
        notes: [
          "Fully answers 'outweigh?' with a well-supported, consistent view.",
          "Skilful organisation; the key weighing point is clearly signalled ('Crucially, however').",
          "Wide and precise ('natural mimics', 'self-conscious', 'method rather than timing').",
          "Wide range of structures, error-free.",
        ],
        lift: "Make the weighing point as concrete as the benefits (what a well-run early lesson looks like), as the Band 9 model does.",
      },
    ],
    errors: [
      ...COMMON,
      { wrong: "This has both advantages and disadvantages, which I will discuss.", right: "In my view, the benefits of this clearly outweigh the drawbacks.", why: "The question asks you to weigh them: give the answer in the introduction." },
      { wrong: "The first advantage is children can learn faster.", right: "The first advantage is that children learn faster.", why: "'The advantage is that + clause'." },
      { wrong: "The advantages are more than the disadvantages.", right: "The advantages outweigh the disadvantages.", why: "Use 'outweigh' or 'are greater than'." },
      { wrong: "Learning English make children tired.", right: "Learning English can make children tired.", why: "Gerund subjects are singular (makes); 'can' avoids overgeneralising." },
      { wrong: "Children can improve their pronounce.", right: "Children can improve their pronunciation.", why: "Word form: pronounce (verb), pronunciation (noun)." },
      { wrong: "Teachers teach wrong pronunciation for students.", right: "Teachers may teach students incorrect pronunciation.", why: "'Teach someone something'; 'incorrect' is more academic than 'wrong'." },
      { wrong: "There are many disadvantages such as stress, tired, cost.", right: "There are drawbacks such as stress, fatigue and cost.", why: "Items in a list need the same form (all nouns)." },
    ],
    frame: [
      { step: "1. Read the question", prompt: "The change or trend: …   Question: do the advantages outweigh the disadvantages?" },
      { step: "2. Your answer", prompt: "Yes / no, and the reason in a few words: '… because …'" },
      { step: "3. Body 1: the stronger side", prompt: "Main advantage (or disadvantage) → explanation → example." },
      { step: "4. Body 2: the weaker side, weighed", prompt: "The other side → why it matters less (can be solved, affects few people, is short-term …)." },
      { step: "5. Conclusion", prompt: "Repeat your answer with the condition or main reason." },
    ],
    bank: [
      { job: "Introduction", items: ["Although this policy can cause problems if …, I believe its advantages clearly outweigh its disadvantages.", "In my view, the drawbacks of this trend are more significant than its benefits."] },
      { job: "Advantages", items: ["The greatest benefit of … is that …", "Just as importantly, …", "… therefore allows … to …"] },
      { job: "Weighing", items: ["However, these are problems of how … rather than of when …", "Crucially, these drawbacks can be addressed by …", "These disadvantages are real, but they affect only …"] },
      { job: "Conclusion", items: ["In conclusion, provided that …, the advantages of … far exceed the drawbacks."] },
    ],
    teacher: T2_TEACHER("Groups list as many advantages and disadvantages as they can in 3 minutes, then choose the strongest of each.", "Check that each plan says which side is stronger and why the weaker side matters less."),
  },

  problem: {
    ladder: [
      {
        band: 6,
        text: "Nowadays, cheating in exams is a big problem in many schools. There are many causes and solutions for this problem.\n\nThere are some reasons why students cheat. Firstly, technology makes it easy. Students can use their phone to search the answer on the internet. Secondly, students have a lot of pressure from their parents and they want to get high marks. Thirdly, some students are lazy and do not want to study.\n\nThere are some solutions for this problem. Firstly, schools should not let students bring phones into the exam room. Secondly, teachers should check the homework carefully. Thirdly, students who cheat should be punished strictly.\n\nIn conclusion, cheating is happening because of technology and pressure. Schools and teachers should do many things to stop it.",
        notes: [
          "Both parts addressed, but causes and solutions are listed, not developed, and solutions are not linked to the causes.",
          "Clear structure, but 'Firstly / Secondly / Thirdly' is mechanical.",
          "Limited range; some errors ('search the answer').",
          "Simple and compound sentences; generally accurate.",
        ],
        lift: "Choose two causes, explain each fully, and offer solutions that clearly answer those causes.",
      },
      {
        band: 7,
        text: "Cheating appears to be increasing in schools and universities, as students use technology to copy work or find answers. This essay will examine the main causes of this trend and suggest how it can be reduced.\n\nThe main reason for the rise in cheating is that technology has made it much easier. Students can now find complete essays online or use artificial intelligence to produce them in seconds, and a hidden phone can give access to answers during a test. Another reason is pressure. Because exam results often decide which university a student attends, some students feel that cheating is the only way to succeed.\n\nTo solve this problem, schools should change how they assess students. For example, important essays could be written in class, and students could be asked to explain their work in a short conversation with the teacher, which would show whether they really understand it. Schools could also reduce pressure by giving marks for several assignments instead of one final exam. Finally, students should be taught why honesty is important.\n\nIn conclusion, cheating is rising because it is easier and because students are under pressure, but changes to assessment can help to prevent it.",
        notes: [
          "Both parts addressed with relevant, extended ideas; solutions match the causes.",
          "Logical organisation; some reliance on simple sequencers ('Finally').",
          "Good topic vocabulary ('assess', 'assignments').",
          "A range of complex structures, mostly accurate.",
        ],
        lift: "Show the link between causes and solutions explicitly and develop the best solution in more depth (why it works).",
      },
      {
        band: 8,
        text: "Teachers in many countries report that cheating has become easier and more common, as students turn to phones, websites and artificial intelligence for answers. This trend reflects both greater opportunity and greater pressure, and I believe it is best tackled by changing assessment rather than simply catching offenders.\n\nThe most obvious cause is that technology has made cheating almost effortless. Whereas copying once meant finding a book and rewriting it by hand, an essay can now be downloaded or generated in seconds, and a concealed phone offers answers mid-exam. At the same time, students face intense pressure, since a single result may decide their university place or scholarship. When the stakes are this high, some persuade themselves that cheating is justified. Many tasks are also easy to copy because they ask for standard information already available online.\n\nSince cheating is driven by opportunity and pressure, effective solutions must reduce both. Teachers can design tasks that are hard to fake: writing key pieces in class, submitting plans and drafts, or explaining answers orally, which quickly reveals whether students understand their own work. Spreading marks across several assignments would lower the pressure of a single exam, and clear, consistent consequences, together with lessons on why honesty matters, would reinforce the message.\n\nIn conclusion, cheating is rising because technology makes it easy and exams carry high stakes, and redesigning assessment is the most effective way to prevent it.",
        notes: [
          "Fully addresses both questions; causes and solutions are explicitly linked and well extended.",
          "Skilful progression ('Since cheating is driven by …, solutions must …').",
          "Wide and precise ('concealed', 'offenders', 'reinforce').",
          "Wide range, error-free.",
        ],
        lift: "Add one more concrete detail for the solutions (tasks based on personal reflection or local research), as the Band 9 model does.",
      },
    ],
    errors: [
      ...COMMON,
      { wrong: "There are many causes and solutions for this problem.", right: "This trend is driven by … and …, and it can best be tackled by …", why: "Give the main cause and solution in the introduction." },
      { wrong: "Firstly … Secondly … Thirdly … Firstly … Secondly …", right: "The most obvious reason … At the same time … In addition …", why: "Vary the linking and develop fewer points." },
      { wrong: "Students search the answer on internet.", right: "Students search for answers on the internet.", why: "'Search for' something; 'the internet'." },
      { wrong: "Cheating is happened more often.", right: "Cheating happens more often. / Cheating is happening more often.", why: "'Happen' cannot be passive." },
      { wrong: "The government should punish strictly the students.", right: "Schools should punish students who cheat strictly.", why: "Don't put an adverb between a verb and its object." },
      { wrong: "Students should be educated about the important of honesty.", right: "Students should be taught why honesty is important.", why: "Word form: importance (noun), important (adjective)." },
      { wrong: "To solve this problem, I suggest some solutions as follow.", right: "Because cheating is encouraged by …, solutions should …", why: "Link the solutions to the causes instead of announcing a list." },
    ],
    frame: [
      { step: "1. Read the question", prompt: "The problem: …   Part 1: causes (why?)   Part 2: solutions (what can be done?)" },
      { step: "2. Thesis", prompt: "Main cause(s) + the best solution, in one sentence." },
      { step: "3. Body 1: causes", prompt: "Cause 1 → explanation → example.   Cause 2 → explanation." },
      { step: "4. Body 2: solutions", prompt: "A solution for each cause → how it works → who does it." },
      { step: "5. Conclusion", prompt: "Causes and solutions in one sentence each." },
    ],
    bank: [
      { job: "Introduction", items: ["This trend is driven by both … and …, and I believe it is best tackled by …"] },
      { job: "Causes", items: ["The most obvious reason for the increase is that …", "At the same time, many … face intense pressure to …", "When the stakes are this high, …"] },
      { job: "Solutions", items: ["Because … is encouraged by … and …, solutions should reduce both.", "The most effective approach would be to …", "This would … , which would quickly reveal whether …"] },
      { job: "Conclusion", items: ["In conclusion, … is increasing because …, and it can be prevented most effectively by …"] },
    ],
    teacher: T2_TEACHER("Ask: 'Have you ever seen someone cheat? Why did they do it?' Collect causes on the board.", "Check that each solution answers one of the causes in Body 1."),
  },

  "two-part": {
    ladder: [
      {
        band: 6,
        text: "Nowadays, many young people go to university instead of learning a job like electrician or plumber. This essay will explain why and if it is good or bad.\n\nThere are many reasons for this. Firstly, university is more respected in society. Parents want their children to have a degree. Secondly, people think that if they have a degree, they will earn more money. Thirdly, working as a plumber is hard and dirty.\n\nIn my opinion, this is a negative development. There are not enough electricians and plumbers. So when we need them, we have to wait a long time. Also, many students graduate from university but they cannot find a job.\n\nIn conclusion, young people choose university because it is respected and they can earn more money. I think this is negative.",
        notes: [
          "Both questions answered, but ideas are listed with little explanation.",
          "Clear paragraphs for each question; repetitive sequencers.",
          "Limited and informal ('hard and dirty').",
          "Mostly simple sentences; few errors.",
        ],
        lift: "Explain the main reason in depth (where does the status come from?) and give the consequences a clear example.",
      },
      {
        band: 7,
        text: "In many countries, more young people choose to study at university than to train for practical jobs such as plumbing or electrical work. I believe this is mainly due to social status, and that it is a negative trend.\n\nThe main reason is that a university degree is seen as more prestigious than vocational training. Many parents believe that manual work is only for students who did badly at school, so they encourage their children to apply to university. Schools also want more of their students to go to university, because this makes the school look successful. In addition, many young people believe that a degree always leads to a higher salary.\n\nI think this trend is negative for two reasons. First, it causes a shortage of skilled workers, so people often have to wait a long time for an electrician or a plumber. Second, there are more graduates than graduate jobs, which means that many young people finish university with debts and then work in jobs that do not need a degree.\n\nIn conclusion, young people prefer university because of its higher status, but this trend creates problems for both individuals and the economy.",
        notes: [
          "Both questions answered with a clear position; ideas extended.",
          "Well organised; the answer to each question has its own paragraph.",
          "Good range ('prestigious', 'vocational', 'shortage').",
          "Complex sentences used with good control.",
        ],
        lift: "Strengthen the contrast with a specific comparison (a graduate in debt versus an electrician of the same age earning well).",
      },
      {
        band: 8,
        text: "In many societies, a university degree is regarded as the obvious path after school, while vocational courses for trades such as plumbing attract far fewer applicants. This preference stems largely from social status, and I consider it a negative development for young people and the economy alike.\n\nThe principal reason is the prestige of university. In many cultures, a degree is equated with intelligence and success, whereas manual trades are unfairly associated with academic failure. Parents therefore push their children towards university, and schools reinforce the pattern by measuring their success through university admissions. Young people are also influenced by the belief that any degree guarantees a higher income, even though this is far from true for every subject.\n\nThis trend is damaging in two respects. First, it creates shortages of skilled tradespeople: in many cities, households now wait weeks for an electrician, and construction projects are delayed. Second, it produces more graduates than there are graduate-level jobs, so many leave university burdened with debt only to work in roles that require no degree, while a qualified plumber of the same age may already be earning a comfortable, debt-free living.\n\nIn conclusion, young people favour university mainly because of its status, but this preference is harmful, since it leaves the economy short of skilled workers and many graduates underemployed.",
        notes: [
          "Fully addresses both questions with well-developed support.",
          "Skilful sequencing and clear signalling ('in two respects').",
          "Wide, precise vocabulary ('equated with', 'underemployed').",
          "Wide range of structures, error-free.",
        ],
        lift: "Draw the final link between the two harms, as the Band 9 model does ('wasting both talent and money').",
      },
    ],
    errors: [
      ...COMMON,
      { wrong: "This essay will explain why and if it is good or bad.", right: "This is mainly due to …, and I believe it is a negative development.", why: "Answer both questions briefly in the introduction." },
      { wrong: "Working as a plumber is hard and dirty.", right: "Manual trades are often wrongly seen as low-status.", why: "Avoid informal, judgemental language; keep an academic tone." },
      { wrong: "Many student cannot find job after graduated.", right: "Many students cannot find a job after graduating.", why: "Plural 'students'; 'a job'; 'after + -ing'." },
      { wrong: "It is a negative development because it has many disadvantages.", right: "It is negative because it creates shortages of skilled workers.", why: "Name the specific effect." },
      { wrong: "Vocational training is not as popular like university.", right: "Vocational training is not as popular as university.", why: "'as … as', not 'as … like'." },
      { wrong: "Parents force their children go to university.", right: "Parents push their children to go to university.", why: "'push / encourage / force someone to do'." },
      { wrong: "Answer question 1 in the introduction, question 2 in the conclusion.", right: "Give each question its own body paragraph.", why: "Both questions need full development." },
    ],
    frame: [
      { step: "1. Read the question", prompt: "Question 1: …   Question 2: …   (Answer both!)" },
      { step: "2. Thesis", prompt: "A short answer to each question in one sentence." },
      { step: "3. Body 1: question 1", prompt: "Main answer → explanation → example (+ a second answer if useful)." },
      { step: "4. Body 2: question 2", prompt: "Main answer → explanation → example." },
      { step: "5. Conclusion", prompt: "One clause per question." },
    ],
    bank: [
      { job: "Introduction", items: ["This preference is driven mainly by …, and I believe it is a negative development for both … and …"] },
      { job: "Reasons", items: ["The main reason why … is the prestige attached to …", "… therefore often encourage …, and schools contribute to this by …"] },
      { job: "Evaluation", items: ["This trend is harmful in two ways.", "Firstly, it creates shortages of … Secondly, it produces more … than …", "In other words, the preference for … is wasting both … and …"] },
      { job: "Conclusion", items: ["In conclusion, … because …, but I believe this is a negative trend, as it leads to …"] },
    ],
    teacher: T2_TEACHER("Ask students to rewrite the two questions as two short headings for their plan.", "Check that each plan answers both questions in the thesis and in separate paragraphs."),
  },
};
