/**
 * Live reports: the charts on the student, class and teacher dashboards, where every bar, dot and day opens
 * its own report. Shared types and pure helpers (no database, no React), safe to import in the browser.
 */
export const IELTS_SKILLS = ["listening", "reading", "writing", "speaking"] as const;
export type Skill = (typeof IELTS_SKILLS)[number];
export const SKILL_NAME: Record<Skill, string> = { listening: "Listening", reading: "Reading", writing: "Writing", speaking: "Speaking" };
/** Chart colours, one per skill everywhere (checked for colour-blind readers and contrast on white). */
export const SKILL_HEX: Record<Skill, string> = { reading: "#159a60", listening: "#1b8fd8", speaking: "#d99a00", writing: "#5b4bff" };
export const asSkill = (s: string): Skill => ((IELTS_SKILLS as readonly string[]).includes(s) ? (s as Skill) : "writing");

/** The state of a class task for one student. Colours are kept for these states only. */
export const STATES = ["marked", "waiting", "missing", "todo"] as const;
export type TaskState = (typeof STATES)[number];
export const STATE_NAME: Record<TaskState, string> = { marked: "Marked", waiting: "Waiting for the teacher", missing: "Missing", todo: "Not due yet" };
export const STATE_HEX: Record<TaskState, string> = { marked: "#0f7446", waiting: "#ffc629", missing: "#e83d72", todo: "#cfcfd9" };

export const CRITERIA: Record<"writing" | "speaking", [string, string][]> = {
  writing: [
    ["Answering the task", "Answer every part of the question, and explain one idea fully in each paragraph."],
    ["Coherence", "Give each paragraph one clear topic, and link ideas with this, these and such as well as linking words."],
    ["Vocabulary", "Learn topic phrases, not single words, and check word forms such as effective and effectively."],
    ["Grammar", "Keep three minutes at the end to check verbs, articles and plurals."],
  ],
  speaking: [
    ["Fluency", "Answer, give a reason, then add an example, without stopping to search for a perfect word."],
    ["Vocabulary", "Swap general words such as good and nice for a phrase about the topic."],
    ["Grammar", "Use one longer sentence with because, which or if in every answer."],
    ["Pronunciation", "Listen to a Band 9 answer, then copy its stress and its final sounds."],
  ],
};

export type LogItem = { kind: string; label: string; href?: string };
export type Attempt = {
  id: string;
  skill: Skill;
  label: string;
  band: number;
  at: string; // day, YYYY-MM-DD in Vietnam
  crits: number[]; // the four criteria, in the order of CRITERIA (Writing and Speaking)
  types: { label: string; right: number; total: number }[]; // question types (Reading and Listening)
  note: string;
  estimate: boolean;
  href: string | null;
};
export type TaskRow = {
  id: string;
  title: string;
  skill: Skill;
  cls: string;
  due: string | null;
  at: string | null;
  state: TaskState;
  late: boolean;
  score: number | null;
  max: number;
  pct: number | null;
  feedback: string;
  href: string;
};
export type LessonRow = { slug: string; title: string; level: string | null; pct: number; score: number; total: number; done: number; all: number; at: string; parts: { label: string; best: number; total: number; tries: number }[]; href: string };
export type StudentReport = {
  today: string;
  attempts: Attempt[]; // oldest first
  tasks: TaskRow[]; // oldest first
  lessons: LessonRow[]; // oldest first
  log: Record<string, LogItem[]>; // day -> what was studied
  stats: { streak: number; best: number; activeDays30: number; lastDay: string | null };
};

export type TypeScore = { label: string; right: number; total: number };
export type ClassStudent = {
  id: string;
  name: string;
  avg: number | null;
  done: number;
  missing: number;
  listening: number | null;
  reading: number | null;
  writing: number | null;
  speaking: number | null;
  register: Record<string, Presence>; // lesson -> here or not
  here: number | null; // % of lessons
  units: number | null; // finished units of the class's course
  level: string | null; // newest level check
  streak: number;
  lastDay: string | null;
  cells: Record<string, { s: TaskState; p: number | null }>;
  crits: { writing: number[] | null; speaking: number[] | null }; // averages of the last five answers
  types: { listening: TypeScore[]; reading: TypeScore[] }; // question types in the last five tests
  bands: { skill: Skill; band: number; at: string }[]; // oldest first
};
export type ClassTask = { id: string; title: string; skill: Skill; due: string | null; at: string };
export type ClassReport = { id: string; today: string; students: ClassStudent[]; tasks: ClassTask[]; log: Record<string, { id: string; kinds: string[] }[]>; sessions: { id: string; at: string; topic: string }[]; course: { title: string; units: { label: string; title: string; done: number; avg: number | null }[] } | null };

export type ClassGlance = {
  id: string;
  name: string;
  students: number;
  handed: number | null; // % of the work that is due
  avg: number | null;
  active: number; // students who studied since Monday
  toMark: number;
  here: number | null; // attendance, %
  quiet: { id: string; name: string; last: string | null }[];
  skills: Partial<Record<Skill, number>>;
  weeks: { monday: string; active: number }[];
  tasks: { id: string; title: string; handed: number; avg: number | null }[];
};

// ---------------------------------------------------------------- small helpers

/** Course homework is set for the whole course at once, so "not due yet" shows only the next days (as on My dashboard). */
export const SOON_DAYS = 8;

/** Where a class task stands for one student. */
export function taskState(sub: { graded_at: string | null } | undefined, due: string | null, now = Date.now()): TaskState {
  if (sub) return sub.graded_at ? "marked" : "waiting";
  return due && new Date(due).getTime() < now ? "missing" : "todo";
}

export const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
export const meanPct = (xs: (number | null)[]) => {
  const m = mean(xs.filter((x): x is number => x != null));
  return m == null ? null : Math.round(m);
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const utc = (day: string) => new Date(`${day}T00:00:00Z`);
export const addDays = (day: string, n: number) => new Date(utc(day).getTime() + n * 86400000).toISOString().slice(0, 10);
export const daysBetween = (a: string, b: string) => Math.round((utc(b).getTime() - utc(a).getTime()) / 86400000);
export const mondayOf = (day: string) => addDays(day, -((utc(day).getUTCDay() + 6) % 7));
/** "4 Dec". Written by hand so the server and every browser give the same text. */
export const dm = (day: string) => `${utc(day).getUTCDate()} ${MONTHS[utc(day).getUTCMonth()]}`;
export const longDay = (day: string) => `${WEEKDAYS[utc(day).getUTCDay()]} ${dm(day)}`;
export const seen = (day: string | null, today: string) => {
  if (!day) return "never";
  const n = daysBetween(day, today);
  return n <= 0 ? "today" : n === 1 ? "yesterday" : `${n} days ago`;
};
export const many = (n: number, one: string, more = `${one}s`) => `${n} ${n === 1 ? one : more}`;

/** The average of each criterion over the newest `last` answers. */
export function critAverages(rows: number[][], last = 5): number[] | null {
  const use = rows.slice(-last).filter((r) => r.length === 4 && r.every((n) => Number.isFinite(n) && n > 0));
  return use.length ? [0, 1, 2, 3].map((i) => mean(use.map((r) => r[i]))!) : null;
}
/** The place of the one lowest value as it is shown (one decimal), or -1 when two or more share it. */
export function lowest(xs: number[]) {
  const shown = xs.map((x) => x.toFixed(1));
  const low = Math.min(...shown.map(Number)).toFixed(1);
  return shown.filter((x) => x === low).length === 1 ? shown.indexOf(low) : -1;
}

/** Question types added up over several tests, weakest first. */
export function sumTypes(rows: { types: TypeScore[] }[]) {
  const by = new Map<string, { right: number; total: number }>();
  for (const a of rows)
    for (const t of a.types) {
      const x = by.get(t.label) ?? { right: 0, total: 0 };
      by.set(t.label, { right: x.right + t.right, total: x.total + t.total });
    }
  return [...by].map(([label, v]) => ({ label, ...v, pct: Math.round((v.right / Math.max(1, v.total)) * 100) })).sort((a, b) => a.pct - b.pct);
}

export const BINS: [string, number, number][] = [
  ["Below 50", -1, 50],
  ["50–59", 50, 60],
  ["60–69", 60, 70],
  ["70–79", 70, 80],
  ["80–89", 80, 90],
  ["90–100", 90, Infinity],
];

/** Initials for a student's dot: "Nguyễn Minh Anh" -> "MA" (the given name comes last). */
export const initials = (name: string) =>
  name.trim().split(/\s+/).slice(-2).map((w) => [...w][0] ?? "").join("").toUpperCase();

/** How many different students studied in each of the last eight weeks. */
export function studyWeeks(log: { day: string; student_id: string }[], today: string, of: number) {
  const seen = new Map<string, Set<string>>();
  for (const r of log) {
    const m = mondayOf(r.day);
    (seen.get(m) ?? seen.set(m, new Set()).get(m)!).add(r.student_id);
  }
  return Array.from({ length: 8 }, (_, i) => addDays(mondayOf(today), (i - 7) * 7)).map((monday) => ({ monday, active: seen.get(monday)?.size ?? 0, of }));
}

// ---------------------------------------------------------------- every other result that is saved

/** The register. Colours are kept for these states only. */
export const REGISTER = ["present", "late", "excused", "absent"] as const;
export type Presence = (typeof REGISTER)[number];
export const REGISTER_HEX: Record<Presence, string> = { present: "#0f7446", late: "#ffc629", excused: "#9a99a6", absent: "#e83d72" };
/** Share of lessons somebody came to (late counts, excused lessons are left out), or null before the first register. */
export function attendancePct(rows: { status: string }[]) {
  const counted = rows.filter((r) => r.status !== "excused");
  return counted.length ? Math.round((counted.filter((r) => r.status === "present" || r.status === "late").length / counted.length) * 100) : null;
}

export type CourseUnitRow = { slug: string; label: string; title: string; done: number; all: number; pct: number | null; at: string | null };
export type CourseRow = { code: string; title: string; units: CourseUnitRow[]; done: number; total: number; avg: number | null; test: number | null; extras: number };
export type Records = {
  courses: CourseRow[];
  register: { id: string; at: string; cls: string; topic: string; status: Presence }[]; // oldest first
  checks: { id: string; at: string; line: string; level: string; score: number; total: number }[]; // oldest first
  forms: { id: string; at: string; stage: string; title: string; ratings: { label: string; n: number }[]; overall: string; next: string; comment: string }[]; // newest first
  words: { total: number; learning: number; fresh: number; mastered: number; due: number; hard: { word: string; meaning: string; lapses: number }[] };
  writings: { id: string; title: string; part: string; words: number; at: string }[]; // newest first
  talks: { n: number; spoken: number; days: number; last: string | null };
};
export const CEFR_ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** Tasks past their deadline that somebody has handed in or missed. */
export const dueTasks = (r: ClassReport) => r.tasks.filter((t) => t.due && t.due < r.today && r.students.some((s) => s.cells[t.id] && s.cells[t.id].s !== "todo")).map((t) => t.id);

/** How much of that work these students have handed in, %. */
export function handedPct(students: ClassStudent[], due: string[]) {
  const n = students.length * due.length;
  return n ? Math.round((students.reduce((x, s) => x + due.filter((id) => s.cells[id]?.s === "marked" || s.cells[id]?.s === "waiting").length, 0) / n) * 100) : null;
}
