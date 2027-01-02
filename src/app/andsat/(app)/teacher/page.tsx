import Link from "next/link";
import { createDsatClass } from "@/app/andsat/actions";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import NewClassForm from "@/components/andsat/NewClassForm";
import { ResultTable } from "@/components/andsat/bits";
import TodayLessons from "@/components/andsat/TodayLessons";
import { myClasses, lastVi, latestScore, membersOf, progressOf, resultsOf, week, daysAgo, dayStart, lessonsOf, plusDays, today, untaken } from "@/lib/andsat/data";
import { toGrade } from "@/lib/andsat/hand-in";
import { requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES } from "@/lib/class-course";

export const metadata = { title: "Lớp của tôi" };

export default async function TeacherHome() {
  const { supabase, user, profile } = await requireAdsat("teacher");
  const { list, assists } = await myClasses(supabase, user.id);
  const cids = list.map((c) => c.id);
  // Started together: only progress and results have to wait for the list of students.
  const people = membersOf(supabase, cids).then(async (members) => {
    const ids = [...new Set(members.map((m) => m.id))];
    const [{ map }, results] = await Promise.all([progressOf(supabase, ids), resultsOf(supabase, ids, 200)]);
    return { members, ids, map, results };
  });
  const [{ members, ids, map, results }, lessons, toMark, own] = await Promise.all([people, lessonsOf(supabase, cids, dayStart(today()), dayStart(plusDays(today(), 7))), untaken(supabase, cids), toGrade(supabase, cids)]);
  const grade = own.reduce((a, x) => a + x.n, 0);
  const cname = new Map(list.map((c) => [c.id, c.name]));
  const names = new Map(members.map((m) => [m.id, m.full_name]));
  const quiet = [...names].filter(([id]) => (week(map.get(id)?.stats).last ?? "") < daysAgo(3)).slice(0, 8);
  const late = [...names].map(([id, name]) => ({ id, name, due: map.get(id)?.stats.due ?? 0 })).filter((x) => x.due >= 10).sort((a, b) => b.due - a.due).slice(0, 5);
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-10 py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="h1">Lớp của tôi</h1>
            <p className="mt-2 text-mute">{list.length ? `${list.length} lớp, ${ids.length} học sinh.` : "Mở lớp đầu tiên ở bên dưới, rồi thêm học sinh."}</p>
          </div>
          <div className="flex gap-2"><Link href="/andsat/teacher/calendar" className="btn-soft">Lịch dạy cả tuần</Link><a href="#mo-lop" className="btn">Mở lớp mới</a></div>
        </div>
        {grade > 0 && <p className="card-pop flex flex-wrap items-center justify-between gap-3"><b>{grade} bài tự luận đang chờ chấm</b><Link href="/andsat/teacher/cham-bai" className="btn">Chấm bài</Link></p>}
        {(lessons.length > 0 || toMark.length > 0) && <TodayLessons lessons={lessons} toMark={toMark} names={cname} />}
        {list.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {list.map((c) => {
              const mine = members.filter((m) => m.class_id === c.id);
              const active = mine.filter((m) => week(map.get(m.id)?.stats).n > 0).length;
              const scores = mine.map((m) => latestScore(results.filter((r) => r.user_id === m.id))?.total).filter((x): x is number => !!x);
              return (
                <Link key={c.id} href={`/andsat/teacher/classes/${c.id}`} className="card block transition hover:-translate-y-0.5 hover:border-ink">
                  <span className={`badge ${c.course === "S16" ? "bg-ink text-white" : "bg-butter-300"}`}>{DSAT_COURSES[c.course]}</span> <span className="badge bg-sky-100">{assists(c.id) ? "Trợ giảng" : "Giáo viên chính"}</span>
                  <h2 className="mt-2 font-display text-2xl font-bold">{c.name}</h2>
                  {c.description && <p className="mt-1 text-sm text-mute">{c.description}</p>}
                  <p className="mt-3 text-sm">{mine.length} học sinh, {active} em có học trong 7 ngày qua{scores.length ? `, điểm trung bình ${Math.round(scores.reduce((a, b) => a + b, 0) / scores.length / 10) * 10}` : ""}</p>
                  <p className="mt-1 text-sm text-mute">Mã lớp <b className="font-mono tracking-widest text-ink">{c.join_code}</b>{c.confirmed ? "" : ". Đang chờ quản trị xác nhận khóa"}</p>
                </Link>
              );
            })}
          </div>
        )}
        {(quiet.length > 0 || late.length > 0) && (
          <section className="card-pop grid gap-6 md:grid-cols-2">
            {quiet.length > 0 && <div><h2 className="font-display text-xl font-bold">Chưa học từ 3 ngày trở lên</h2><ul className="mt-2 divide-y divide-line">{quiet.map(([id, name]) => <li key={id} className="flex justify-between gap-3 py-2 text-sm"><Link href={`/andsat/teacher/students/${id}`} className="font-bold hover:underline">{name}</Link><span className="text-mute">{lastVi(week(map.get(id)?.stats).last)}</span></li>)}</ul></div>}
            {late.length > 0 && <div><h2 className="font-display text-xl font-bold">Sổ lỗi dồn lại</h2><ul className="mt-2 divide-y divide-line">{late.map((x) => <li key={x.id} className="flex justify-between gap-3 py-2 text-sm"><Link href={`/andsat/teacher/students/${x.id}`} className="font-bold hover:underline">{x.name}</Link><span className="text-mute">{x.due} câu tới hạn</span></li>)}</ul></div>}
          </section>
        )}
        {results.length > 0 && <section><h2 className="h2 text-2xl">Bài mới làm</h2><div className="card mt-4"><ResultTable list={results.slice(0, 12)} names={names} /></div></section>}
        <section id="mo-lop" className="scroll-mt-24"><h2 className="h2 text-2xl">Mở lớp mới</h2><div className="card mt-4 max-w-2xl"><NewClassForm action={createDsatClass} /></div></section>
      </main>
    </>
  );
}
