/**
 * Aenglish Grade 10 Entrance English (level code G9): a 16-week course for Grade 9 students who sit the Hà Nội
 * Grade 10 entrance exam in English (Kỳ thi tuyển sinh vào lớp 10 THPT công lập, Sở GD&ĐT Hà Nội).
 *
 * The exam we follow (checked 24 Dec 2026 against the 2025 and 2026 papers, exam day 30 May 2026):
 * - 40 multiple-choice questions (A, B, C or D), 60 minutes, 0.25 points each (10 points). No listening, speaking or writing paper.
 * - 13 question types, in the order of the 2026 paper (EXAM_PARTS below).
 * - Topics of the 2026 paper: saving energy at school, automation and future jobs, time management, a school "Green Week"
 *   notice, keeping cultural traditions alive. Teachers judged it 10–15% harder than 2025: meaning in context, and words
 *   such as automation, obsolete, collaborate, demanding and pursue.
 * - Content: the lower secondary English programme (Chương trình GDPT 2018, Grade 6–9 topics, CEFR A2 to B1).
 * Sources (read 24 Dec 2026): tak12.com (structure table of the 2026 paper), giaoducthoidai.vn (teachers' review of the
 * 2026 paper), langgo.edu.vn (question-by-question order of the 2026 paper). Ho Chi Minh City uses another format
 * (90 minutes, written word forms and sentences), noted in the course guide but not trained here.
 *
 * Same unit shape as Core English (nine parts) so the book, online units, homework, teacher's book and assessment
 * forms work in the same way. Every unit ends with "Exam practice" in the exact question types of the paper.
 * All texts and questions are original; nothing is copied from published papers.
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

/** The 13 question types of the paper, in the order of the 2026 Hà Nội paper (40 questions). */
export const EXAM_PARTS: { from: number; to: number; name: string; what: string; rubric: string }[] = [
  { from: 1, to: 1, name: "Paragraph completion", what: "choose the sentence that best fills a gap in a short paragraph", rubric: "Read the paragraph and choose the sentence that best fills the gap." },
  { from: 2, to: 2, name: "Sentence order", what: "choose the best order of three sentences to complete the paragraph", rubric: "Choose the best order of the sentences a–c to complete the paragraph." },
  { from: 3, to: 8, name: "Reading comprehension", what: "a text of about 250–300 words: main idea, detail, reference words, words in context, true information", rubric: "Read the passage and choose the best answer to each question." },
  { from: 9, to: 14, name: "Cloze passage", what: "a text with six gaps: words, phrases, word forms, collocations and grammar in context", rubric: "Read the passage and choose the word or phrase that best fits each numbered gap." },
  { from: 15, to: 16, name: "Signs and notices", what: "what a real-life sign or notice means", rubric: "Look at the sign or notice. Choose the answer that best explains what it says." },
  { from: 17, to: 20, name: "Notice completion", what: "a school or community notice with four gaps (prepositions, articles, collocations, phrasal verbs)", rubric: "Read the notice and choose the word or phrase that best fits each numbered gap." },
  { from: 21, to: 28, name: "Sentence completion and responses", what: "seven sentences testing grammar and vocabulary, and one short exchange: choose the best response", rubric: "Choose the word or phrase that best completes each sentence or exchange." },
  { from: 29, to: 30, name: "Pronunciation", what: "the word whose underlined part is pronounced differently", rubric: "Choose the word whose underlined part is pronounced differently from the other three." },
  { from: 31, to: 32, name: "Sentences from cues", what: "the sentence that is correctly built from the cue words", rubric: "Choose the sentence that is correctly made from the cues given." },
  { from: 33, to: 34, name: "Closest meaning", what: "the sentence closest in meaning to the given sentence", rubric: "Choose the sentence that is closest in meaning to the given one." },
  { from: 35, to: 36, name: "Word stress", what: "the word whose main stress is on a different syllable", rubric: "Choose the word that has its main stress on a different syllable from the other three." },
  { from: 37, to: 40, name: "Sentence insertion", what: "a passage with four gaps: choose the sentence or phrase that fits each gap", rubric: "Read the passage and choose the sentence or phrase that best fits each numbered gap." },
];

export const EXAM10_FRAMEWORK: LevelPlan[] = [
  {
    code: "G9",
    name: "Grade 10 Entrance",
    ielts: "CEFR A2+ to B1 (about IELTS 4.0–4.5)",
    hours: "48 class hours (32 classes of 90 minutes) + about 50 hours online",
    newWords: "about 900 words, phrasal verbs and collocations from the Grade 6–9 topics",
    readingWords: "250–320 words, the length of the exam's reading and cloze texts",
    listening: "clear, natural speed for Grade 9, about 135 words a minute (listening builds the vocabulary of each topic; the exam itself has no listening)",
    exam: "Hà Nội Grade 10 entrance exam, English paper: 40 multiple-choice questions in 60 minutes",
    writing: "sentence building and rewriting in the exam's formats, then a paragraph or email of 100–130 words",
    speaking: "short answers and a one-minute talk on each topic, to use the words and grammar actively",
    aim: "Learn every question type of the Hà Nội Grade 10 entrance paper, close the grammar and vocabulary gaps of Grades 6–9, and finish six full mock exams aiming at 9 points or more.",
    starter: { no: 0, title: "How the exam works", theme: "School life and study", grammar: "word classes and the parts of a sentence; the tenses at a glance", vocab: "school subjects and study words; how to keep a word notebook", skills: "the 40 questions and 13 parts of the paper, timing and answer sheet; a starter check", pron: "vowel sounds and how the paper tests them", ielts: "The whole paper · Pronunciation · Sentence completion · Reading comprehension" },
    units: [
      { no: 1, title: "Time and study habits", theme: "Study and time management", grammar: "present simple, present continuous and present perfect", vocab: "time management and study skills (deadline, prioritise, distraction, put off)", skills: "a study-tips article; your weekly routine; an email of advice", pron: "/ɪ/ and /iː/; the letters ea and ee", ielts: "Pronunciation · Reading comprehension: main idea · Sentence completion: tenses" },
      { no: 2, title: "Our local community", theme: "Local community and city life", grammar: "past simple, past continuous and used to", vocab: "community services, local crafts and city problems", skills: "a then-and-now article; a story about your neighbourhood", pron: "-ed endings /t/, /d/ and /ɪd/", ielts: "Signs and notices · Pronunciation: -ed · Sentence completion: past forms" },
      { no: 3, title: "Healthy living for teens", theme: "Health", grammar: "modal verbs: should, must, have to, mustn't, don't have to; quantifiers", vocab: "diet, sleep, exercise and stress", skills: "a health leaflet; giving and asking for advice", pron: "silent letters (honest, knee, write, climb, listen)", ielts: "Notice completion · Responses: advice and agreeing · Sentence completion: modals" },
      { no: 4, title: "Saving energy", theme: "Energy and the environment", grammar: "the passive: present, past, future and with modal verbs", vocab: "energy, appliances and renewable sources", skills: "a school energy report; describe how something is made", pron: "stress in two-syllable words (record, present)", ielts: "Paragraph completion · Cloze passage · Closest meaning: active and passive" },
      { no: 5, title: "Jobs of the future", theme: "Careers and automation", grammar: "verb patterns: -ing or to-infinitive (enjoy doing, decide to do, allow someone to do; stop, remember, try)", vocab: "careers, skills and automation (automation, obsolete, collaborate, pursue, demanding)", skills: "an article on future jobs; a careers talk", pron: "stress with -tion, -sion, -ic, -ity and -ian", ielts: "Reading comprehension: detail, reference and words in context · Cloze passage: verb patterns" },
      { no: 6, title: "Living with technology", theme: "Electronic devices", grammar: "relative clauses: who, which, that, whose, where, when; defining and non-defining", vocab: "devices, apps and staying safe online", skills: "a tech review; explain how to use a device", pron: "stressed endings -ee, -eer, -ese, -ique and -oo", ielts: "Sentences from cues: relative clauses · Sentence completion · Signs and notices" },
      { no: 7, title: "Travel and natural wonders", theme: "Tourism", grammar: "conditional sentences (types 1 and 2), unless, and wish", vocab: "tourism, landscapes and travel problems", skills: "a travel blog; plan a trip", pron: "plural and third-person -s: /s/, /z/ and /ɪz/", ielts: "Closest meaning: conditionals and wish · Signs and notices · Pronunciation: -s endings" },
      { no: 8, title: "Traditions then and now", theme: "Lifestyle and cultural heritage", grammar: "comparison: comparatives, superlatives, (not) as … as, the more … the more, comparing adverbs", vocab: "customs, festivals, heritage and the generation gap", skills: "an article on keeping traditions alive; compare life then and now", pron: "th /θ/ and /ð/; ch /tʃ/, /k/ and /ʃ/", ielts: "Sentence order · Sentence insertion · Closest meaning: comparison" },
      { no: 9, title: "English around the world", theme: "Languages and communication", grammar: "reported speech: statements, questions, requests and commands", vocab: "languages, communication and ways to learn", skills: "an interview with language learners; report what people said", pron: "stress in three-syllable words", ielts: "Closest meaning: reported speech · Responses: requests and thanks · Word stress" },
      { no: 10, title: "Protecting our planet", theme: "Planet Earth and wildlife", grammar: "word formation: suffixes for nouns, adjectives, adverbs and verbs; negative prefixes", vocab: "environment, wildlife, pollution and plastic", skills: "a Green Week notice; a report on a wildlife problem", pron: "the letters o and u: /ʌ/, /əʊ/, /uː/ and /ʊ/", ielts: "Cloze passage: word forms and collocations · Notice completion · Pronunciation" },
      { no: 11, title: "Friends and experiences", theme: "Friendship and experiences", grammar: "linking ideas: so … that, such … that, too … to, enough … to, although, despite, because of, so, therefore", vocab: "friendship, experiences and phrasal verbs (get on with, look up to, give up, come up with)", skills: "a story about a first experience; write about a friend", pron: "stress in four-syllable words", ielts: "Closest meaning: linking words · Sentences from cues: so … that · Word stress" },
      { no: 12, title: "Exam ready", theme: "Volunteering and youth", grammar: "the exam's grammar checklist: tag questions, articles, prepositions, suggestions (suggest doing, Why don't we …?)", vocab: "volunteering and collocations with make, do, take and have", skills: "a full paper, timed, with a strategy for every part", pron: "pronunciation and stress review", ielts: "A full paper: all 13 parts, timed" },
    ],
  },
];

/** What a student can do at the end of the course (the course page's "By the end of the course"). */
export const EXAM10_CAN = [
  "Answer every one of the 13 question types of the Hà Nội paper with a clear strategy, and finish 40 questions in 60 minutes.",
  "Use the grammar of Grades 6–9 accurately: tenses, the passive, conditionals and wish, reported speech, relative clauses, verb patterns, comparison and linking words.",
  "Know about 900 words, phrasal verbs and collocations from the Grade 6–9 topics, and choose the right word form in context.",
  "Read a 250–300 word text and find the main idea, details, what a word refers to and what a word means in context.",
  "Hear and mark word stress and the sounds the paper tests (-ed and -s endings, vowels, silent letters).",
  "Score 8.5–9 or more out of 10 in the mock exams, with a list of the few points still to revise before the exam.",
];

/** The six full mock exams (G9-M1 … G9-M6) and when the course sets them. */
export const MOCK_WEEKS: { code: string; week: number }[] = [
  { code: "G9-M1", week: 8 },
  { code: "G9-M2", week: 10 },
  { code: "G9-M3", week: 12 },
  { code: "G9-M4", week: 14 },
  { code: "G9-M5", week: 15 },
  { code: "G9-M6", week: 16 },
];
export const isExam10Level = (lv: string) => /^G9$/i.test(lv);
