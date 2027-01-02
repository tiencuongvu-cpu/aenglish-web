import { givePoints } from "@/app/andsat/life-ops";
import LetterForm from "@/components/andsat/LetterForm";
import { draftLetter, letterMonths, monthOf } from "@/lib/andsat/letter";
import { splitBi } from "@/lib/bilingual";
import { loadPoints } from "@/lib/points-data";
import Link from "next/link";
import CourseMap from "@/components/andsat/CourseMap";
import { courseKey, courseProgress, progOf } from "@/lib/andsat/course";
import { sayQuiet, sayWhere, whereIs } from "@/lib/andsat/course-say";
import { notFound } from "next/navigation";
import { commentMistake, deleteMistakeComment, noteDsat } from "@/app/andsat/actions";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import Desk, { type DeskTab } from "@/components/andsat/Desk";
import { boardData } from "@/lib/andsat/board-data";
import { learnOf, workOf, workTile } from "@/lib/andsat/work";
import VForm from "@/components/andsat/VForm";
import { MistakeHead, mistakes, NeedsUpdate, ResultTable } from "@/components/andsat/bits";
import { dayVi, dsatClasses, lastVi, latestScore, resultsOf, week } from "@/lib/andsat/data";
import { type Progress, type Stats } from "@/lib/andsat/engine";
import { newPassword, parentLink, saveContacts } from "@/app/andsat/ops";
import Act from "@/components/andsat/Act";
import Copy from "@/components/andsat/Copy";
import { parentFacts, parentMessage } from "@/lib/andsat/parent";
import { canManage, classRole } from "@/lib/class-access";
import { showPhone } from "@/lib/parent-details";
import { SITE } from "@/lib/mail";
import { requireAdsat } from "@/lib/andsat/site";

export const metadata = { title: "Học sinh" };
const UUID = /^[0-9a-f]{8}-[0-9a-f-]{27}$/i;
type Comment = { id: string; qid: string; author_id: string | null; author_name: string; body: string; created_at: string };
const NOTE: Record<string, string> = { praise: "Khen", advice: "Lời khuyên", reminder: "Nhắc" };

export default async function StudentPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ loi?: string }> }) {
  const { supabase, user, profile } = await requireAdsat("teacher");
  const { id } = await params;
  const all = (await searchParams).loi === "tat-ca";
  if (!UUID.test(id)) notFound();
  const [{ data: s }, { data: prog, error }, results, { data: com }, { data: notes }, { data: mem }, classes] = await Promise.all([
    supabase.from("profiles").select("id, full_name, username, role, contact_email, parent_name, parent_email, parent_phone").eq("id", id).maybeSingle(),
    supabase.from("andsat_progress").select("data, stats").eq("user_id", id).maybeSingle(),
    resultsOf(supabase, [id], 120),
    supabase.from("andsat_comments").select("id, qid, author_id, author_name, body, created_at").eq("student_id", id).order("created_at"),
    supabase.from("student_notes").select("id, kind, body, author_name, created_at").eq("student_id", id).order("created_at", { ascending: false }).limit(8),
    supabase.from("class_members").select("class_id").eq("student_id", id),
    dsatClasses(supabase),
  ]);
  if (!s || s.role !== "student") notFound();
  const data = (prog?.data ?? null) as Progress | null;
  const st = (prog?.stats ?? {}) as Partial<Stats>;
  const w = week(st), sc = latestScore(results);
  const list = mistakes(data?.err);
  const open = list.filter((m) => !m.done);
  const shown = all ? list.slice(0, 200) : open.slice(0, 12);
  const mine = classes.filter((c) => (mem ?? []).some((m) => m.class_id === c.id));
  const lead = profile.role === "admin" || (await Promise.all((mem ?? []).map((m) => classRole(supabase, m.class_id as string)))).some(canManage);
  const periods = letterMonths();
  const [facts, { data: pl }, points, { data: reps }, ...months] = await Promise.all([
    parentFacts(supabase, id),
    supabase.from("parent_links").select("token").eq("student_id", id).maybeSingle(),
    loadPoints(supabase, id),
    supabase.from("parent_reports").select("period, body, sent_at").eq("student_id", id).in("period", periods),
    ...periods.map((p) => monthOf(supabase, id, p)),
  ]);
  const letters = periods.map((p, i) => { const r = (reps ?? []).find((x) => x.period === p); return { period: p, label: `Tháng ${Number(p.slice(5))}/${p.slice(0, 4)}`, saved: r ? splitBi(r.body as string) : null, draft: draftLetter(s.full_name, p, months[i], i ? undefined : facts.courses[0]), sent: r?.sent_at ? dayVi(r.sent_at as string) : null }; });
  const link = pl?.token ? `${SITE}/andsat/phu-huynh/${pl.token}` : null, message = parentMessage(s.full_name, facts, link);
  const work = await workOf(supabase, mine, [id], results);
  const bd = boardData({ people: [{ id, name: s.full_name, stats: st, err: data?.err, classIds: mine.map((c) => c.id), learn: learnOf(data as never, st.voc) }], results, work, classes: lead ? mine.map((c) => ({ id: c.id, name: c.name })) : [] });
  const good = Object.values(st.sk ?? {}).filter((x) => x[0] >= 3).length;
  const steps = progOf(st, data), keys = [...new Set(mine.map((c) => courseKey(c.course)))];
  const road = courseProgress([{ id, name: s.full_name, prog: steps }], keys.length || Object.keys(steps ?? {}).length ? keys : ["n"]), r0 = road[0], em0 = r0.people[0], at0 = whereIs(em0, r0.weeks);
  const tabs: DeskTab[] = [
    { id: "diem", label: "Điểm", value: sc?.total ?? "Chưa thi", note: st.plan?.goal ? `mục tiêu ${st.plan.goal}` : "trên 1600", view: "score" },
    { id: "luyen-tap", label: "Luyện tập", value: `${w.n} câu`, note: `học ${w.days}/7 ngày qua`, view: "study" },
    { id: "bai-tap", label: "Bài tập", ...workTile(work, false), view: "work" },
    { id: "ky-nang", label: "Kỹ năng", value: `${good}/30`, note: "khá hoặc vững", view: "skill" },
    { id: "so-loi", label: "Sổ lỗi", value: open.length, note: st.due ? `${st.due} câu tới hạn` : "câu đang sửa", alert: !!st.due, view: "err" },
    { id: "giao-trinh", label: "Giáo trình", value: at0.end ? "Xong" : at0.started ? `Tuần ${at0.at + 1}/${r0.weeks.length}` : "Chưa có", note: at0.stopped ? `dừng ${em0.quiet} ngày` : at0.started && !at0.end ? (sayQuiet(em0) || `còn ${at0.left} việc`) : sayWhere(em0, r0.weeks).toLowerCase(), alert: at0.stopped, body: <CourseMap courses={road} /> },
    { id: "nhan-xet", label: "Nhận xét", value: (com ?? []).length + (notes ?? []).length, note: "lời thầy cô đã viết", body: (
      <div className="dgr" style={{ "--n": 3 } as React.CSSProperties}>
        <section className="dcd"><h2>Nhận xét chung cho em</h2><VForm action={noteDsat.bind(null, id)} label="Gửi nhận xét" busyLabel="Đang gửi…">
                <div className="flex flex-wrap gap-4">{Object.entries(NOTE).map(([v, l]) => <label key={v} className="flex min-h-10 items-center gap-2 text-sm font-semibold"><input type="radio" name="kind" value={v} defaultChecked={v === "advice"} className="h-5 w-5" />{l}</label>)}</div>
                <textarea name="body" required maxLength={2000} className="input min-h-24" aria-label="Nhận xét" placeholder="Em làm tốt điều gì, tuần này nên tập trung vào đâu" />
              </VForm>
              {(notes ?? []).length > 0 && <ul className="mt-5 divide-y divide-line border-t border-line">{(notes ?? []).map((n) => <li key={n.id} className="py-3 text-sm"><b>{NOTE[n.kind] ?? "Nhận xét"}</b> <span className="text-mute">{n.author_name}, {dayVi(n.created_at)}</span><p className="mt-1 whitespace-pre-line">{n.body}</p></li>)}</ul>}</section>
        <section className="dcd w2">
          <h2>Nhận xét từng câu trong sổ lỗi</h2>
          <p className="mb-4 text-sm text-mute">{list.length ? "Lời viết dưới mỗi câu hiện ngay trong sổ lỗi của em." : "Chưa có câu sai nào."}</p>
          <ul className="space-y-4">
            {shown.map((m) => {
              const cs = ((com ?? []) as Comment[]).filter((c) => c.qid === m.id);
              return (
                <li key={m.id} className="border-t border-line pt-4">
                  <MistakeHead m={m} />
                  {cs.map((c) => <div key={c.id} className="mt-3 rounded-xl bg-butter-100 px-3 py-2 text-sm"><b>{c.author_name}</b> <span className="text-mute">{dayVi(c.created_at)}</span><p className="whitespace-pre-line">{c.body}</p>{(c.author_id === user.id || profile.role === "admin") && <form action={deleteMistakeComment.bind(null, c.id)}><button className="text-xs font-semibold underline">Xóa</button></form>}</div>)}
                  <details className="mt-3"><summary className="cursor-pointer text-sm font-bold">Nhận xét câu này</summary>
                    <VForm action={commentMistake.bind(null, id, m.id)} label="Gửi" busyLabel="Đang gửi…" className="mt-3 space-y-3" button="btn-soft"><textarea name="body" required maxLength={2000} className="input min-h-20" aria-label="Nhận xét câu này" placeholder="Em nghĩ sai ở bước nào, lần sau nhìn vào đâu trước" /></VForm>
                  </details>
                </li>
              );
            })}
          </ul>
          {!all && list.length > shown.length && <Link href="?loi=tat-ca#nhan-xet" className="btn-soft mt-4 inline-block">Xem cả {list.length} câu</Link>}
        </section>
      </div>
    ) },
    { id: "phu-huynh", label: "Phụ huynh", value: link ? "Có link" : "Chưa có", note: letters.some((x) => x.sent) ? "đã gửi thư tháng" : "link, thư tháng", body: (
      <div className="dgr">
        <section className="dcd"><h2>Thư tháng</h2><p className="text-sm text-mute">Soạn từ số liệu của tháng, sửa lại theo ý bạn, rồi lưu hoặc gửi. Phụ huynh nhận cả tiếng Việt và tiếng Anh.</p><LetterForm studentId={id} months={letters} email={s.parent_email ?? null} /></section>
        <section className="dcd"><h2>Trang xem và liên hệ</h2><div className="grid gap-6">
            <div>
              <h3 className="font-bold">Trang cho phụ huynh</h3>
              <p className="mt-1 text-sm">Phụ huynh mở link là xem được điểm, chuyên cần, bài tập, nhận xét và học phí, bằng tiếng Việt hoặc tiếng Anh. Không cần tài khoản.</p>
              {link ? <p className="mt-3 flex flex-wrap items-center gap-2"><Copy text={link} label="Chép link" className="btn" /><a href={link} target="_blank" rel="noopener" className="btn-soft">Mở xem</a>{lead && <Act action={parentLink.bind(null, id, false)} label="Tắt link" ask="Phụ huynh sẽ không mở được link cũ." yes="Tắt" />}</p>
                : lead ? <p className="mt-3"><Act action={parentLink.bind(null, id, true)} label="Tạo link cho phụ huynh" className="btn" /></p> : <p className="mt-3 text-sm">Giáo viên chính chưa tạo link.</p>}
            </div>
            <div>
              <h3 className="font-bold">Tin nhắn soạn sẵn</h3>
              <p className="mt-2 max-h-52 overflow-y-auto rounded-2xl bg-paper-2 p-4 text-sm whitespace-pre-line">{message}</p>
              <p className="mt-2"><Copy text={message} label="Chép để gửi Zalo" /></p>
            </div>
          </div>
          {lead && (
            <details className="mt-5 border-t border-line pt-4"><summary className="cursor-pointer font-bold">Liên hệ và mật khẩu</summary>
              <VForm action={saveContacts.bind(null, id)} label="Lưu liên hệ" className="mt-4 grid gap-4 sm:grid-cols-2" reset={false}>
                <label><span className="label">Email của học sinh</span><input name="contact_email" type="email" className="input" defaultValue={s.contact_email ?? ""} /></label>
                <label><span className="label">Họ tên phụ huynh</span><input name="parent_name" className="input" maxLength={120} defaultValue={s.parent_name ?? ""} /></label>
                <label><span className="label">Di động phụ huynh</span><input name="parent_phone" type="tel" className="input" defaultValue={showPhone(s.parent_phone)} /></label>
                <label><span className="label">Email phụ huynh</span><input name="parent_email" type="email" className="input" defaultValue={s.parent_email ?? ""} /></label>
              </VForm>
              <VForm action={newPassword.bind(null, id)} label="Đặt mật khẩu mới" className="mt-6 flex flex-wrap items-end gap-3 border-t border-line pt-5"><label className="min-w-56"><span className="label">Mật khẩu mới cho {s.username ? <b>{s.username}</b> : "em"}</span><input name="password" className="input" minLength={6} required autoComplete="off" /></label></VForm>
            </details>
          )}</section>
      </div>
    ) },
    { id: "ho-so", label: "Hồ sơ", value: results.length, note: points ? `bài, ${points.balance} điểm` : "bài đã làm", body: (
      <div className="dgr">
        <section className="dcd"><h2>Các bài đã làm</h2>{results.length ? <><ResultTable list={results.slice(0, 15)} /><p className="mt-3"><Link href={`/andsat/teacher/students/${id}/bai-lam`} className="font-bold text-brand-700 underline">Xem mọi bài đã làm</Link></p></> : <p>Chưa có bài nào.</p>}</section>
        {facts.classes.length > 0 && (
          <section className="dcd">
            <h2>Điểm thưởng, hồ sơ, chứng nhận</h2>
            <div className="grid gap-6">
              <div>
                <h3 className="font-bold">Tặng điểm</h3>
                <p className="mt-1 text-sm">{points ? `Em đang có ${points.balance} điểm. ` : ""}100 điểm giảm 1% học phí.</p>
                <VForm action={givePoints.bind(null, id)} label="Tặng" className="mt-3 grid gap-3 sm:grid-cols-[110px_1fr]"><label><span className="label">Số điểm</span><input name="points" type="number" min={1} max={100} defaultValue={20} className="input" required /></label><label><span className="label">Lý do</span><input name="reason" className="input" maxLength={200} required placeholder="Ví dụ: Sửa hết sổ lỗi tuần này" /></label></VForm>
              </div>
              <div>
                <h3 className="font-bold">In cho gia đình</h3>
                <p className="mt-3 flex flex-wrap gap-2"><Link href={`/andsat/ho-so?em=${id}`} className="btn-soft">Hồ sơ học tập</Link>{facts.classes.map((c) => <Link key={c.id} href={`/andsat/chung-nhan/${c.id}?em=${id}`} className="btn-soft">Chứng nhận lớp {c.name}</Link>)}</p>
              </div>
            </div>
          </section>
        )}
      </div>
    ) },
  ];
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main>
        {error && <div className="p-4"><NeedsUpdate /></div>}
        <Desk
          title={s.full_name}
          sub={<>{mine.map((c) => <span key={c.id}><Link href={`/andsat/teacher/classes/${c.id}`} className="font-bold text-brand-700 hover:underline">{c.name}</Link> · </span>)}Học lần cuối: {lastVi(w.last).toLowerCase()}{facts.marked ? ` · Đi học ${facts.came}/${facts.marked} buổi` : ""}{facts.tasks.set ? ` · Nộp ${facts.tasks.done}/${facts.tasks.set} bài lớp` : ""}</>}
          actions={<><a href="#nhan-xet" className="btn">Viết nhận xét</a><Link href={`/andsat/ho-so?em=${id}`} className="btn-soft">In hồ sơ</Link></>}
          tabs={tabs}
          data={bd}
        />
      </main>
    </>
  );
}
