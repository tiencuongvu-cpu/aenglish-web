/**
 * The first steps of a student in an ADSAT class (Vu, 2 Jan 2027: whoever joins a course finds the introduction, how to study and
 * how to use the account waiting there). Each step ticks itself from saved work, so nothing extra is stored.
 */
import { A } from "@/lib/andsat/links";
import { planOf } from "@/lib/andsat/lesson";
import type { DsatCourse } from "@/lib/class-course";

export type StartStep = { ok: boolean; t: string; d: string; href: string; b: string };
export const courseHref = (course: DsatCourse) => A(course === "S16" ? "khoa-1600" : "khoa-1450");
export const courseShort = (course: DsatCourse) => (course === "S16" ? "Intensive 1600" : "Basic 1450");

export function startSteps(f: { course: DsatCourse; parentNeeded: boolean; tested: boolean; goal?: number; worked: boolean; task?: string }): StartStep[] {
  return [
    ...(f.parentNeeded ? [{ ok: false, t: "Điền thông tin phụ huynh", d: "Lớp cần ngày sinh của bạn. Dưới 18 tuổi thì cần thêm tên, số điện thoại và email của phụ huynh.", href: "/andsat/student#phu-huynh", b: "Điền thông tin" }] : []),
    { ok: f.tested, t: "Làm bài chẩn đoán", d: "22 câu, 28 phút. Thầy cô và bạn cùng biết kỹ năng nào cần học kỹ trước.", href: A("chan-doan"), b: "Làm bài" },
    { ok: !!f.goal, t: "Đặt mục tiêu và ngày thi", d: f.goal ? `Mục tiêu của bạn là ${f.goal}.` : "Mở Tiến độ, chọn ô Kế hoạch, rồi điền điểm muốn đạt và ngày thi.", href: A("tien-do"), b: "Mở Tiến độ" },
    { ok: f.worked, t: "Nộp bài đầu tiên của khóa", d: f.task ?? `Bắt đầu từ ${planOf(f.course)[0].t}.`, href: f.task ? "/andsat/student#viec" : courseHref(f.course), b: f.task ? "Mở bài được giao" : "Mở tuần 1" },
  ];
}
