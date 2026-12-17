/**
 * Saving and reading level check results (table level_checks; migration 022 adds kind, band, skills, course,
 * class_id and details). Every reader goes through here, so the student dashboard, the teacher and cô An
 * (Admin > People, Registrations) show the same thing. Works before migration 022 too: it then saves and
 * reads only the old columns.
 */
import { courseBySlug, courseOfLevel, introHref, type Course } from "@/lib/course/catalogue";
import type { ClassPick, Placement, PlacementKind } from "./types";

// Minimal client type (server or admin Supabase client).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Db = any;

export type PlacementRow = {
  id: string;
  student_id: string;
  kind: PlacementKind;
  level: string;
  score: number;
  total: number;
  band: number | null;
  course: string | null;
  taken_at: string;
  /** The whole result, when saved after migration 022. */
  result: Placement | null;
};

const NEW_COLS = "id, student_id, level, score, total, taken_at, answers, kind, band, skills, course, class_id, details";
// Before migration 022 the whole result rides inside answers (answers.result), so nothing is lost meanwhile.
const OLD_COLS = "id, student_id, level, score, total, taken_at, answers";

/** Open classes that teach a course (classes.course, migration 021). */
export async function classesFor(admin: Db, code: string | null): Promise<ClassPick[]> {
  if (!code) return [];
  const { data, error } = await admin.from("classes").select("id, name, course").eq("course", code).order("created_at", { ascending: false }).limit(4);
  if (error) return [];
  return ((data ?? []) as { id: string; name: string }[]).map((c) => ({ id: c.id, name: c.name }));
}

/** Course name, slug and the one-line summary for a result. */
export function finish(base: Omit<Placement, "course" | "courseCode" | "classes" | "summary" | "takenAt">, code: string | null, classes: ClassPick[]): Placement {
  const course: Course | undefined = code ? courseOfLevel(code) : undefined;
  const lead =
    base.kind === "ielts"
      ? `Estimated IELTS band ${base.band?.toFixed(1)}.`
      : base.level === "Pre-A1"
        ? "You are starting English."
        : `Your English is secure at ${base.level}.`;
  const summary = course ? `${lead} We recommend ${course.name}.` : `${lead} You are ready for Academic IELTS: take the IELTS level check to choose your course.`;
  return { ...base, course: course?.slug ?? null, courseCode: course?.level ?? null, classes, summary, takenAt: new Date().toISOString() };
}

/** The level column (A1–C2 only, as the quick check always saved it): the level the learner is secure at;
 *  for the IELTS check, the level of their grammar and vocabulary. Pre-A1 is kept as A1 there; details has it. */
const oldLevel = (p: Placement) => (p.level === "Pre-A1" ? "A1" : p.level);

/** Saves one result for a student. Returns the new row id, or null if it could not be saved. */
export async function savePlacement(admin: Db, studentId: string, p: Placement, score: number, total: number, answers: unknown): Promise<string | null> {
  const base = { student_id: studentId, level: oldLevel(p), score, total };
  const full = { ...base, answers, kind: p.kind, band: p.band ?? null, skills: p.skills, course: p.course, class_id: p.classes[0]?.id ?? null, details: p };
  let res = await admin.from("level_checks").insert(full).select("id").single();
  if (res.error && /column|schema cache/i.test(res.error.message))
    res = await admin.from("level_checks").insert({ ...base, answers: { ...(answers as object), kind: p.kind, result: p } }).select("id").single();
  if (res.error && /answers/.test(res.error.message)) res = await admin.from("level_checks").insert(base).select("id").single();
  return res.error ? null : (res.data?.id as string);
}

function rowOf(r: Record<string, unknown>): PlacementRow {
  const inside = (r.answers && typeof r.answers === "object" && !Array.isArray(r.answers) ? r.answers : {}) as { kind?: PlacementKind; result?: Placement };
  const details = (r.details && typeof r.details === "object" && "skills" in (r.details as object) ? r.details : inside.result ?? null) as Placement | null;
  return {
    id: String(r.id),
    student_id: String(r.student_id),
    kind: ((details?.kind ?? (r.kind as PlacementKind) ?? inside.kind) || "general") as PlacementKind,
    level: String(r.level),
    score: Number(r.score ?? 0),
    total: Number(r.total ?? 0),
    band: r.band != null ? Number(r.band) : details?.band ?? null,
    course: (r.course as string) ?? details?.course ?? null,
    taken_at: String(r.taken_at),
    result: details && typeof details === "object" && "skills" in details ? details : null,
  };
}

async function select(db: Db, build: (q: Db) => Db) {
  let res = await build(db.from("level_checks").select(NEW_COLS));
  if (res.error && /column|schema cache/i.test(res.error.message)) res = await build(db.from("level_checks").select(OLD_COLS));
  return ((res.data ?? []) as Record<string, unknown>[]).map(rowOf);
}

export const placementById = async (db: Db, id: string) => (await select(db, (q) => q.eq("id", id).limit(1)))[0] ?? null;

/** A student's results, newest first. */
export const placementsOf = (db: Db, studentId: string, limit = 20) => select(db, (q) => q.eq("student_id", studentId).order("taken_at", { ascending: false }).limit(limit));

/** The newest result of each kind for one student. */
export async function latestPlacement(db: Db, studentId: string, kind?: PlacementKind) {
  const rows = await placementsOf(db, studentId, 20);
  return rows.find((r) => !kind || r.kind === kind) ?? null;
}

/** The newest result of each student (for lists: Admin > People, Registrations). */
export async function latestPlacements(db: Db, ids: string[]): Promise<Map<string, PlacementRow>> {
  const out = new Map<string, PlacementRow>();
  if (!ids.length) return out;
  const rows = await select(db, (q) => q.in("student_id", ids).order("taken_at", { ascending: false }).limit(2000));
  for (const r of rows) if (!out.has(r.student_id)) out.set(r.student_id, r);
  return out;
}

/** "B1 → Core English B2" or "IELTS 6.0 → Academic IELTS Band 7–8", for lists. */
export function placementLine(r: PlacementRow): string {
  const c = r.course ? courseBySlug(r.course) : undefined;
  const head = r.kind === "ielts" ? `IELTS check ${r.band != null ? r.band.toFixed(1) : r.level}` : `English check ${r.result?.level ?? r.level}`;
  return c ? `${head} → ${c.name}` : head;
}

export const courseIntro = (slug: string | null) => {
  const c = slug ? courseBySlug(slug) : undefined;
  return c ? { name: c.name, href: introHref(c), register: `/courses/register?course=${c.slug}` } : null;
};
