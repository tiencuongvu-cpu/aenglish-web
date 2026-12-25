/** The IELTS Writing question bank: lookup and filters. */
import { TASK1_BAR } from "./bank/task1-bar";
import { TASK1_LINE } from "./bank/task1-line";
import { TASK1_MAP } from "./bank/task1-map";
import { TASK1_MIXED } from "./bank/task1-mixed";
import { TASK1_PIE } from "./bank/task1-pie";
import { TASK1_PROCESS } from "./bank/task1-process";
import { TASK1_TABLE } from "./bank/task1-table";
import { TASK2_OPINION_A } from "./bank/task2-opinion-a";
import { TASK2_OPINION_B } from "./bank/task2-opinion-b";
import { TASK2_OPINION_C } from "./bank/task2-opinion-c";
import { TASK2_OPINION_D } from "./bank/task2-opinion-d";
import { TASK2_DISCUSSION } from "./bank/task2-discussion";
import { TASK2_ADVANTAGES } from "./bank/task2-advantages";
import { TASK2_PROBLEM } from "./bank/task2-problem";
import { TASK2_TWOPART } from "./bank/task2-twopart";
import { TASK2_OPINION_E } from "./bank/task2-opinion-e";
import { TASK2_DISCUSSION_B } from "./bank/task2-discussion-b";
import { TASK2_DISCUSSION_C } from "./bank/task2-discussion-c";
import { TASK2_ADVANTAGES_B } from "./bank/task2-advantages-b";
import { TASK2_ADVANTAGES_C } from "./bank/task2-advantages-c";
import { TASK2_ADVANTAGES_D } from "./bank/task2-advantages-d";
import { TASK2_PROBLEM_B } from "./bank/task2-problem-b";
import { TASK2_PROBLEM_C } from "./bank/task2-problem-c";
import { TASK2_PROBLEM_D } from "./bank/task2-problem-d";
import { TASK2_TWOPART_B } from "./bank/task2-twopart-b";
import { TASK2_TWOPART_C } from "./bank/task2-twopart-c";
import { TASK2_TWOPART_D } from "./bank/task2-twopart-d";
import { TASK1_LINE_B } from "./bank/task1-line-b";
import { TASK1_LINE_C } from "./bank/task1-line-c";
import { TASK1_LINE_D } from "./bank/task1-line-d";
import { TASK1_BAR_B } from "./bank/task1-bar-b";
import { TASK1_BAR_C } from "./bank/task1-bar-c";
import { TASK1_BAR_D } from "./bank/task1-bar-d";
import { TASK1_PIE_B } from "./bank/task1-pie-b";
import { TASK1_PIE_C } from "./bank/task1-pie-c";
import { TASK1_TABLE_B } from "./bank/task1-table-b";
import { TASK1_TABLE_C } from "./bank/task1-table-c";
import { TASK1_TABLE_D } from "./bank/task1-table-d";
import { TASK1_MIXED_B } from "./bank/task1-mixed-b";
import { TASK1_MIXED_C } from "./bank/task1-mixed-c";
import { TASK1_MIXED_D } from "./bank/task1-mixed-d";
import { TASK1_PROCESS_B } from "./bank/task1-process-b";
import { TASK1_PROCESS_C } from "./bank/task1-process-c";
import { TASK1_PROCESS_D } from "./bank/task1-process-d";
import { TASK1_MAP_B } from "./bank/task1-map-b";
import { TASK1_MAP_C } from "./bank/task1-map-c";
import { TASK1_MAP_D } from "./bank/task1-map-d";
import { WRITING_STUDY } from "./study";
import type { QType, Task1Prompt, Task2Prompt, WritingPrompt, WritingTopic } from "./types";

/** Attach the "Language to remember" notes kept in ./study to samples that do not carry their own. */
function withStudy<T extends WritingPrompt>(list: T[]): T[] {
  return list.map((p) => ({ ...p, samples: p.samples.map((s, i) => (s.study ? s : { ...s, study: WRITING_STUDY[`${p.id}#${i + 1}`] })) as T["samples"] }));
}

export const TASK1: Task1Prompt[] = withStudy([
  ...TASK1_LINE, ...TASK1_LINE_B, ...TASK1_LINE_C, ...TASK1_LINE_D,
  ...TASK1_BAR, ...TASK1_BAR_B, ...TASK1_BAR_C, ...TASK1_BAR_D,
  ...TASK1_PIE, ...TASK1_PIE_B, ...TASK1_PIE_C,
  ...TASK1_TABLE, ...TASK1_TABLE_B, ...TASK1_TABLE_C, ...TASK1_TABLE_D,
  ...TASK1_MIXED, ...TASK1_MIXED_B, ...TASK1_MIXED_C, ...TASK1_MIXED_D,
  ...TASK1_PROCESS, ...TASK1_PROCESS_B, ...TASK1_PROCESS_C, ...TASK1_PROCESS_D,
  ...TASK1_MAP, ...TASK1_MAP_B, ...TASK1_MAP_C, ...TASK1_MAP_D,
]);
export const TASK2: Task2Prompt[] = withStudy([
  ...TASK2_OPINION_A, ...TASK2_OPINION_B, ...TASK2_OPINION_C, ...TASK2_OPINION_D, ...TASK2_OPINION_E,
  ...TASK2_DISCUSSION, ...TASK2_DISCUSSION_B, ...TASK2_DISCUSSION_C,
  ...TASK2_ADVANTAGES, ...TASK2_ADVANTAGES_B, ...TASK2_ADVANTAGES_C, ...TASK2_ADVANTAGES_D,
  ...TASK2_PROBLEM, ...TASK2_PROBLEM_B, ...TASK2_PROBLEM_C, ...TASK2_PROBLEM_D,
  ...TASK2_TWOPART, ...TASK2_TWOPART_B, ...TASK2_TWOPART_C, ...TASK2_TWOPART_D,
]);
export const ALL_PROMPTS: WritingPrompt[] = [...TASK1, ...TASK2];

const BY_ID = new Map(ALL_PROMPTS.map((p) => [p.id, p]));
export const getPrompt = (id: string) => BY_ID.get(id) ?? null;

const BASE_T1 = [...TASK1];
const BASE_T2 = [...TASK2];
/** Ids of questions the admin added (stored in the database, ielts_items). */
export const isCustomItem = (id: string) => /^(t1|t2|p1|p2)-x-/.test(id);

/**
 * Add the admin's published questions (from the database) to the bank, after the built-in ones.
 * Called by src/lib/ielts-custom.ts; every list and lookup above then includes them.
 */
export function registerCustomPrompts(list: WritingPrompt[]) {
  TASK1.splice(0, TASK1.length, ...BASE_T1, ...(list.filter((p) => p.task === 1) as Task1Prompt[]));
  TASK2.splice(0, TASK2.length, ...BASE_T2, ...(list.filter((p) => p.task === 2) as Task2Prompt[]));
  ALL_PROMPTS.splice(0, ALL_PROMPTS.length, ...TASK1, ...TASK2);
  BY_ID.clear();
  for (const p of ALL_PROMPTS) BY_ID.set(p.id, p);
}

export function filterPrompts(f: { task?: 1 | 2 | null; type?: QType | null; topic?: WritingTopic | null; q?: string }) {
  const q = (f.q ?? "").trim().toLowerCase();
  return ALL_PROMPTS.filter(
    (p) =>
      (!f.task || p.task === f.task) &&
      (!f.type || p.type === f.type) &&
      (!f.topic || p.topic === f.topic) &&
      (!q || `${p.title} ${p.prompt}`.toLowerCase().includes(q)),
  );
}

/** Previous and next prompt in the same task, for "next question" links. */
export function neighbours(p: WritingPrompt) {
  const list = p.task === 1 ? TASK1 : TASK2;
  const i = list.findIndex((x) => x.id === p.id);
  return { prev: list[i - 1] ?? null, next: list[i + 1] ?? null };
}

/** The standard exam wording around each prompt. */
export const TASK_RUBRIC: Record<1 | 2, { time: string; before: string | null; after: string[] }> = {
  1: {
    time: "You should spend about 20 minutes on this task.",
    before: null,
    after: ["Summarise the information by selecting and reporting the main features, and make comparisons where relevant.", "Write at least 150 words."],
  },
  2: {
    time: "You should spend about 40 minutes on this task.",
    before: "Write about the following topic:",
    after: ["Give reasons for your answer and include any relevant examples from your own knowledge or experience.", "Write at least 250 words."],
  },
};
