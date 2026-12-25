import type { Study } from "../study";

/**
 * Academic IELTS Writing practice: types shared by the question bank, the pages and the marker.
 * All prompts are original (written for Aenglish in the style of real IELTS questions).
 */

export type TaskNo = 1 | 2;

export const TASK1_TYPES = ["line", "bar", "pie", "table", "mixed", "process", "map"] as const;
export const TASK2_TYPES = ["opinion", "discussion", "advantages", "problem", "two-part"] as const;
export type Task1Type = (typeof TASK1_TYPES)[number];
export type Task2Type = (typeof TASK2_TYPES)[number];
export type QType = Task1Type | Task2Type;

export const TYPE_LABEL: Record<QType, string> = {
  line: "Line graph",
  bar: "Bar chart",
  pie: "Pie chart",
  table: "Table",
  mixed: "Mixed charts",
  process: "Process diagram",
  map: "Maps",
  opinion: "Opinion (agree or disagree)",
  discussion: "Discuss both views",
  advantages: "Advantages and disadvantages",
  problem: "Problem and solution",
  "two-part": "Two-part question",
};

export const WRITING_TOPICS = [
  { id: "education", label: "Education" },
  { id: "technology", label: "Technology & science" },
  { id: "environment", label: "Environment" },
  { id: "energy", label: "Energy & resources" },
  { id: "health", label: "Health & food" },
  { id: "work", label: "Work & economy" },
  { id: "society", label: "Family & society" },
  { id: "government", label: "Government & crime" },
  { id: "media", label: "Media & advertising" },
  { id: "globalisation", label: "Travel & globalisation" },
  { id: "culture", label: "Culture, arts & sport" },
  { id: "cities", label: "Cities, housing & transport" },
] as const;
export type WritingTopic = (typeof WRITING_TOPICS)[number]["id"];
export const WTOPIC_LABEL = Object.fromEntries(WRITING_TOPICS.map((t) => [t.id, t.label])) as Record<WritingTopic, string>;

// ---------------------------------------------------------------------------
// Task 1 visuals (drawn as SVG by TaskVisual)
// ---------------------------------------------------------------------------
export type Series = { name: string; values: number[] };

export type LineChart = { kind: "line"; title: string; unit: string; x: string[]; series: Series[]; yMax?: number; yLabel?: string };
export type BarChart = { kind: "bar"; title: string; unit: string; categories: string[]; series: Series[]; horizontal?: boolean; yMax?: number; yLabel?: string };
export type PieChart = { kind: "pie"; title: string; pies: { label: string; slices: { name: string; value: number }[] }[] };
export type TableVisual = { kind: "table"; title: string; columns: string[]; rows: (string | number)[][]; note?: string };
/** One stage of a process diagram. `icon` picks the drawing (otherwise chosen from the words); `alt` is a second
 *  branch that leaves the previous stage at the same point and ends there (e.g. gas and solid after digestion). */
export type ProcessStep = { label: string; note?: string; icon?: string; alt?: { label: string; note?: string; icon?: string } };
/** `loop` draws a return arrow from stage `from` back to stage `to` (1-based), e.g. faulty items sent back. */
export type ProcessVisual = { kind: "process"; title: string; steps: ProcessStep[]; cycle?: boolean; natural?: boolean; loop?: { from: number; to: number; label?: string } };
/** Map features sit on a 100 x 70 grid. */
export type MapFeature = {
  type: "building" | "area" | "trees" | "water" | "road" | "path" | "field" | "car" | "sport";
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
};
export type MapVisual = { kind: "map"; title: string; maps: { label: string; features: MapFeature[] }[] };
export type Visual = LineChart | BarChart | PieChart | TableVisual | ProcessVisual | MapVisual;

// ---------------------------------------------------------------------------
// Plans, samples and prompts
// ---------------------------------------------------------------------------
export type PlanParagraph = {
  /** e.g. "Introduction", "Overview", "Body 1" */
  role: string;
  /** The ONE main idea (or the job) of this paragraph. */
  idea: string;
  /** How to develop it: explanation → example/evidence → result, or the data to select. */
  develop: string[];
};

export type Plan = {
  /** How to think about this question before writing (analyse the task). */
  thinking: string[];
  /** Task 2: the position (thesis) in one sentence. Task 1: the overview in one sentence. */
  thesis: string;
  paragraphs: PlanParagraph[];
  /** Useful topic language (collocations), with no copying of whole sentences. */
  language: string[];
};

export type Criterion = "ta" | "cc" | "lr" | "gra";

export type Sample = {
  /** Short name of the approach, e.g. "Grouped by trend" or "Agree completely". */
  approach: string;
  /** Paragraphs separated by a blank line. */
  text: string;
  /** Why this sample is Band 9, one note per criterion, quoting the text. */
  notes: Record<Criterion, string>;
  /** Grammar, vocabulary, phrases and idioms to learn from this sample. */
  study?: Study;
};

type Base = {
  id: string;
  topic: WritingTopic;
  /** Short title for lists. */
  title: string;
  /** The task as the candidate sees it (without the standard rubric lines). */
  prompt: string;
  plan: Plan;
  samples: [Sample, Sample];
};
export type Task1Prompt = Base & { task: 1; type: Task1Type; visuals: Visual[] };
export type Task2Prompt = Base & { task: 2; type: Task2Type };
export type WritingPrompt = Task1Prompt | Task2Prompt;

// ---------------------------------------------------------------------------
// Marking result (what the AI marker returns, after validation)
// ---------------------------------------------------------------------------
/** Detailed feedback on one criterion: evidence, why this band, what is missing, next step. */
export type CriterionFeedback = import("@/lib/ai/criterion-detail").CriterionDetail;

export type Feedback = {
  summary: string;
  criteria: Record<Criterion, CriterionFeedback>;
  paragraphs: { paragraph: number; main_idea: string; comment: string }[];
  corrections: { original: string; better: string; why: string; criterion: Criterion }[];
  band9_rewrite: { original: string; rewrite: string; what_changed: string };
  /** The gap to Band 9: the changes that would raise the band most, each with what, why and how. */
  band9_gap?: Band9Step<Criterion>[];
  action_plan: string[];
  /** The AI examiners' marks (two, or three when the first two disagree), error-based limits, and whether a teacher should check (marking model v5, 2026-12-24). */
  check?: import("@/lib/ai/examiner").MarkCheck;
  /** The bands are final but the teaching notes could not be written yet; they are written by themselves later (src/lib/writing/remark.ts). */
  notes_pending?: boolean;
};

/** One step on the road to Band 9: what the answer does now, what Band 9 does, why it matters and how to do it. */
export type Band9Step<C extends string = string> = {
  criterion: C;
  now: string;
  band9: string;
  why: string;
  how: string;
  before: string;
  after: string;
};

export type Attempt = {
  id: string;
  user_id: string;
  task: TaskNo;
  prompt_id: string;
  essay: string;
  word_count: number;
  minutes: number | null;
  ta: number | null;
  cc: number | null;
  lr: number | null;
  gra: number | null;
  overall: number | null;
  feedback: Feedback | null;
  engine: "ai" | "estimate";
  created_at: string;
};

export const CRITERIA: Criterion[] = ["ta", "cc", "lr", "gra"];
export const CRITERION_LABEL = (task: TaskNo): Record<Criterion, string> => ({
  ta: task === 1 ? "Task Achievement" : "Task Response",
  cc: "Coherence & Cohesion",
  lr: "Lexical Resource",
  gra: "Grammatical Range & Accuracy",
});
export const CRITERION_SHORT = (task: TaskNo): Record<Criterion, string> => ({ ta: task === 1 ? "TA" : "TR", cc: "CC", lr: "LR", gra: "GRA" });

/** Task band = mean of the four criteria, rounded DOWN to the nearest half band (the usual examiner convention). */
export function taskBand(b: Pick<Attempt, Criterion>) {
  const v = CRITERIA.map((c) => b[c]);
  if (v.some((x) => x == null)) return null;
  const mean = (v as number[]).reduce((a, x) => a + x, 0) / 4;
  return Math.floor(mean * 2) / 2;
}

export const countWords = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;
