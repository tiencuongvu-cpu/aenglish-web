import Link from "next/link";
import { setClassCourse } from "@/app/admin/actions";
import { createDsatClass } from "@/app/andsat/actions";
import ActionForm from "@/components/ActionForm";
import NewClassForm from "@/components/andsat/NewClassForm";
import { dsatClasses, membersOf, progressOf, week } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES } from "@/lib/class-course";

export const metadata = { title: "Lớp ADSAT" };

export default async function AdminClasses() {
  const { supabase, user } = await requireAdsat("admin");
  const [classes, { data: teachers }] = await Promise.all([dsatClasses(supabase), supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"]).eq("status", "active").order("full_name")]);
  const members = await membersOf(supabase, classes.map((c) => c.id));
  const { map } = await progressOf(supabase, [...new Set(members.map((m) => m.id))]);
  const who = new Map((teachers ?? []).map((t) => [t.id as string, t.full_name as string]));
  return (
    <>
      <h1 className="h1">Lớp ADSAT</h1>
      {classes.length ? (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="text-mute"><th className="py-2 pr-4 font-semibold">Lớp</th><th className="py-2 pr-4 font-semibold">Khóa</th><th className="py-2 pr-4 font-semibold">Giáo viên</th><th className="py-2 pr-4 font-semibold">Học sinh</th><th className="py-2 pr-4 font-semibold">Mã lớp</th><th className="py-2 font-semibold">Quản lý</th></tr></thead>
            <tbody className="divide-y divide-line">
              {classes.map((c) => {
                const m = members.filter((x) => x.class_id === c.id);
                return (
                  <tr key={c.id}>
                    <td className="py-3 pr-4 font-bold"><Link href={`/andsat/teacher/classes/${c.id}`} className="underline">{c.name}</Link></td>
                    <td className="py-3 pr-4">{DSAT_COURSES[c.course]}{!c.confirmed && <ActionForm action={setClassCourse.bind(null, c.id)} className="mt-1"><input type="hidden" name="course" value={c.course} /><button className="btn btn-lime min-h-9 px-3 py-1">Xác nhận khóa</button></ActionForm>}</td>
                    <td className="py-3 pr-4 whitespace-nowrap">{who.get(c.teacher_id ?? "") ?? "Chưa có"}</td>
                    <td className="py-3 pr-4 whitespace-nowrap">{m.length} em, {m.filter((x) => week(map.get(x.id)?.stats).n).length} em học tuần này</td>
                    <td className="py-3 pr-4 font-mono tracking-widest">{c.join_code}</td>
                    <td className="py-3 whitespace-nowrap"><Link href={`/teacher/classes/${c.id}/schedule`} className="font-bold text-brand-700 underline">Lịch</Link> · <Link href={`/admin/classes#${c.id}`} className="font-bold text-brand-700 underline">Sửa, xóa</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : <p>Chưa có lớp ADSAT nào. Mở lớp đầu tiên ở bên dưới.</p>}
      <section id="mo-lop"><h2 className="h2 text-2xl">Mở lớp mới</h2><div className="card mt-4 max-w-2xl"><NewClassForm action={createDsatClass} teachers={(teachers ?? []) as { id: string; full_name: string }[]} me={user.id} /></div></section>
    </>
  );
}
