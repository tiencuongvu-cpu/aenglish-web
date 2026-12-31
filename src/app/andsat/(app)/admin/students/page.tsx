import Link from "next/link";
import { NeedsUpdate } from "@/components/andsat/bits";
import { dsatClasses, lastVi, latestScore, membersOf, progressOf, resultsOf, week } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Tiến độ học sinh" };

export default async function AdminStudents() {
  const { supabase } = await requireAdsat("admin");
  const [classes, { ready, map }, results] = await Promise.all([dsatClasses(supabase), progressOf(supabase), resultsOf(supabase, null, 1000)]);
  const members = await membersOf(supabase, classes.map((c) => c.id));
  const ids = [...new Set([...members.map((m) => m.id), ...map.keys()])];
  const { data } = ids.length ? await supabase.from("profiles").select("id, full_name, username, role").in("id", ids).eq("role", "student") : { data: [] };
  const rows = (data ?? []).map((p) => {
    const st = map.get(p.id as string)?.stats;
    return { id: p.id as string, name: p.full_name as string, cls: members.filter((m) => m.id === p.id).map((m) => classes.find((c) => c.id === m.class_id)?.name).join(", "), st, w: week(st), sc: latestScore(results.filter((r) => r.user_id === p.id)) };
  }).sort((a, b) => b.w.n - a.w.n || a.name.localeCompare(b.name, "vi"));
  return (
    <>
      <div><h1 className="h1">Tiến độ học sinh</h1><p className="mt-2 text-mute">Mọi học sinh trong lớp ADSAT và mọi tài khoản đã luyện trên trang, xếp theo số câu làm trong 7 ngày.</p></div>
      {!ready && <NeedsUpdate />}
      {rows.length ? (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="text-mute"><th className="py-2 pr-4 font-semibold">Tên</th><th className="py-2 pr-4 font-semibold">Lớp</th><th className="py-2 pr-4 font-semibold">Điểm, mục tiêu</th><th className="py-2 pr-4 font-semibold">7 ngày qua</th><th className="py-2 pr-4 font-semibold">Sổ lỗi</th><th className="py-2 font-semibold">Học lần cuối</th></tr></thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => <tr key={r.id}><td className="py-2.5 pr-4 font-bold whitespace-nowrap"><Link href={`/andsat/teacher/students/${r.id}`} className="underline">{r.name}</Link></td><td className="py-2.5 pr-4">{r.cls || "Tự học"}</td><td className="py-2.5 pr-4 whitespace-nowrap">{r.sc ? <b>{r.sc.total}</b> : "Chưa thi"}{r.st?.plan?.goal ? `, đích ${r.st.plan.goal}` : ""}</td><td className="py-2.5 pr-4 whitespace-nowrap">{r.w.n} câu, {r.w.days} ngày</td><td className="py-2.5 pr-4 whitespace-nowrap">{r.st?.err ?? 0} câu, sửa xong {r.st?.fixed ?? 0}</td><td className="py-2.5 whitespace-nowrap">{lastVi(r.w.last)}</td></tr>)}
            </tbody>
          </table>
        </div>
      ) : <p>Chưa có học sinh nào. Mở lớp rồi đưa mã lớp cho học sinh.</p>}
    </>
  );
}
