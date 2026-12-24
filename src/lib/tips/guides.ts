/**
 * Ready-made writing guides ("skills") for the Study tips AI writer (Vu, 17 Dec 2026).
 * Each question type has the facts of the real task (official IELTS format, as published by Cambridge,
 * IDP and the British Council) and what a good tip on it must explain. The house style is the same as the
 * 100 tips in content/tips/: why it matters, steps, a worked exam-style example, common mistakes, a tip box,
 * useful words and a quick check. The AI only writes a DRAFT; cô An reads and publishes it.
 */
import { COURSE_LABEL, SKILL_LABEL, TYPE_LABEL, type CourseId, type SkillId } from "./taxonomy";

export const TYPE_GUIDE: Record<string, string> = {
  // Listening: 4 parts, 40 questions, about 30 minutes, heard ONCE; 30 seconds to read before each part or section (45 before Part 4),
  // half a minute to check after each part; 10 minutes to transfer at the end on paper, 2 minutes to check on computer.
  "form-completion": "IELTS Listening (often Part 1): fill a form, notes or a table with words or numbers. The instruction gives a word limit (e.g. ONE WORD AND/OR A NUMBER). Spelling counts; names are often spelled aloud; speakers correct themselves (distractors). Cover: predicting the kind of answer (number, name, date, noun), the word limit, spelling and numbers, and listening for corrections.",
  "listening-mcq": "IELTS Listening multiple choice: one answer from A–C, or two/three from a longer list. Options are paraphrased; all options are usually mentioned, and the wrong ones are rejected or changed. Cover: underlining key ideas in the question, listening for the meaning not the same words, and waiting for the speaker's final decision.",
  "listening-matching": "IELTS Listening matching: match items to a list of options (e.g. people to opinions, places to features). Options are in random order; questions follow the recording order. Cover: reading the option box first, keeping track of the item being discussed, and paraphrase.",
  "map-labelling": "IELTS Listening map, plan or diagram labelling (often Part 2): label places on a map with letters A–I or words. Cover: orienting yourself before listening (entrance, You are here, north), direction language (opposite, next to, at the far end, turn left, beyond, in the corner), and following the speaker's route.",
  "listening-diagram": "IELTS Listening flow-chart or diagram completion: complete steps of a process or parts of a machine, with a word limit or from a box of options. Cover: following the sequence, sequence words (first, once, after that), and predicting nouns/verbs.",
  "listening-sentence": "IELTS Listening sentence completion and short-answer questions: answers are words from the recording, within the word limit (an answer over the limit is wrong), and must fit the grammar of the sentence. Cover: grammar of the gap, word limit, paraphrase, and checking spelling and plurals.",
  "listening-general": "IELTS Listening in general: 4 parts (social conversation, social monologue, academic discussion, academic lecture), 40 questions, recording heard once, about 30 seconds to read before each section (45 before Part 4) and half a minute to check after each part; on paper 10 minutes to transfer at the end, on computer 2 minutes to check. Cover: using the reading time, predicting, following the order of questions, not getting stuck, and transferring answers carefully.",
  // Reading: Academic, 3 passages, 40 questions, 60 minutes, no extra transfer time.
  tfng: "Academic IELTS Reading True / False / Not Given: statements about FACTS in the passage. TRUE = the passage says the same thing; FALSE = the passage says the opposite or something that cannot also be true; NOT GIVEN = the passage gives no information either way. Questions follow the passage order. Cover: the difference between FALSE and NOT GIVEN, qualifiers (all, some, only, always, first), and not using outside knowledge.",
  ynng: "Academic IELTS Reading Yes / No / Not Given: statements about the WRITER'S VIEWS or claims. YES = agrees with the writer's view; NO = contradicts it; NOT GIVEN = the writer does not say what they think about it. Cover: opinion language (it is doubtful, clearly, arguably), separating the writer's view from others' views, and the NO / NOT GIVEN difference.",
  "matching-headings": "IELTS Reading matching headings: choose the heading for each paragraph from a longer list (more headings than paragraphs). Cover: reading each paragraph for its MAIN idea (often in the first or last sentences), why a heading that matches only one detail is a trap, and doing this question type first if it comes first.",
  "matching-information": "IELTS Reading matching information: which paragraph contains a given piece of information (an example, a reason, a comparison). Answers are NOT in passage order, and a paragraph may be used more than once. Cover: noting the kind of information (example, date, reason), scanning, and leaving these until after other question types.",
  "matching-features": "IELTS Reading matching features: match statements to a list (researchers, places, dates, theories). Cover: finding each name in the passage first, reading around it, and paraphrased statements.",
  "sentence-endings": "IELTS Reading matching sentence endings: join each sentence start to one ending from a box. Cover: grammar fit, meaning fit, the order of the passage, and endings that look right but say something the passage does not.",
  "summary-completion": "IELTS Reading sentence, summary, note or table completion: fill gaps with words from the passage (with a word limit) or from a box. Cover: reading the whole summary first, predicting the part of speech, finding the section of the passage, copying spelling exactly, and the word limit.",
  "reading-mcq": "IELTS Reading multiple choice: choose one answer (A–D) or more from a list. Cover: locating the part of the passage, reading options carefully, eliminating options that are partly true or true but not the answer, and questions about the writer's purpose.",
  "reading-diagram": "IELTS Reading diagram label, table or flow-chart completion: words from the passage, with a word limit. Cover: finding the section that describes the process or object, following order, and copying exact words.",
  "reading-short": "IELTS Reading short-answer questions: answer with words from the passage within the word limit. Cover: question words (what, which, how many), scanning for names and numbers, and the word limit.",
  "reading-general": "Academic IELTS Reading overall: 3 passages of increasing difficulty, about 2,150–2,750 words in total, 40 questions, 60 minutes, no extra time to transfer answers. Cover: skimming, scanning, about 20 minutes a passage, not reading every word, and paraphrase.",
  // Writing: Task 1 at least 150 words in about 20 minutes; Task 2 at least 250 words in about 40 minutes and worth twice as much.
  "task1-line": "Academic IELTS Writing Task 1 line graph: at least 150 words, about 20 minutes. Marked for Task Achievement, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy. Cover: the overview (main trends, no numbers needed), grouping lines, language of change (rose sharply, levelled off, peaked at), and choosing key figures, not every figure.",
  "task1-bar": "Academic IELTS Writing Task 1 bar chart: compare categories (and sometimes time). Cover: an overview of the biggest differences, grouping bars, language of comparison (twice as many as, slightly higher than, by far the largest), and accurate figures.",
  "task1-pie": "Academic IELTS Writing Task 1 pie charts: proportions, often two or more pies. Cover: percentages and fractions (just over a quarter, the majority), comparing pies, an overview of the largest and changing shares.",
  "task1-table": "Academic IELTS Writing Task 1 table: many numbers. Cover: finding patterns before writing, grouping rows or columns, an overview, and selecting figures.",
  "task1-process": "Academic IELTS Writing Task 1 process or diagram: describe stages in order. Cover: an overview (how many stages, start and end), sequence linkers, the passive voice (is heated, are transported), and not giving opinions.",
  "task1-map": "Academic IELTS Writing Task 1 maps: compare a place at two or more times, or plans. Cover: an overview of the biggest changes, location language (to the north of, adjacent to), and change verbs in the passive (was demolished, was replaced by, was extended).",
  "task1-general": "Academic IELTS Writing Task 1 structure: introduction (paraphrase the question), overview (most important point), two body paragraphs with grouped details. Cover: why the overview matters for Task Achievement, 150+ words, 20 minutes, no opinions.",
  "task2-opinion": "IELTS Writing Task 2 opinion essay (To what extent do you agree or disagree?): at least 250 words, about 40 minutes, worth twice Task 1. Cover: a clear position in the introduction kept throughout, two or three developed main ideas with explanation and examples, and a conclusion that restates the view.",
  "task2-discussion": "IELTS Writing Task 2 discussion essay (Discuss both views and give your own opinion): cover both views fairly in separate paragraphs and give your own opinion clearly (introduction and conclusion, or a paragraph).",
  "task2-problem": "IELTS Writing Task 2 problem/cause and solution essay: answer both parts, link each solution to a problem, and develop ideas with explanation and examples.",
  "task2-advantages": "IELTS Writing Task 2 advantages and disadvantages essay: one paragraph each side; if the question asks whether advantages outweigh disadvantages, give a clear answer.",
  "task2-twopart": "IELTS Writing Task 2 two-part (direct) questions: answer BOTH questions fully, one main paragraph each, in the order asked.",
  "task2-general": "IELTS Writing Task 2 planning: analysing the question (topic, task, limits), 5 minutes of planning, 4–5 paragraphs, topic sentences, developing ideas (explain, example, result), and leaving time to check.",
  "writing-core": "Everyday writing for Core A1–C2 courses (emails, messages, stories, reviews, reports, as in Cambridge English exams at each level). Cover: purpose and reader, paragraphs, linking words for the level, and checking.",
  // Speaking: 11–14 minutes, face to face with an examiner, recorded.
  "speaking-part1": "IELTS Speaking Part 1: 4–5 minutes, questions about familiar topics (home, work or study, hobbies). Cover: answering directly then adding a reason or example (2–3 sentences), natural tone, not memorising answers, and what to do if you do not understand.",
  "speaking-part2": "IELTS Speaking Part 2: task card, 1 minute to prepare with paper and pencil, speak for 1–2 minutes, then one or two short follow-up questions. Cover: using the minute (keywords for each point, not sentences), a simple structure, telling a story with past tenses, and keeping going until the examiner stops you.",
  "speaking-part3": "IELTS Speaking Part 3: 4–5 minutes, abstract discussion linked to the Part 2 topic. Cover: giving an opinion and developing it (reason, example, contrast, consequence), comparing past and present, speculating (it might be because), and language for balance.",
  pronunciation: "Pronunciation (IELTS criterion: range of features, intelligibility; Core courses): word stress, sentence stress, chunking, linking, intonation, and individual sounds common for Vietnamese learners (final consonants, /θ/ /ð/, /ʃ/ /s/, -ed and -s endings).",
  fluency: "Fluency and coherence (IELTS Speaking criterion): speaking at length without long pauses, natural fillers, linking ideas, self-correction, and developing answers.",
  "speaking-core": "Everyday speaking for Core A1–C2 courses (introductions, describing, giving opinions, as in Cambridge English speaking tests): useful phrases for the level, turn-taking, and asking for clarification.",
  // Language
  "word-learning": "Learning and remembering vocabulary: spaced repetition, learning words in context with example sentences, word families, recycling new words in speaking and writing.",
  collocations: "Collocations and set phrases: words that naturally go together (make a decision, heavy traffic, highly likely), why they raise the Lexical Resource band, and how to collect them.",
  paraphrasing: "Paraphrasing for IELTS (Reading/Listening recognise it; Writing/Speaking use it): synonyms, changing word form, changing structure, and not changing meaning.",
  "academic-words": "Academic and topic vocabulary (environment, education, technology, health, work): precise words, register, avoiding over-formal or wrong words.",
  tenses: "Tenses: form and use with clear timelines, common errors of Vietnamese learners (missing past forms, present perfect vs past simple), and use in IELTS tasks.",
  "complex-sentences": "Complex sentences: relative clauses, conditionals, subordinate clauses (although, whereas, which), and how they show range in IELTS Grammatical Range and Accuracy, without losing accuracy.",
  "grammar-accuracy": "Grammar accuracy: common errors (articles, subject-verb agreement, plurals, word order), error-free sentences in IELTS bands, and a checking routine.",
  "grammar-basics": "Grammar basics for A1–B1 learners: present simple and continuous, past simple, questions, articles, prepositions of time and place.",
  "study-plan": "Study plans and habits: weekly routines, tracking progress, using the Aenglish courses, tests and dashboard, realistic targets.",
  "test-day": "IELTS test day: paper vs computer-delivered test, identification, timing of each paper, the Speaking test, nerves, and what to bring.",
  "band-scores": "IELTS band scores: how each skill is scored (raw score to band in Listening and Reading, four criteria in Writing and Speaking), how the overall band is rounded, and what each band means.",
};

export const LEVEL_GUIDE: Record<CourseId, string> = {
  A1: "Core A1 learners: very simple English (present simple, short sentences, everyday words), short tip, very clear steps, a short simple example.",
  A2: "Core A2 learners: simple English, short sentences, everyday topics, clear steps and a simple example.",
  B1: "Core B1 learners: clear English at B1, everyday and study topics, explain any new word in the text.",
  B2: "Core B2 learners: natural B2 English, some academic words explained, a fuller example.",
  C1: "Core C1 learners: rich, precise English and a detailed example.",
  C2: "Core C2 learners: sophisticated English, fine distinctions of meaning and style.",
  I5: "Academic IELTS Band 5–7 course (students around Band 5–6.5): clear B2 English, focus on the basics of the task and common mistakes that keep students at Band 5–6.",
  I7: "Academic IELTS Band 7–8 course (students around Band 6.5–7.5): precise English, focus on what separates Band 7 from Band 8.",
  I8: "Academic IELTS Band 8+ course (students at Band 7.5+): advanced English, focus on precision, range and the small errors that stop Band 8.5–9.",
  G9: "Grade 10 Entrance English course (Grade 9 students in Vietnam, CEFR A2 to B1, preparing for the Hà Nội Grade 10 entrance exam in English: 40 multiple-choice questions in 60 minutes): clear A2–B1 English, one exam question type at a time (pronunciation, stress, grammar, words, signs and notices, sentence order, reading cloze, reading comprehension), with a short exam-style example and the trap to avoid. No IELTS.",
};

export type TipChoice = { skill?: SkillId | ""; type?: string; course?: CourseId | "" };

/** The part of the AI prompt that says exactly what tip to write. */
export function tipBrief(c: TipChoice): string {
  const parts: string[] = [];
  if (c.skill) parts.push(`Skill: ${SKILL_LABEL[c.skill]}.`);
  if (c.type && TYPE_LABEL[c.type]) parts.push(`Question or task type: ${TYPE_LABEL[c.type]}. Facts of the task you must get right: ${TYPE_GUIDE[c.type] ?? ""}`);
  if (c.course) parts.push(`Course and readers: ${COURSE_LABEL[c.course]}. ${LEVEL_GUIDE[c.course]}`);
  return parts.join("\n");
}

/** House style shared by every tip (written tips and AI drafts). */
export const TIP_STYLE = `House style for every study tip (follow it exactly):
1. "## Why it matters": 2–4 sentences on what the task is and why students lose marks.
2. "## How to do it": numbered steps written as "- Step 1: ..." bullets, each with a short explanation.
3. "## Worked example": an ORIGINAL exam-style item in the real format (a short extract, recording script lines, a task card, a chart described in a table "| a | b |", or an essay question), then the answer and WHY, step by step, showing the paraphrase or the trap.
4. "## Common mistakes": 3–5 bullets, each mistake with the fix.
5. One "> " tip box with the single most useful habit.
6. "## Useful language": 3–6 word cards "word or phrase :: meaning :: example sentence".
7. "## Quick check": 2–3 questions with "? question" and options "( )", the right one "(x)".
Never copy text from Cambridge, IDP, British Council or any published book: write new examples. Never claim to be an official IELTS or Cambridge centre. Facts about the test (timing, word counts, marking criteria, answer rules) must be accurate.`;
