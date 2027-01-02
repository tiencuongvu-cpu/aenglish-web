/**
 * Every class teaches one of the courses (Vu, 17 Dec 2026; Grade 10 Entrance English G9 added 24 Dec 2026, update 037), or is marked "Other class" (extra practice,
 * no paid course). The course decides what the class's students may open, so only the admin sets it
 * (update 021); a teacher's pick waits in classes.course_request until the admin confirms it (update 029).
 */
export const COURSE_CODES = ["A1", "A2", "B1", "B2", "C1", "C2", "I5", "I7", "I8", "G9"] as const;
export type CourseCode = (typeof COURSE_CODES)[number];
export const OTHER_CLASS = "NONE";
/** Digital SAT classes (ADSAT, update 039). Kept apart from COURSE_CODES: they have no Aenglish book, units or certificate. */
export const DSAT_COURSES = { S15: "ADSAT Basic 1450", S16: "ADSAT Intensive 1600" } as const;
export type DsatCourse = keyof typeof DSAT_COURSES;
export const isDsat = (v: unknown): v is DsatCourse => typeof v === "string" && Object.hasOwn(DSAT_COURSES, v);
/** The ADSAT course of a class: set by the admin, or picked by the teacher and waiting for the admin. */
export const classDsat = (c: { course?: string | null; course_request?: string | null }): DsatCourse | null => (isDsat(c.course) ? c.course : !c.course && isDsat(c.course_request) ? c.course_request : null);
export const dsatName = (v: unknown) => (isDsat(v) ? DSAT_COURSES[v] : null);

export const isCourseCode = (v: unknown): v is CourseCode => typeof v === "string" && (COURSE_CODES as readonly string[]).includes(v);

/** The CEFR level a course's class shows (IELTS Band 5–7 = B2, Band 7–8 = C1, Band 8+ = C2; Grade 10 Entrance = B1). */
const IELTS_LEVEL: Record<string, string> = { I5: "B2", I7: "C1", I8: "C2", G9: "B1" };
export const classLevelFor = (course: CourseCode) => IELTS_LEVEL[course] ?? course;

/** Reads the create-class form: the course (or "Other class") and the class's CEFR level. */
export function readCourseChoice(formData: FormData, fallbackLevels: readonly string[]) {
  const pick = String(formData.get("course") ?? "").toUpperCase();
  if (isCourseCode(pick)) return { course: pick as CourseCode, other: false, level: classLevelFor(pick) };
  if (isDsat(pick)) return { course: pick, other: false, level: pick === "S16" ? "C1" : "B2" };
  const lv = String(formData.get("level") ?? "").toUpperCase();
  return { course: null, other: pick === OTHER_CLASS, level: fallbackLevels.includes(lv) ? lv : "B1" };
}

/** Orders course codes the way the catalogue does (A1 … C2, then IELTS, then Grade 10 Entrance). */
export const byCourseOrder = (a: string, b: string) => COURSE_CODES.indexOf(a as CourseCode) - COURSE_CODES.indexOf(b as CourseCode);
