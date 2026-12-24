/**
 * Study tips: how tips are sorted (Vu, 17 Dec 2026). A tip carries tags in posts.tags (migration 028):
 *   "skill:listening", "course:I7", "type:map-labelling".
 * Skills and question types follow the official IELTS format (Cambridge, IDP, British Council); courses are
 * the nine Aenglish courses. Add a question type here and it appears in the filters and the editor at once.
 */
export const SKILLS = [
  { id: "listening", label: "Listening" },
  { id: "reading", label: "Reading" },
  { id: "writing", label: "Writing" },
  { id: "speaking", label: "Speaking" },
  { id: "vocabulary", label: "Vocabulary" },
  { id: "grammar", label: "Grammar" },
  { id: "study", label: "Study plan & test day" },
] as const;
export type SkillId = (typeof SKILLS)[number]["id"];

export const TIP_COURSES = [
  { id: "A1", label: "Core A1" },
  { id: "A2", label: "Core A2" },
  { id: "B1", label: "Core B1" },
  { id: "B2", label: "Core B2" },
  { id: "C1", label: "Core C1" },
  { id: "C2", label: "Core C2" },
  { id: "I5", label: "IELTS Band 5–7" },
  { id: "I7", label: "IELTS Band 7–8" },
  { id: "I8", label: "IELTS Band 8+" },
  { id: "G9", label: "Grade 10 Entrance" },
] as const;
export type CourseId = (typeof TIP_COURSES)[number]["id"];

/** Question and task types, by skill. IELTS names as on the official test. */
export const TYPES: Record<SkillId, { id: string; label: string }[]> = {
  listening: [
    { id: "form-completion", label: "Form, note and table completion" },
    { id: "listening-mcq", label: "Multiple choice" },
    { id: "listening-matching", label: "Matching" },
    { id: "map-labelling", label: "Map and plan labelling" },
    { id: "listening-diagram", label: "Flow-chart and diagram completion" },
    { id: "listening-sentence", label: "Sentence completion and short answers" },
    { id: "listening-general", label: "All question types" },
  ],
  reading: [
    { id: "tfng", label: "True / False / Not Given" },
    { id: "ynng", label: "Yes / No / Not Given" },
    { id: "matching-headings", label: "Matching headings" },
    { id: "matching-information", label: "Matching information" },
    { id: "matching-features", label: "Matching features" },
    { id: "sentence-endings", label: "Matching sentence endings" },
    { id: "summary-completion", label: "Sentence, summary and note completion" },
    { id: "reading-mcq", label: "Multiple choice" },
    { id: "reading-diagram", label: "Diagram, table and flow-chart completion" },
    { id: "reading-short", label: "Short-answer questions" },
    { id: "reading-general", label: "Skimming, scanning and timing" },
  ],
  writing: [
    { id: "task1-line", label: "Task 1: line graphs" },
    { id: "task1-bar", label: "Task 1: bar charts" },
    { id: "task1-pie", label: "Task 1: pie charts" },
    { id: "task1-table", label: "Task 1: tables" },
    { id: "task1-process", label: "Task 1: processes" },
    { id: "task1-map", label: "Task 1: maps" },
    { id: "task1-general", label: "Task 1: overview and structure" },
    { id: "task2-opinion", label: "Task 2: opinion essays" },
    { id: "task2-discussion", label: "Task 2: discuss both views" },
    { id: "task2-problem", label: "Task 2: problem and solution" },
    { id: "task2-advantages", label: "Task 2: advantages and disadvantages" },
    { id: "task2-twopart", label: "Task 2: two-part questions" },
    { id: "task2-general", label: "Task 2: planning and paragraphs" },
    { id: "writing-core", label: "Everyday writing (emails, stories)" },
  ],
  speaking: [
    { id: "speaking-part1", label: "Part 1: interview" },
    { id: "speaking-part2", label: "Part 2: long turn" },
    { id: "speaking-part3", label: "Part 3: discussion" },
    { id: "pronunciation", label: "Pronunciation" },
    { id: "fluency", label: "Fluency and coherence" },
    { id: "speaking-core", label: "Everyday speaking" },
  ],
  vocabulary: [
    { id: "word-learning", label: "Learning and remembering words" },
    { id: "collocations", label: "Collocations and phrases" },
    { id: "paraphrasing", label: "Paraphrasing" },
    { id: "academic-words", label: "Academic and topic words" },
  ],
  grammar: [
    { id: "tenses", label: "Tenses" },
    { id: "complex-sentences", label: "Complex sentences" },
    { id: "grammar-accuracy", label: "Accuracy and common errors" },
    { id: "grammar-basics", label: "Basics" },
  ],
  study: [
    { id: "study-plan", label: "Study plans and habits" },
    { id: "test-day", label: "Test day" },
    { id: "band-scores", label: "Band scores and marking" },
  ],
};

const ALL_TYPES = Object.entries(TYPES).flatMap(([skill, list]) => list.map((t) => ({ ...t, skill: skill as SkillId })));
export const TYPE_LABEL: Record<string, string> = Object.fromEntries(ALL_TYPES.map((t) => [t.id, t.label]));
export const SKILL_LABEL: Record<string, string> = Object.fromEntries(SKILLS.map((s) => [s.id, s.label]));
export const COURSE_LABEL: Record<string, string> = Object.fromEntries(TIP_COURSES.map((c) => [c.id, c.label]));
export const skillOfType = (type: string) => ALL_TYPES.find((t) => t.id === type)?.skill ?? null;

export const isSkill = (s?: string | null): s is SkillId => SKILLS.some((x) => x.id === s);
export const isCourse = (s?: string | null): s is CourseId => TIP_COURSES.some((x) => x.id === s);
export const isType = (s?: string | null): s is string => Boolean(s && TYPE_LABEL[s]);

export type TipTags = { skills: SkillId[]; courses: CourseId[]; types: string[] };

/** Reads a post's tags; anything unknown is ignored. */
export function readTags(tags: string[] | null | undefined): TipTags {
  const out: TipTags = { skills: [], courses: [], types: [] };
  for (const t of tags ?? []) {
    const [k, v] = t.split(":");
    if (k === "skill" && isSkill(v)) out.skills.push(v);
    else if (k === "course" && isCourse(v)) out.courses.push(v);
    else if (k === "type" && isType(v)) out.types.push(v);
  }
  // A question type always implies its skill.
  for (const ty of out.types) {
    const s = skillOfType(ty);
    if (s && !out.skills.includes(s)) out.skills.push(s);
  }
  return out;
}

/** Tags from the editor's choices, cleaned. */
export function makeTags(t: Partial<TipTags>): string[] {
  const skills = (t.skills ?? []).filter(isSkill);
  const types = (t.types ?? []).filter(isType);
  for (const ty of types) {
    const s = skillOfType(ty);
    if (s && !skills.includes(s)) skills.push(s);
  }
  const courses = (t.courses ?? []).filter(isCourse);
  return [...new Set([...skills.map((s) => `skill:${s}`), ...courses.map((c) => `course:${c}`), ...types.map((ty) => `type:${ty}`)])];
}
