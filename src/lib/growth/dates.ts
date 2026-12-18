import { addDays, vnToday } from "@/lib/schedule";
import type { Task } from "./types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Whole days from today (Vietnam) to a YYYY-MM-DD date: 0 = today, negative = past. */
export function daysUntil(date: string, today = vnToday()) {
  return Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000);
}

/** "15 Jan 2027" */
export function niceDate(date: string | null | undefined) {
  if (!date) return "No date";
  const [y, m, d] = date.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function monthLabel(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "in 3 days", "today", "5 days late" */
export function dueWords(date: string, today = vnToday()) {
  const n = daysUntil(date, today);
  if (n === 0) return "today";
  if (n === 1) return "tomorrow";
  if (n === -1) return "1 day late";
  if (n < 0) return `${-n} days late`;
  if (n < 60) return `in ${n} days`;
  return `in ${Math.round(n / 30)} months`;
}

export const isOpen = (t: Pick<Task, "status">) => t.status === "todo" || t.status === "doing";

/** Colour of a due date: late = rose, within 3 days = tang, within 14 = butter, else quiet. */
export function dueTone(date: string | null, open: boolean, today = vnToday()) {
  if (!date || !open) return "text-mute";
  const n = daysUntil(date, today);
  if (n < 0) return "text-rose-500 font-bold";
  if (n <= 3) return "text-tang-600 font-bold";
  if (n <= 14) return "text-ink font-semibold";
  return "text-mute";
}

/** Open tasks due within `days` (late ones included), soonest first. */
export function dueSoon<T extends Task>(tasks: T[], days: number, today = vnToday()) {
  const end = addDays(today, days);
  return tasks.filter((t) => isOpen(t) && t.due_on && t.due_on <= end).sort((a, b) => a.due_on!.localeCompare(b.due_on!));
}

/** Share of tasks done (skipped ones do not count either way). */
export function progress(tasks: Pick<Task, "status">[]) {
  const counted = tasks.filter((t) => t.status !== "skipped");
  const done = counted.filter((t) => t.status === "done").length;
  return { done, total: counted.length, pct: counted.length ? Math.round((done / counted.length) * 100) : 0 };
}
