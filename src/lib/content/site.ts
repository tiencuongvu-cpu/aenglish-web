/** Fixed text for the public pages. All site content is written in English. */

export const LEVEL_INFO = [
  {
    code: "A2",
    name: "Elementary",
    tagline: "Rebuild your foundations",
    who: "Lower-secondary students and adults coming back to English.",
    exams: "A2 Key, A2 Flyers",
    can: ["Understand short notices, messages and simple news", "Talk about your family, school, hobbies and plans", "Write a short email about your day"],
    week: ["A2 version of the news story", "10 key words with pictures and audio", "25–50 word writing task", "1-minute speaking recording"],
  },
  {
    code: "B1",
    name: "Intermediate",
    tagline: "Speak with confidence",
    who: "Students who want to use English for study, travel and work.",
    exams: "B1 Preliminary, IELTS 4.5–5.0",
    can: ["Follow the main points of a news report", "Describe experiences and give reasons for your opinions", "Write a 100-word article, email or story"],
    week: ["B1 version of the news story", "Vocabulary and a grammar spot", "100-word article or email", "IELTS Part 2 style recording"],
  },
  {
    code: "B2",
    name: "Upper-Intermediate",
    tagline: "Get ready for university",
    who: "University entrance, graduation requirements and study abroad.",
    exams: "B2 First, IELTS 5.5–6.5",
    can: ["Understand the main ideas of complex articles", "Argue for and against in a discussion", "Write a clear, well-organised 250-word essay"],
    week: ["B2 version of the news story", "Use of English practice", "IELTS Writing Task 2 essay", "IELTS Part 3 discussion recording"],
  },
  {
    code: "C1",
    name: "Advanced",
    tagline: "Aim for band 7 and above",
    who: "Academic writing, research, scholarships and band 7.0+.",
    exams: "C1 Advanced, IELTS 7.0+",
    can: ["Understand long, demanding texts and what is only implied", "Express ideas fluently without searching for words", "Write detailed, well-structured essays on complex topics"],
    week: ["Original-level C1 article", "Advanced collocations and paraphrasing", "Band 7+ essay with detailed feedback", "Extended discussion recording"],
  },
] as const;

export const WEEKLY_LOOP = [
  { n: "01", t: "Read", d: "One real news story, rewritten for your level. Press Listen to hear it read aloud.", c: "bg-lime-300" },
  { n: "02", t: "Learn", d: "Key words with meanings and examples, plus one grammar point from the story.", c: "bg-sky-300" },
  { n: "03", t: "Check", d: "Quick quiz questions that mark themselves, so you know you understood.", c: "bg-butter-300" },
  { n: "04", t: "Speak & write", d: "Record your answer and write your task right on the website.", c: "bg-lilac-300" },
  { n: "05", t: "Get feedback", d: "Your teacher marks your work. Your dashboard shows your strengths and next steps.", c: "bg-tang-400" },
] as const;

export const FAQ = [
  {
    q: "What level do I need to start?",
    a: "Classes run from A2 (Elementary) to C1 (Advanced). Not sure where you are? Take the free 3-minute level check and we will suggest a class.",
  },
  {
    q: "Is An English an official Cambridge or IELTS centre?",
    a: "No. An English is an independent school. Our lessons are written by our own teachers and follow the CEFR, and we practise the task types you will meet in Cambridge English and IELTS exams.",
  },
  {
    q: "How does feedback work?",
    a: "You submit your writing or a voice recording on the website. Your teacher gives you a score and personal comments, and your dashboard updates your skills, streak and points.",
  },
  {
    q: "How much does it cost?",
    a: "Our first pilot course is free. Fees for later courses will be announced on this website before enrolment opens.",
  },
  {
    q: "Can I study online?",
    a: "Yes. Lessons, materials, homework and feedback are all online, so you can study on your phone or laptop wherever you are.",
  },
  {
    q: "I'm a teacher. Can I teach with An English?",
    a: "Yes! Apply on the Teach with us page. After the admin approves your profile you can create classes, set work, give feedback and use the lesson library.",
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

/** Level check: 12 questions from A2 to C1. Written by An English. */
export const LEVEL_TEST = [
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
] as const;

export function levelFromScore(score: number) {
  if (score <= 3) return "A2";
  if (score <= 6) return "B1";
  if (score <= 9) return "B2";
  return "C1";
}

/** Contact details shown on /contact and in the footer. Change the email once the anenglish.vn mailbox is set up. */
export const CONTACT = {
  email: "hello@anenglish.vn",
  hours: "Monday to Saturday, 9:00 am – 9:00 pm (Vietnam time)",
  replyTime: "We usually reply within one working day.",
};

export const MESSAGE_TOPICS = [
  ["course", "Joining a course"],
  ["level", "Which level is right for me?"],
  ["teach", "Teaching with An English"],
  ["general", "Something else"],
] as const;
