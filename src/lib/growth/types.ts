/**
 * Admin "Growth" sections (Research & Scholarship, Marketing): the shared shapes (update 034).
 * Both sections keep their tasks in one table, admin_tasks, told apart by `module`.
 */
export type Module = "marketing" | "research";
export type TaskKind = "task" | "milestone" | "deadline";
export type TaskStatus = "todo" | "doing" | "done" | "skipped";
export type CheckItem = { text: string; done: boolean };

export type Task = {
  id: string;
  module: Module;
  stage: string | null;
  kind: TaskKind;
  title: string;
  detail: string | null;
  owner: string | null;
  due_on: string | null;
  status: TaskStatus;
  priority: number;
  checklist: CheckItem[];
  link: string | null;
  ref_key: string | null;
  sort: number;
  done_at: string | null;
  updated_at: string;
};

export type FileRow = {
  id: string;
  module: Module;
  title: string;
  url: string | null;
  kind: string | null;
  status: "draft" | "review" | "final";
  notes: string | null;
  updated_at: string;
};

export const TASK_COLS = "id, module, stage, kind, title, detail, owner, due_on, status, priority, checklist, link, ref_key, sort, done_at, updated_at";
export const FILE_COLS = "id, module, title, url, kind, status, notes, updated_at";

export const KIND_LABEL: Record<TaskKind, string> = { task: "Task", milestone: "Milestone", deadline: "Deadline" };
export const KIND_ICON: Record<TaskKind, string> = { task: "☐", milestone: "◆", deadline: "⏰" };
export const STATUS_LABEL: Record<TaskStatus, string> = { todo: "To do", doing: "In progress", done: "Done", skipped: "Skipped" };
export const STATUS_STYLE: Record<TaskStatus, string> = {
  todo: "bg-white",
  doing: "bg-sky-100",
  done: "bg-lime-300",
  skipped: "bg-paper-2 text-mute",
};
export const OWNERS = ["An", "Vu", "An & Vu", "Claude", "Adviser", "Teachers"] as const;

/** The table is missing until update 034 runs: Supabase says "relation … does not exist" or "schema cache". */
export function missingTable(error: { message?: string } | null | undefined) {
  return !!error && /relation|does not exist|schema cache/i.test(error.message ?? "");
}

export function normChecklist(v: unknown): CheckItem[] {
  if (!Array.isArray(v)) return [];
  return v
    .map((x) => (x && typeof x === "object" ? (x as Record<string, unknown>) : {}))
    .filter((x) => typeof x.text === "string" && (x.text as string).trim())
    .map((x) => ({ text: String(x.text).slice(0, 300), done: x.done === true }));
}

export function normTask(r: Record<string, unknown>): Task {
  return { ...(r as unknown as Task), checklist: normChecklist(r.checklist), priority: Number(r.priority ?? 2) };
}
