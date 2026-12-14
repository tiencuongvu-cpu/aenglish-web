/**
 * Demo study progress (migration 008): streaks, lesson results and level checks for the sample
 * students, so the student dashboard, the class "Study this week" table and Admin > Student progress
 * have something to show. Days are relative to today (Vietnam time).
 */
import { NEWS_2026 } from "@/lib/content/news-2026";
import { exercisePoints, exercisesOfBody } from "@/lib/progress/study";
import { FX_PROFILES } from "./fixtures";

type Row = Record<string, unknown>;
const DAY = 86400000;
const vnDay = (offset: number) => new Date(Date.now() + 7 * 3600_000 + offset * DAY).toISOString().slice(0, 10);
const at = (offset: number, hour = 12) => new Date(Date.parse(vnDay(offset) + "T00:00:00Z") - 7 * 3600_000 + hour * 3600_000).toISOString();
const students = () => FX_PROFILES.filter((p) => p.role === "student" && p.status === "active");

// For each sample student: days ago they studied (0 = today), and how many lessons they worked on.
const PLAN: [number[], number][] = [
  [[0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 12], 7], // Mỹ… : long streak
  [[0, 1, 2, 5, 6, 9], 4],
  [[1, 2, 3, 4, 8, 11, 13], 5],
  [[0, 3, 7, 14], 2],
  [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15], 9],
  [[9, 10, 16], 1], // quiet for over a week
  [[0, 2, 4, 6], 3],
  [[1, 3], 1],
  [[], 0], // never studied
  [[0, 1, 4, 5, 8], 4],
  [[2, 3, 4], 2],
  [[12, 20], 1], // quiet
];
const LEVELS = ["B1", "B2", "B1", "A2", "C1", null, "B1", "B2", null, "B2", "A2", "B1"];

function lessonsFor(n: number, count: number) {
  const pool = NEWS_2026.slice(0, 30);
  return Array.from({ length: count }, (_, k) => pool[(n * 7 + k * 3) % pool.length]).filter((l, i, a) => a.indexOf(l) === i);
}

export function demoStudyLog(): Row[] {
  const out: Row[] = [];
  students().forEach((s, i) => {
    const [days, nLessons] = PLAN[i % PLAN.length];
    const lessons = lessonsFor(i, nLessons);
    days.forEach((d, k) => {
      const kind = k % 4 === 1 ? "writing" : k % 4 === 3 ? "speaking" : k % 5 === 2 ? "pig" : "lesson";
      const ref = kind === "lesson" ? (lessons[k % Math.max(1, lessons.length)]?.slug ?? "") : kind === "pig" ? "" : `demo-${kind}-${i}-${k}`;
      out.push({ student_id: s.id, day: vnDay(-d), kind, ref, at: at(-d) });
      // Some days have a lesson as well as something else.
      if (kind !== "lesson" && k % 2 === 0 && lessons.length) out.push({ student_id: s.id, day: vnDay(-d), kind: "lesson", ref: lessons[(k + 1) % lessons.length].slug, at: at(-d, 18) });
    });
  });
  return out;
}

export function demoLessonResults(): Row[] {
  const out: Row[] = [];
  students().forEach((s, i) => {
    const [days, nLessons] = PLAN[i % PLAN.length];
    lessonsFor(i, nLessons).forEach((l, k) => {
      const exercises = exercisesOfBody(l.body);
      if (!exercises.length) return;
      const ability = 0.55 + ((i * 13 + k * 7) % 40) / 100;
      const doneParts = k % 3 === 2 ? Math.max(1, Math.floor(exercises.length / 2)) : exercises.length;
      const parts: Record<string, unknown> = {};
      exercises.slice(0, doneParts).forEach((ex, j) => {
        const t = exercisePoints(ex);
        const b = Math.min(t, Math.round(t * (ability + ((j * 5) % 9) / 100)));
        parts[j] = { s: b, b, t, n: 1 + (j % 2), at: at(-(days[k] ?? 3)) };
      });
      const score = Object.values(parts).reduce((t: number, p) => t + (p as { b: number }).b, 0);
      out.push({
        student_id: s.id,
        slug: l.slug,
        title: l.title,
        level: l.level,
        parts,
        score,
        total: exercises.reduce((t, e) => t + exercisePoints(e), 0),
        done_parts: doneParts,
        all_parts: exercises.length,
        first_at: at(-(days[k] ?? 3) - 1),
        updated_at: at(-(days[k] ?? 3)),
      });
    });
  });
  return out;
}

export function demoLevelChecks(): Row[] {
  const out: Row[] = students()
    .map((s, i) => (LEVELS[i] ? { id: `dl000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`, student_id: s.id, level: LEVELS[i], score: 6 + i, total: 18, taken_at: at(-18 - i) } : null))
    .filter((x) => x !== null) as Row[];
  // One of the students waiting for approval took the level check while waiting.
  const waiting = FX_PROFILES.find((p) => p.role === "student" && p.status === "pending");
  if (waiting) out.push({ id: "dl000000-0000-4000-8000-000000000099", student_id: waiting.id, level: "B1", score: 10, total: 18, taken_at: at(0, 9) });
  return out;
}

/**
 * Lesson views for the last 40 days (migration 010 post_views), so Admin > Lesson views has a chart.
 * Newer lessons get more views; a few lessons are left with none on purpose.
 */
export function demoPostViews(): Row[] {
  const out: Row[] = [];
  const lessons = [...NEWS_2026].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 24);
  lessons.forEach((l, i) => {
    if (i % 7 === 5) return; // never opened
    for (let d = 0; d < 40; d++) {
      if (vnDay(-d) < l.date) continue;
      const base = Math.max(0, 14 - i) + ((d * 7 + i * 3) % 6) - (d > 20 ? 4 : 0) + (new Date(Date.parse(vnDay(-d))).getUTCDay() === 1 ? 5 : 0);
      if (base <= 0) continue;
      out.push({ slug: l.slug, day: vnDay(-d), views: base, members: Math.floor(base * (0.25 + ((i + d) % 4) / 10)) });
    }
  });
  return out;
}
