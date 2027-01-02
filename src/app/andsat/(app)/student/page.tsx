import Link from "next/link";
import CourseMap from "@/components/andsat/CourseMap";
import { courseKey, courseProgress, progOf } from "@/lib/andsat/course";
import { sayQuiet, sayWhere, whereIs } from "@/lib/andsat/course-say";
import { joinDsat } from "@/app/andsat/actions";
import { saveParents } from "@/app/andsat/ops";
import Month from "@/components/andsat/Month";
import Soon from "@/components/andsat/Soon";
import { agenda } from "@/lib/andsat/agenda";
import { loadParentState } from "@/lib/parent-details";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import VForm from "@/components/andsat/VForm";
import { NeedsUpdate, questionLine, ResultTable } from "@/components/andsat/bits";
import Desk, { type DeskTab } from "@/components/andsat/Desk";
import { boardData } from "@/lib/andsat/board-data";
import { learnOf, workOf, workTile } from "@/lib/andsat/work";
import { dayVi, dsatClasses, hourVi, latestScore, resultsOf, timeVi, today, week } from "@/lib/andsat/data";
import { Content, type Progress, type Stats } from "@/lib/andsat/engine";
import { A, requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES } from "@/lib/class-course";
import CourseWeeks from "@/components/andsat/CourseWeeks";
import { courseKit, lessonsByWeek, weekNow } from "@/lib/andsat/weeks";
import { isNear, studentView, weekData } from "@/lib/andsat/week-data";
import { getAdsat } from "@/lib/andsat/settings";
import { dmy, owed, vndVi } from "@/lib/fees";
import { badges } from "@/lib/andsat/awards";
import { loadFees } from "@/lib/fees-data";
import { loadPoints } from "@/lib/points-data";
import { courseShort, startSteps } from "@/lib/andsat/start";

export const metadata = { title: "Trang của tôi" };
const NOTE: Record<string, string> = { praise: "Lời khen", advice: "Lời khuyên", reminder: "Nhắc" };

const OPEN: [string, string, string][] = [
  ["hoc", "Bài học và video", "30 kỹ năng, giảng bằng tiếng Việt, có câu mẫu giải kỹ."],
  ["kho", "Kho câu hỏi", "Lọc theo kỹ năng, độ khó, câu chưa làm hay làm sai."],
  ["thi-thu", "Phòng thi thử", "Hai module thích ứng, máy tính đồ thị, điểm ước lượng."],
  ["sach", "Bộ sách ADSAT", "Đọc trên web hoặc tải PDF."],
  ["so-loi", "Sổ lỗi", "Câu sai tự vào sổ và hẹn làm lại sau 2, 7, 21 ngày."],
];

export default async function StudentHome() {
  const { supabase, user, profile } = await requireAdsat("student");
  const [classes, { data: prog, error }, results, { data: com }, { data: notes }, { data: marks }, feeData, parent, words, points] = await Promise.all([
    dsatClasses(supabase),
    supabase.from("andsat_progress").select("data, stats").eq("user_id", user.id).maybeSingle(),
    resultsOf(supabase, [user.id], 120),
    supabase.from("andsat_comments").select("id, qid, author_name, body, created_at").eq("student_id", user.id).neq("author_id", user.id).order("created_at", { ascending: false }).limit(5),
    supabase.from("student_notes").select("id, kind, body, author_name, created_at").eq("student_id", user.id).order("created_at", { ascending: false }).limit(5),
    supabase.from("attendance").select("status, session_id").eq("student_id", user.id),
    loadFees(supabase, { studentId: user.id }),
    loadParentState(supabase, user.id),
    getAdsat(),
    loadPoints(supabase),
  ]);
  const cids = classes.map((c) => c.id);
  const none = Promise.resolve({ data: [] as never[] });
  const [{ data: tasks }, { data: subs }, { data: sessions }] = await Promise.all([
    cids.length ? supabase.from("assignments").select("id, title, instructions, due_at, class_id, ielts_item").in("class_id", cids).eq("ielts_kind", "dsat").order("due_at", { ascending: true, nullsFirst: false }) : none,
    supabase.from("submissions").select("assignment_id, score, graded_at, attempt_path").eq("student_id", user.id),
    cids.length ? supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic").in("class_id", cids).order("starts_at", { ascending: false }).limit(200) : none,
  ]);
  type T = { id: string; title: string; instructions: string | null; due_at: string | null; class_id: string; ielts_item: string };
  type Se = { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null };
  const done = new Set((subs ?? []).map((x) => x.assignment_id as string));
  const todo = ((tasks ?? []) as T[]).filter((t) => !done.has(t.id) && isNear(t.due_at)), later = ((tasks ?? []) as T[]).filter((t) => !done.has(t.id) && !isNear(t.due_at)).length;
  const se = (sessions ?? []) as Se[];
  const next = se.filter((x) => Date.parse(x.starts_at) + x.minutes * 60_000 > Date.now()).at(-1);
  const inClass = new Set(se.map((x) => x.id));
  const att = ((marks ?? []) as { status: string; session_id: string }[]).filter((m) => inClass.has(m.session_id));
  const came = att.filter((m) => m.status === "present" || m.status === "late").length;
  const bills = feeData.bills.filter((b) => cids.includes(b.class_id ?? "") && owed(b, feeData.payments) > 0);
  const data = (prog?.data ?? null) as Progress | null;
  const st = (prog?.stats ?? {}) as Partial<Stats>;
  const w = week(st), sc = latestScore(results), doneToday = st.days?.[today()] ?? 0;
  const due = Object.values(data?.err ?? {}).filter((e) => !e.done && e.due <= today()).length;
  const got = badges(st, results, today()).filter((b) => b.got);
  const course = classes[0]?.course ?? "S15";
  const steps = progOf(st, data) ?? {};
  const road = courseProgress([{ id: user.id, name: profile.full_name, prog: steps }], classes.length ? [...new Set(classes.map((c) => courseKey(c.course)))] : Object.keys(steps).length ? [] : ["n"]);
  const r0 = road[0], me0 = r0.people[0], at0 = whereIs(me0, r0.weeks);
  // In a class, the programme of its course leads: the week's lessons, lectures and homework.
  const c0 = classes[0], mineT = ((tasks ?? []) as T[]).filter((t) => t.class_id === c0?.id), mineS = se.filter((x) => x.class_id === c0?.id);
  const wks = c0 && { kit: courseKit(c0.course, false), now: weekNow(c0.course, mineS, mineT, Math.max(0, (me0.w ?? []).findLastIndex((x) => x.length > 0))), data: weekData(c0.course, mineT, mineS, studentView(new Map((subs ?? []).map((s) => [s.assignment_id as string, s]))), me0.w) };
  const wk = wks?.kit[wks.now], held = wks ? lessonsByWeek(c0.course, mineS)[wks.now].length : 0;
  const work = await workOf(supabase, classes, [user.id], results, true);
  const goal = st.plan?.goal, log = Object.values(data?.err ?? {}), openN = log.filter((e) => !e.done).length, good = Object.values(st.sk ?? {}).filter((x) => x[0] >= 3).length;
  // The class calendar: lessons, deadlines and what to study each day in between.
  const cal = agenda(classes, se, (tasks ?? []) as T[], { student: true, done, steps: (c) => steps[courseKey(c)]?.w ?? [] }), now0 = today(), due1 = next ? todo.filter((t) => t.due_at && Date.parse(t.due_at) <= Date.parse(next.starts_at)).length : 0;
  const bd = boardData({ me: true, people: [{ id: user.id, name: profile.full_name, stats: st, err: data?.err, learn: learnOf(data as never, st.voc) }], results, work });
  // Without a class nobody sets work, so the page itself leads: diagnostic, the advised path, a first mock test.
  const last = results.find((r) => r.kind === "diag" || r.total), tip = last ? Content.advise({ kind: last.kind, ok: last.correct, n: last.questions, total: last.total }) : null;
  const mock = results.some((r) => r.total), moving = !!last && (Object.keys(steps).length > 0 || results.some((r) => r.kind !== "diag" && !r.total));
  const way = classes.length ? [] : [
    { ok: !!last, t: "Làm bài chẩn đoán", d: "22 câu, 28 phút. Biết ngay kỹ năng nào yếu và nên học từ đâu.", href: "chan-doan", b: "Bắt đầu" },
    { ok: moving, t: tip && tip.to !== "mock" ? tip.t : "Học theo lộ trình được gợi ý", d: tip && tip.to !== "mock" ? tip.d : "Mỗi kỹ năng có bài học, video và bộ luyện chữa kỹ từng đáp án.", href: tip && tip.to !== "mock" ? tip.href.slice(1) : "hoc", b: tip && tip.to !== "mock" ? tip.b : "Xem các bài học" },
    { ok: mock, t: "Thi thử lần đầu", d: "2 giờ 14 phút, hai module thích ứng như thi thật. Biết điểm ước lượng trên 1600.", href: "thi-thu", b: "Mở phòng thi" },
  ];
  const active = profile.status === "active";
  // Each class has its introduction waiting; the card stays until the first steps are done.
  const starts = classes.map((c) => { const L = ((tasks ?? []) as T[]).filter((t) => t.class_id === c.id); return { c, left: startSteps({ course: c.course, parentNeeded: parent.state.required, tested: !!last, goal: goal ?? undefined, worked: L.some((t) => done.has(t.id)) }).filter((x) => !x.ok) }; }).filter((x) => x.left.length);
  const first = way.some((x) => !x.ok), now = way.findIndex((x) => !x.ok), fresh = !last && !todo.length && !due;
  const todoN = todo.length + (due ? 1 : 0) + (wk && active ? 1 : 0) + (first || fresh ? 1 : 0), msgs = (notes ?? []).length + (com ?? []).length;
  const tabs: DeskTab[] = [
    { id: "viec", label: "Việc hôm nay", value: active ? todoN || "Xong" : "Chờ duyệt", note: !active ? "xem các bước đầu" : todo.some((t) => t.due_at && Date.parse(t.due_at) < Date.now()) ? "Có bài quá hạn" : todoN ? "việc nên làm" : "không còn việc chờ", alert: todo.some((t) => t.due_at && Date.parse(t.due_at) < Date.now()), body: (
      <div className="dgr" style={{ "--n": 3, ...(parent.state.required ? { gridTemplateRows: "auto minmax(0,1fr)" } : {}) } as React.CSSProperties}>
        {parent.state.required && (
          <section id="phu-huynh" className="dcd" style={{ gridColumn: "1 / -1" }}>
            <h2>Điền thông tin phụ huynh để mở buổi học</h2>
            <p className="mt-1">Dưới 18 tuổi thì cần đủ ba thông tin của phụ huynh. Từ 18 tuổi chỉ cần ngày sinh.</p>
            <VForm action={saveParents} label="Lưu thông tin" className="mt-3 grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-5" reset={false}>
              <label><span className="label">Ngày sinh của bạn</span><input name="birth_date" type="date" className="input" required defaultValue={parent.fields?.birth_date ?? ""} /></label>
              <label><span className="label">Họ tên phụ huynh</span><input name="parent_name" className="input" maxLength={120} defaultValue={parent.fields?.parent_name ?? ""} /></label>
              <label><span className="label">Di động phụ huynh</span><input name="parent_phone" type="tel" className="input" defaultValue={parent.fields?.parent_phone ?? ""} /></label>
              <label><span className="label">Email phụ huynh</span><input name="parent_email" type="email" className="input" defaultValue={parent.fields?.parent_email ?? ""} /></label>
            </VForm>
          </section>
        )}
        <section className="dcd w2">
          <h2>{!active ? "Ba bước đầu tiên khi tài khoản được duyệt" : fresh && first ? "Ba bước đầu tiên của bạn" : "Làm lần lượt từ trên xuống"}</h2>
          <ol className="divide-y divide-line">
            {wk && active && <li className="flex flex-wrap items-center justify-between gap-3 py-3"><div className="min-w-0 flex-1 basis-64"><b>{wk.title}</b><p className="text-sm text-mute">{held ? "Xem trước bài học và bài giảng của tuần" : "Học bài và xem bài giảng của tuần"}: {[...wk.lessons[0].skills, ...wk.lessons[1].skills].map((x) => x.name).join(", ")}.</p></div><a href="#chuong-trinh" className="btn">Mở bài học</a></li>}
            {todo.slice(0, 6).map((t) => {
              const late = t.due_at && Date.parse(t.due_at) < Date.now();
              return <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><b>{t.title}</b><p className={`text-sm ${late ? "font-bold text-rose-500" : "text-mute"}`}>{t.due_at ? `${late ? "Đã quá hạn" : "Hạn"} ${timeVi(t.due_at)}` : "Không có hạn"}</p>{t.instructions && <p className="mt-1 max-w-2xl text-sm whitespace-pre-line">{t.instructions}</p>}</div><a href={t.ielts_item === "own" ? `/andsat/bai-nop/${t.id}` : A(`giao-${t.id}`)} className="btn btn-accent">Làm bài</a></li>;
            })}
            {later > 0 && active && <li className="py-3 text-sm text-mute">Còn {later} bài của các tuần sau, xem ở mục <a href="#chuong-trinh" className="font-bold text-brand-700 underline">Chương trình</a>.</li>}
            {due > 0 && <li className="flex flex-wrap items-center justify-between gap-3 py-3"><div><b>Làm lại {due} câu trong sổ lỗi</b><p className="text-sm text-mute">Đúng ba lần cách ngày thì câu đó mới tính là đã sửa xong.</p></div><a href={A("so-loi")} className="btn">Mở sổ lỗi</a></li>}
            {first && way.map((x, i) => <li key={x.t} className="flex flex-wrap items-center justify-between gap-3 py-4"><div className="flex min-w-0 flex-1 basis-64 gap-3"><span aria-hidden="true" className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${x.ok ? "bg-brand-600 text-white" : i === now ? "bg-ink text-white" : "bg-paper-2"}`}>{x.ok ? "✓" : i + 1}</span><div><b>{x.t}</b>{x.ok && <span className="ml-2 text-sm font-bold text-brand-700">Đã xong</span>}<p className="text-sm text-mute">{x.d}</p></div></div>{active && (!x.ok || i === 1) && <a href={A(x.href)} className={i === now ? "btn btn-accent" : "btn-soft"}>{x.b}</a>}</li>)}
            {!first && !classes.length && tip && <li className="flex flex-wrap items-center justify-between gap-3 py-3"><div className="min-w-0 flex-1 basis-64"><b>{tip.t}</b><p className="text-sm text-mute">{tip.d}</p></div><a href={A(tip.href.slice(1))} className="btn">{tip.b}</a></li>}
            {!first && !wk && !(tip && !classes.length) && !todo.length && !due && <li className="flex flex-wrap items-center justify-between gap-3 py-3"><p>{results.length ? "Hết bài giao và sổ lỗi hôm nay đã xong. Học tiếp theo giáo trình." : "Làm bài chẩn đoán để biết nên học kỹ năng nào trước."}</p><a href={A(results.length ? (course === "S16" ? "khoa-1600" : "khoa-1450") : "chan-doan")} className="btn">{results.length ? "Mở giáo trình" : "Làm bài chẩn đoán"}</a></li>}
          </ol>
        </section>
        {!classes.length && !msgs ? <section className="dcd">
          <h2>{active ? "Tài khoản của bạn mở hết phần tự học" : "Tài khoản được duyệt sẽ mở"}</h2>
          <ul className="divide-y divide-line [&>li]:py-2.5">{OPEN.map(([h, t, d]) => <li key={h}>{active ? <a href={A(h)} className="font-bold text-brand-700 underline">{t}</a> : <b>{t}</b>}<p className="text-sm text-mute">{d}</p></li>)}</ul>
        </section> : <section className="dcd">
          <h2>Thầy cô nhắn</h2>
          {msgs ? <ul className="divide-y divide-line [&>li]:py-3">{(notes ?? []).map((n) => <li key={n.id}><p className="text-sm"><b>{NOTE[n.kind] ?? "Nhận xét"}</b> <span className="text-mute">{n.author_name}, {dayVi(n.created_at)}</span></p><p className="mt-2 whitespace-pre-line">{n.body}</p></li>)}{(com ?? []).map((c) => <li key={c.id}><p className="text-sm"><b>Về một câu trong sổ lỗi</b> <span className="text-mute">{c.author_name}, {dayVi(c.created_at)}</span></p><p lang="en" className="mt-2 text-sm text-mute">{questionLine(c.qid)}</p><p className="mt-2 whitespace-pre-line">{c.body}</p><a href={A(`cau-${c.qid}`)} className="mt-2 inline-block text-sm font-bold text-brand-700 underline">Mở câu này</a></li>)}</ul> : <p className="text-mute">Chưa có lời nhắn nào. Nhận xét của thầy cô về bài làm và sổ lỗi hiện ở đây.</p>}
        </section>}
      </div>
    ) },
    ...(wks ? [{ id: "chuong-trinh", label: "Chương trình", value: `Tuần ${wks.now + 1}/${wks.kit.length}`, note: "bài của tuần", body: <CourseWeeks course={DSAT_COURSES[c0.course]} kit={wks.kit} data={wks.data} now={wks.now} /> }] : []),
    { id: "diem", label: "Điểm", value: sc?.total ?? "Chưa thi", note: goal ? `mục tiêu ${goal}` : "trên 1600", view: "score" },
    { id: "luyen-tap", label: "Luyện tập", value: `${w.n} câu`, note: `tuần này, hôm nay ${doneToday}`, view: "study" },
    { id: "bai-tap", label: "Bài tập", ...workTile(work, false), view: "work" },
    { id: "ky-nang", label: "Kỹ năng", value: `${good}/30`, note: "khá hoặc vững", view: "skill" },
    { id: "so-loi", label: "Sổ lỗi", value: openN, note: due ? `${due} câu tới hạn` : "câu đang sửa", alert: due > 0, view: "err" },
    { id: "giao-trinh", label: wks ? "Tiến độ tuần" : "Giáo trình", value: at0.end ? "Xong" : `Tuần ${at0.at + 1}/${r0.weeks.length}`, note: at0.stopped ? sayQuiet(me0) : at0.started && !at0.end ? `còn ${at0.left} việc` : sayWhere(me0, r0.weeks).toLowerCase(), alert: at0.stopped, body: <CourseMap courses={road} me /> },
    ...(cal.events.some((e) => e.kind === "hoc") ? [{ id: "lich", label: "Lịch học", value: next ? dayVi(next.starts_at) : "Xong", note: next ? `buổi tới, ${hourVi(next.starts_at)}` : "hết buổi học", body: <Month today={now0} events={cal.events} days={cal.days} off={cal.off} /> }] : []),
    { id: "lop", label: "Lớp của tôi", value: classes.length || "–", note: bills.length ? "có học phí cần đóng" : classes.length ? "lớp đang học" : "học cùng thầy cô", alert: bills.length > 0, body: (
      <div className="dgr" style={{ "--n": 2 } as React.CSSProperties}>
        <section className="dcd"><h2>Lớp của tôi</h2><div className="space-y-4">{!classes.length && <div><p>Học cùng lớp, bạn có bài của từng tuần theo khóa, thầy cô dạy, giao bài, chấm và nhận xét từng lỗi.</p><p className="mt-3"><Link href="/andsat/dang-ky" className="btn">Đăng ký học cùng lớp</Link></p></div>}{classes.map((c) => <div key={c.id}><p className="font-bold">{c.name}</p><p className="text-sm text-mute">{DSAT_COURSES[c.course]}. <Link href={`/andsat/lop/${c.id}`} className="font-bold text-brand-700 underline">Chương trình, buổi học, tài liệu, bài đã giao</Link>. <Link href={`/andsat/bat-dau/${c.id}`} className="font-bold text-brand-700 underline">Giới thiệu và cách học</Link>{se.some((x) => x.class_id === c.id) && <>. <a href={`/andsat/lich.ics?lop=${c.id}`} className="font-bold text-brand-700 underline">Thêm vào lịch điện thoại</a></>}</p></div>)}
              {next && <p className="rounded-xl bg-lilac-100 px-3 py-2 text-sm"><b>Buổi học tới:</b> {timeVi(next.starts_at)}, {next.minutes} phút{next.topic ? `. ${next.topic}` : ""}. <Link href={`/andsat/buoi-hoc/${next.id}`} className="font-bold underline">Vào trang buổi học</Link></p>}
              {att.length > 0 && <p className="text-sm">Đã đi học {came}/{att.length} buổi.</p>}
              {bills.map((b) => <p key={b.id} className="rounded-xl bg-tang-100 px-3 py-2 text-sm"><b>Học phí {b.period}:</b> còn {vndVi(owed(b, feeData.payments))}{b.due_date ? `, hạn ${dmy(b.due_date)}` : ""}</p>)}
              {bills.length > 0 && <p className="text-sm leading-6 whitespace-pre-line text-mute">{words.pay.how}</p>}
              <VForm action={joinDsat} label="Vào lớp" busyLabel="Đang vào…" className="flex flex-wrap items-end gap-3"><div className="min-w-40 flex-1"><label className="label" htmlFor="jc">{classes.length ? "Mã của lớp khác" : "Nhập mã lớp thầy cô đưa"}</label><input id="jc" name="code" className="input font-mono uppercase tracking-widest" maxLength={6} minLength={6} required autoCapitalize="characters" autoComplete="off" /></div></VForm></div></section>
        <section className="dcd">
          <h2>Điểm thưởng và bài đã làm</h2>
          {profile.status === "active" && <><p>{points ? <b>{points.balance} điểm. </b> : ""}{got.length ? `Huy hiệu: ${got.map((b) => b.name).join(", ")}.` : "Học 3 ngày liền là có huy hiệu đầu tiên."}</p><p className="my-3 flex flex-wrap gap-2"><Link href="/andsat/diem-thuong" className="btn-soft">Điểm thưởng</Link><Link href="/andsat/ho-so" className="btn-soft">In hồ sơ học tập</Link></p></>}
          {results.length > 0 && <><ResultTable list={results.slice(0, 8)} /><p className="mt-3"><Link href="/andsat/bai-da-lam" className="font-bold text-brand-700 underline">Xem mọi bài đã làm</Link></p></>}
        </section>
      </div>
    ) },
  ];
  return (
    <>
      <AdsatHeader name={profile.full_name} role="student" />
      <main>
        <div className="mx-auto max-w-[1560px] space-y-3 px-4 pt-4 empty:hidden lg:px-6">
          {error && <NeedsUpdate />}
          {profile.status === "pending" && <p className="rounded-2xl bg-butter-100 p-4">Tài khoản đang chờ duyệt. Duyệt xong, bạn nhận được email và mọi phần học mở ngay. Trong lúc chờ, bạn xem được chương trình của hai khóa.</p>}
          {active && starts.length > 0 && (
            <section aria-label="Bắt đầu khóa học" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl border-2 border-ink bg-brand-50 px-4 py-3">
              <p className="min-w-0 flex-1 basis-72 text-[15px]"><b>Bắt đầu khóa học.</b> Chương trình, cách học và cách dùng tài khoản. Bước tiếp theo: {starts[0].left[0].t.toLowerCase()}.</p>
              <p className="flex flex-wrap gap-2">{starts.map(({ c }) => <Link key={c.id} href={`/andsat/bat-dau/${c.id}`} className="btn-soft">{starts.length > 1 ? courseShort(c.course) : "Mở hướng dẫn"}</Link>)}</p>
            </section>
          )}
          <Soon next={next} today={now0} day={cal.days.find((d) => d.date === now0)} open={due1} />
        </div>
        <Desk title={`Chào ${profile.full_name.split(" ").at(-1)}`} sub={sc && goal && sc.total < goal ? `Còn ${goal - sc.total} điểm tới mục tiêu ${goal}.` : "Bấm một ô để mở báo cáo của mục đó."} actions={<><a href={A("luyen")} className="btn">Luyện tập</a><a href={A("thi-thu")} className="btn-soft">Thi thử</a></>} tabs={tabs} data={bd} />
      </main>
    </>
  );
}
