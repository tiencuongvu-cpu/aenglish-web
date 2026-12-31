import Link from "next/link";
import { createDsatClass } from "@/app/andsat/actions";
import NewClassForm from "@/components/andsat/NewClassForm";
import { NeedsUpdate, ResultTable } from "@/components/andsat/bits";
import TodayLessons from "@/components/andsat/TodayLessons";
import { billState, owed, receivedInMonth, vndVi } from "@/lib/fees";
import { loadFees } from "@/lib/fees-data";
import { dayStart, daysAgo, dsatClasses, lessonsOf, plusDays, today, untaken, lastVi, membersOf, progressOf, resultsOf, week } from "@/lib/andsat/data";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Quản trị" };

export default async function AdminHome() {
  const { supabase, user } = await requireAdsat("admin");
  const [classes, { ready, map }, results, { data: people }, { data: teachers }] = await Promise.all([
    dsatClasses(supabase),
    progressOf(supabase),
    resultsOf(supabase, null, 200),
    supabase.from("profiles").select("id, full_name, role").eq("status", "pending").in("role", ["student", "teacher"]).order("created_at", { ascending: false }).limit(20),
    supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"]).eq("status", "active").order("full_name"),
  ]);
  const cids = classes.map((c) => c.id);
  const [members, lessons, toMark, fee] = await Promise.all([membersOf(supabase, cids), lessonsOf(supabase, cids, dayStart(today()), dayStart(plusDays(today(), 7))), untaken(supabase, cids), loadFees(supabase, { classIds: cids })]);
  const late = fee.bills.filter((b) => billState(b, fee.payments) === "overdue");
  const names = new Map(members.map((m) => [m.id, m.full_name]));
  const others = [...new Set(results.map((r) => r.user_id))].filter((x) => !names.has(x));
  if (others.length) {
    const { data } = await supabase.from("profiles").select("id, full_name").in("id", others);
    (data ?? []).forEach((p) => names.set(p.id as string, p.full_name as string));
  }
  const inClass = [...new Set(members.map((m) => m.id))];
  const quiet = inClass.filter((x) => (week(map.get(x)?.stats).last ?? "") < daysAgo(5));
  const requests = classes.filter((c) => !c.confirmed);
  const weekN = [...map.values()].reduce((a, v) => a + week(v.stats).n, 0);
  const active = [...map.values()].filter((v) => week(v.stats).n > 0).length;
  const since = daysAgo(7);
  const tiles: [string, string | number, string][] = [
    ["Lớp ADSAT", classes.length, "/andsat/admin/classes"],
    ["Học sinh trong lớp", inClass.length, "/andsat/admin/students"],
    ["Người học tuần này", active, "/andsat/admin/students"],
    ["Câu làm tuần này", weekN.toLocaleString("vi-VN"), "/andsat/admin/students"],
    ["Đề thi thử tuần này", results.filter((r) => (r.rw || r.math) && r.created_at >= since).length, "/andsat/admin/students"],
  ];
  return (
    <>
      <h1 className="h1">Quản trị ADSAT</h1>
      {!ready && <NeedsUpdate />}
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {tiles.map(([l, v, h]) => <Link key={l} href={h} className="card p-4 hover:border-ink"><dt className="text-sm text-mute">{l}</dt><dd className="mt-1 font-display text-3xl font-bold">{v}</dd></Link>)}
      </dl>
      <p className="flex flex-wrap gap-x-6 gap-y-2"><span>Thu tháng này <b>{vndVi(receivedInMonth(fee.bills, fee.payments, today().slice(0, 7)))}</b></span>{late.length > 0 && <span className="text-rose-500">Quá hạn <b>{vndVi(late.reduce((a, b) => a + owed(b, fee.payments), 0))}</b></span>}<Link href="/andsat/admin/fees" className="font-bold text-brand-700 underline">Mở sổ học phí</Link></p>
      {(lessons.length > 0 || toMark.length > 0) && <TodayLessons lessons={lessons} toMark={toMark} names={new Map(classes.map((c) => [c.id, c.name]))} />}
      {((people ?? []).length > 0 || requests.length > 0 || quiet.length > 0) && (
        <section className="card-pop">
          <h2 className="font-display text-2xl font-bold">Cần xử lý</h2>
          <ul className="mt-3 divide-y divide-line">
            {(people ?? []).slice(0, 6).map((p) => <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span><b>{p.full_name}</b> xin làm {p.role === "teacher" ? "giáo viên" : "học sinh"}</span><Link href="/andsat/admin/people" className="btn-soft">Duyệt</Link></li>)}
            {requests.map((c) => <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span>Lớp <b>{c.name}</b> chờ xác nhận khóa</span><Link href="/andsat/admin/classes" className="btn-soft">Xem lớp</Link></li>)}
            {quiet.slice(0, 6).map((x) => <li key={x} className="flex flex-wrap items-center justify-between gap-3 py-2.5"><span><b>{names.get(x)}</b> chưa học từ 5 ngày trở lên</span><span className="text-sm text-mute">{lastVi(week(map.get(x)?.stats).last)}</span></li>)}
          </ul>
        </section>
      )}
      {results.length > 0 && <section><h2 className="h2 text-2xl">Bài mới làm</h2><div className="card mt-4"><ResultTable list={results.slice(0, 12)} names={names} /></div></section>}
      <section id="mo-lop"><h2 className="h2 text-2xl">Mở lớp mới</h2><div className="card mt-4 max-w-2xl"><NewClassForm action={createDsatClass} teachers={(teachers ?? []) as { id: string; full_name: string }[]} me={user.id} /></div></section>
    </>
  );
}
