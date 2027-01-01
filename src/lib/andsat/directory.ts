/** ADSAT's directory: the filters of /andsat/admin/danh-sach and its Excel file share these. */
import { lastVi, vnDate } from "@/lib/andsat/data";
import { DSAT_COURSES, dsatName } from "@/lib/class-course";
import type { Directory, DirStudent } from "@/lib/directory";

export const TABS = { "hoc-sinh": "Học sinh", "phu-huynh": "Phụ huynh", "giao-vien": "Giáo viên" } as const;
export type Tab = keyof typeof TABS;
export const tabOf = (v: string | undefined): Tab => (v && Object.hasOwn(TABS, v) ? (v as Tab) : "hoc-sinh");
export type DirQuery = { muc?: string; q?: string; khoa?: string; lop?: string; tt?: string };
export const STATUS: Record<string, string> = { active: "Đang học", pending: "Chờ duyệt", rejected: "Đã từ chối" };
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
const has = (q: string, ...v: (string | null | undefined)[]) => !q || fold(v.filter(Boolean).join(" ")).includes(q);

export function pickPeople(d: Directory, f: DirQuery) {
  const q = fold((f.q ?? "").trim());
  const inClass = (c: { id: string; course: string | null }[]) => (!f.lop || c.some((x) => x.id === f.lop)) && (!f.khoa || c.some((x) => x.course === f.khoa));
  const students = d.students.filter((s) => !s.isTest && inClass(s.classes) && (!f.tt || (f.tt === "tu-hoc" ? s.status === "active" && !s.classes.length : f.tt === "no-phi" ? s.fees.owed > 0 : s.status === f.tt)) && has(q, s.name, s.username, s.email, s.parentName, s.parentEmail, s.parentPhone, ...s.classes.map((c) => c.name)));
  const kids = new Set(students.map((s) => s.name));
  return {
    students,
    teachers: d.teachers.filter((t) => !t.isTest && inClass(t.classes) && has(q, t.name, t.email, ...t.classes.map((c) => c.name))),
    parents: d.parents.filter((p) => p.children.some((c) => kids.has(c.name)) || (!!q && has(q, p.name, p.email, p.phone))),
  };
}
export const attVi = (a: DirStudent["attendance"]) => (a.marked ? `${a.present + a.late}/${a.marked} buổi` : "Chưa có buổi");
export const seenVi = (iso: string | null) => (iso ? lastVi(vnDate(iso)) : "Chưa lần nào");
export const courseVi = (c: string | null) => (dsatName(c) ?? "").replace("ADSAT ", "");
export const COURSE_OPTIONS = Object.entries(DSAT_COURSES);

const cell = (v: unknown) => {
  const s = v == null ? "" : String(v), safe = /^[=+\-@]/.test(s) ? `'${s}` : s; // no spreadsheet formulas from typed text
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};
/** One Excel-readable file (BOM, so Vietnamese letters open correctly). */
export function peopleCsv(tab: Tab, p: ReturnType<typeof pickPeople>) {
  const day = (x: string) => vnDate(x).split("-").reverse().join("/");
  const rows: unknown[][] = tab === "giao-vien"
    ? [["Họ tên", "Email", "Trạng thái", "Lớp", "Học sinh", "Buổi đã dạy", "Còn phải trả (đ)", "Đăng nhập gần nhất"], ...p.teachers.map((t) => [t.name, t.email, t.role === "admin" ? "Quản trị" : STATUS[t.status], t.classes.map((c) => c.name).join("; "), t.students, t.sessionsTaught, t.payDue, t.lastActive ? day(t.lastActive) : ""])]
    : tab === "phu-huynh"
      ? [["Phụ huynh", "Email", "Số di động", "Con", "Lớp của con"], ...p.parents.map((x) => [x.name, x.email, x.phone, x.children.map((c) => c.name).join("; "), x.children.map((c) => (c.classes === "No class" ? "Tự học" : c.classes)).join("; ")])]
      : [["Họ tên", "Tên đăng nhập", "Email", "Trạng thái", "Ngày tạo", "Tuổi", "Lớp", "Khóa", "Phụ huynh", "Email phụ huynh", "Số phụ huynh", "Đi học", "Bài đã giao", "Bài đã nộp", "Đúng trung bình %", "Còn nợ (đ)", "Quá hạn (đ)", "Đã đóng (đ)", "Đăng nhập gần nhất"],
        ...p.students.map((s) => [s.name, s.username, s.email, STATUS[s.status], day(s.joined), s.age, s.classes.map((c) => c.name).join("; "), [...new Set(s.classes.map((c) => courseVi(c.course)))].join("; "), s.parentName, s.parentEmail, s.parentPhone, attVi(s.attendance), s.homework.set, s.homework.done, s.homework.avg, s.fees.owed, s.fees.overdue, s.fees.paid, s.lastActive ? day(s.lastActive) : ""])];
  return "\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
}
