/**
 * Programme dashboards (Admin > Marketing, Admin > Research & Scholarship).
 * The starter tasks of a programme are written in code, so their wording stays in step with the guide;
 * the shared table `admin_tasks` (update 034) keeps their state (ref_key "<module>:<key>", status, done_at) plus any
 * task cô An adds herself. A repeating task (column `repeat`, update 035) counts as done when done_at falls in the
 * current day, week or month.
 * Dates are Vietnam dates ("YYYY-MM-DD").
 */
import { vnParts, vnToday } from "@/lib/schedule";

import type { Module } from "@/lib/growth/types";

export type ProgrammeModule = Module;
export type TaskKind = "once" | "daily" | "weekly" | "monthly";

/** A task as written in code (or added by cô An). */
export type TaskDef = {
  key: string;
  title: string;
  detail?: string;
  kind: TaskKind;
  /** Stage key it belongs to (roadmap), if any. */
  stage?: string;
  /** daily: days of the week it runs, 1 = Monday … 7 = Sunday (default Monday–Saturday). weekly: the one day. */
  days?: number[];
  /** monthly: day of the month it is due. */
  monthDay?: number;
  /** once: the date it is due. */
  due?: string;
  /** Where the button takes you to do it (a page of this site). */
  href?: string;
  /** About how many minutes it takes. */
  minutes?: number;
  custom?: boolean;
};

/** A task's saved state, read from public.admin_tasks (update 034, shared with Research) by `rowFromAdminTask`. */
export type TaskRow = {
  key: string;
  /** admin_tasks.id */
  id: string;
  module: ProgrammeModule;
  custom: boolean;
  title: string | null;
  detail: string | null;
  kind: TaskKind;
  due_on: string | null;
  href: string | null;
  done_on: string | null;
  archived: boolean;
};

/** The columns of admin_tasks this section reads. */
export const ADMIN_TASK_COLUMNS =
  "id, module, stage, kind, title, detail, due_on, status, link, ref_key, done_at, repeat";
export type AdminTaskRecord = {
  id: string;
  module: ProgrammeModule;
  stage: string | null;
  kind: string;
  title: string;
  detail: string | null;
  due_on: string | null;
  status: "todo" | "doing" | "done" | "skipped";
  link: string | null;
  ref_key: string | null;
  done_at: string | null;
  repeat?: "none" | "daily" | "weekly" | "monthly" | null;
};

/** Starter tasks are stored with ref_key "<module>:<key>"; tasks cô An adds have no ref_key and go by their id. */
export const refKey = (module: ProgrammeModule, key: string) =>
  `${module}:${key}`;

/** How a starter task is written into admin_tasks the first time it is ticked, put away or reminded about. */
export function starterRecord(module: ProgrammeModule, def: TaskDef) {
  return {
    module,
    ref_key: refKey(module, def.key),
    title: def.title,
    detail: def.detail ?? null,
    kind: def.kind === "once" ? (def.stage ? "milestone" : "task") : "task",
    stage: def.stage ?? null,
    due_on: def.kind === "once" ? (def.due ?? null) : null,
    link: def.href ?? null,
    repeat: def.kind === "once" ? "none" : def.kind,
  };
}

export function rowFromAdminTask(r: AdminTaskRecord): TaskRow {
  const prefix = `${r.module}:`;
  const starter = !!r.ref_key && r.ref_key.startsWith(prefix);
  const repeat = r.repeat && r.repeat !== "none" ? r.repeat : null;
  return {
    key: starter ? r.ref_key!.slice(prefix.length) : r.id,
    id: r.id,
    module: r.module,
    custom: !starter,
    title: r.title,
    detail: r.detail,
    kind: repeat ?? "once",
    due_on: r.due_on,
    href: r.link,
    done_on: r.status === "done" && r.done_at ? vnParts(r.done_at).date : null,
    archived: r.status === "skipped",
  };
}

export type TaskView = TaskDef & {
  /** Due date in the current period (today for daily, this week's day, this month's day, or the fixed date). */
  dueOn: string | null;
  done: boolean;
  doneOn: string | null;
  overdue: boolean;
  archived: boolean;
  /** admin_tasks.id once the task has a saved row. */
  rowId?: string;
};

const DAY = 86_400_000;
const toDate = (s: string) => new Date(`${s}T00:00:00Z`);
const fmt = (d: Date) => d.toISOString().slice(0, 10);
export const addDays = (s: string, n: number) =>
  fmt(new Date(toDate(s).getTime() + n * DAY));
/** 1 = Monday … 7 = Sunday. */
export const weekday = (s: string) => ((toDate(s).getUTCDay() + 6) % 7) + 1;
export const weekStart = (s: string) => addDays(s, 1 - weekday(s));
export const monthStart = (s: string) => `${s.slice(0, 7)}-01`;
export function monthEnd(s: string) {
  const d = toDate(monthStart(s));
  d.setUTCMonth(d.getUTCMonth() + 1);
  return addDays(fmt(d), -1);
}
export const daysBetween = (a: string, b: string) =>
  Math.round((toDate(b).getTime() - toDate(a).getTime()) / DAY);

/** Where a task stands today. */
/** `since`: the day the plan started; nothing due before it counts as late. */
export function viewTask(
  def: TaskDef,
  row: TaskRow | undefined,
  today = vnToday(),
  since = "",
): TaskView {
  const doneOn = row?.done_on ?? null;
  let dueOn: string | null = null;
  let done = false;
  switch (def.kind) {
    case "daily": {
      const days = def.days ?? [1, 2, 3, 4, 5, 6];
      dueOn = days.includes(weekday(today)) ? today : null;
      done = doneOn === today;
      break;
    }
    case "weekly": {
      const ws = weekStart(today);
      dueOn = addDays(ws, (def.days?.[0] ?? 1) - 1);
      done = !!doneOn && doneOn >= ws;
      break;
    }
    case "monthly": {
      const ms = monthStart(today);
      const last = Number(monthEnd(today).slice(8));
      dueOn = `${today.slice(0, 7)}-${String(Math.min(def.monthDay ?? 1, last)).padStart(2, "0")}`;
      done = !!doneOn && doneOn >= ms;
      break;
    }
    default:
      dueOn = def.due ?? null;
      done = !!doneOn;
  }
  return {
    ...def,
    dueOn,
    done,
    doneOn,
    overdue: !done && !!dueOn && dueOn < today && dueOn >= since,
    archived: !!row?.archived,
    rowId: row?.id,
  };
}

/** Starter tasks merged with their saved state, plus the tasks cô An added. Put-away tasks are left out unless asked. */
export function mergeTasks(
  defs: TaskDef[],
  rows: TaskRow[],
  today = vnToday(),
  withArchived = false,
  since = "",
): TaskView[] {
  const byKey = new Map(rows.map((r) => [r.key, r]));
  const custom: TaskDef[] = rows
    .filter((r) => r.custom && r.title)
    .map((r) => ({
      key: r.key,
      title: r.title!,
      detail: r.detail ?? undefined,
      kind: r.kind,
      due: r.due_on ?? undefined,
      href: r.href ?? undefined,
      custom: true,
    }));
  return [...defs, ...custom]
    .map((d) => viewTask(d, byKey.get(d.key), today, since))
    .filter((t) => withArchived || !t.archived);
}

export type Reminders = {
  overdue: TaskView[];
  today: TaskView[];
  week: TaskView[];
};

/** What needs doing: late first, then today, then the rest of the next 7 days. */
export function reminders(tasks: TaskView[], today = vnToday()): Reminders {
  const open = tasks.filter((t) => !t.done && t.dueOn);
  const end = addDays(today, 7);
  const byDate = (a: TaskView, b: TaskView) =>
    a.dueOn! < b.dueOn! ? -1 : a.dueOn! > b.dueOn! ? 1 : 0;
  return {
    overdue: open.filter((t) => t.overdue).sort(byDate),
    today: open.filter((t) => t.dueOn === today),
    week: open.filter((t) => t.dueOn! > today && t.dueOn! <= end).sort(byDate),
  };
}

/** Days on which a task falls in a month (for the calendar). Daily tasks are left out to keep the calendar readable. */
export function taskDatesInMonth(def: TaskDef, month: string): string[] {
  const start = `${month}-01`;
  const end = monthEnd(start);
  if (def.kind === "once")
    return def.due && def.due >= start && def.due <= end ? [def.due] : [];
  if (def.kind === "monthly") {
    const last = Number(end.slice(8));
    return [
      `${month}-${String(Math.min(def.monthDay ?? 1, last)).padStart(2, "0")}`,
    ];
  }
  if (def.kind === "weekly") {
    const out: string[] = [];
    for (let d = start; d <= end; d = addDays(d, 1))
      if (weekday(d) === (def.days?.[0] ?? 1)) out.push(d);
    return out;
  }
  return [];
}

export const KIND_LABEL: Record<TaskKind, string> = {
  daily: "Every day",
  weekly: "Every week",
  monthly: "Every month",
  once: "One-off",
};
export const WEEKDAY = [
  "",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
