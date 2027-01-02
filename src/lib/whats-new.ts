/**
 * "What's new" notes for the course pages (round 4, 24 Dec 2026): when a course's lessons, audio or books change,
 * add one line here (newest first) so students and teachers see what changed. Plain English, one sentence each,
 * about what a learner or teacher notices, not how it was built. `levels` are course levels (A1–C2, G9, I5, I7, I8).
 */
const CORE = ["A1", "A2", "B1", "B2", "C1", "C2"];
const IELTS = ["I5", "I7", "I8"];
const ALL = [...CORE, "G9", ...IELTS];

export type WhatsNew = { date: string; levels: string[]; text: string };

export const WHATS_NEW: WhatsNew[] = [
  { date: "2027-01-02", levels: ["G9"], text: "14 new mock exams: there are now 20 full papers in the 2026 Hà Nội format, and every answer has a clear explanation. Mocks 17 to 20 are a little harder than the real paper." },
  { date: "2026-12-25", levels: ["G9"], text: "The 12 units now follow the topics and grammar of Tiếng Anh 9 (Global Success), and the starter, reviews, test and six mock exams follow the 2026 Hà Nội paper part by part, with new recordings and books." },
  { date: "2026-12-24", levels: ALL, text: "Course recordings now play only for the students and teachers of a class on this course." },
  { date: "2026-12-24", levels: CORE, text: "Every unit now practises the Cambridge exam task types for its level, with exam labels in the unit tables." },
  { date: "2026-12-24", levels: ["C2"], text: "Two new units: Unit 12 \"Getting it wrong\" (how science corrects its mistakes) and Unit 13 \"Wild again\" (rewilding). The course is now 14 units." },
  { date: "2026-12-24", levels: IELTS, text: "Reading passages and Listening recordings use UK and international names and places, and the Listening is re-recorded." },
  { date: "2026-12-24", levels: IELTS, text: "Reading times, spelling and passage lengths match the real exam." },
  { date: "2026-12-24", levels: ALL, text: "Gap-fill exercises with a word limit (for example NO MORE THAN TWO WORDS) now mark longer answers wrong, as in the exam." },
  { date: "2026-12-24", levels: CORE, text: "Stories and recordings are set in the UK, with prices in pounds and English character names." },
  { date: "2026-12-24", levels: ["G9"], text: "New course for the Hà Nội Grade 10 entrance exam, with its own books in the same style as the other courses." },
  { date: "2026-12-18", levels: IELTS, text: "The course now runs 16 weeks, starting with a Starter unit, and each unit links to the Grammar and Vocabulary books." },
  { date: "2026-12-17", levels: [...IELTS, "B2", "C1", "C2"], text: "Course audio plays at exam pace: IELTS recordings like the real test, B2 to C2 at the Cambridge pace." },
];

/** Newest notes for one course level. */
export function whatsNewFor(level: string, max = 4): WhatsNew[] {
  return WHATS_NEW.filter((n) => n.levels.includes(level)).slice(0, max);
}
