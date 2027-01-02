/**
 * Who may open what on ADSAT (Vu, 1 Jan 2027: same rules as Aenglish).
 *   free    everyone: home, lessons, videos, tips, the diagnostic, both programmes, official tests, the list of books
 *   member  approved accounts: practice, mock tests, books and PDFs, error log, progress
 *   staff   teachers and the admin: teacher's book, making papers
 * The weekly work of a course is for students in a class of that course (and staff): `courses`.
 * The question bank, books and PDFs live in private/andsat, never in public/: the host serves public/ files to anyone.
 */
import { classDsat } from "@/lib/andsat/site";
import { Content, Eng, type Q } from "@/lib/andsat/engine";
import { getSessionProfile, isMember } from "@/lib/auth";

export type Access = { level: "free" | "member" | "staff"; courses: string[]; waiting: boolean; signedIn: boolean };
export async function adsatAccess(withCourses = false): Promise<Access> {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) return { level: "free", courses: [], waiting: false, signedIn: false };
  if (!isMember(profile)) return { level: "free", courses: [], waiting: profile.status === "pending", signedIn: true };
  if (profile.role !== "student") return { level: "staff", courses: ["S15", "S16"], waiting: false, signedIn: true };
  if (!withCourses) return { level: "member", courses: [], waiting: false, signedIn: true };
  const { data } = await supabase.from("class_members").select("classes(course, course_request)").eq("student_id", user.id);
  const courses = [...new Set((data ?? []).flatMap((m) => { const c = m.classes as unknown as Parameters<typeof classDsat>[0] | null; return (c && classDsat(c)) || []; }))].sort();
  return { level: "member", courses, waiting: false, signedIn: true };
}

let free: unknown[] | null = null;
/**
 * The question bank for visitors: whole questions only where a free page shows them (lesson examples and the
 * diagnostic); every other question is a stub without its text, so the counts on the site stay right.
 */
export function freeBank(): unknown[] {
  if (free) return free;
  const open = new Set(Object.values((Content as unknown as { LESSONS: Record<string, { ex: string[] }> }).LESSONS).flatMap((l) => l.ex));
  const per = new Map<string, number>();
  for (const q of Eng.RW as (Q & { v?: number })[]) {
    if (q.sec !== "R" || q.d !== "M" || /^r\.t\d/.test(q.id)) continue;
    const n = per.get(q.skill) ?? 0;
    if (n < 6) { open.add(q.id); per.set(q.skill, n + 1); }
  }
  // Lesson pages also list a few questions of every difficulty: the same choice as forms() in js/app.js.
  const hash = (Eng as unknown as { hash(s: string): number }).hash, rank = (q: Q) => hash("l" + q.id) >>> 0;
  for (const [s, l] of Object.entries((Content as unknown as { LESSONS: Record<string, { ex: string[] }> }).LESSONS)) {
    const p = Eng.RW.filter((q) => q.sec === "R" && q.skill === s && !/^r\.t\d/.test(q.id) && !l.ex.includes(q.id));
    for (const d of "EMHX") for (const q of p.filter((x) => x.d === d).sort((a, b) => rank(a) - rank(b)).slice(0, d === "E" ? 1 : 2)) open.add(q.id);
  }
  free = (Eng.RW as (Q & { v?: number })[]).map((q) => (open.has(q.id) ? q : { id: q.id, sec: q.sec, skill: q.skill, d: q.d, ...(q.v ? { v: q.v } : {}), lock: 1 }));
  return free;
}

/** Full explanations of one set for visitors: only those of the questions they can open. */
export function freeFull(set: string, all: Record<string, unknown>) {
  const open = new Set((freeBank() as { id: string; lock?: 1 }[]).filter((q) => !q.lock).map((q) => q.id));
  return Object.fromEntries(Object.entries(all).filter(([n]) => open.has(`r.${set}.${n}`)));
}
