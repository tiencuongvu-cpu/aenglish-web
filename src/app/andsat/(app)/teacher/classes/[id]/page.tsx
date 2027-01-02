import ClassBoard from "@/components/andsat/ClassBoard";
import Link from "next/link";
import CourseMap from "@/components/andsat/CourseMap";
import { courseKey, courseProgress, progMap } from "@/lib/andsat/course";
import { sayWhere, whereIs } from "@/lib/andsat/course-say";
import Docs, { AddDocs } from "@/components/andsat/Docs";
import { classDocs } from "@/lib/andsat/hand-in";
import { addDsatStudent, addOldStudents, assignDsat, deleteDsatTask, importDsat, remindDsat, setCourse, takeBackCourse } from "@/app/andsat/actions";
import AssignForm from "@/components/andsat/AssignForm";
import { loadClass } from "@/components/andsat/ClassFrame";
import Act from "@/components/andsat/Act";
import DeleteTask from "@/components/andsat/DeleteTask";
import PickStudents from "@/components/andsat/PickStudents";
import VForm from "@/components/andsat/VForm";
import { NeedsUpdate } from "@/components/andsat/bits";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import Copy from "@/components/andsat/Copy";
import Desk, { type DeskTab } from "@/components/andsat/Desk";
import { boardData } from "@/lib/andsat/board-data";
import { learnOf, workOf, workTile } from "@/lib/andsat/work";
import { summary } from "@/lib/andsat/summary";
import { logsOf, lastVi, today, latestScore, membersOf, progressOf, resultsOf, timeVi, week } from "@/lib/andsat/data";
import { BOOKS, Content, Eng, LONG, readItem, SKILLS, skillName } from "@/lib/andsat/engine";
import { A } from "@/lib/andsat/site";
import { studentCandidates } from "@/lib/class-roster";
import { addDays, weekdayMon0 } from "@/lib/schedule";
import { DSAT_COURSES } from "@/lib/class-course";
import CourseWeeks, { Fold } from "@/components/andsat/CourseWeeks";
import { courseKit, weekNow } from "@/lib/andsat/weeks";
import { isNear, weekData } from "@/lib/andsat/week-data";

export const metadata = { title: "Lớp" };
type Task = { id: string; title: string; ielts_item: string; max_score: number; due_at: string | null };
type Sub = { assignment_id: string; student_id: string; score: number | null; attempt_path: string | null; graded_at: string | null };

export default async function ClassPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ kn?: string }> }) {
  const { id } = await params;
  const preset = ((await searchParams).kn ?? "").split(",").filter((x) => x in SKILLS);
  const c = await loadClass(id);
  const { supabase, cls, course, manage } = c;
  const [students, pool, { data: taskRows }, { data: sessionRows }] = await Promise.all([
    membersOf(supabase, [id]),
    manage ? studentCandidates(supabase, id) : null,
    supabase.from("assignments").select("id, title, ielts_item, max_score, due_at").eq("class_id", id).eq("ielts_kind", "dsat").order("due_at", { ascending: false, nullsFirst: true }).limit(200),
    supabase.from("class_sessions").select("id, starts_at, minutes, topic").eq("class_id", id).order("starts_at").limit(400),
  ]);
  const ids = students.map((s) => s.id);
  const tasks = (taskRows ?? []) as Task[];
  const [{ ready, map }, results, { data: subRows }, logs] = await Promise.all([
    progressOf(supabase, ids),
    resultsOf(supabase, ids, 400),
    tasks.length ? supabase.from("submissions").select("assignment_id, student_id, score, attempt_path, graded_at").in("assignment_id", tasks.map((t) => t.id)) : Promise.resolve({ data: [] }),
    logsOf(supabase, ids),
  ]);
  const subs = new Map(((subRows ?? []) as Sub[]).map((s) => [`${s.assignment_id} ${s.student_id}`, s]));

  const avg = Object.keys(SKILLS).map((s) => {
    const v = ids.map((x) => map.get(x)?.stats.sk?.[s]?.[1]).filter((x): x is number => typeof x === "number");
    return { s, n: v.length, p: v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null };
  });
  const weak = avg.filter((x) => x.p !== null && x.p < 75).sort((a, b) => a.p! - b.p!).slice(0, 3).map((x) => x.s);

  const plan = (course === "S16" ? Content.COURSE : Content.COURSE15).weeks;
  const given = plan.map((w) => tasks.some((t) => t.title.startsWith(`${w.t.split(":")[0]} ·`)));
  const nextWeek = Math.min(plan.length - 1, given.lastIndexOf(true) + 1);
  const mockName = (m: string) => readItem(m)?.text.split(":")[0] ?? "";
  const weeks = plan.map((w) => ({ t: w.t, goal: w.goal, parts: `Giao: ${[...w.rw, ...w.m].map(skillName).join(", ")}${w.rev ? `; ôn ${w.rev.map(skillName).join(", ")}` : ""}${w.mock ? `; ${mockName(w.mock)}` : ""}` }));
  const domains = new Map<string, { id: string; name: string; vi: string }[]>();
  for (const [s, v] of Object.entries(SKILLS)) domains.set(v[1], [...(domains.get(v[1]) ?? []), { id: s, name: v[2], vi: v[3] }]);
  const mocks = Eng.mocks().map((t) => t.slice(1));
  const tests = [...mocks.map((n) => `full:${n}`), ...mocks.map((n) => `rw:${n}`), ...Array.from({ length: 20 }, (_, i) => `math:${i + 1}`), ...LONG.map((x) => `long:${x.k}`)].flatMap((v) => { const x = readItem(v); return x ? [{ value: v, label: x.text }] : []; });
  const docs = await classDocs(supabase, id);
  const cell = (t: Task, s: Sub | undefined) => (!s ? null : t.ielts_item === "own" && s.score === null ? (s.graded_at ? "Đã xem" : "Chờ chấm") : t.max_score === 10 ? `${s.score ?? 0}/10` : `${s.score ?? 0}`);

  const S = summary(ids, map, results);
  const progs = await progMap(supabase, map);
  const road = courseProgress(students.map((s) => ({ id: s.id, name: s.full_name, href: `/andsat/teacher/students/${s.id}`, prog: progs.get(s.id) })), [courseKey(course)]), r0 = road[0];
  const at = new Map(r0.people.map((p) => [p.id, { p, ...whereIs(p, r0.weeks) }])), going = [...at.values()].filter((x) => x.started), stopped = going.filter((x) => x.stopped).length;
  const mid = going.map((x) => (x.end ? r0.weeks.length : x.at + 1)).sort((a, b) => a - b)[Math.floor((going.length - 1) / 2)];
  const work = await workOf(supabase, [{ id }], ids, results);
  const bd = boardData({ people: students.map((s) => ({ id: s.id, name: s.full_name, stats: map.get(s.id)?.stats, err: logs.get(s.id)?.err, learn: learnOf(logs.get(s.id), map.get(s.id)?.stats.voc), classIds: [id] })), results, work, classes: manage ? [{ id, name: cls.name }] : [], lines: 120 });
  const near = tasks.filter((t) => isNear(t.due_at)), later = tasks.filter((t) => !isNear(t.due_at)).reverse();
  const sessions = (sessionRows ?? []) as { id: string; starts_at: string; minutes: number; topic: string | null }[];
  const kit = courseKit(course, true), nowWeek = weekNow(course, sessions, tasks), anyWeek = given.some(Boolean);
  const inWeeks = weekData(course, tasks, sessions, (t) => ({ href: t.ielts_item === "own" ? `/andsat/teacher/cham-bai/${t.id}` : `#bai-${t.id}`, handed: students.filter((s) => subs.has(`${t.id} ${s.id}`)).length, total: students.length }));
  const base = `/andsat/teacher/classes/${id}`;
  const tabs: DeskTab[] = [
    { id: "chuong-trinh", label: "Chương trình", value: `Tuần ${nowWeek + 1}/${kit.length}`, note: "bài từng tuần", body: (
      <CourseWeeks course={DSAT_COURSES[course]} kit={kit} data={inWeeks} now={nowWeek} staff assign={manage ? assignDsat.bind(null, id) : undefined} timetable={manage ? `${base}/lich` : undefined}>
        {manage && (
          <Fold open={!anyWeek} title={anyWeek ? "Giao bài cả khóa, hoặc rút bài đã giao" : `Lớp chưa có bài về nhà. Giao luôn cả ${kit.length} tuần một lần`}>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-3"><p className="min-w-0 flex-1 basis-96 text-sm">Mỗi tuần có bộ đọc viết, bộ Toán, bộ ôn và đề của tuần, tự chấm khi học sinh nộp. {sessions.length ? "Hạn nộp đi theo lịch học của lớp." : "Lớp chưa có lịch học, nên hạn nộp tính từ ngày bắt đầu: đọc viết sau 3 ngày, phần còn lại sau 6 ngày."} Bài đã giao rồi thì không giao lại.</p>
            <div className="flex flex-wrap items-end gap-4">
              <VForm action={setCourse.bind(null, id)} label="Giao bài cả khóa" busyLabel="Đang giao…" button="btn btn-accent" className="flex flex-wrap items-end gap-3" reset={false}>
                {!sessions.length && <label><span className="label">Ngày bắt đầu</span><input name="start" type="date" className="input" defaultValue={addDays(today(), 7 - weekdayMon0(today()))} required /></label>}
              </VForm>
              {anyWeek && <Act action={takeBackCourse.bind(null, id)} label="Rút bài chưa ai nộp" ask="Xóa mọi bài theo tuần mà chưa em nào nộp?" yes="Rút bài" tell />}
            </div></div>
          </Fold>
        )}
      </CourseWeeks>
    ) },
    { id: "hoc-sinh", label: "Học sinh", value: students.length, note: `${S.active} em đang học`, body: (
      <div className="dgr" style={{ "--n": 3 } as React.CSSProperties}>
        <section className="dcd w2"><h2>Từng em</h2>{students.length ? <div className="relative overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead><tr className="text-mute"><th className="py-2 pr-4 font-semibold">Tên</th><th className="py-2 pr-4 font-semibold">Điểm gần nhất</th><th className="py-2 pr-4 font-semibold">7 ngày qua</th><th className="py-2 pr-4 font-semibold">Sổ lỗi</th><th className="py-2 pr-4 font-semibold">Giáo trình</th><th className="py-2 pr-4 font-semibold">Bài lớp</th><th className="py-2 font-semibold">Học lần cuối</th></tr></thead>
                <tbody className="divide-y divide-line">
                  {students.map((s) => {
                    const st = map.get(s.id)?.stats, w = week(st), sc = latestScore(results.filter((r) => r.user_id === s.id));
                    return (
                      <tr key={s.id}>
                        <td className="py-2.5 pr-4 font-bold whitespace-nowrap"><Link href={`/andsat/teacher/students/${s.id}`} className="underline">{s.full_name}</Link></td>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{sc ? <><b>{sc.total}</b> <span className="text-mute">({sc.rw} + {sc.math})</span></> : "Chưa thi"}</td>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{w.n} câu, {w.days} ngày</td>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{st?.err ?? 0} câu{st?.due ? <span className="font-bold text-rose-500">, {st.due} tới hạn</span> : null}</td>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{at.get(s.id)?.stopped ? <>Tuần {at.get(s.id)!.at + 1}, <span className="font-bold text-rose-500">dừng {at.get(s.id)!.p.quiet} ngày</span></> : sayWhere(at.get(s.id)!.p, r0.weeks)}</td>
                        <td className="py-2.5 pr-4 whitespace-nowrap">{near.filter((t) => subs.has(`${t.id} ${s.id}`)).length}/{near.length}</td>
                        <td className="py-2.5 whitespace-nowrap">{lastVi(w.last)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div> : <p>Chưa có học sinh. Đưa mã <b className="font-mono">{cls.join_code}</b> cho học sinh nhập, hoặc tạo tài khoản ngay bên cạnh.</p>}</section>
        <div className="space-y-3 overflow-auto [&>details]:mt-0 [&>details]:p-4">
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
          <ClassBoard classId={id} />
        </div>
      </div>
    ) },
    { id: "giao-bai", label: "Giao bài", value: tasks.length, note: later.length ? `${later.length} bài tuần sau` : tasks.length ? "bài đã giao" : "chưa giao bài nào", body: (
      <div className="dgr" style={{ "--n": manage ? 5 : 3 } as React.CSSProperties}>
        {manage && <section className="dcd w2"><h2>Giao bài mới</h2><AssignForm action={assignDsat.bind(null, id)} courseName={DSAT_COURSES[course]} weeks={weeks} nextWeek={given[nextWeek] ? nowWeek : nextWeek} skills={[...domains].map(([domain, list]) => ({ domain, list }))} tests={tests} books={BOOKS} weak={weak} preset={preset} key={preset.join()} /></section>}
        <section className="dcd w3"><h2>Bài đã giao</h2>{tasks.length ? (
            <div className="relative overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead><tr className="text-mute"><th className="min-w-56 py-2 pr-4 font-semibold">Bài</th>{students.map((s) => <th key={s.id} className="px-2 py-2 text-center font-semibold whitespace-nowrap">{s.full_name.split(" ").slice(-2).join(" ")}</th>)}</tr></thead>
                <tbody className="divide-y divide-line">
                  {[...near, ...later].map((t) => (
                    <tr key={t.id} id={`bai-${t.id}`}>
                      <td className="py-2.5 pr-4"><b>{t.title}</b><span className="mt-0.5 block text-mute">{t.due_at ? `${isNear(t.due_at) ? "Hạn" : "Chưa tới tuần này, hạn"} ${timeVi(t.due_at)}` : "Không có hạn"}</span>{manage && students.some((s) => !subs.has(`${t.id} ${s.id}`)) && <span className="mr-3"><Act action={remindDsat.bind(null, id, t.id)} label="Nhắc em chưa nộp" tell className="text-xs font-semibold text-mute underline" /></span>}{manage && <DeleteTask action={deleteDsatTask.bind(null, id, t.id)} />}</td>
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
          ) : <p className="mt-3">Chưa giao bài nào. Giao theo từng tuần hoặc cả khóa ở mục Chương trình.</p>}</section>
      </div>
    ) },
    { id: "ket-qua", label: "Kết quả bài", ...workTile(work, true), view: "work" },
    { id: "diem", label: "Điểm", value: S.avg ?? "Chưa thi", note: S.avg ? `trung bình ${S.tested} em` : "chưa em nào thi thử", view: "score" },
    { id: "luyen-tap", label: "Luyện tập", value: `${S.week} câu`, note: "trong 7 ngày qua", view: "study" },
    { id: "ky-nang", label: "Kỹ năng", value: S.weakPct === null ? "–" : `${S.weakPct}%`, note: S.weakPct === null ? "hiện khi có bài làm" : `yếu nhất: ${skillName(S.weak)}`, view: "skill" },
    { id: "so-loi", label: "Sổ lỗi", value: S.err, note: `${S.due} câu tới hạn`, alert: S.due > 0, view: "err" },
    { id: "giao-trinh", label: "Tiến độ tuần", value: mid ? `Tuần ${mid}` : "Chưa có", note: stopped ? `${stopped} em đang dừng` : going.length ? `${going.length}/${students.length} em đang học` : "chưa em nào bắt đầu", alert: stopped > 0, body: <CourseMap courses={road} /> },
    { id: "tai-lieu", label: "Tài liệu", value: docs.length, note: "tệp, đường dẫn", body: <div className="dcd max-w-4xl space-y-5">{docs.length ? <Docs list={docs} classId={manage ? id : undefined} /> : <p>Chưa có tài liệu. Tệp và đường dẫn thêm ở đây thì cả lớp mở được.</p>}{manage && <AddDocs classId={id} />}</div> },
  ];
  const links: [string, string][] = [[`${base}/lich`, "Lịch và điểm danh"], ...(manage ? ([[`${base}/hoc-phi`, "Học phí"], [`${base}/cai-dat`, "Cài đặt lớp"]] as [string, string][]) : [])];
  return (
    <>
      <AdsatHeader name={c.profile.full_name} role={c.profile.role} />
      <main>
        {!ready && <div className="p-4"><NeedsUpdate /></div>}
        <Desk
          title={cls.name}
          sub={<><Link href="/andsat/teacher" className="font-bold text-brand-700 hover:underline">Tất cả lớp</Link> · {DSAT_COURSES[course]}{c.role === "marking" ? " · Bạn là trợ giảng" : ""}{cls.course !== course ? " · Đang chờ quản trị xác nhận khóa" : ""} · Mã vào lớp <b className="font-mono tracking-widest text-ink">{cls.join_code}</b> <Copy text={cls.join_code} label="Chép" className="font-bold text-brand-700 underline" /></>}
          actions={<>{links.map(([h, t]) => <Link key={h} href={h} className="btn-soft">{t}</Link>)}<a href={A("giao-vien")} className="btn-soft">Ra đề, in phiếu</a>{students.length > 0 && <a href={`${base}/bang-diem`} download className="btn-soft">Tải bảng điểm</a>}</>}
          tabs={tabs}
          data={bd}
        />
      </main>
    </>
  );
}
