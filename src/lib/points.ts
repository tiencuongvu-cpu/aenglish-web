import { SERIES_NAME } from "./course/catalogue";
import type { Pricing } from "./course/pricing";
/**
 * Aenglish points (migration 020). Students earn points for study and good results, and can turn them into
 * extra money off a course fee: 100 points = 1% off the course price, at most 20%, once per bill.
 *
 * The database works the points out (private.points_rows): the browser never sends a score. The rules below
 * must stay the same as that SQL; `computePoints` repeats them only for demo mode and for the checks.
 */

export const POINTS_PER_PERCENT = 100;
export const MAX_PERCENT = 20;
/** Most points a teacher can give in one award. */
export const MAX_AWARD = 100;

export type RuleKey = "study_day" | "weekly_goal" | "lesson" | "writing" | "speaking" | "test" | "homework" | "award";
export type PointsRow = { rule: RuleKey | "spent"; times: number; points: number };

/** The rules, in the order they are shown. `how` is what a student reads on /points. */
export const RULES: { key: RuleKey; label: string; how: string; icon: string }[] = [
  { key: "study_day", label: "Study days", how: "5 points for every day you study on the site (lessons, Writing, Speaking, tests or the Pig game)", icon: "📅" },
  { key: "weekly_goal", label: "Weekly goal", how: "20 bonus points for a week with 2 lesson days, 1 Writing and 1 Speaking practice", icon: "🎯" },
  { key: "lesson", label: "Lessons finished", how: "10 points for every lesson you finish, +5 more if you score 80% or better", icon: "📖" },
  { key: "writing", label: "IELTS Writing", how: "15 points for each essay (3 a day count), +10 for AI band 6.5–7, +20 for band 7.5 or higher", icon: "✍️" },
  { key: "speaking", label: "IELTS Speaking", how: "15 points for each answer marked (3 a day count), +10 for AI band 6.5–7, +20 for band 7.5 or higher", icon: "🎤" },
  { key: "test", label: "Reading & Listening tests", how: "25 points for each different test you finish, +10 for band 6.5–7, +20 for band 7.5 or higher (your best try)", icon: "📝" },
  { key: "homework", label: "Class homework", how: "15 points for each task you hand in, +10 more when it is on time", icon: "🏫" },
  { key: "award", label: "Teacher awards", how: "Up to 100 points from your teacher for great work, effort or helping others", icon: "⭐" },
];

/** Percent off the course price that a balance gives now. */
/** max = the cap set in Admin > Prices and offers (MAX_PERCENT until something is saved). */
export const percentFor = (balance: number, max = MAX_PERCENT) => Math.max(0, Math.min(max, Math.floor(balance / POINTS_PER_PERCENT)));
/** Points still needed for the next 1% (0 when the cap is reached). */
export const toNextPercent = (balance: number, max = MAX_PERCENT) => (percentFor(balance, max) >= max ? 0 : POINTS_PER_PERCENT - (Math.max(0, balance) % POINTS_PER_PERCENT));

export type PointsSummary = { rows: PointsRow[]; earned: number; spent: number; balance: number; percent: number; next: number; max: number };

export function summarise(rows: PointsRow[], max = MAX_PERCENT): PointsSummary {
  const earned = rows.filter((r) => r.rule !== "spent").reduce((a, r) => a + r.points, 0);
  const spent = -rows.filter((r) => r.rule === "spent").reduce((a, r) => a + r.points, 0);
  const balance = Math.max(0, earned - spent);
  return { rows, earned, spent, balance, percent: percentFor(balance, max), next: toNextPercent(balance, max), max };
}

/** Course price examples for /points: list price, early-bird price and the best price with 20% from points. */
export function priceExample(list: number, earlyPercent: number, pointsPercent = MAX_PERCENT) {
  const early = Math.round((list * earlyPercent) / 100);
  const points = Math.round((list * pointsPercent) / 100);
  return { list, early, points, best: Math.max(0, list - early - points) };
}

type R = Record<string, unknown>;
const vnDay = (iso: unknown) => new Date(new Date(String(iso)).getTime() + 7 * 3600_000).toISOString().slice(0, 10);
const weekOf = (day: string) => {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
};

/** The same rules as private.points_rows, over plain rows (demo mode and checks). */
export function computePoints(
  sid: string,
  t: { study_log?: R[]; lesson_results?: R[]; writing_attempts?: R[]; speaking_attempts?: R[]; test_attempts?: R[]; submissions?: R[]; assignments?: R[]; points_ledger?: R[] },
  since: string | null = null,
): PointsRow[] {
  const d0 = since ?? "2000-01-01";
  const log = (t.study_log ?? []).filter((r) => r.student_id === sid && String(r.day) >= d0);
  const days = new Set(log.map((r) => String(r.day)));
  const weeks = new Map<string, { lessonDays: Set<string>; w: number; s: number }>();
  for (const r of log) {
    const k = weekOf(String(r.day));
    const w = weeks.get(k) ?? { lessonDays: new Set(), w: 0, s: 0 };
    if (r.kind === "lesson") w.lessonDays.add(String(r.day));
    if (r.kind === "writing") w.w++;
    if (r.kind === "speaking") w.s++;
    weeks.set(k, w);
  }
  const goals = [...weeks.values()].filter((w) => w.lessonDays.size >= 2 && w.w >= 1 && w.s >= 1).length;
  const lessons = (t.lesson_results ?? []).filter((r) => r.student_id === sid && vnDay(r.updated_at) >= d0);
  const done = lessons.filter((r) => Number(r.all_parts) > 0 && Number(r.done_parts) >= Number(r.all_parts));
  const good = done.filter((r) => Number(r.total) > 0 && Number(r.score) * 10 >= Number(r.total) * 8).length;
  const practice = (rows: R[] | undefined) => {
    const byDay = new Map<string, { n: number; b65: number; b75: number }>();
    for (const r of rows ?? []) {
      if (r.user_id !== sid || vnDay(r.created_at) < d0) continue;
      const d = byDay.get(vnDay(r.created_at)) ?? { n: 0, b65: 0, b75: 0 };
      d.n++;
      const band = Number(r.overall);
      if (r.engine === "ai" && band >= 6.5 && band < 7.5) d.b65++;
      if (r.engine === "ai" && band >= 7.5) d.b75++;
      byDay.set(vnDay(r.created_at), d);
    }
    let times = 0;
    let points = 0;
    for (const d of byDay.values()) {
      times += Math.min(d.n, 3);
      points += Math.min(d.n, 3) * 15 + Math.min(d.b65, 3) * 10 + Math.min(d.b75, 3) * 20;
    }
    return { times, points };
  };
  const w = practice(t.writing_attempts);
  const s = practice(t.speaking_attempts);
  const best = new Map<string, number>();
  for (const r of t.test_attempts ?? []) {
    if (r.user_id !== sid || vnDay(r.created_at) < d0) continue;
    const k = `${r.skill}/${r.test_id}`;
    best.set(k, Math.max(best.get(k) ?? -1, Number(r.band ?? 0)));
  }
  const testPts = [...best.values()].reduce((a, b) => a + 25 + (b >= 7.5 ? 20 : b >= 6.5 ? 10 : 0), 0);
  const subs = (t.submissions ?? []).filter((r) => r.student_id === sid && r.submitted_at && vnDay(r.submitted_at) >= d0);
  const onTime = subs.filter((r) => {
    const a = (t.assignments ?? []).find((x) => x.id === r.assignment_id);
    return a?.due_at && String(r.submitted_at) <= String(a.due_at);
  }).length;
  const awards = (t.points_ledger ?? []).filter((r) => r.student_id === sid && r.kind === "award" && vnDay(r.created_at) >= d0);
  return [
    { rule: "study_day", times: days.size, points: days.size * 5 },
    { rule: "weekly_goal", times: goals, points: goals * 20 },
    { rule: "lesson", times: done.length, points: done.length * 10 + good * 5 },
    { rule: "writing", ...w },
    { rule: "speaking", ...s },
    { rule: "test", times: best.size, points: testPts },
    { rule: "homework", times: subs.length, points: subs.length * 15 + onTime * 10 },
    { rule: "award", times: awards.length, points: awards.reduce((a, r) => a + Number(r.points), 0) },
  ];
}

/** Given name for the board: the last two words of a Vietnamese full name (same as the SQL). */
export const boardName = (full: string) => full.trim().split(/\s+/).slice(-2).join(" ");

/** First day of this month / this week in Vietnam time, for the board's "since" filter. */
export function boardSince(range: "month" | "week" | "all", today = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10)) {
  if (range === "all") return null;
  if (range === "month") return `${today.slice(0, 7)}-01`;
  return weekOf(today);
}

/** Prices and the offer come from Admin > Prices and offers, so /points always matches the course pages. */
export const examplePrices = (p: Pricing) => [
  { name: `${SERIES_NAME.core} (A1–C2), one level`, list: p.core },
  { name: `${SERIES_NAME.ielts} course`, list: p.ielts },
  { name: "Grade 10 Entrance English course", list: p.exam10 },
];
