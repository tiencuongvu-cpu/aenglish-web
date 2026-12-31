/** What a lesson of an ADSAT class teaches: the week of the course the lesson falls in, counted from the first lesson. */
import { Content } from "@/lib/andsat/engine";
import type { DsatCourse } from "@/lib/class-course";

export const planOf = (course: DsatCourse) => (course === "S16" ? Content.COURSE : Content.COURSE15).weeks;
export function weekOf(course: DsatCourse, first: string | undefined, at: string) {
  if (!first) return null;
  const n = Math.floor((Date.parse(at) - Date.parse(first)) / (7 * 86_400_000) + 0.01);
  return planOf(course)[n] ?? null;
}
