import Link from "next/link";
import { dsatClasses, lastVi, membersOf, progressOf, resultsOf, latestScore, daysAgo, vnDate, week } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES } from "@/lib/class-course";
import { schoolReport } from "@/lib/school-report";

export const metadata = { title: "Báo cáo lớp" };
const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "Chưa có hạn");

export default async function Report() {
  const { supabase } = await requireAdsat("admin");
  const [{ classes }, own] = await Promise.all([schoolReport(supabase), dsatClasses(supabase)]);
  const members = await membersOf(supabase, own.map((c) => c.id)), ids = [...new Set(members.map((m) => m.id))];
  const [{ map }, results] = await Promise.all([progressOf(supabase, ids), resultsOf(supabase, ids, 1000)]);
  const sum = (k: "expected" | "handedDue" | "missing" | "tasks30") => classes.reduce((a, c) => a + c[k], 0);
  const studied = ids.filter((x) => week(map.get(x)?.stats).n).length;
  const tiles: [string, string | number][] = [["Lớp", classes.length], ["Học sinh", ids.length], ["Học tuần này", `${studied}/${ids.length}`], ["Nộp bài", pct(sum("handedDue"), sum("expected"))]];
  return (
    <>
      <div><h1 className="h1">Báo cáo lớp</h1><p className="mt-2">Mỗi lớp nộp bài ra sao, điểm ước lượng tới đâu, em nào đang nghỉ học lâu.</p></div>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">{tiles.map(([l, v]) => <div key={l} className="card p-4"><dt className="text-sm text-mute">{l}</dt><dd className="mt-1 font-display text-2xl font-bold">{v}</dd></div>)}</dl>
      <ul className="space-y-4">
        {classes.map((c) => {
          const k = own.find((x) => x.id === c.id), m = members.filter((x) => x.class_id === c.id), sc = m.map((x) => latestScore(results.filter((r) => r.user_id === x.id))?.total).filter((x): x is number => !!x);
          const quiet = m.filter((x) => (week(map.get(x.id)?.stats).last ?? "") < daysAgo(6));
          const facts: [string, string | number, boolean?][] = [["Học sinh", m.length], ["Bài đã giao", `${c.tasks} (${c.tasks30} trong 30 ngày)`], ["Nộp đúng yêu cầu", pct(c.handedDue, c.expected)], ["Nộp muộn", c.late], ["Còn thiếu", c.missing, c.missing > 0], ["Đúng trung bình", c.avgPct === null ? "Chưa có" : `${c.avgPct}%`], ["Điểm thi thử", sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length / 10) * 10 : "Chưa có"]];
          return (
            <li key={c.id} data-bao-cao className="card space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-display text-xl font-bold">{c.name}</p><p className="text-sm text-mute">{k ? DSAT_COURSES[k.course] : ""}. {c.teachers.map((t) => t.name || "Giáo viên").join(", ")}. {c.lastActivity ? `Hoạt động gần nhất: ${lastVi(vnDate(c.lastActivity)).toLowerCase()}.` : "Chưa có hoạt động."}</p></div><div className="flex flex-wrap gap-2"><Link href={`/andsat/teacher/classes/${c.id}`} className="btn-soft">Mở lớp</Link><a href={`/andsat/teacher/classes/${c.id}/bang-diem`} className="btn-soft">Bảng điểm Excel</a></div></div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 xl:grid-cols-7">{facts.map(([l, v, bad]) => <div key={l}><dt className="text-sm text-mute">{l}</dt><dd className={`font-bold ${bad ? "text-rose-500" : ""}`}>{v}</dd></div>)}</dl>
              {quiet.length > 0 && <p className="rounded-2xl bg-butter-100 px-4 py-3 text-sm"><b>Chưa học tuần này:</b> {quiet.slice(0, 10).map((x) => x.full_name).join(", ")}{quiet.length > 10 ? ` và ${quiet.length - 10} em nữa` : ""}</p>}
            </li>
          );
        })}
        {!classes.length && <li className="card">Chưa có lớp nào. <Link href="/andsat/admin/classes#mo-lop" className="font-bold underline">Mở lớp đầu tiên</Link>.</li>}
      </ul>
    </>
  );
}
