/**
 * Admin > Lesson views (/admin/stats): sums the post_views rows (migration 010; one row per lesson per
 * Vietnam day) and the study tables into the numbers the page shows. Pure functions, easy to check.
 */
import { addDays, vnToday } from "./schedule";

export type ViewRow = { slug: string; day: string; views: number; members: number };
export type LessonInfo = { slug: string; title: string; kind: string; level: string | null; published_at: string | null };
export type DayCount = { day: string; views: number; members: number };

export function viewStats(rows: ViewRow[], lessons: LessonInfo[], now = Date.now()) {
  const today = vnToday(now);
  const from7 = addDays(today, -6);
  const from30 = addDays(today, -29);
  const sum = (rs: ViewRow[]) => ({ views: rs.reduce((t, r) => t + Number(r.views), 0), members: rs.reduce((t, r) => t + Number(r.members), 0) });
  const in30 = rows.filter((r) => r.day >= from30 && r.day <= today);

  const perDay: DayCount[] = Array.from({ length: 30 }, (_, i) => ({ day: addDays(from30, i), views: 0, members: 0 }));
  const index = new Map(perDay.map((d, i) => [d.day, i]));
  const bySlug = new Map<string, { views: number; members: number }>();
  for (const r of in30) {
    const d = perDay[index.get(r.day)!];
    d.views += Number(r.views);
    d.members += Number(r.members);
    const s = bySlug.get(r.slug) ?? { views: 0, members: 0 };
    s.views += Number(r.views);
    s.members += Number(r.members);
    bySlug.set(r.slug, s);
  }
  const info = new Map(lessons.map((l) => [l.slug, l]));
  const top = [...bySlug.entries()]
    .map(([slug, v]) => ({ slug, ...v, lesson: info.get(slug) ?? null }))
    .sort((a, b) => b.views - a.views || b.members - a.members || a.slug.localeCompare(b.slug))
    .slice(0, 10);
  // Lessons and tips nobody opened in the last 30 days (Hall of Fame notes left out), newest first.
  const unseen = lessons.filter((l) => l.kind !== "shoutout" && !bySlug.has(l.slug));

  return { last7: sum(in30.filter((r) => r.day >= from7)), last30: sum(in30), perDay, top, unseen };
}

/** study_log rows -> for each kind, how many student-days (one student studying that kind on one day). */
export function studyDaysByKind(rows: { student_id: string; day: string; kind: string }[]) {
  const seen = new Map<string, Set<string>>();
  for (const r of rows) {
    const s = seen.get(r.kind) ?? new Set<string>();
    s.add(`${r.student_id}|${r.day}`);
    seen.set(r.kind, s);
  }
  const byKind = Object.fromEntries([...seen.entries()].map(([k, s]) => [k, s.size])) as Record<string, number>;
  const students = new Set(rows.map((r) => r.student_id)).size;
  const studentDays = new Set(rows.map((r) => `${r.student_id}|${r.day}`)).size;
  return { byKind, students, studentDays };
}
