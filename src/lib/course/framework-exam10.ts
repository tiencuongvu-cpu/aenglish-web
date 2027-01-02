/**
 * Aenglish Grade 10 Entrance English (level code G9): a 16-week course for Grade 9 students who sit the Hà Nội
 * Grade 10 entrance exam in English (Kỳ thi tuyển sinh vào lớp 10 THPT công lập, Sở GD&ĐT Hà Nội).
 *
 * The exam we follow (rebuilt 25 Dec 2026 from the full 2026 paper, test code 021, exam day 30 May 2026):
 * - 40 multiple-choice questions (A, B, C or D), 60 minutes, 0.25 points each (10 points). No listening, speaking or writing paper.
 * - 12 parts, in the order of that paper (EXAM_PARTS below): a reading text first (Q1–6), then signs, rewriting, a notice,
 *   paragraph completion and order, a cloze, eight single questions, cues, pronunciation, stress and a passage with four gaps.
 * - Topics of the 2026 paper: careers and how technology changes work, signs at a playground and a station, a "Green School
 *   Week" notice, saving energy at school, time management, a café and a pool, keeping traditions in modern life.
 * - Content: the Grade 9 English programme of Chương trình GDPT 2018. Most Hà Nội schools teach it with Tiếng Anh 9
 *   Global Success (Kết nối tri thức với cuộc sống, NXB Giáo dục Việt Nam), so the 12 units follow that book's 12 topics
 *   and grammar points in the same order, and each unit adds one Grade 6–8 point that the paper tests (CEFR A2+ to B1).
 * Sources (read 25 Dec 2026): huongnghiep.hocmai.vn/ha-noi-anh-2026 (the full 2026 paper, test code 021, with its key);
 * prepedu.com and langgo.edu.vn (unit titles, grammar and word lists of Tiếng Anh 9 Global Success); earlier, on 24 Dec:
 * giaoducthoidai.vn (teachers' review of the 2026 paper). Ho Chi Minh City uses another format (90 minutes, written word
 * forms and sentences), noted in the course guide but not trained here.
 *
 * Same unit shape as Core English (nine parts) so the book, online units, homework, teacher's book and assessment
 * forms work in the same way. Every unit ends with "Exam practice" in the exact question types of the paper.
 * All texts and questions are original; nothing is copied from published papers or from the textbook.
 */
import type { LevelPlan } from "./framework";

export const EXAM10 = {
  name: "Grade 10 Entrance English",
  exam: "Hà Nội Grade 10 entrance exam, English paper",
  questions: 40,
  minutes: 60,
  pointsEach: 0.25,
  examDate: "late May or early June 2027 (Hà Nội Department of Education sets the date)",
} as const;

/** The 12 parts of the paper, in the order of the 2026 Hà Nội paper (test code 021, 40 questions). */
export const EXAM_PARTS: { from: number; to: number; name: string; what: string; rubric: string }[] = [
  { from: 1, to: 6, name: "Reading comprehension", what: "a text of about 230–280 words: a word OPPOSITE in meaning, a reference word, a word CLOSEST in meaning, which statement is TRUE, a reason or detail, and the main idea", rubric: "Read the passage and choose the best answer to each question." },
  { from: 7, to: 8, name: "Signs and notices", what: "what a real-life sign or notice says or means", rubric: "Look at the sign or notice. Choose the answer that best explains what it says." },
  { from: 9, to: 10, name: "Closest meaning", what: "the sentence closest in meaning to the given sentence (comparison, reported speech, conditionals, the passive, wish, linking words)", rubric: "Choose the sentence that is closest in meaning to the given one." },
  { from: 11, to: 14, name: "Notice completion", what: "a school or community announcement with four gaps (prepositions, collocations, articles, phrasal verbs)", rubric: "Read the announcement and choose the word or phrase that best fits each numbered gap." },
  { from: 15, to: 15, name: "Paragraph completion", what: "choose the sentence that best completes a short text", rubric: "Read the text and choose the sentence that best completes it." },
  { from: 16, to: 16, name: "Sentence order", what: "choose the best order of three sentences to complete the text", rubric: "Choose the best order of the sentences a–c to complete the text." },
  { from: 17, to: 22, name: "Cloze passage", what: "a text with six gaps: word order, verb patterns, collocations, prepositions, linking words and word forms", rubric: "Read the passage and choose the word or phrase that best fits each numbered gap." },
  { from: 23, to: 30, name: "Sentence completion and responses", what: "seven sentences testing grammar and vocabulary, and one short exchange: choose the best response", rubric: "Choose the word or phrase that best completes each sentence or exchange." },
  { from: 31, to: 32, name: "Sentences from cues", what: "the sentence that is correctly built from the cue words", rubric: "Choose the sentence that is correctly made from the cues given." },
  { from: 33, to: 34, name: "Pronunciation", what: "the word whose underlined part is pronounced differently", rubric: "Choose the word whose underlined part is pronounced differently from the other three." },
  { from: 35, to: 36, name: "Word stress", what: "the word whose main stress is on a different syllable", rubric: "Choose the word that has its main stress on a different syllable from the other three." },
  { from: 37, to: 40, name: "Passage completion", what: "a passage with four gaps: choose the clause or phrase that fits each gap by meaning and linking", rubric: "Read the passage and choose the phrase or clause that best fits each numbered gap." },
];

export const EXAM10_FRAMEWORK: LevelPlan[] = [
  {
    code: "G9",
    name: "Grade 10 Entrance",
    ielts: "CEFR A2+ to B1 (about IELTS 4.0–4.5)",
    hours: "48 class hours (32 classes of 90 minutes) + about 50 hours online",
    newWords: "about 900 words, phrasal verbs and collocations from the 12 Grade 9 topics and Grades 6–8",
    readingWords: "250–320 words, the length of the exam's reading and cloze texts",
    listening: "clear, natural speed for Grade 9, about 135 words a minute (listening builds the vocabulary of each topic; the exam itself has no listening)",
    exam: "Hà Nội Grade 10 entrance exam, English paper: 40 multiple-choice questions in 60 minutes",
    writing: "sentence building and rewriting in the exam's formats, then a paragraph or email of 100–130 words",
    speaking: "short answers and a one-minute talk on each topic, to use the words and grammar actively",
    aim: "Learn the 12 topics and the grammar of Tiếng Anh 9 (Global Success) in the order schools teach them, master every part of the Hà Nội Grade 10 entrance paper, close the gaps from Grades 6–8, and finish the full mock exams (20 in all) aiming at 9 points or more.",
    starter: { no: 0, title: "How the exam works", theme: "School life and study", grammar: "word classes and the parts of a sentence; the tenses at a glance", vocab: "school subjects and study words; how to keep a word notebook", skills: "the 40 questions and 12 parts of the paper, timing and answer sheet; a starter check", pron: "vowel sounds and how the paper tests them", ielts: "The whole paper · Reading comprehension · Pronunciation · Sentence completion" },
    units: [
      { no: 1, title: "Local community", theme: "Local community and crafts", grammar: "question words before to-infinitives (what to do, where to go, how to make); phrasal verbs (set up, take over, pass down, close down, look around)", vocab: "community services, local crafts and the people who work in a town (artisan, craft village, handicraft, preserve, speciality)", skills: "an article about a craft workshop; give directions and advice about your area; an email about a local place", pron: "stress in two-syllable nouns and verbs (record, present, export)", ielts: "Reading comprehension: main idea and reference · Notice completion: phrasal verbs · Word stress" },
      { no: 2, title: "City life", theme: "City life and transport", grammar: "comparison: comparatives and superlatives, (not) as … as, double comparatives (the more … the more, more and more), less and fewer", vocab: "city life and transport (bustling, congested, rush hour, metro, downtown, pricey, liveable)", skills: "a then-and-now article about a growing city; compare two places; a paragraph about city or country life", pron: "the letters ou and ow: /aʊ/, /əʊ/ and /ʌ/", ielts: "Closest meaning: comparison · Sentence completion: double comparatives · Pronunciation" },
      { no: 3, title: "Healthy living for teens", theme: "Health and well-being", grammar: "modal verbs (should, must, have to, mustn't, don't have to) and the first conditional, also with an imperative (If you feel tired, take a break)", vocab: "health, stress and study pressure (anxiety, deadline, distraction, accomplish, optimistic, stressed out)", skills: "a health leaflet for students; give and ask for advice; an email of advice", pron: "silent letters (honest, hour, knee, write, climb, listen)", ielts: "Sentence completion: modals and conditionals · Signs and notices · Pronunciation: silent letters" },
      { no: 4, title: "Remembering the past", theme: "History and heritage", grammar: "past simple and past continuous; used to and would; wish + past simple for the present", vocab: "history, heritage and monuments (ancient, anniversary, monument, generation, structure, observe)", skills: "a museum visit article; tell a story from the past; a paragraph about a historic place", pron: "-ed endings /t/, /d/ and /ɪd/", ielts: "Cloze passage: past forms · Closest meaning: wish · Pronunciation: -ed endings" },
      { no: 5, title: "Our experiences", theme: "Experiences and achievements", grammar: "present perfect and past simple (ever, never, already, yet, just, since, for); an -ing form as the subject (Snorkelling is fun)", vocab: "experiences, trips and challenges (explore, confidence, eco-tour, coral reef, unforgettable, campus)", skills: "a blog about a first experience; ask about experiences; write about something you have done", pron: "/ɪ/ and /iː/; the letters ea and ee", ielts: "Sentence completion: tenses and -ing subjects · Responses · Paragraph completion" },
      { no: 6, title: "Lifestyles then and now", theme: "Family life and changing lifestyles", grammar: "verb patterns: verb + to-infinitive or -ing (decide to do, enjoy doing, allow someone to do; stop, remember, try)", vocab: "family and lifestyle changes (extended family, nuclear family, household, privacy, generation gap, family-oriented)", skills: "an article on how family life has changed; compare life then and now; a paragraph giving your opinion", pron: "th /θ/ and /ð/; ch /tʃ/, /k/ and /ʃ/", ielts: "Cloze passage: verb patterns · Sentence order · Pronunciation" },
      { no: 7, title: "Natural wonders of the world", theme: "Natural wonders and protecting them", grammar: "reported speech: statements, yes/no questions with if or whether, wh-questions, requests and reminders (remind someone to do)", vocab: "natural places and protecting them (majestic, biodiversity, ecosystem, destination, permit, sustainable)", skills: "an article about a famous natural site; report what a guide said; a description of a natural place", pron: "the letters o and u: /ʌ/, /əʊ/, /uː/ and /ʊ/", ielts: "Closest meaning: reported speech · Reading comprehension: words in context · Pronunciation" },
      { no: 8, title: "Tourism", theme: "Travel and tourism", grammar: "relative pronouns who, whom, whose, which and that; articles a, an and the", vocab: "travel and tourism (itinerary, homestay, package holiday, brochure, self-guided, low season, domestic)", skills: "a travel agency's guide to holidays; plan a trip; an email to a travel agency", pron: "plural and third-person -s endings: /s/, /z/ and /ɪz/", ielts: "Sentences from cues: relative pronouns · Notice completion: articles and prepositions · Signs and notices" },
      { no: 9, title: "World Englishes", theme: "English around the world", grammar: "defining relative clauses (who, which, that, where, when); the passive in the present and past", vocab: "languages and learning (first language, official language, bilingual, fluent, borrowed word, accent)", skills: "an article about English around the world; report a language learner's story; a paragraph on how to learn English", pron: "stress in three-syllable words", ielts: "Sentences from cues: relative clauses · Closest meaning: the passive · Word stress" },
      { no: 10, title: "Planet Earth", theme: "Planet Earth and wildlife", grammar: "non-defining relative clauses (with commas); word formation: suffixes for nouns, adjectives, adverbs and verbs, and negative prefixes", vocab: "the Earth, habitats and threats (habitat, climate change, food chain, endangered, pesticide, nature reserve)", skills: "a report on a threatened habitat; present a wildlife problem; a paragraph about protecting the planet", pron: "stress with -tion, -sion, -ic, -ity and -ian", ielts: "Cloze passage: word forms and linking words · Passage completion · Word stress" },
      { no: 11, title: "Electronic devices", theme: "Electronic devices and technology", grammar: "suggest, advise and recommend + -ing or (that) … should; Why don't we …?; the second conditional and unless", vocab: "devices and how we use them (portable, wireless, touchscreen, e-reader, smartwatch, battery life)", skills: "a review of new devices; suggest and recommend; an email recommending a device", pron: "stressed endings -ee, -eer, -ese, -ique and -oo", ielts: "Sentence completion: suggest and conditionals · Responses: suggestions · Signs and notices" },
      { no: 12, title: "Career choices", theme: "Careers and the future of work", grammar: "clauses of concession, result and reason (although, despite, so … that, such … that, so, therefore, because, because of); collocations (set a goal, pursue a dream, achieve results)", vocab: "careers, skills and automation (career path, hands-on, decisive, automation, obsolete, collaborate, pursue, demanding)", skills: "an article on how technology changes jobs; a careers talk; a paragraph about your future job", pron: "stress in four-syllable words", ielts: "Reading comprehension: the whole text · Closest meaning: linking words · Passage completion" },
    ],
  },
];

/** What a student can do at the end of the course (the course page's "By the end of the course"). */
export const EXAM10_CAN = [
  "Answer every one of the 12 parts of the Hà Nội paper with a clear strategy, and finish 40 questions in 60 minutes.",
  "Use the Grade 9 grammar accurately (question words + to-infinitive, double comparatives, modals and conditionals, wish, the present perfect, verb patterns, reported speech, relative clauses, suggest and recommend, clauses of concession, result and reason), plus the Grade 6–8 points the paper tests.",
  "Know about 900 words, phrasal verbs and collocations from the 12 Grade 9 topics, from local community to career choices, and choose the right word form in context.",
  "Read a 250–300 word text and find the main idea, details, what a word refers to and what a word means in context.",
  "Hear and mark word stress and the sounds the paper tests (-ed and -s endings, vowels, silent letters).",
  "Score 8.5–9 or more out of 10 in the mock exams, with a list of the few points still to revise before the exam.",
];

/** All the full mock exams online and in the book: G9-M1 … G9-M20. Mocks 17–20 are a little harder than the real paper. */
export const EXAM10_MOCKS = 20;
/** The six that the class homework plan sets, and their weeks. The others are for extra practice, in any week and up to exam day. */
export const MOCK_WEEKS: { code: string; week: number }[] = [
  { code: "G9-M1", week: 8 },
  { code: "G9-M2", week: 10 },
  { code: "G9-M3", week: 12 },
  { code: "G9-M4", week: 14 },
  { code: "G9-M5", week: 15 },
  { code: "G9-M6", week: 16 },
];
export const isExam10Level = (lv: string) => /^G9$/i.test(lv);
