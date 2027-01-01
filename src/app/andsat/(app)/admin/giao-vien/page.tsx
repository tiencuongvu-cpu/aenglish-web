import Link from "next/link";
import { teacherAccess } from "@/app/andsat/admin-ops";
import { allowClasses, inviteTeacher } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import VForm from "@/components/andsat/VForm";
import { lastVi, vnDate } from "@/lib/andsat/data";
import { classDsat, requireAdsat } from "@/lib/andsat/site";
import { loadDirectory } from "@/lib/directory";
import { vndVi } from "@/lib/fees";
import { schoolReport } from "@/lib/school-report";

export const metadata = { title: "Giáo viên" };
const STATUS: Record<string, [string, string]> = { active: ["Đang dạy", "bg-lime-100"], pending: ["Chờ duyệt", "bg-butter-100"], rejected: ["Đã dừng", "bg-rose-100"] };

export default async function Teachers() {
  const { supabase } = await requireAdsat("admin");
  const [{ teachers }, dir] = await Promise.all([schoolReport(supabase), loadDirectory(supabase, classDsat)]);
  const more = new Map(dir.teachers.map((t) => [t.id, t])), wait = teachers.filter((t) => t.status === "pending").length;
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4"><div className="max-w-2xl"><h1 className="h1">Giáo viên</h1><p className="mt-2">Mỗi thầy cô chỉ thấy lớp được giao. Muốn đổi hoặc thêm giáo viên của một lớp, mở Cài đặt của lớp đó.</p></div><div className="flex flex-wrap gap-2"><a href="#them" className="btn">Thêm giáo viên</a><Link href="/andsat/admin/danh-sach?muc=giao-vien" className="btn-ghost">Danh sách, Excel</Link></div></div>
      {wait > 0 && <Link href="/andsat/admin/people" className="card-pop block bg-butter-100 font-bold">{wait} thầy cô đang chờ duyệt. Mở danh sách chờ.</Link>}
      <ul className="space-y-4">
        {teachers.map((t) => {
          const d = more.get(t.id), [label, tone] = STATUS[t.status] ?? [t.status, ""];
          const facts: [string, string | number, boolean?][] = [["Học sinh", t.students], ["Buổi đã dạy", d?.sessionsTaught ?? 0], ["Bài giao 30 ngày", t.tasks30], ["Bài nhận xét 30 ngày", t.marked30], ["Còn phải trả", d?.payDue ? vndVi(d.payDue) : "0 đ"]];
          return (
            <li key={t.id} data-giao-vien className="card space-y-4">
              <div><p className="flex flex-wrap items-center gap-2"><b className="font-display text-xl">{t.name || "Chưa có tên"}</b><span className={`chip ${tone}`}>{label}</span>{t.role === "admin" && <span className="chip bg-ink text-paper">Quản trị</span>}</p><p className="mt-1 text-sm text-mute">{d?.email || "Chưa có email"}. Đăng nhập lần cuối: {d?.lastActive ? lastVi(vnDate(d.lastActive)).toLowerCase() : "chưa lần nào"}.</p></div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-5">{facts.map(([k, v]) => <div key={k}><dt className="text-sm text-mute">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
              <p>{t.main.length || t.co.length ? <>Lớp: {[...t.main.map((c) => ({ ...c, r: "" })), ...t.co.map((c) => ({ id: c.id, name: c.name, r: c.role === "marking" ? " (trợ giảng)" : "" }))].map((c, i) => <span key={c.id}>{i ? ", " : ""}<Link href={`/andsat/teacher/classes/${c.id}`} className="font-bold underline">{c.name}</Link>{c.r}</span>)}</> : <span className="text-mute">Chưa có lớp.</span>}</p>
              {t.role === "teacher" && t.status !== "pending" && <div className="flex flex-wrap gap-2 border-t border-line pt-4"><Act action={allowClasses.bind(null, t.id, !t.canCreate)} label={t.canCreate ? "Được tự mở lớp: tắt" : "Chỉ dạy lớp được giao: cho tự mở lớp"} />{t.status === "active" ? <Act action={teacherAccess.bind(null, t.id, false)} label="Dừng quyền dạy" ask="Dừng quyền dạy? Thầy cô không vào được lớp nữa. Lớp và học sinh vẫn còn." yes="Dừng" /> : <Act action={teacherAccess.bind(null, t.id, true)} label="Cho dạy lại" />}</div>}
            </li>
          );
        })}
      </ul>
      <section id="them" className="scroll-mt-24"><h2 className="h2 text-2xl">Thêm giáo viên</h2><VForm action={inviteTeacher} label="Tạo tài khoản và gửi email mời" className="card mt-4 grid gap-4 sm:grid-cols-2"><label><span className="label">Họ và tên</span><input name="full_name" className="input" required maxLength={120} /></label><label><span className="label">Email</span><input name="email" type="email" className="input" required maxLength={200} /></label></VForm><p className="mt-3 text-sm text-mute">Thầy cô cũng tự gửi hồ sơ được tại aenglish.online/andsat/dang-ky-giao-vien, rồi chờ duyệt.</p></section>
    </>
  );
}
