/**
 * Course completion and the certificate (automatic, no teacher step): a student who has finished all
 * units of a course online (12, or 14 for C2) and scored at least PASS_PCT in its end-of-course test gets a certificate
 * at /course/<level>/certificate, ready to print or save as PDF. Reads lesson_results only.
 */
import { createHash } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { courseNameOf, isExamLevel, isIeltsLevel, levelLabel, unitSlug } from "./online";
import { unitNosOf } from "./framework";

export const PASS_PCT = 60;

export type Row = { slug: string; score: number; total: number; done_parts: number; all_parts: number; updated_at: string };
export type CourseStatus = {
  units: { code: string; done: boolean }[];
  doneUnits: number;
  test: { pct: number; date: string } | null;
  eligible: boolean;
  completedOn: string | null;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Course status from a student's lesson_results rows (any rows; the course's own are picked out). */
export function statusFromRows(rows: Row[], level: string): CourseStatus {
  const lv = level.toUpperCase();
  const codes = courseCodes(lv);
  const by = new Map(rows.map((r) => [r.slug, r]));
  const units = codes.map((code) => {
    const r = by.get(unitSlug(code));
    return { code, done: !!r && r.all_parts > 0 && r.done_parts >= r.all_parts };
  });
  const t = by.get(unitSlug(`${lv}-T`));
  const test = t && t.total > 0 ? { pct: Math.round((t.score / t.total) * 100), date: t.updated_at } : null;
  const doneUnits = units.filter((u) => u.done).length;
  const eligible = doneUnits === codes.length && !!test && test.pct >= PASS_PCT;
  const completedOn = eligible ? [test!.date, ...codes.map((c) => by.get(unitSlug(c))!.updated_at)].sort().at(-1)! : null;
  return { units, doneUnits, test, eligible, completedOn };
}

const courseCodes = (lv: string) => unitNosOf(lv).map((n) => `${lv}-${pad(n)}`);

export async function courseStatus(supabase: SupabaseClient, studentId: string, level: string): Promise<CourseStatus> {
  const lv = level.toUpperCase();
  const slugs = [...courseCodes(lv), `${lv}-T`].map(unitSlug);
  const { data } = await supabase
    .from("lesson_results")
    .select("slug, score, total, done_parts, all_parts, updated_at")
    .eq("student_id", studentId)
    .in("slug", slugs);
  return statusFromRows((data ?? []) as Row[], lv);
}

/** The courses a student has started, from their lesson_results slugs (course-b1-03 -> B1). */
export const coursesStarted = (rows: { slug: string }[]) =>
  [...new Set(rows.flatMap((r) => /^course-([abc][12]|i[578]|g9)-/.exec(r.slug)?.[1]?.toUpperCase() ?? []))];

/** A short code that identifies one student's certificate for one course (the same every time it is opened). */
export const certificateNo = (studentId: string, level: string) =>
  `AE-${level.toUpperCase()}-${createHash("sha256").update(`${studentId}:${level.toUpperCase()}`).digest("hex").slice(0, 8).toUpperCase()}`;

/** "Aenglish Core English B1 Intermediate", "Aenglish Academic IELTS Band 7–8". */
export const courseTitle = (level: string) => `${courseNameOf(level)} ${levelLabel(level)}`;
export const courseStandard = (level: string) =>
  isIeltsLevel(level) ? "Academic IELTS" : isExamLevel(level) ? "the Hà Nội Grade 10 entrance exam in English (CEFR B1)" : `CEFR ${level.toUpperCase()}`;
