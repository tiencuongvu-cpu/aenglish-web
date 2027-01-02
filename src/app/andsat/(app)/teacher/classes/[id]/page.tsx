import ClassBoard from "@/components/andsat/ClassBoard";
import Link from "next/link";
import Docs, { AddDocs } from "@/components/andsat/Docs";
import { classDocs } from "@/lib/andsat/hand-in";
import { addDsatStudent, addOldStudents, assignDsat, deleteDsatTask, importDsat, remindDsat } from "@/app/andsat/actions";
import AssignForm from "@/components/andsat/AssignForm";
import ClassFrame, { loadClass } from "@/components/andsat/ClassFrame";
import Act from "@/components/andsat/Act";
import DeleteTask from "@/components/andsat/DeleteTask";
import PickStudents from "@/components/andsat/PickStudents";
import VForm from "@/components/andsat/VForm";
import { NeedsUpdate, questionLine } from "@/components/andsat/bits";
import { daysAgo, lastVi, latestScore, membersOf, progressOf, resultsOf, timeVi, week } from "@/lib/andsat/data";
import { BOOKS, Content, Eng, LONG, readItem, SKILLS, skillName, type Mistake } from "@/lib/andsat/engine";
import { A } from "@/lib/andsat/site";
import { studentCandidates } from "@/lib/class-roster";
import { DSAT_COURSES } from "@/lib/class-course";

export const metadata = { title: "Lớp" };
type Task = { id: string; title: string; ielts_item: string; max_score: number; due_at: string | null };
type Sub = { assignment_id: string; student_id: string; score: number | null; attempt_path: string | null; graded_at: string | null };

export default async function ClassPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await loadClass(id);
  const { supabase, cls, course, manage } = c;
  const [students, pool, { data: taskRows }] = await Promise.all([
    membersOf(supabase, [id]),
    manage ? studentCandidates(supabase, id) : null,
    supabase.from("assignments").select("id, title, ielts_item, max_score, due_at").eq("class_id", id).eq("ielts_kind", "dsat").order("created_at", { ascending: false }).limit(60),
  ]);
  const ids = students.map((s) => s.id), days = Array.from({ length: 14 }, (_, i) => daysAgo(13 - i));
  const tasks = (taskRows ?? []) as Task[];
  const [{ ready, map }, results, { data: subRows }, { data: books }] = await Promise.all([
    progressOf(supabase, ids),
    resultsOf(supabase, ids, 400),
    tasks.length ? supabase.from("submissions").select("assignment_id, student_id, score, attempt_path, graded_at").in("assignment_id", tasks.map((t) => t.id)) : Promise.resolve({ data: [] }),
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
  const tests = [...mocks.map((n) => `full:${n}`), ...mocks.map((n) => `rw:${n}`), ...Array.from({ length: 20 }, (_, i) => `math:${i + 1}`), ...LONG.map((x) => `long:${x.k}`)].flatMap((v) => { const x = readItem(v); return x ? [{ value: v, label: x.text }] : []; });
  const docs = await classDocs(supabase, id);
  const cell = (t: Task, s: Sub | undefined) => (!s ? null : t.ielts_item === "own" && s.score === null ? (s.graded_at ? "Đã xem" : "Chờ chấm") : t.max_score === 10 ? `${s.score ?? 0}/10` : `${s.score ?? 0}`);

  return (
    <>
      <ClassFrame c={c} tab="">
        <p className="flex flex-wrap gap-2 text-sm">
          {manage && <a href="#giao-bai" className="btn btn-accent">Giao bài</a>}
          <a href={A(course === "S16" ? "khoa-1600" : "khoa-1450")} className="btn-soft">Giáo trình của khóa</a>
          <a href={A("giao-vien")} className="btn-soft">Ra đề và in phiếu</a>
          {students.length > 0 && <a href={`/andsat/teacher/classes/${id}/bang-diem`} download className="btn-soft">Tải bảng điểm</a>}
        </p>
        {!ready && <NeedsUpdate />}

        <section>
          <h2 className="h2 text-2xl">Học sinh</h2>
          {students.length ? (
            <div className="card mt-4 relative overflow-x-auto">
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
            </details>
          )}
          {manage && (
            <details className="card mt-4">
              <summary className="cursor-pointer font-bold">Thêm cả danh sách một lần</summary>
              <VForm action={importDsat.bind(null, id)} label="Thêm cả danh sách" busyLabel="Đang thêm…" className="mt-4 space-y-4">
                <div><label className="label" htmlFor="st-list">Mỗi em một dòng: họ tên, tên đăng nhập, mật khẩu, email (nếu có)</label><textarea id="st-list" name="csv" className="input min-h-40 font-mono text-sm" required maxLength={12000} placeholder={"Nguyễn An, an.nguyen, matkhau1, an@email.com\nTrần Bình, binh.tran, matkhau2"} /></div>
              </VForm>
            </details>
          )}
          {manage && pool && pool.list.length > 0 && (
            <details className="card mt-4">
              <summary className="cursor-pointer font-bold">Thêm em đã có tài khoản</summary>
              <PickStudents list={pool.list.map((s) => ({ id: s.id, name: s.full_name, note: s.username ?? s.hint ?? "" }))} action={addOldStudents.bind(null, id)} />
            </details>
          )}
        </section>

        {students.length > 0 && (
          <section>
            <h2 className="h2 text-2xl">Học đều mỗi ngày</h2>
            <p className="mt-2">Số câu mỗi em làm trong 14 ngày qua. Ô trống là ngày không học.</p>
            <div className="card mt-4 relative overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-mute"><th className="py-2 pr-4 text-left font-semibold">Tên</th>{days.map((d) => <th key={d} className="px-0.5 py-2 text-center font-semibold">{Number(d.slice(8))}/{Number(d.slice(5, 7))}</th>)}<th className="py-2 pl-3 text-right font-semibold">Số ngày</th></tr></thead>
                <tbody>{students.map((s) => { const D = map.get(s.id)?.stats.days ?? {}; return <tr key={s.id}><td className="py-1 pr-4 font-bold whitespace-nowrap">{s.full_name}</td>{days.map((d) => <td key={d} className="p-0.5"><span className={`flex h-9 min-w-9 items-center justify-center rounded-lg ${!D[d] ? "bg-paper-2" : D[d] >= 30 ? "bg-lime-300 font-bold" : D[d] >= 10 ? "bg-lime-100 font-bold" : "bg-butter-100"}`}>{D[d] || <span className="sr-only">Không học</span>}</span></td>)}<td className="pl-3 text-right font-bold">{days.filter((d) => D[d]).length}/14</td></tr>; })}</tbody>
              </table>
            </div>
          </section>
        )}

        {manage && (
          <section id="giao-bai" className="scroll-mt-24">
            <h2 className="h2 text-2xl">Giao bài</h2>
            <div className="card mt-4"><AssignForm action={assignDsat.bind(null, id)} courseName={DSAT_COURSES[course]} weeks={weeks} nextWeek={nextWeek} skills={[...domains].map(([domain, list]) => ({ domain, list }))} tests={tests} books={BOOKS} weak={weak} /></div>
          </section>
        )}

        <section>
          <h2 className="h2 text-2xl">Bài đã giao</h2>
          {tasks.length ? (
            <div className="card mt-4 relative overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead><tr className="text-mute"><th className="min-w-56 py-2 pr-4 font-semibold">Bài</th>{students.map((s) => <th key={s.id} className="px-2 py-2 text-center font-semibold whitespace-nowrap">{s.full_name.split(" ").slice(-2).join(" ")}</th>)}</tr></thead>
                <tbody className="divide-y divide-line">
                  {tasks.map((t) => (
                    <tr key={t.id}>
                      <td className="py-2.5 pr-4"><b>{t.title}</b><span className="mt-0.5 block text-mute">{t.due_at ? `Hạn ${timeVi(t.due_at)}` : "Không có hạn"}</span>{manage && students.some((s) => !subs.has(`${t.id} ${s.id}`)) && <span className="mr-3"><Act action={remindDsat.bind(null, id, t.id)} label="Nhắc em chưa nộp" tell className="text-xs font-semibold text-mute underline" /></span>}{manage && <DeleteTask action={deleteDsatTask.bind(null, id, t.id)} />}</td>
                      {students.map((s) => {
                        const x = subs.get(`${t.id} ${s.id}`), v = cell(t, x), late = !x && t.due_at && Date.parse(t.due_at) < Date.now();
                        const share = v === "Chờ chấm" || v === "Đã xem" ? 0.7 : x ? (x.score ?? 0) / t.max_score : 0;
                        return <td key={s.id} className="px-2 py-2.5 text-center">{v ? <a href={t.ielts_item === "own" ? `/andsat/teacher/cham-bai/${t.id}` : (x?.attempt_path ?? "#")} className={`inline-block rounded-full px-2.5 py-1 font-bold underline ${share >= 0.85 ? "bg-lime-100" : share >= 0.65 ? "bg-sky-100" : "bg-rose-100"}`}>{v}</a> : <span className={late ? "font-bold text-rose-500" : "text-mute"}>{late ? "Trễ" : "Chưa làm"}</span>}</td>;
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
        <ClassBoard classId={id} />
        <section id="tai-lieu" className="scroll-mt-24">
          <h2 className="h2 text-2xl">Tài liệu của lớp</h2>
          <div className="card mt-4 space-y-5">{docs.length ? <Docs list={docs} classId={manage ? id : undefined} /> : <p>Chưa có tài liệu. Tệp và đường dẫn thêm ở đây thì cả lớp mở được.</p>}{manage && <AddDocs classId={id} />}</div>
        </section>
      </ClassFrame>
    </>
  );
}
