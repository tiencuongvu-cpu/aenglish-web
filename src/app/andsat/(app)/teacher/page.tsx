import Link from "next/link";
import { createDsatClass } from "@/app/andsat/actions";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import NewClassForm from "@/components/andsat/NewClassForm";
import { ResultTable } from "@/components/andsat/bits";
import Desk, { type DeskTab } from "@/components/andsat/Desk";
import TodayLessons from "@/components/andsat/TodayLessons";
import { myClasses, lastVi, latestScore, membersOf, errorsOf, progressOf, resultsOf, week, daysAgo, dayStart, lessonsOf, plusDays, today, untaken, vnDate } from "@/lib/andsat/data";
import { summary } from "@/lib/andsat/summary";
import { skillName } from "@/lib/andsat/engine";
import { boardData } from "@/lib/andsat/board-data";
import { askThreads } from "@/lib/andsat/asks";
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
    const [{ map }, results, errs] = await Promise.all([progressOf(supabase, ids), resultsOf(supabase, ids, 600), errorsOf(supabase, ids)]);
    return { members, ids, map, results, errs };
  });
  const [{ members, ids, map, results, errs }, lessons, toMark, own, asks] = await Promise.all([people, lessonsOf(supabase, cids, dayStart(today()), dayStart(plusDays(today(), 7))), untaken(supabase, cids), toGrade(supabase, cids), askThreads(supabase)]);
  const asked = asks.filter((t) => t.open && ids.includes(t.student)).length;
  const grade = own.reduce((a, x) => a + x.n, 0);
  const cname = new Map(list.map((c) => [c.id, c.name]));
  const names = new Map(members.map((m) => [m.id, m.full_name]));
  const quiet = [...names].filter(([id]) => (week(map.get(id)?.stats).last ?? "") < daysAgo(3)).slice(0, 8);
  const late = [...names].map(([id, name]) => ({ id, name, due: map.get(id)?.stats.due ?? 0 })).filter((x) => x.due >= 10).sort((a, b) => b.due - a.due).slice(0, 5);
  const S = summary(ids, map, results);
  const bd = boardData({ people: [...names].map(([id, name]) => ({ id, name, stats: map.get(id)?.stats, err: errs.get(id), classIds: members.filter((m) => m.id === id).map((m) => m.class_id) })), results, classes: list.map((c) => ({ id: c.id, name: c.name })) });
  const wait = grade + asked + toMark.length, now = lessons.filter((l) => vnDate(l.starts_at) === today()).length;
  const tabs: DeskTab[] = [
    { id: "hom-nay", label: "Hôm nay", value: now ? `${now} buổi dạy` : wait || "Trống lịch", note: wait ? `${[asked ? `${asked} câu học sinh hỏi` : "", grade ? `${grade} bài chờ chấm` : "", toMark.length ? `${toMark.length} buổi chưa điểm danh` : ""].filter(Boolean).join(", ")}` : "không có việc chờ", alert: wait > 0, body: (
      <div className="dgr" style={{ "--n": 3 } as React.CSSProperties}>
        <div className="dst2 w2">
          {asked > 0 && <p className="flex flex-wrap items-center justify-between gap-3 self-start rounded-2xl bg-sky-100 px-4 py-3"><b>{asked} câu học sinh hỏi đang chờ trả lời</b><Link href="/andsat/teacher/hoi-dap" className="btn">Trả lời</Link></p>}
          {grade > 0 && <p className="flex flex-wrap items-center justify-between gap-3 self-start rounded-2xl bg-butter-100 px-4 py-3"><b>{grade} bài tự luận đang chờ chấm</b><Link href="/andsat/teacher/cham-bai" className="btn">Chấm bài</Link></p>}
          <TodayLessons lessons={lessons} toMark={toMark} names={cname} />
        </div>
        <section className="dcd"><h2>Nên hỏi thăm</h2>{quiet.length || late.length ? <div className="space-y-5">{quiet.length > 0 && <div><h3 className="font-bold">Chưa học từ 3 ngày trở lên</h3><ul className="mt-2 divide-y divide-line">{quiet.map(([id, name]) => <li key={id} className="flex justify-between gap-3 py-2 text-sm"><Link href={`/andsat/teacher/students/${id}`} className="font-bold hover:underline">{name}</Link><span className="text-mute">{lastVi(week(map.get(id)?.stats).last)}</span></li>)}</ul></div>} {late.length > 0 && <div><h3 className="font-bold">Sổ lỗi dồn lại</h3><ul className="mt-2 divide-y divide-line">{late.map((x) => <li key={x.id} className="flex justify-between gap-3 py-2 text-sm"><Link href={`/andsat/teacher/students/${x.id}`} className="font-bold hover:underline">{x.name}</Link><span className="text-mute">{x.due} câu tới hạn</span></li>)}</ul></div>}</div> : <p className="text-mute">Mọi em đều học đều và sổ lỗi không dồn.</p>}</section>
      </div>
    ) },
    { id: "lop", label: "Lớp", value: list.length, note: `${ids.length} học sinh`, body: (
      <div className="dgr" style={{ "--n": 5 } as React.CSSProperties}>
        <div className="w3 grid content-start gap-3 overflow-auto md:grid-cols-2">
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
        <section id="mo-lop" className="dcd w2"><h2>Mở lớp mới</h2><NewClassForm action={createDsatClass} /></section>
      </div>
    ) },
    { id: "diem", label: "Điểm", value: S.avg ?? "Chưa thi", note: S.avg ? `trung bình ${S.tested} em` : "chưa em nào thi thử", view: "score" },
    { id: "luyen-tap", label: "Luyện tập", value: `${S.week} câu`, note: `${S.active}/${ids.length} em học tuần này`, view: "study" },
    { id: "ky-nang", label: "Kỹ năng", value: S.weakPct === null ? "Chưa có" : `${S.weakPct}%`, note: S.weakPct === null ? "cần thêm bài làm" : `yếu nhất: ${skillName(S.weak)}`, view: "skill" },
    { id: "so-loi", label: "Sổ lỗi", value: S.err, note: `${S.due} câu tới hạn`, alert: S.due > 0, view: "err" },
    { id: "bai-moi", label: "Bài mới làm", value: results.filter((r) => r.created_at >= daysAgo(6)).length, note: "trong 7 ngày", body: results.length ? <div className="dcd"><ResultTable list={results.slice(0, 40)} names={names} /></div> : <p>Chưa có bài nào.</p> },
  ];
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main><Desk title="Bàn làm việc của giáo viên" sub={list.length ? "Bấm một ô để mở báo cáo, bấm tiếp vào biểu đồ để xem chi tiết." : "Mở lớp đầu tiên ở mục Lớp, rồi thêm học sinh."} actions={<><Link href="/andsat/teacher/so-lieu" className="btn-ghost">Câu nào khó thật</Link><Link href="/andsat/teacher/hoi-dap" className="btn-ghost">Học sinh hỏi</Link><Link href="/andsat/teacher/calendar" className="btn-soft">Lịch dạy cả tuần</Link><a href="#mo-lop" className="btn">Mở lớp mới</a></>} tabs={tabs} data={bd} /></main>
    </>
  );
}
