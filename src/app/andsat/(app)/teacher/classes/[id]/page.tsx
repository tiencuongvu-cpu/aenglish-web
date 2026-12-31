import Link from "next/link";
import { notFound } from "next/navigation";
import { addDsatStudent, assignDsat, deleteDsatTask } from "@/app/andsat/actions";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import AssignForm from "@/components/andsat/AssignForm";
import DeleteTask from "@/components/andsat/DeleteTask";
import VForm from "@/components/andsat/VForm";
import { NeedsUpdate, questionLine } from "@/components/andsat/bits";
import { lastVi, latestScore, membersOf, progressOf, resultsOf, timeVi, week } from "@/lib/andsat/data";
import { Content, Eng, readItem, SKILLS, skillName, type Mistake } from "@/lib/andsat/engine";
import { A, classDsat, requireAdsat } from "@/lib/andsat/site";
import { canManage, classRole } from "@/lib/class-access";
import { DSAT_COURSES, type DsatCourse } from "@/lib/class-course";

export const metadata = { title: "Lớp" };
const UUID = /^[0-9a-f]{8}-[0-9a-f-]{27}$/i;
type Task = { id: string; title: string; ielts_item: string; max_score: number; due_at: string | null };
type Sub = { assignment_id: string; student_id: string; score: number | null; attempt_path: string | null };

export default async function ClassPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase, profile } = await requireAdsat("teacher");
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const { data: cls } = await supabase.from("classes").select("*").eq("id", id).maybeSingle();
  const course = cls ? (classDsat(cls) as DsatCourse | null) : null;
  if (!cls || !course) notFound();
  const [students, manage, { data: taskRows }] = await Promise.all([
    membersOf(supabase, [id]),
    classRole(supabase, id).then(canManage),
    supabase.from("assignments").select("id, title, ielts_item, max_score, due_at").eq("class_id", id).eq("ielts_kind", "dsat").order("created_at", { ascending: false }).limit(60),
  ]);
  const ids = students.map((s) => s.id);
  const tasks = (taskRows ?? []) as Task[];
  const [{ ready, map }, results, { data: subRows }, { data: books }] = await Promise.all([
    progressOf(supabase, ids),
    resultsOf(supabase, ids, 400),
    tasks.length ? supabase.from("submissions").select("assignment_id, student_id, score, attempt_path").in("assignment_id", tasks.map((t) => t.id)) : Promise.resolve({ data: [] }),
    ids.length ? supabase.from("andsat_progress").select("user_id, err:data->err").in("user_id", ids) : Promise.resolve({ data: [] }),
  ]);
  const subs = new Map(((subRows ?? []) as Sub[]).map((s) => [`${s.assignment_id} ${s.student_id}`, s]));

  // The error logs of the whole class put together: what to teach again in the next lesson.
  const missed = new Map<string, number>(), missSkill = new Map<string, number>();
  for (const b of (books ?? []) as unknown as { err: Record<string, Mistake> | null }[])
    for (const [q, e] of Object.entries(b.err ?? {})) {
      const x = e.done ? null : Eng.get(q);
      if (!x) continue;
      missed.set(q, (missed.get(q) ?? 0) + 1);
      missSkill.set(x.skill, (missSkill.get(x.skill) ?? 0) + 1);
    }
  const top = [...missed].sort((a, b) => b[1] - a[1]).slice(0, 8);
  const topSkills = [...missSkill].sort((a, b) => b[1] - a[1]).slice(0, 4);

  const avg = Object.keys(SKILLS).map((s) => {
    const v = ids.map((x) => map.get(x)?.stats.sk?.[s]?.[1]).filter((x): x is number => typeof x === "number");
    return { s, n: v.length, p: v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null };
  });
  const weak = avg.filter((x) => x.p !== null && x.p < 75).sort((a, b) => a.p! - b.p!).slice(0, 3).map((x) => x.s);

  const plan = (course === "S16" ? Content.COURSE : Content.COURSE15).weeks;
  const given = plan.map((w) => tasks.some((t) => t.title.startsWith(`${w.t.split(":")[0]} ·`)));
  const nextWeek = Math.min(plan.length - 1, given.lastIndexOf(true) + 1);
  const mockName = (m: string) => readItem(m)?.text.split(":")[0] ?? "";
  const weeks = plan.map((w) => ({ t: w.t, goal: w.goal, parts: `Giao: ${[...w.rw, ...w.m].map(skillName).join(", ")}${w.mock ? `; ${mockName(w.mock)}` : ""}` }));
  const domains = new Map<string, { id: string; name: string; vi: string }[]>();
  for (const [s, v] of Object.entries(SKILLS)) domains.set(v[1], [...(domains.get(v[1]) ?? []), { id: s, name: v[2], vi: v[3] }]);
  const mocks = Eng.mocks().map((t) => t.slice(1));
  const tests = [...mocks.map((n) => `full:${n}`), ...mocks.map((n) => `rw:${n}`), ...Array.from({ length: 20 }, (_, i) => `math:${i + 1}`)].flatMap((v) => { const x = readItem(v); return x ? [{ value: v, label: x.text }] : []; });
  const cell = (t: Task, s: Sub | undefined) => (!s ? null : t.max_score === 10 ? `${s.score ?? 0}/10` : `${s.score ?? 0}`);

  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-10 py-8 sm:py-10">
        <div>
          <Link href="/andsat/teacher" className="text-sm font-bold text-brand-700 hover:underline">Tất cả lớp</Link>
          <div className="mt-3 flex flex-wrap items-start justify-between gap-6">
            <div>
              <span className={`badge ${course === "S16" ? "bg-ink text-white" : "bg-butter-300"}`}>{DSAT_COURSES[course]}</span>
              <h1 className="h1 mt-2">{cls.name}</h1>
              {cls.description && <p className="mt-1 text-mute">{cls.description}</p>}
              {cls.course !== course && <p className="mt-2 rounded-2xl bg-butter-100 px-3 py-2 text-sm">Đang chờ quản trị xác nhận khóa. Bạn vẫn giao bài được bình thường.</p>}
            </div>
            <div className="rounded-2xl border-2 border-ink bg-butter-100 px-5 py-3"><p className="text-sm">Mã vào lớp</p><p className="font-mono text-2xl font-bold tracking-widest">{cls.join_code}</p></div>
          </div>
          <nav className="mt-5 flex flex-wrap gap-2 text-sm" aria-label="Công cụ của lớp">
            {manage && <a href="#giao-bai" className="btn btn-accent">Giao bài</a>}
            <Link href={`/teacher/classes/${id}/schedule`} className="btn-soft">Lịch học và điểm danh</Link>
            <Link href={`/teacher/classes/${id}`} className="btn-soft">Tài liệu, phòng học online, email</Link>
            <a href={A(course === "S16" ? "khoa-1600" : "khoa-1500")} className="btn-soft">Giáo trình của khóa</a>
          </nav>
        </div>
        {!ready && <NeedsUpdate />}

        <section>
          <h2 className="h2 text-2xl">Học sinh</h2>
          {students.length ? (
            <div className="card mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead><tr className="text-mute"><th className="py-2 pr-4 font-semibold">Tên</th><th className="py-2 pr-4 font-semibold">Điểm gần nhất</th><th className="py-2 pr-4 font-semibold">7 ngày qua</th><th className="py-2 pr-4 font-semibold">Sổ lỗi</th><th className="py-2 pr-4 font-semibold">Bài lớp</th><th className="py-2 font-semibold">Học lần cuối</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {students.map((s) => {
                    const st = map.get(s.id)?.stats, w = week(st), sc = latestScore(results.filter((r) => r.user_id === s.id));
                    return (
                      <tr key={s.id}>
                        <td className="py-2.5 pr-4 font-bold whitespace-nowrap"><Link href={`/andsat/teacher/students/${s.id}`} className="underline">{s.full_name}</Link></td>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{sc ? <><b>{sc.total}</b> <span className="text-mute">({sc.rw} + {sc.math})</span></> : "Chưa thi"}</td>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{w.n} câu, {w.days} ngày</td>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{st?.err ?? 0} câu{st?.due ? <span className="font-bold text-rose-500">, {st.due} tới hạn</span> : null}</td>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{tasks.filter((t) => subs.has(`${t.id} ${s.id}`)).length}/{tasks.length}</td>
                        <td className="py-2.5 whitespace-nowrap">{lastVi(w.last)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : <p className="mt-3">Chưa có học sinh. Đưa mã <b className="font-mono">{cls.join_code}</b> cho học sinh nhập, hoặc tạo tài khoản ngay bên dưới.</p>}
          {manage && (
            <details className="card mt-4" open={!students.length}>
              <summary className="cursor-pointer font-bold">Tạo tài khoản và thêm học sinh</summary>
              <VForm action={addDsatStudent.bind(null, id)} label="Thêm học sinh" busyLabel="Đang thêm…" className="mt-4 grid gap-4 sm:grid-cols-2">
                <div><label className="label" htmlFor="st-name">Họ và tên</label><input id="st-name" name="full_name" className="input" required maxLength={120} /></div>
                <div><label className="label" htmlFor="st-user">Tên đăng nhập</label><input id="st-user" name="username" className="input" required autoCapitalize="none" autoCorrect="off" placeholder="ví dụ: an.nguyen" /></div>
                <div><label className="label" htmlFor="st-pass">Mật khẩu (từ 6 ký tự)</label><input id="st-pass" name="password" className="input" required minLength={6} autoComplete="off" /></div>
                <div><label className="label" htmlFor="st-mail">Email nhận bài (không bắt buộc)</label><input id="st-mail" name="contact_email" type="email" className="input" autoComplete="off" /></div>
              </VForm>
              <p className="mt-3 text-sm text-mute">Học sinh đã có tài khoản Aenglish thì chỉ cần đăng nhập ADSAT rồi nhập mã lớp.</p>
            </details>
          )}
        </section>

        {manage && (
          <section id="giao-bai" className="scroll-mt-24">
            <h2 className="h2 text-2xl">Giao bài</h2>
            <div className="card mt-4"><AssignForm action={assignDsat.bind(null, id)} courseName={DSAT_COURSES[course]} weeks={weeks} nextWeek={nextWeek} skills={[...domains].map(([domain, list]) => ({ domain, list }))} tests={tests} weak={weak} /></div>
          </section>
        )}

        <section>
          <h2 className="h2 text-2xl">Bài đã giao</h2>
          {tasks.length ? (
            <div className="card mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead><tr className="text-mute"><th className="min-w-56 py-2 pr-4 font-semibold">Bài</th>{students.map((s) => <th key={s.id} className="px-2 py-2 text-center font-semibold whitespace-nowrap">{s.full_name.split(" ").slice(-2).join(" ")}</th>)}</tr></thead>
                <tbody className="divide-y divide-line">
                  {tasks.map((t) => (
                    <tr key={t.id}>
                      <td className="py-2.5 pr-4"><b>{t.title}</b><span className="mt-0.5 block text-mute">{t.due_at ? `Hạn ${timeVi(t.due_at)}` : "Không có hạn"}</span>{manage && <DeleteTask action={deleteDsatTask.bind(null, id, t.id)} />}</td>
                      {students.map((s) => {
                        const x = subs.get(`${t.id} ${s.id}`), v = cell(t, x), late = !x && t.due_at && Date.parse(t.due_at) < Date.now();
                        const share = x ? (x.score ?? 0) / t.max_score : 0;
                        return <td key={s.id} className="px-2 py-2.5 text-center">{v ? <a href={x?.attempt_path ?? "#"} className={`inline-block rounded-full px-2.5 py-1 font-bold underline ${share >= 0.85 ? "bg-lime-100" : share >= 0.65 ? "bg-sky-100" : "bg-rose-100"}`}>{v}</a> : <span className={late ? "font-bold text-rose-500" : "text-mute"}>{late ? "Trễ" : "Chưa làm"}</span>}</td>;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="mt-3">Chưa giao bài nào. Bắt đầu từ {plan[0].t.split(":")[0]} của khóa ở phần Giao bài.</p>}
        </section>

        {top.length > 0 && (
          <section>
            <h2 className="h2 text-2xl">Sổ lỗi chung của lớp</h2>
            <p className="mt-2">Lớp đang sai nhiều nhất ở {topSkills.map(([s, n]) => `${skillName(s)} (${n} câu)`).join(", ")}.</p>
            <ol className="card mt-4 divide-y divide-line">
              {top.map(([q, n]) => <li key={q} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"><p lang="en" className="max-w-2xl text-sm">{questionLine(q)}</p><p className="text-sm whitespace-nowrap"><b>{n} em sai</b> · <a href={A(`cau-${q}`)} className="font-bold text-brand-700 underline">Xem câu</a></p></li>)}
            </ol>
            <a href={A(`chieu-${top.map(([q]) => q).join(",")}`)} className="btn mt-4">Chiếu {top.length} câu này để chữa trên lớp</a>
          </section>
        )}

        {students.length > 0 && avg.some((x) => x.p !== null) && (
          <section>
            <h2 className="h2 text-2xl">Kỹ năng của lớp</h2>
            <p className="mt-2 text-sm text-mute">Tỉ lệ đúng trung bình của những em đã làm đủ câu ở kỹ năng đó.</p>
            <ul className="card mt-4 grid gap-x-10 md:grid-cols-2">
              {avg.map(({ s, p, n }) => <li key={s} className="flex justify-between gap-3 border-b border-line py-2 text-sm"><a href={A(`bai-${s.toLowerCase()}`)} className="hover:underline">{skillName(s)}</a><span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${p === null ? "text-mute" : p >= 85 ? "bg-lime-100" : p >= 70 ? "bg-sky-100" : p >= 50 ? "bg-butter-100" : "bg-rose-100"}`}>{p === null ? "Chưa đủ dữ liệu" : `${p}% · ${n} em`}</span></li>)}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}
