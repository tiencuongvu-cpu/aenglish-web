/** What a lesson of an ADSAT class teaches: the week named in its topic ("Tuần 3, buổi 1: …"), else the week it falls in, counted from the first lesson. */
import { Content } from "@/lib/andsat/engine";
import type { DsatCourse } from "@/lib/class-course";

export const planOf = (course: DsatCourse) => (course === "S16" ? Content.COURSE : Content.COURSE15).weeks;
export const PLANNED = /^Tuần (\d+), buổi (\d)/;
/** Week number from 0; may lie past the end of the course. */
export const weekNo = (first: string, at: string, topic?: string | null) => {
  const m = PLANNED.exec(topic ?? "");
  return m ? +m[1] - 1 : Math.floor((Date.parse(at) - Date.parse(first)) / (7 * 86_400_000) + 0.01);
};
/** The course step a class task stands for ("r", "m", "o"), from the title given to a week's homework. */
export function taskStep(title: string): { week: number; step: "r" | "m" | "o" } | null {
  const m = /^Tuần (\d+) · (Reading and Writing:|Math:|Ôn Math:)/.exec(title);
  return m ? { week: +m[1] - 1, step: m[2][0] === "R" ? "r" : m[2][0] === "M" ? "m" : "o" } : null;
}
