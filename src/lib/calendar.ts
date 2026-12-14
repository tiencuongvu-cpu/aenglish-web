/**
 * Admin content calendar (/admin/calendar): a Monday-first month grid in Vietnam time, each post on its
 * day, and the empty lesson days (Monday = weekly news lesson, Thursday = topic lesson) still to fill.
 */
import { addDays, isScheduled, vnParts, vnToday, weekdayMon0 } from "./schedule";

export type CalPost = {
  id: string;
  kind: "news" | "blog" | "shoutout";
  title: string;
  level: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
};
export type CalStatus = "live" | "scheduled" | "draft";
export type CalItem = CalPost & { day: string; time: string; status: CalStatus };
export type CalDay = { date: string; inMonth: boolean; isToday: boolean; weekday: number; items: CalItem[]; slot: null | "news" | "topic" };

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-12" from ?m=, or this month (Vietnam time) if missing or wrong. */
export function parseMonth(m: string | undefined, now = Date.now()) {
  const ok = /^(\d{4})-(\d{2})$/.exec(m ?? "");
  if (ok && Number(ok[2]) >= 1 && Number(ok[2]) <= 12 && Number(ok[1]) >= 2000 && Number(ok[1]) <= 2100) return `${ok[1]}-${ok[2]}`;
  return vnToday(now).slice(0, 7);
}

export function shiftMonth(month: string, n: number) {
  const [y, mm] = month.split("-").map(Number);
  const d = new Date(Date.UTC(y, mm - 1 + n, 1));
  return d.toISOString().slice(0, 7);
}

export function monthTitle(month: string) {
  const [y, mm] = month.split("-").map(Number);
  return `${MONTH_NAMES[mm - 1]} ${y}`;
}

/** First and last day shown (whole weeks, Monday to Sunday). */
export function gridRange(month: string) {
  const first = `${month}-01`;
  const last = addDays(`${shiftMonth(month, 1)}-01`, -1);
  return { start: addDays(first, -weekdayMon0(first)), end: addDays(last, 6 - weekdayMon0(last)) };
}

export function calStatus(p: Pick<CalPost, "published" | "published_at">, now = Date.now()): CalStatus {
  if (!p.published) return "draft";
  return isScheduled(p, now) ? "scheduled" : "live";
}

/** The grid's days, each with its posts, and which lesson days are still empty (today and later). */
export function buildCalendar(month: string, posts: CalPost[], now = Date.now()): CalDay[] {
  const { start, end } = gridRange(month);
  const today = vnToday(now);
  const byDay = new Map<string, CalItem[]>();
  for (const p of posts) {
    const at = vnParts(p.published_at ?? p.created_at);
    const item: CalItem = { ...p, day: at.date, time: at.time, status: calStatus(p, now) };
    byDay.set(item.day, [...(byDay.get(item.day) ?? []), item]);
  }
  const order: Record<CalStatus, number> = { live: 0, scheduled: 1, draft: 2 };
  const days: CalDay[] = [];
  for (let d = start; d <= end; d = addDays(d, 1)) {
    const items = (byDay.get(d) ?? []).sort((a, b) => order[a.status] - order[b.status] || a.time.localeCompare(b.time, undefined, { numeric: true }));
    const weekday = weekdayMon0(d);
    const lessonDay = weekday === 0 ? "news" : weekday === 3 ? "topic" : null;
    const slot = lessonDay && d >= today && !items.some((i) => i.kind === "news") ? lessonDay : null;
    days.push({ date: d, inMonth: d.startsWith(month), isToday: d === today, weekday, items, slot });
  }
  return days;
}
