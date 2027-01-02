/**
 * Who may open what on ADSAT (Vu, 2 Jan 2027: everybody who learns needs an account approved by the admin; the account is free).
 *   free    visitors and accounts still waiting: home, both programmes, the foundation stage, lists of lessons, videos, tips and books, prices, sign-up, links to official tests
 *   member  approved accounts, paying or not: everything for self-study, without limits (lessons, videos, tips, diagnostic, practice, mock tests, books and PDFs, error log, reports)
 *   staff   teachers and the admin: teacher's book, making papers
 * The weekly work of a course is for students in a class of that course (and staff): `courses`.
 * The question bank, books and PDFs live in private/andsat, never in public/: the host serves public/ files to anyone.
 */
import { classDsat } from "@/lib/andsat/site";
import { Eng, type Q } from "@/lib/andsat/engine";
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
/** The question bank for visitors: every question is a stub without its text, so the counts on the site stay right. */
export function freeBank(): unknown[] {
  return (free ??= (Eng.RW as (Q & { v?: number })[]).map((q) => ({ id: q.id, sec: q.sec, skill: q.skill, d: q.d, ...(q.v ? { v: q.v } : {}), lock: 1 })));
}
