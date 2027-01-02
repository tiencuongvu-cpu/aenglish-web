/** What ADSAT's dashboards read (Row Level Security decides which rows each person gets). */
import { classDsat } from "@/lib/andsat/site";
import type { Mistake, Stats } from "@/lib/andsat/engine";
import type { createClient } from "@/lib/supabase/server";
import type { DsatCourse } from "@/lib/class-course";

type Supa = Awaited<ReturnType<typeof createClient>>;
export type DsatClass = { id: string; name: string; description: string | null; join_code: string; teacher_id: string | null; course: DsatCourse; confirmed: boolean };
export type Student = { id: string; full_name: string; username: string | null };
export type Result = { id: string; user_id: string; kind: string; key: string; name: string; rw: number | null; math: number | null; total: number | null; correct: number; questions: number; seconds: number; skills: Record<string, [number, number]>; assignment_id: string | null; created_at: string };
export const RESULT_COLS = "id, user_id, kind, key, name, rw, math, total, correct, questions, seconds, skills, assignment_id, created_at";

/** Every ADSAT class this person can see, newest first. */
export async function dsatClasses(supabase: Supa): Promise<DsatClass[]> {
  const { data } = await supabase.from("classes").select("*").order("created_at", { ascending: false });
  return ((data ?? []) as (Omit<DsatClass, "course" | "confirmed"> & { course: string | null; course_request?: string | null })[]).flatMap((c) => {
    const course = classDsat(c);
    return course ? [{ ...c, course, confirmed: c.course === course }] : [];
  });
}

export async function membersOf(supabase: Supa, classIds: string[]): Promise<(Student & { class_id: string })[]> {
  if (!classIds.length) return [];
  const { data } = await supabase.from("class_members").select("class_id, profiles(id, full_name, username)").in("class_id", classIds);
  return ((data ?? []) as unknown as { class_id: string; profiles: Student | null }[]).filter((m) => m.profiles).map((m) => ({ ...m.profiles!, class_id: m.class_id })).sort((a, b) => a.full_name.localeCompare(b.full_name, "vi"));
}

export type Saved = { stats: Partial<Stats>; updated_at: string };
/** The small progress summary of each student. ready = false until database update 039 has run. */
export async function progressOf(supabase: Supa, ids?: string[]): Promise<{ ready: boolean; map: Map<string, Saved> }> {
  if (ids && !ids.length) return { ready: true, map: new Map() };
  let q = supabase.from("andsat_progress").select("user_id, stats, updated_at");
  if (ids) q = q.in("user_id", ids);
  const { data, error } = await q.limit(2000);
  return { ready: !error, map: new Map(((data ?? []) as (Saved & { user_id: string })[]).map((r) => [r.user_id, r])) };
}

/** What the small summary does not hold: each student's whole error log, videos watched, lessons and chapters read. */
export type Log = { err: Record<string, Mistake>; vid: Record<string, { done?: string | false }> | null; read: Record<string, string> | null };
export async function logsOf(supabase: Supa, ids: string[]): Promise<Map<string, Log>> {
  if (!ids.length) return new Map();
  const { data } = await supabase.from("andsat_progress").select("user_id, err:data->err, vid:data->vid, read:data->read").in("user_id", ids);
  return new Map(((data ?? []) as unknown as (Omit<Log, "err"> & { user_id: string; err: Log["err"] | null })[]).map((r) => [r.user_id, { err: r.err ?? {}, vid: r.vid, read: r.read }]));
}

export async function resultsOf(supabase: Supa, ids: string[] | null, limit = 300): Promise<Result[]> {
  if (ids && !ids.length) return [];
  let q = supabase.from("andsat_results").select(RESULT_COLS);
  if (ids) q = q.in("user_id", ids);
  const { data } = await q.order("created_at", { ascending: false }).limit(limit);
  return (data ?? []) as Result[];
}

export const VN = "Asia/Ho_Chi_Minh";
const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("vi-VN", { timeZone: VN, ...o });
export const dayVi = (iso: string) => fmt({ day: "numeric", month: "numeric" }).format(new Date(iso));
/** "Thứ Năm 31/12, 20:09" */
export const timeVi = (iso: string) => `${fmt({ weekday: "long" }).format(new Date(iso))} ${dayVi(iso)}, ${fmt({ hour: "2-digit", minute: "2-digit" }).format(new Date(iso))}`;
export const today = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
export const daysAgo = (n: number) => new Date(Date.now() + 7 * 3600_000 - n * 86_400_000).toISOString().slice(0, 10);
export const scoreText = (r: Pick<Result, "total" | "rw" | "math" | "correct" | "questions">) => (r.total ? `${r.total}/1600` : r.rw || r.math ? `${r.rw ?? r.math}/800` : `${r.correct}/${r.questions} câu`);

/** Questions answered in the last 7 days, and the last day studied. */
export function week(stats: Partial<Stats> | undefined) {
  const d = stats?.days ?? {};
  const from = daysAgo(6);
  const keys = Object.keys(d).sort();
  return { n: keys.filter((k) => k >= from).reduce((a, k) => a + d[k], 0), days: keys.filter((k) => k >= from).length, last: keys.at(-1) ?? null };
}
export function lastVi(day: string | null) {
  if (!day) return "Chưa học buổi nào";
  const n = Math.round((Date.parse(today()) - Date.parse(day)) / 86_400_000);
  return n <= 0 ? "Hôm nay" : n === 1 ? "Hôm qua" : `${n} ngày trước`;
}
/** The latest estimate out of 1600: a full mock, or the newest Reading and Writing and Math scores together. */
export function latestScore(list: Result[]) {
  const full = list.find((r) => r.total);
  const rw = list.find((r) => r.rw), m = list.find((r) => r.math);
  if (rw?.rw && m?.math) return { total: rw.rw + m.math, rw: rw.rw, math: m.math };
  return full ? { total: full.total!, rw: full.rw!, math: full.math! } : null;
}
export const ATT_VI: Record<string, string> = { present: "Có mặt", late: "Muộn", absent: "Vắng", excused: "Có phép" };

export type Lesson = { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null; place: string | null };
/** Lessons of these classes between two instants, earliest first. */
export async function lessonsOf(supabase: Supa, classIds: string[], from: string, to: string): Promise<Lesson[]> {
  if (!classIds.length) return [];
  const { data } = await supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place").in("class_id", classIds).gte("starts_at", from).lt("starts_at", to).order("starts_at").limit(500);
  return (data ?? []) as Lesson[];
}
/** Vietnam midnight of a day, as an instant. */
export const dayStart = (d: string) => new Date(`${d}T00:00:00+07:00`).toISOString();
export const plusDays = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
export const hourVi = (iso: string) => fmt({ hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
export const vnDate = (iso: string) => new Date(Date.parse(iso) + 7 * 3600_000).toISOString().slice(0, 10);

/** The ADSAT classes this person teaches, and their role in each (the admin sees every class, so RLS alone is not enough). */
export async function myClasses(supabase: Supa, userId: string) {
  const [all, { data: co }] = await Promise.all([dsatClasses(supabase), supabase.from("class_teachers").select("class_id, role").eq("teacher_id", userId)]);
  const role = new Map((co ?? []).map((r) => [r.class_id as string, r.role as string]));
  return { list: all.filter((c) => c.teacher_id === userId || role.has(c.id)), assists: (id: string) => role.get(id) === "marking" };
}

/** Lessons of the last two weeks that are over and have no register taken by a teacher. */
export async function untaken(supabase: Supa, classIds: string[]): Promise<Lesson[]> {
  const past = (await lessonsOf(supabase, classIds, new Date(Date.now() - 14 * 86_400_000).toISOString(), new Date().toISOString())).filter((l) => Date.parse(l.starts_at) + l.minutes * 60_000 < Date.now());
  if (!past.length) return [];
  const { data } = await supabase.from("attendance").select("session_id, source").in("session_id", past.map((l) => l.id));
  const done = new Set((data ?? []).filter((a) => a.source !== "join").map((a) => a.session_id as string));
  return past.filter((l) => !done.has(l.id)).reverse();
}
