import { cleanClass, cleanStudent } from "@/app/andsat/admin-ops";
import Act from "@/components/andsat/Act";
import { dayVi } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";
import { emptyClasses, UNUSED_DAYS, unusedStudents } from "@/lib/cleanup";

export const metadata = { title: "Dọn dẹp" };

export default async function Clean() {
  await requireAdsat("admin");
  const [classes, students] = await Promise.all([emptyClasses(undefined, "adsat"), unusedStudents(undefined, "adsat")]);
  return (
    <>
      <div><h1 className="h1">Dọn dẹp</h1><p className="mt-2 max-w-2xl">Chỉ những thứ chưa có gì bên trong mới hiện ở đây. Mỗi lần xóa đều hỏi lại và kiểm tra lại. Xóa rồi thì không lấy lại được.</p></div>
      <section><h2 className="h2 text-2xl">Lớp trống</h2><p className="mt-1 text-sm text-mute">Không có học sinh, bài giao hay tài liệu.</p>
        {classes.length ? <ul className="card mt-4 divide-y divide-line">{classes.map((c) => <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><span><b>{c.name}</b> <span className="text-mute">mã {c.join_code}, {c.teacher || "chưa có giáo viên"}, mở ngày {dayVi(c.created_at)}</span></span><Act action={cleanClass.bind(null, c.id)} label="Xóa lớp" ask={`Xóa lớp ${c.name}?`} yes="Xóa" /></li>)}</ul> : <p className="mt-4">Không có lớp nào trống.</p>}</section>
      <section><h2 className="h2 text-2xl">Tài khoản chưa dùng</h2><p className="mt-1 text-sm text-mute">Tạo trên {UNUSED_DAYS} ngày, không ở lớp nào và chưa làm câu nào. Người đang chờ duyệt không nằm ở đây.</p>
        {students.length ? <ul className="card mt-4 divide-y divide-line">{students.map((s) => <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><span><b>{s.full_name || s.username}</b> <span className="text-mute">{s.username ? `${s.username}, ` : ""}tạo ngày {dayVi(s.created_at)}</span></span><Act action={cleanStudent.bind(null, s.id)} label="Xóa tài khoản" ask={`Xóa tài khoản ${s.full_name || s.username}?`} yes="Xóa" /></li>)}</ul> : <p className="mt-4">Không có tài khoản nào bỏ không.</p>}</section>
    </>
  );
}
