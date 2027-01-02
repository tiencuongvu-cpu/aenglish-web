/** Small readings of course progress that the server and the browser share (no question bank in here). */
import type { CoursePerson, CourseWeek } from "@/lib/andsat/course";

/** A week without a step counts as a stop. */
export const STOP = 7;
export const share = (w: string | undefined, week: CourseWeek) => (!w ? 0 : w.endsWith("*") ? 1 : w.length / week.steps.length);
export function whereIs(p: CoursePerson, weeks: CourseWeek[]) {
  const s = weeks.map((x, i) => share(p.w?.[i], x)), at = s.findIndex((x) => x < 1), started = s.some((x) => x > 0), end = at < 0;
  const left = end ? 0 : weeks[at].steps.length - (p.w?.[at]?.length ?? 0);
  return { at, left, started, end, done: s.filter((x) => x >= 1).length, stopped: started && !end && p.quiet !== null && p.quiet >= STOP };
}
export function sayWhere(p: CoursePerson, weeks: CourseWeek[]) {
  if (!p.w) return "Chưa có dữ liệu";
  const x = whereIs(p, weeks);
  return x.end ? "Đã xong cả khóa" : !x.started ? "Chưa bắt đầu" : `Tuần ${x.at + 1}, còn ${x.left} việc`;
}
export const sayQuiet = (p: CoursePerson) => (p.quiet === null ? "" : p.quiet === 0 ? "làm bước gần nhất hôm nay" : p.quiet === 1 ? "làm bước gần nhất hôm qua" : `bước gần nhất cách đây ${p.quiet} ngày`);
