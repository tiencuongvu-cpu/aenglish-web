/**
 * Who may open which course (Vu, 18 Dec 2026: "only the free books stay public; everything else opens by class").
 *
 * A course (Core English A1–C2, Academic IELTS I5/I7/I8) opens its units, reviews, tests, student's book,
 * homework book, teacher's book, lesson plans and assessment forms only for:
 *   - the admin (cô An): every course;
 *   - a teacher: the courses of the classes they teach (lead teacher or teaching assistant);
 *   - a student: the courses of the classes they are in (my_courses(), update 021).
 * Free for every approved member: the Academic IELTS books, Core Grammar, Core Vocabulary, News Lessons,
 * tips, the dictionary, the level check and the IELTS practice tests. Each course's programme page
 * (/courses/[slug], /course/[level]) stays open to everyone so people can see what they'd study.
 *
 * Use this one helper in every page, PDF route and API that serves course content, so the rule is the same everywhere.
 */
import { cache } from "react";
import { getSessionProfile, isMember } from "@/lib/auth";

type Session = Awaited<ReturnType<typeof getSessionProfile>>;
export type CourseAccess = { all: boolean; levels: Set<string>; role: string | null; member: boolean; signedIn: boolean };

/** Levels that are reference books, free for every member (not courses). */
export const FREE_BOOK_LEVELS = new Set(["GRAMMAR", "VOCABULARY"]);

const NONE = (s: Session): CourseAccess => ({ all: false, levels: new Set(), role: s.profile?.role ?? null, member: isMember(s.profile), signedIn: !!s.user });

/** The courses the signed-in person may open (read once per request). */
export const courseAccess = cache(async (): Promise<CourseAccess> => {
  const s = await getSessionProfile();
  const { supabase, user, profile } = s;
  if (!user || !profile || !isMember(profile)) return NONE(s);
  const base = { role: profile.role, member: true, signedIn: true };
  if (profile.role === "admin") return { ...base, all: true, levels: new Set() };
  const levels = new Set<string>();
  if (profile.role === "teacher") {
    const [{ data: own }, { data: co }] = await Promise.all([
      supabase.from("classes").select("course").eq("teacher_id", user.id),
      supabase.from("class_teachers").select("classes(course)").eq("teacher_id", user.id),
    ]);
    for (const r of own ?? []) if (r.course) levels.add(String(r.course).toUpperCase());
    for (const r of co ?? []) {
      const c = (r.classes as unknown as { course: string | null } | null)?.course;
      if (c) levels.add(String(c).toUpperCase());
    }
    return { ...base, all: false, levels };
  }
  const mine = await supabase.rpc("my_courses");
  if (!mine.error) for (const r of (mine.data ?? []) as unknown[]) levels.add(String(typeof r === "string" ? r : Object.values(r as object)[0]).toUpperCase());
  return { ...base, all: false, levels };
});

/** True when this person may open this course level ("A1", "i8"…). Reference books are free for members. */
export function canOpenCourse(a: CourseAccess, level: string): boolean {
  const lv = level.toUpperCase();
  if (!a.member) return false;
  if (FREE_BOOK_LEVELS.has(lv)) return true;
  return a.all || a.levels.has(lv);
}
