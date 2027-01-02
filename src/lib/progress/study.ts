/**
 * Saved study progress: lesson results, level checks and study days (migration 008).
 * Only the website server writes these tables (service role). Students, their teachers and
 * the admin read them through Row Level Security.
 */
import { gapRight, parseLesson, type Block, type GapItem, type QuizItem } from "@/lib/lesson";
import { dayDiff, vnDay, vnWeek } from "@/lib/pig/engine";

export type StudyKind = "lesson" | "writing" | "speaking" | "pig" | "level" | "review" | "game" | "dsat";

/** What a student aims for each week (Monday to Sunday, Vietnam time). */
export const WEEKLY_GOAL = { lesson: 2, writing: 1, speaking: 1 } as const;
export const GOAL_LABEL: Record<keyof typeof WEEKLY_GOAL, [string, string]> = {
  lesson: ["News Lessons", "News Lesson"],
  writing: ["Writing", "writing task"],
  speaking: ["Speaking", "speaking practice"],
};

// ---------------------------------------------------------------- writing to the log

type Writer = { from: (t: string) => any }; // eslint-disable-line @typescript-eslint/no-explicit-any

/** Note that a student studied today. Never throws: a missing log line must not break marking. */
export async function logStudy(admin: Writer, studentId: string, kind: StudyKind, ref = "") {
  try {
    const { error } = await admin
      .from("study_log")
      .upsert({ student_id: studentId, day: vnDay(), kind, ref: ref.slice(0, 200), at: new Date().toISOString() }, { onConflict: "student_id,day,kind,ref", ignoreDuplicates: true });
    if (error) console.error("Study log:", error.message);
  } catch (e) {
    console.error("Study log:", (e as Error).message);
  }
}

// ---------------------------------------------------------------- streaks and weekly goal

export type LogRow = { student_id: string; day: string; kind: StudyKind; ref?: string };

export type StudyStats = {
  streak: number; // days in a row, ending today or yesterday
  best: number; // longest run in the period read
  today: boolean; // studied today
  lastDay: string | null;
  week: { lesson: number; writing: number; speaking: number; pig: number; review: number; game: number };
  weekDays: boolean[]; // Monday..Sunday of this week
  goalDone: number; // how many of the weekly goal items are reached
  goalTotal: number;
  activeDays30: number;
};

export const EMPTY_STATS: StudyStats = {
  streak: 0,
  best: 0,
  today: false,
  lastDay: null,
  week: { lesson: 0, writing: 0, speaking: 0, pig: 0, review: 0, game: 0 },
  weekDays: Array(7).fill(false),
  goalDone: 0,
  goalTotal: Object.values(WEEKLY_GOAL).reduce((a, b) => a + b, 0),
  activeDays30: 0,
};

export function computeStats(rows: Omit<LogRow, "student_id">[], now = new Date()): StudyStats {
  const today = vnDay(now);
  const monday = vnWeek(now);
  const days = [...new Set(rows.map((r) => r.day))].sort();
  const set = new Set(days);

  // Current streak: count back from today (or from yesterday, if nothing yet today).
  let streak = 0;
  const start = set.has(today) ? 0 : 1;
  for (let i = start; ; i++) {
    const d = vnDay(new Date(now.getTime() - i * 86400000));
    if (!set.has(d)) break;
    streak++;
  }
  let best = 0;
  let run = 0;
  for (let i = 0; i < days.length; i++) {
    run = i > 0 && dayDiff(days[i - 1], days[i]) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }

  const week = { lesson: 0, writing: 0, speaking: 0, pig: 0, review: 0, game: 0 };
  const seen = new Set<string>();
  for (const r of rows) {
    if (r.day < monday || r.kind === "level") continue;
    // A lesson studied on two days still counts as one lesson this week.
    // Pig Talk, word reviews and the game count once a day; lessons and tasks once per item.
    const key = r.kind === "pig" || r.kind === "review" || r.kind === "game" ? `${r.kind}:${r.day}` : `${r.kind}:${r.ref ?? r.day}`;
    if (seen.has(key) || !(r.kind in week)) continue;
    seen.add(key);
    week[r.kind as keyof typeof week]++;
  }
  const weekDays = Array.from({ length: 7 }, (_, i) => set.has(new Date(Date.parse(monday + "T00:00:00Z") + i * 86400000).toISOString().slice(0, 10)));
  const goalDone = (Object.keys(WEEKLY_GOAL) as (keyof typeof WEEKLY_GOAL)[]).reduce((n, k) => n + Math.min(WEEKLY_GOAL[k], week[k]), 0);
  const cutoff = vnDay(new Date(now.getTime() - 29 * 86400000));

  return {
    streak,
    best: Math.max(best, streak),
    today: set.has(today),
    lastDay: days.at(-1) ?? null,
    week,
    weekDays,
    goalDone,
    goalTotal: EMPTY_STATS.goalTotal,
    activeDays30: days.filter((d) => d >= cutoff).length,
  };
}

type Reader = { from: (t: string) => any }; // eslint-disable-line @typescript-eslint/no-explicit-any

/** The database answers at most 1,000 rows at a time: read every page (the query must have a fixed order). */
export async function allRows<T>(page: (from: number, to: number) => PromiseLike<{ data: unknown; error?: unknown }>, max = 20000): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; from < max; from += 1000) {
    const { data, error } = await page(from, from + 999);
    if (error) break; // a table that does not exist yet counts as empty
    const rows = (data ?? []) as T[];
    out.push(...rows);
    if (rows.length < 1000) break;
  }
  return out;
}

/** Every study day of these students in the last 90 days, oldest first. */
export async function loadStudyLog(supabase: Reader, ids: string[]): Promise<LogRow[]> {
  if (!ids.length) return [];
  const since = vnDay(new Date(Date.now() - 90 * 86400000));
  const rows = await allRows<LogRow>((a, b) => supabase.from("study_log").select("student_id, day, kind, ref").in("student_id", ids).gte("day", since).order("day").order("student_id").order("kind").order("ref").range(a, b));
  return rows.map((r) => ({ ...r, day: String(r.day).slice(0, 10) }));
}

/** Streaks and weekly numbers per student, worked out from the study days already read. */
export function statsFromLog(log: LogRow[], ids: string[]): Map<string, StudyStats> {
  const by = new Map<string, LogRow[]>();
  for (const r of log) (by.get(r.student_id) ?? by.set(r.student_id, []).get(r.student_id)!).push(r);
  return new Map(ids.map((id) => [id, by.has(id) ? computeStats(by.get(id)!) : EMPTY_STATS]));
}

/** Streak and weekly numbers for several students at once. */
export async function loadStudyStats(supabase: Reader, ids: string[]): Promise<Map<string, StudyStats>> {
  return statsFromLog(await loadStudyLog(supabase, ids), ids);
}

/** "today", "yesterday", "3 days ago" or "never". */
export function lastSeen(day: string | null) {
  if (!day) return "never";
  const n = dayDiff(day, vnDay());
  return n <= 0 ? "today" : n === 1 ? "yesterday" : `${n} days ago`;
}

// ---------------------------------------------------------------- lesson exercises

export type Exercise = { kind: "quiz"; items: QuizItem[]; section: string } | { kind: "gaps"; items: GapItem[]; section: string };

/** The exercises of a lesson in page order (quizzes and gap fills), each with its section heading. */
export function exercisesOf(blocks: Block[]): Exercise[] {
  const out: Exercise[] = [];
  let section = "The story";
  for (const b of blocks) {
    if (b.type === "h2") section = b.text;
    else if (b.type === "quiz") out.push({ kind: "quiz", items: b.items, section });
    else if (b.type === "gaps") out.push({ kind: "gaps", items: b.items, section });
  }
  return out;
}

export const exercisesOfBody = (body: string) => exercisesOf(parseLesson(body));

export function exercisePoints(ex: Exercise) {
  return ex.kind === "quiz" ? ex.items.length : ex.items.reduce((n, it) => n + it.filter((p) => "answers" in p).length, 0);
}

/** Mark one exercise on the server. Returns null if the answers don't fit the exercise. */
export function gradeExercise(ex: Exercise, answers: unknown): { score: number; total: number } | null {
  if (!Array.isArray(answers)) return null;
  const total = exercisePoints(ex);
  if (answers.length !== total) return null;
  if (ex.kind === "quiz") {
    const score = ex.items.filter((q, i) => {
      const a = answers[i];
      return typeof a === "number" && Number.isInteger(a) && q.options[a]?.correct === true;
    }).length;
    return { score, total };
  }
  const gaps = ex.items.flat().filter((p): p is { answers: string[]; limit?: string } => "answers" in p);
  const score = gaps.filter((g, i) => typeof answers[i] === "string" && gapRight(String(answers[i]).slice(0, 200), g)).length;
  return { score, total };
}

/**
 * One exercise's saved result in lesson_results.parts. s/b/t = last, best and total score, n = tries.
 * a = the answers of the last try, ba = the answers of the best try (kept from 14 Dec 2026; older rows have neither).
 * Quiz answers are option numbers (null = not answered), gap-fill answers are the typed words.
 */
export type SavedAnswer = number | string | null;
export type PartResult = { s: number; b: number; t: number; n: number; at: string; a?: SavedAnswer[]; ba?: SavedAnswer[] };

/** The answers to keep for one exercise: only numbers for a quiz, short strings for a gap fill. */
export function cleanAnswers(ex: Exercise, answers: unknown[]): SavedAnswer[] {
  return ex.kind === "quiz"
    ? answers.map((a) => (typeof a === "number" && Number.isInteger(a) && a >= 0 && a < 20 ? a : null))
    : answers.map((a) => (typeof a === "string" ? a.slice(0, 200) : ""));
}

/** The next saved result of an exercise after a new try (keeps the best try's answers). */
export function nextPart(prev: PartResult | undefined, score: number, total: number, answers: SavedAnswer[], at: string): PartResult {
  const best = score >= (prev?.b ?? 0);
  const part: PartResult = { s: score, b: Math.max(score, prev?.b ?? 0), t: total, n: (prev?.n ?? 0) + 1, at, a: answers };
  const ba = best ? answers : prev?.ba;
  if (ba) part.ba = ba;
  return part;
}
export type LessonResult = {
  slug: string;
  title: string;
  level: string | null;
  parts: Record<string, PartResult>;
  score: number;
  total: number;
  done_parts: number;
  all_parts: number;
  first_at: string;
  updated_at: string;
};

export const pct = (score: number, total: number) => (total ? Math.round((score / total) * 100) : 0);

// ---------------------------------------------------------------- class pulse (teacher + admin)

export type PulseRow = {
  id: string;
  name: string;
  extra?: string; // e.g. the class name on the admin page
  stats: StudyStats;
  lessons: number; // lessons worked on
  lessonsDone: number; // all exercises checked
  lessonAvg: number | null; // average best score, %
  level: { level: string; taken_at: string } | null;
};

/** Everything the teacher's "Study this week" table needs, for a list of students, in three queries. Pass `log` when the study days are read anyway. */
export async function loadPulse(supabase: Reader, students: { id: string; full_name: string; extra?: string }[], log: Promise<LogRow[]> = loadStudyLog(supabase, students.map((s) => s.id))): Promise<PulseRow[]> {
  const ids = students.map((s) => s.id);
  if (!ids.length) return [];
  const [stats, { data: lr }, { data: lc }] = await Promise.all([
    log.then((rows) => statsFromLog(rows, ids)),
    supabase.from("lesson_results").select("student_id, score, total, done_parts, all_parts").in("student_id", ids).limit(20000),
    supabase.from("level_checks").select("student_id, level, taken_at").in("student_id", ids).order("taken_at", { ascending: false }).limit(5000),
  ]);
  const lessons = (lr ?? []) as { student_id: string; score: number; total: number; done_parts: number; all_parts: number }[];
  const levels = new Map<string, { level: string; taken_at: string }>();
  for (const r of (lc ?? []) as { student_id: string; level: string; taken_at: string }[]) if (!levels.has(r.student_id)) levels.set(r.student_id, r);
  return students.map((s) => {
    const mine = lessons.filter((l) => l.student_id === s.id);
    return {
      id: s.id,
      name: s.full_name,
      extra: s.extra,
      stats: stats.get(s.id) ?? EMPTY_STATS,
      lessons: mine.length,
      lessonsDone: mine.filter((l) => l.all_parts && l.done_parts >= l.all_parts).length,
      lessonAvg: mine.length ? Math.round(mine.reduce((t, l) => t + pct(l.score, l.total), 0) / mine.length) : null,
      level: levels.get(s.id) ?? null,
    };
  });
}

/** Students who have not studied for `days` days or more (never studied counts too). */
export const quietFor = (r: PulseRow, days = 7) => !r.stats.lastDay || dayDiff(r.stats.lastDay, vnDay()) >= days;
