import Link from "next/link";
import { joinDsat } from "@/app/andsat/actions";
import { saveParents } from "@/app/andsat/ops";
import { lessonState } from "@/lib/online-class";
import { loadParentState } from "@/lib/parent-details";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import VForm from "@/components/andsat/VForm";
import { NeedsUpdate, questionLine, ResultTable, ScoreBars, SkillMap } from "@/components/andsat/bits";
import { dayVi, dsatClasses, latestScore, resultsOf, timeVi, today, week } from "@/lib/andsat/data";
import { Content, Eng, type Progress, type Stats } from "@/lib/andsat/engine";
import { A, requireAdsat } from "@/lib/andsat/site";
import { DSAT_COURSES } from "@/lib/class-course";
import { getAdsat } from "@/lib/andsat/settings";
import { dmy, owed, vndVi } from "@/lib/fees";
import { badges } from "@/lib/andsat/awards";
import { loadFees } from "@/lib/fees-data";
import { loadPoints } from "@/lib/points-data";

export const metadata = { title: "Trang của tôi" };
const NOTE: Record<string, string> = { praise: "Lời khen", advice: "Lời khuyên", reminder: "Nhắc" };

export default async function StudentHome() {
  const { supabase, user, profile } = await requireAdsat("student");
  const [classes, { data: prog, error }, results, { data: com }, { data: notes }, { data: marks }, feeData, parent, words, points] = await Promise.all([
    dsatClasses(supabase),
    supabase.from("andsat_progress").select("data, stats").eq("user_id", user.id).maybeSingle(),
    resultsOf(supabase, [user.id], 40),
    supabase.from("andsat_comments").select("id, qid, author_name, body, created_at").eq("student_id", user.id).order("created_at", { ascending: false }).limit(5),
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
    supabase.from("submissions").select("assignment_id").eq("student_id", user.id),
    cids.length ? supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic").in("class_id", cids).order("starts_at", { ascending: false }).limit(200) : none,
  ]);
  type T = { id: string; title: string; instructions: string | null; due_at: string | null; class_id: string; ielts_item: string };
  type Se = { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null };
  const done = new Set((subs ?? []).map((x) => x.assignment_id as string));
  const todo = ((tasks ?? []) as T[]).filter((t) => !done.has(t.id));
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
  const says = data ? Eng.insight(data).slice(0, 4) : [];
  const got = badges(st, results, today()).filter((b) => b.got);
  const course = classes[0]?.course ?? "S15";
  const plan = (course === "S16" ? Content.COURSE : Content.COURSE15).weeks;
  return (
    <>
      <AdsatHeader name={profile.full_name} role="student" />
      <main className="container-x space-y-10 py-8 sm:py-10">
        <div>
          <h1 className="h1">Chào {profile.full_name.split(" ").at(-1)}</h1>
          <p className="mt-2">{sc ? <>Điểm gần nhất <b>{sc.total}</b>{st.plan?.goal ? `, mục tiêu ${st.plan.goal}` : ""}. </> : ""}Hôm nay đã làm {doneToday} câu, 7 ngày qua {w.n} câu.</p>
        </div>
        {error && <NeedsUpdate />}
        {profile.status === "pending" && <p className="rounded-2xl bg-butter-100 p-4">Tài khoản đang chờ duyệt. Trong lúc chờ, bạn học 30 bài học, xem video và làm bài chẩn đoán. Luyện tập, thi thử và sách mở ngay khi được duyệt.</p>}

        {next && lessonState(next) === "open" && <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-ink bg-lime-100 p-5"><p><b className="block text-lg">Lớp đang mở</b>{next.topic || timeVi(next.starts_at)}</p><Link href={`/andsat/buoi-hoc/${next.id}`} className="btn btn-accent btn-lg">Vào buổi học</Link></section>}
        {parent.state.required && (
          <section id="phu-huynh" className="card scroll-mt-24 border-ink">
            <h2 className="font-display text-2xl font-bold">Điền thông tin phụ huynh để mở buổi học</h2>
            <p className="mt-1">Dưới 18 tuổi thì cần đủ ba thông tin của phụ huynh. Từ 18 tuổi chỉ cần ngày sinh.</p>
            <VForm action={saveParents} label="Lưu thông tin" className="mt-4 grid gap-4 sm:grid-cols-2" reset={false}>
              <label><span className="label">Ngày sinh của bạn</span><input name="birth_date" type="date" className="input" required defaultValue={parent.fields?.birth_date ?? ""} /></label>
              <label><span className="label">Họ tên phụ huynh</span><input name="parent_name" className="input" maxLength={120} defaultValue={parent.fields?.parent_name ?? ""} /></label>
              <label><span className="label">Di động phụ huynh</span><input name="parent_phone" type="tel" className="input" defaultValue={parent.fields?.parent_phone ?? ""} /></label>
              <label><span className="label">Email phụ huynh</span><input name="parent_email" type="email" className="input" defaultValue={parent.fields?.parent_email ?? ""} /></label>
            </VForm>
          </section>
        )}
        <section className="card-pop">
          <h2 className="font-display text-2xl font-bold">Việc nên làm bây giờ</h2>
          <ol className="mt-3 divide-y divide-line">
            {todo.slice(0, 6).map((t) => {
              const late = t.due_at && Date.parse(t.due_at) < Date.now();
              return <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><b>{t.title}</b><p className={`text-sm ${late ? "font-bold text-rose-500" : "text-mute"}`}>{t.due_at ? `${late ? "Đã quá hạn" : "Hạn"} ${timeVi(t.due_at)}` : "Không có hạn"}</p>{t.instructions && <p className="mt-1 max-w-2xl text-sm whitespace-pre-line">{t.instructions}</p>}</div><a href={t.ielts_item === "own" ? `/andsat/bai-nop/${t.id}` : A(`giao-${t.id}`)} className="btn btn-accent">Làm bài</a></li>;
            })}
            {due > 0 && <li className="flex flex-wrap items-center justify-between gap-3 py-3"><div><b>Làm lại {due} câu trong sổ lỗi</b><p className="text-sm text-mute">Đúng ba lần cách ngày thì câu đó mới tính là đã sửa xong.</p></div><a href={A("so-loi")} className="btn">Mở sổ lỗi</a></li>}
            {!todo.length && !due && <li className="flex flex-wrap items-center justify-between gap-3 py-3"><p>{results.length ? "Hết bài giao và sổ lỗi hôm nay đã xong. Học tiếp theo giáo trình." : "Làm bài chẩn đoán để biết nên học kỹ năng nào trước."}</p><a href={A(results.length ? (course === "S16" ? "khoa-1600" : "khoa-1450") : "chan-doan")} className="btn">{results.length ? "Mở giáo trình" : "Làm bài chẩn đoán"}</a></li>}
          </ol>
        </section>

        {says.length > 0 && <section><h2 className="h2 text-2xl">Sổ lỗi cho thấy</h2><ul className="card mt-4 list-disc space-y-2 pl-9 leading-7">{says.map((x) => <li key={x[1]}>{x[1]} {x[2] && <a href={A(`bai-${x[2].toLowerCase()}`)} className="font-bold text-brand-700 underline">Mở bài học</a>}</li>)}</ul></section>}

        {((com ?? []).length > 0 || (notes ?? []).length > 0) && (
          <section>
            <h2 className="h2 text-2xl">Thầy cô nhắn</h2>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {(notes ?? []).map((n) => <li key={n.id} className="card"><p className="text-sm"><b>{NOTE[n.kind] ?? "Nhận xét"}</b> <span className="text-mute">{n.author_name}, {dayVi(n.created_at)}</span></p><p className="mt-2 whitespace-pre-line">{n.body}</p></li>)}
              {(com ?? []).map((c) => <li key={c.id} className="card"><p className="text-sm"><b>Về một câu trong sổ lỗi</b> <span className="text-mute">{c.author_name}, {dayVi(c.created_at)}</span></p><p lang="en" className="mt-2 text-sm text-mute">{questionLine(c.qid)}</p><p className="mt-2 whitespace-pre-line">{c.body}</p><a href={A(`cau-${c.qid}`)} className="mt-2 inline-block text-sm font-bold text-brand-700 underline">Mở câu này</a></li>)}
            </ul>
          </section>
        )}

        <section className="grid gap-8 lg:grid-cols-2">
          <div><h2 className="h2 text-2xl">Điểm mock test</h2><div className="card mt-4"><ScoreBars list={results} goal={st.plan?.goal} /></div></div>
          <div>
            <h2 className="h2 text-2xl">Lớp của tôi</h2>
            <div className="card mt-4 space-y-4">
              {classes.map((c) => <div key={c.id}><p className="font-bold">{c.name}</p><p className="text-sm text-mute">{DSAT_COURSES[c.course]}. <Link href={`/andsat/lop/${c.id}`} className="font-bold text-brand-700 underline">Buổi học, tài liệu, bài đã giao</Link></p></div>)}
              {next && <p className="rounded-xl bg-lilac-100 px-3 py-2 text-sm"><b>Buổi học tới:</b> {timeVi(next.starts_at)}, {next.minutes} phút{next.topic ? `. ${next.topic}` : ""}. <Link href={`/andsat/buoi-hoc/${next.id}`} className="font-bold underline">Vào trang buổi học</Link></p>}
              {att.length > 0 && <p className="text-sm">Đã đi học {came}/{att.length} buổi.</p>}
              {bills.map((b) => <p key={b.id} className="rounded-xl bg-tang-100 px-3 py-2 text-sm"><b>Học phí {b.period}:</b> còn {vndVi(owed(b, feeData.payments))}{b.due_date ? `, hạn ${dmy(b.due_date)}` : ""}</p>)}
              {bills.length > 0 && <p className="text-sm leading-6 whitespace-pre-line text-mute">{words.pay.how}</p>}
              <VForm action={joinDsat} label="Vào lớp" busyLabel="Đang vào…" className="flex flex-wrap items-end gap-3"><div className="min-w-40 flex-1"><label className="label" htmlFor="jc">{classes.length ? "Mã của lớp khác" : "Nhập mã lớp thầy cô đưa"}</label><input id="jc" name="code" className="input font-mono uppercase tracking-widest" maxLength={6} minLength={6} required autoCapitalize="characters" autoComplete="off" /></div></VForm>
            </div>
          </div>
        </section>

        <section>
          <h2 className="h2 text-2xl">Giáo trình {DSAT_COURSES[course]}</h2>
          <ol className="card mt-4 grid gap-x-10 md:grid-cols-2">{plan.map((x) => <li key={x.t} className="border-b border-line py-2.5 text-sm"><b>{x.t}</b><span className="block text-mute">{x.goal}</span></li>)}</ol>
          <a href={A(course === "S16" ? "khoa-1600" : "khoa-1450")} className="btn mt-4">Mở giáo trình</a>
        </section>
        {results.length > 0 && <section><h2 className="h2 text-2xl">Các bài đã làm</h2><div className="card mt-4"><ResultTable list={results.slice(0, 15)} /></div><p className="mt-3"><Link href="/andsat/bai-da-lam" className="font-bold text-brand-700 underline">Xem mọi bài đã làm</Link></p></section>}
        {profile.status === "active" && (
          <section>
            <h2 className="h2 text-2xl">Điểm thưởng và huy hiệu</h2>
            <div className="card mt-4 flex flex-wrap items-center justify-between gap-4">
              <p>{points ? <><b className="font-display text-2xl">{points.balance} điểm.</b> </> : ""}{got.length ? `Huy hiệu: ${got.map((b) => b.name).join(", ")}.` : "Học 3 ngày liền là có huy hiệu đầu tiên."}</p>
              <p className="flex flex-wrap gap-2"><Link href="/andsat/diem-thuong" className="btn">Xem điểm thưởng</Link><Link href="/andsat/ho-so" className="btn-soft">In hồ sơ học tập</Link></p>
            </div>
          </section>
        )}
        <section><h2 className="h2 text-2xl">30 kỹ năng của tôi</h2><div className="card mt-4"><SkillMap sk={st.sk} /></div></section>
      </main>
    </>
  );
}
