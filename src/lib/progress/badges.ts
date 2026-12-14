/**
 * Badges on the student dashboard, worked out from what the student already has saved
 * (study days, lesson results, My words, IELTS attempts, level checks). No table of their own:
 * a badge is earned the moment the numbers reach it, and the same numbers always give the same badges.
 */
import { vnDay } from "@/lib/pig/engine";
import { computeStats, type LessonResult, type LogRow } from "./study";
import { wordStats } from "./words";

export type BadgeInput = {
  bestStreak: number; // longest run of study days in a row
  studyDays: number; // days with any study saved
  lessons: number; // lessons with at least one exercise checked
  lessonsFinished: number; // lessons with every exercise checked
  words: number; // words in My words
  mastered: number; // words at the mastered step
  reviewDays: number; // days with a word review
  writing: number; // IELTS Writing answers marked
  speaking: number; // IELTS Speaking practices marked
  levelChecks: number; // level checks taken
  levelUp: boolean; // a later level check gave a higher level than the first one
};

type Family = {
  id: string;
  emoji: string;
  tone: string; // background class
  tiers: number[];
  value: (i: BadgeInput) => number;
  title: (n: number) => string;
  how: (n: number) => string;
};

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export const BADGE_FAMILIES: Family[] = [
  { id: "streak", emoji: "🔥", tone: "bg-tang-100", tiers: [3, 7, 14, 30], value: (i) => i.bestStreak, title: (n) => `${n}-day streak`, how: (n) => `Study ${n} days in a row` },
  { id: "days", emoji: "📅", tone: "bg-sky-100", tiers: [5, 20, 50, 100], value: (i) => i.studyDays, title: (n) => `${n} study days`, how: (n) => `Study on ${plural(n, "day")}` },
  { id: "lessons", emoji: "📰", tone: "bg-lime-100", tiers: [1, 5, 20, 50], value: (i) => i.lessons, title: (n) => (n === 1 ? "First lesson" : `${n} lessons`), how: (n) => `Check exercises in ${plural(n, "lesson")}` },
  { id: "finished", emoji: "✅", tone: "bg-lime-100", tiers: [1, 10, 30], value: (i) => i.lessonsFinished, title: (n) => (n === 1 ? "Lesson finisher" : `${n} lessons finished`), how: (n) => `Finish every exercise in ${plural(n, "lesson")}` },
  { id: "words", emoji: "⭐", tone: "bg-butter-100", tiers: [10, 50, 200], value: (i) => i.words, title: (n) => `${n} words saved`, how: (n) => `Save ${plural(n, "word")} to My words` },
  { id: "mastered", emoji: "🧠", tone: "bg-lilac-100", tiers: [5, 25, 100], value: (i) => i.mastered, title: (n) => `${n} words mastered`, how: (n) => `Master ${plural(n, "word")} in My words` },
  { id: "review", emoji: "🔁", tone: "bg-lilac-100", tiers: [3, 10, 30], value: (i) => i.reviewDays, title: (n) => `Reviewed on ${n} days`, how: (n) => `Review My words on ${plural(n, "day")}` },
  { id: "writing", emoji: "✍️", tone: "bg-sky-100", tiers: [1, 5, 20], value: (i) => i.writing, title: (n) => (n === 1 ? "First IELTS writing" : `${n} IELTS writings`), how: (n) => `Get ${plural(n, "IELTS Writing answer")} marked` },
  { id: "speaking", emoji: "🎤", tone: "bg-rose-100", tiers: [1, 5, 20], value: (i) => i.speaking, title: (n) => (n === 1 ? "First IELTS speaking" : `${n} IELTS speakings`), how: (n) => `Get ${plural(n, "IELTS Speaking practice", "IELTS Speaking practices")} marked` },
  { id: "level", emoji: "🎯", tone: "bg-sky-100", tiers: [1], value: (i) => i.levelChecks, title: () => "Know your level", how: () => "Take the free level check" },
  { id: "levelup", emoji: "🚀", tone: "bg-tang-100", tiers: [1], value: (i) => (i.levelUp ? 1 : 0), title: () => "Level up", how: () => "Reach a higher level in a later level check" },
];

export type Badge = {
  id: string; // family id + tier, e.g. "streak-7"
  emoji: string;
  tone: string;
  title: string;
  how: string;
  have: number;
  need: number;
  tier: number; // 1-based step within its family
  tiers: number;
};

/** Earned badges (the highest step of each family) and the next step of each family, closest first. */
export function computeBadges(input: BadgeInput) {
  const earned: Badge[] = [];
  const next: Badge[] = [];
  let count = 0; // every step earned, for "12 badges"
  for (const f of BADGE_FAMILIES) {
    const have = Math.max(0, Math.floor(f.value(input)));
    const reached = f.tiers.filter((t) => have >= t);
    count += reached.length;
    const make = (need: number, tier: number): Badge => ({ id: `${f.id}-${need}`, emoji: f.emoji, tone: f.tone, title: f.title(need), how: f.how(need), have, need, tier, tiers: f.tiers.length });
    if (reached.length) earned.push(make(reached[reached.length - 1], reached.length));
    const up = f.tiers.find((t) => have < t);
    if (up != null) next.push(make(up, reached.length + 1));
  }
  next.sort((a, b) => b.have / b.need - a.have / a.need || a.need - b.need);
  return { earned, next, count, total: BADGE_FAMILIES.reduce((n, f) => n + f.tiers.length, 0) };
}

/** CEFR level order, for "level up". */
const ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const levelRank = (level: string | null | undefined) => ORDER.indexOf(String(level ?? "").toUpperCase());

/** The names CEFR levels are usually given in English. */
export const LEVEL_NAME: Record<string, string> = {
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper intermediate",
  C1: "Advanced",
  C2: "Proficient",
};

// ---------------------------------------------------------------- reading a student's numbers

type Reader = { from: (t: string) => any }; // eslint-disable-line @typescript-eslint/no-explicit-any
export type LevelRow = { level: string; score: number; total: number; taken_at: string };

/**
 * Everything badges, the "Today" card and the level certificate need for one student, read with the
 * caller's client (Row Level Security applies: a student reads their own rows). Tables that do not
 * exist yet (a migration not run) simply count as empty.
 */
export async function loadAchievements(supabase: Reader, studentId: string, now = new Date()) {
  const [{ data: logRows }, { data: lessonRows }, { data: wordRows }, { count: writing }, { count: speaking }, { data: levelRows }] = await Promise.all([
    supabase.from("study_log").select("day, kind, ref").eq("student_id", studentId).limit(10000),
    // Full rows, newest first: the dashboard lists them too, so it needs no second read.
    supabase.from("lesson_results").select("slug, title, level, score, total, done_parts, all_parts, updated_at").eq("student_id", studentId).order("updated_at", { ascending: false }).limit(2000),
    supabase.from("word_bank").select("box, due").eq("student_id", studentId).limit(2000),
    supabase.from("writing_attempts").select("id", { count: "exact", head: true }).eq("user_id", studentId),
    supabase.from("speaking_attempts").select("id", { count: "exact", head: true }).eq("user_id", studentId),
    supabase.from("level_checks").select("level, score, total, taken_at").eq("student_id", studentId).order("taken_at", { ascending: false }).limit(50),
  ]);
  const log = ((logRows ?? []) as LogRow[]).map((r) => ({ ...r, day: String(r.day).slice(0, 10) }));
  const stats = computeStats(log, now);
  const lessons = (lessonRows ?? []) as LessonResult[];
  const words = (wordRows ?? []) as { box: number; due: string }[];
  const wstats = wordStats(words, vnDay(now));
  const levels = (levelRows ?? []) as LevelRow[];
  const first = levels.at(-1);
  const input: BadgeInput = {
    bestStreak: stats.best,
    studyDays: new Set(log.filter((r) => r.kind !== "level").map((r) => r.day)).size,
    lessons: lessons.length,
    lessonsFinished: lessons.filter((r) => r.all_parts > 0 && r.done_parts >= r.all_parts).length,
    words: wstats.total,
    mastered: wstats.mastered,
    reviewDays: new Set(log.filter((r) => r.kind === "review").map((r) => r.day)).size,
    writing: writing ?? 0,
    speaking: speaking ?? 0,
    levelChecks: levels.length,
    levelUp: !!first && levels.slice(0, -1).some((l) => levelRank(l.level) > levelRank(first.level)),
  };
  return { stats, input, badges: computeBadges(input), words: wstats, levels, latestLevel: levels[0] ?? null, lessons };
}
