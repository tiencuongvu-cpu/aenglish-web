/** Fixed text for the public pages. All site content is written in English. */

export const LEVEL_INFO = [
  {
    code: "A1",
    name: "Beginner",
    tagline: "Your first steps in English",
    who: "Complete beginners, young learners and adults starting again from zero.",
    exams: "A2 Key formats at A1 level, first steps towards IELTS",
    can: ["Understand short, simple texts about everyday life", "Introduce yourself and ask and answer simple questions", "Write short sentences about yourself, your family and your day"],
    week: ["A1 version of the story in short sentences", "8 key words with audio", "Simple IELTS-style True / False / Not Given starter", "20–40 word writing task"],
  },
  {
    code: "A2",
    name: "Elementary",
    tagline: "Rebuild your foundations",
    who: "Lower-secondary students and adults coming back to English.",
    exams: "A2 Key",
    can: ["Understand short notices, messages and simple news", "Talk about your family, school, hobbies and plans", "Write a short email about your day"],
    week: ["A2 version of the story", "10 key words with audio", "IELTS-style reading starter: True / False / Not Given", "50–80 word writing task and a 1-minute recording"],
  },
  {
    code: "B1",
    name: "Intermediate",
    tagline: "Speak with confidence",
    who: "Students who want to use English for study, travel and work.",
    exams: "B1 Preliminary, IELTS 4.5–5.0",
    can: ["Follow the main points of a news report", "Describe experiences and give reasons for your opinions", "Write a 100-word article, email or story"],
    week: ["B1 version of the story", "Academic IELTS reading: True / False / Not Given and sentence completion", "IELTS Writing Task 1 and Task 2 practice (shorter versions)", "IELTS Part 2 style recording"],
  },
  {
    code: "B2",
    name: "Upper-Intermediate",
    tagline: "Get ready for university",
    who: "University entrance, graduation requirements and study abroad.",
    exams: "B2 First, IELTS 5.5–6.5",
    can: ["Understand the main ideas of complex articles", "Argue for and against in a discussion", "Write a clear, well-organised 250-word essay"],
    week: ["B2 version of the story", "Academic IELTS reading: headings, True / False / Not Given, completion", "IELTS Writing Task 1 report and Task 2 essay", "IELTS Part 3 discussion recording"],
  },
  {
    code: "C1",
    name: "Advanced",
    tagline: "Aim for band 7 and above",
    who: "Academic writing, research, scholarships and band 7.0+.",
    exams: "C1 Advanced, IELTS 7.0+",
    can: ["Understand long, demanding texts and what is only implied", "Express ideas fluently without searching for words", "Write detailed, well-structured essays on complex topics"],
    week: ["Original-level C1 article", "Full Academic IELTS reading set: headings, Yes / No / Not Given, summary", "Band 7+ Task 1 report and Task 2 essay with detailed feedback", "Extended discussion recording"],
  },
  {
    code: "C2",
    name: "Proficiency",
    tagline: "Master English like an expert",
    who: "Band 8.0–9.0 candidates, postgraduate study, teaching and professional writing.",
    exams: "C2 Proficiency, IELTS 8.0–9.0",
    can: ["Understand virtually everything you read, including dense academic texts", "Express fine shades of meaning precisely and naturally", "Write complex, persuasive essays and reports in a natural academic style"],
    week: ["Long academic-style article on an IELTS theme", "Band 8–9 reading set with tricky distractors", "Task 1 and Task 2 writing with band 9 model ideas", "Debate-style speaking with precise, nuanced language"],
  },
] as const;

export const WEEKLY_LOOP = [
  { n: "01", t: "Read", d: "Two stories a week on IELTS themes, written for your level from A1 to C2. Press Listen to hear it read aloud.", c: "bg-lime-300" },
  { n: "02", t: "Learn", d: "Key words with meanings and examples, plus one grammar point from the story.", c: "bg-sky-300" },
  { n: "03", t: "Check", d: "Quiz and Academic IELTS reading questions that mark themselves: True / False / Not Given, headings and gap fills.", c: "bg-butter-300" },
  { n: "04", t: "Speak & write", d: "Record your answer and write your task right on the website.", c: "bg-lilac-300" },
  { n: "05", t: "Get feedback", d: "Writing and speaking are marked at once, and on a course your teacher adds comments. Your dashboard shows your strengths and next steps.", c: "bg-tang-400" },
] as const;

export const FAQ = [
  {
    q: "What level do I need to start?",
    a: "Any level. Core English runs at all six CEFR levels, from A1 (Beginner) to C2 (Proficiency), and Academic IELTS has three courses: Band 5–7, Band 7–8 and Band 8+. Not sure where you are? Take a free level check and we will suggest a course.",
  },
  {
    q: "Is Aenglish an official Cambridge or IELTS centre?",
    a: "No. Aenglish is an independent school. Our lessons are written by our own teachers and follow the CEFR, and we practise the task types you will meet in Cambridge English and IELTS exams.",
  },
  {
    q: "How does feedback work?",
    a: "You hand in your writing or a voice recording on the website. Two AI examiners mark it at once against the IELTS band descriptors, a third joins when they disagree, and every mark is explained. On our courses your teacher checks the mark and adds personal comments. Your dashboard then updates your scores, streak and points.",
  },
  {
    q: "What is free, and what costs money?",
    a: "Free for everyone: the weekly News Lessons, the IELTS lessons, the level check and the word game. A free account saves your progress and earns Aenglish points, and once we approve it you also get the Academic IELTS, Grammar and Vocabulary books, the practice and mock tests, and AI marking for Writing and Speaking. Courses with a teacher cost {core} (Core English A1–C2), {ielts} (Academic IELTS) or {exam10} (Grade 10 Entrance English) per course.{offer}{points}",
  },
  {
    q: "Can I study online?",
    a: "Yes. Lessons, books, homework, tests and feedback are all online, so you can study on your phone or laptop wherever you are. Every book can also be downloaded as a PDF.",
  },
  {
    q: "Is there an app?",
    a: "Yes, and it is free. Choose Download the app at the bottom of any page: Android phones download a small file, iPhone, iPad and Mac add the app from Safari, and Windows computers install it from Chrome or Edge. You sign in with the same account, and your progress is the same in the app and on the website.",
  },
  {
    q: "I'm a teacher. Can I teach with Aenglish?",
    a: "Yes! Apply on the Teach with us page. After the admin approves your profile you can create classes, set work, give feedback and use the News Lessons.",
  },
] as const;

export const WORD_OF_THE_WEEK = {
  word: "guarantee",
  ipa: "/ˌɡær.ənˈtiː/",
  type: "verb",
  level: "B2",
  meaning: "to make sure that something will happen",
  example: "Training alone may not be enough to guarantee good teaching.",
  slug: "teaching-the-teachers-ai-colombia",
};

/** Level check: 18 questions from A1 to C2 (three per level, easiest first). Written by Aenglish. */
export const LEVEL_TEST = [
  { q: "Hello! My name ___ Linh.", o: ["am", "is", "are", "be"], a: 1 },
  { q: "There are three ___ on the table.", o: ["book", "books", "a book", "bookes"], a: 1 },
  { q: "___ you like coffee?", o: ["Are", "Is", "Do", "Does"], a: 2 },
  { q: "She ___ to school by bus every day.", o: ["go", "goes", "going", "is go"], a: 1 },
  { q: "There aren't ___ apples left in the fridge.", o: ["some", "any", "no", "a"], a: 1 },
  { q: "I ___ my homework yet.", o: ["didn't finish", "haven't finished", "don't finish", "wasn't finish"], a: 1 },
  { q: "If it ___ tomorrow, we'll cancel the trip.", o: ["rains", "will rain", "rained", "would rain"], a: 0 },
  { q: "The museum, ___ opened in 1990, is very popular.", o: ["who", "which", "what", "where"], a: 1 },
  { q: "I'm not used to ___ up so early.", o: ["get", "getting", "got", "be get"], a: 1 },
  { q: "By the time we arrived, the film ___.", o: ["already started", "has already started", "had already started", "was already start"], a: 2 },
  { q: "The new law is expected to ___ a big impact on schools.", o: ["make", "do", "have", "take"], a: 2 },
  { q: "Hardly ___ the room when the phone rang.", o: ["I had entered", "had I entered", "I entered", "did I entered"], a: 1 },
  { q: "The minister's comments were widely ___ as a change in policy.", o: ["interpreted", "translated", "explained", "expressed"], a: 0 },
  { q: "Had the funding been approved earlier, the project ___ by now.", o: ["would finish", "would have been finished", "will be finished", "had finished"], a: 1 },
  { q: "She is ___ the most qualified candidate we have interviewed.", o: ["by far", "so far", "far from", "as far"], a: 0 },
  { q: "The report's conclusions, while not ___ wrong, are open to question.", o: ["strictly", "outright", "barely", "utterly"], a: 1 },
  { q: "Little ___ that the decision would cost him his career.", o: ["he realised", "did he realise", "he did realise", "realised he"], a: 1 },
  { q: "Her argument doesn't ___ water: the figures contradict it.", o: ["hold", "keep", "carry", "bear"], a: 0 },
] as const;

/** Six bands for six levels: share of right answers -> CEFR level. */
export function levelFromScore(score: number, total: number = LEVEL_TEST.length) {
  const r = total ? score / total : 0;
  if (r < 0.2) return "A1";
  if (r < 0.4) return "A2";
  if (r < 0.6) return "B1";
  if (r < 0.75) return "B2";
  if (r < 0.9) return "C1";
  return "C2";
}

/** Contact details shown on /contact and in the footer. One address for everything (Vu, 2026-12-11). */
export const CONTACT = {
  email: "anvuthai0212@gmail.com",
  hours: "Monday to Saturday, 9:00 am – 9:00 pm (Vietnam time)",
  replyTime: "We usually reply within one working day.",
};

export const MESSAGE_TOPICS = [
  ["course", "Joining a course"],
  ["level", "Which level is right for me?"],
  ["teach", "Teaching with Aenglish"],
  ["general", "Something else"],
] as const;
