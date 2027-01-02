import { Suspense, type ReactNode } from "react";
import { latestPlacement, placementLine } from "@/lib/placement/store";
import { notFound } from "next/navigation";
import { monthFacts, monthName, vnMonth, type MonthFacts } from "@/lib/parent-report";
import { createAdminClient } from "@/lib/supabase/server";
import { firstName, fmtDate } from "@/lib/format";
import Workspace, { type Section } from "@/components/dash/Workspace";
import ParentCharts from "@/components/report/ParentCharts";
import { loadStudentReport } from "@/lib/report/load";
import { loadRecords } from "@/lib/report/records";
import RecordCharts from "@/components/report/RecordCharts";
import HowToUse from "@/components/HowToUse";
import AssessmentList, { assessmentTexts, ScaleNote } from "@/components/assess/AssessmentList";
import type { EntryRow } from "@/lib/assessment-entries";
import ParentNoticeSwitch from "@/components/ParentNoticeSwitch";
import StudentFees from "@/components/fees/StudentFees";
import { getSettings } from "@/lib/content/settings";
import { billState, owed, vnd, vndVi, type Bill, type Payment } from "@/lib/fees";
import { looksVietnamese, splitBi, viPeriod } from "@/lib/bilingual";
import { translateMany } from "@/lib/translate";
import { courseOfLevel } from "@/lib/course/catalogue";

/**
 * A student's progress for their parents, opened from the private link a teacher made (migration 013).
 * Everything is in English with Vietnamese (Vu, 31 Dec 2026): our own words are written here in both; what
 * the teacher wrote is translated by the free AI and streamed in, so the page never waits for it.
 * No sign-in: the long random token is the key. Read with the service role, only for that one student.
 */
export const dynamic = "force-dynamic";
export const metadata = { title: "Progress report", description: "A private progress report from Aenglish: lessons, homework, test scores and teacher notes for one student.", robots: { index: false, follow: false } };

type Tr = Promise<Map<string, string>>;

/** Our own fixed words: English with Vietnamese below. */
function Vi({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span lang="vi" className={`block text-[0.95em] font-normal text-ink-2 ${className}`}>{children}</span>;
}

/** The AI translation of something the teacher wrote; nothing at all when there is none. */
async function Translated({ text, all }: { text: string; all: Tr }) {
  const t = (await all).get(text.trim());
  return t ? <span lang={looksVietnamese(t) ? "vi" : "en"} className="mt-1 block text-[0.95em] leading-6 whitespace-pre-wrap text-ink-2 italic" data-auto-vi>{t}</span> : null;
}
function T({ text, all }: { text: string; all: Tr }) {
  return (
    <Suspense fallback={null}>
      <Translated text={text} all={all} />
    </Suspense>
  );
}
async function AutoNote({ all }: { all: Tr }) {
  return (await all).size ? (
    <p className="text-sm text-mute" data-auto-note>
      The words in italics are translated automatically, so small mistakes are possible.
      <Vi>Phần chữ nghiêng được dịch tự động nên có thể có sai sót nhỏ.</Vi>
    </p>
  ) : null;
}

function MonthCard({ f, highlight, all }: { f: MonthFacts; highlight?: boolean; all: Tr }) {
  const t = f.tasks;
  // [English, Vietnamese, value, value in Vietnamese when it has words in it]
  const rows: [string, string, string, string?][] = [
    ["Days studied", "Số ngày đã học", String(f.studyDays)],
    ["Lessons practised", "Số bài đã luyện", String(f.lessons)],
    ["Class tasks handed in", "Bài tập lớp đã nộp", t.set ? `${t.handedIn} (of ${t.set} set)` : String(t.handedIn), t.set ? `${t.handedIn} (trên ${t.set} bài được giao)` : undefined],
    ["On time / late", "Đúng hạn / muộn", `${t.onTime} / ${t.late}`],
    ...(t.missing ? ([["Not handed in yet", "Chưa nộp", String(t.missing)]] as [string, string, string][]) : []),
    ...(t.avgPct != null ? ([["Average task mark", "Điểm bài tập trung bình", `${t.avgPct}%`]] as [string, string, string][]) : []),
    ...(f.writing.n ? ([["IELTS Writing practice", "Luyện viết IELTS", `${f.writing.n} essays, average band ${f.writing.avg}`, `${f.writing.n} bài, band trung bình ${f.writing.avg}`]] as [string, string, string, string][]) : []),
    ...(f.speaking.n ? ([["IELTS Speaking practice", "Luyện nói IELTS", `${f.speaking.n} tries, average band ${f.speaking.avg}`, `${f.speaking.n} lần, band trung bình ${f.speaking.avg}`]] as [string, string, string, string][]) : []),
  ];
  return (
    <section className={`card ${highlight ? "card-pop" : ""}`}>
      <h2 className="h2">
        {f.month}
        <Vi>{viPeriod(f.month).replace(/^t/, "T")}</Vi>
      </h2>
      <dl className="mt-3 divide-y divide-line">
        {rows.map(([k, kv, v, vv]) => (
          <div key={k} className="flex justify-between gap-4 py-2 text-sm">
            <dt className="text-ink-2">{k}<Vi>{kv}</Vi></dt>
            <dd className="text-right font-bold">{v}{vv && <Vi>{vv}</Vi>}</dd>
          </div>
        ))}
      </dl>
      {f.teacherNotes.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-bold">Notes from the teacher<Vi>Lời nhắn của giáo viên</Vi></p>
          <ul className="mt-2 space-y-2">
            {f.teacherNotes.map((n, i) => (
              <li key={i} className="rounded-xl bg-paper-2 px-3 py-2 text-sm leading-6 whitespace-pre-wrap">{n}<T text={n} all={all} /></li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default async function ParentPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[A-Za-z0-9_-]{24,64}$/.test(token)) notFound();
  const db = createAdminClient();
  const { data: link } = await db.from("parent_links").select("student_id").eq("token", token).maybeSingle();
  if (!link) notFound();
  const sid = (link as { student_id: string }).student_id;
  const { data: st } = await db.from("profiles").select("full_name, role, parent_email").eq("id", sid).maybeSingle();
  if (!st || (st as { role: string }).role !== "student") notFound();
  const name = String((st as { full_name: string }).full_name ?? "");
  const [now, prev] = [vnMonth(0), vnMonth(-1)];
  // One round trip for everything the page needs (each read is independent).
  const [a, b, { data: letters }, { data: cls }, feeRes, settings, check, assessRes, prefs, live, record] = await Promise.all([
    monthFacts(sid, name, now),
    monthFacts(sid, name, prev),
    db.from("parent_reports").select("period, body, sent_at, updated_at").eq("student_id", sid).order("period", { ascending: false }).limit(6),
    db.from("class_members").select("classes(*)").eq("student_id", sid),
    db.from("fee_records").select("*").eq("student_id", sid).order("created_at", { ascending: false }).limit(50),
    getSettings(),
    latestPlacement(db, sid),
    // The teacher's shared assessment forms (migration 032); empty until that update has run.
    db.from("assessment_entries").select("*").eq("student_id", sid).eq("shared", true).order("updated_at", { ascending: false }).limit(5),
    // Email notices switch (update 024). Hidden until the database has it.
    db.from("email_prefs").select("parent_notices").eq("student_id", sid).maybeSingle(),
    loadStudentReport(db, sid),
    loadRecords(db, sid, true),
  ]);
  // Parents have no account: the charts carry no links, and no feedback the page did not show before.
  const report = {
    ...live, lessons: [],
    tasks: live.tasks.map((x) => ({ ...x, feedback: "", href: "" })),
    attempts: live.attempts.map((x) => ({ ...x, href: null })),
    log: Object.fromEntries(Object.entries(live.log).map(([d, items]) => [d, items.map(({ kind, label }) => ({ kind, label }))])),
  };
  const assessed = assessRes.error ? [] : ((assessRes.data ?? []) as EntryRow[]);
  // Fee notices (update 017): the same bills the student sees on their dashboard. Empty if fees are not switched on.
  const bills = feeRes.error ? [] : ((feeRes.data ?? []) as Bill[]);
  const { data: payRows } = bills.length ? await db.from("fee_payments").select("id, fee_id, amount, paid_on, method, note").in("fee_id", bills.map((x) => x.id)) : { data: [] };
  // A report shows once the teacher emailed it, or two days after their last change (then it counts as finished).
  const settled = Date.now() - 2 * 86_400_000;
  const letter = ((letters ?? []) as { period: string; body: string; sent_at: string | null; updated_at?: string | null }[]).find(
    (l) => l.body.trim() && (l.sent_at || (l.updated_at && Date.parse(l.updated_at) < settled)),
  );
  const classes = ((cls ?? []) as unknown as { classes: { name: string; level: string; course?: string | null } | null }[]).map((c) => c.classes).filter(Boolean) as { name: string; level: string; course?: string | null }[];
  const payments = (payRows ?? []) as Payment[];
  const notices = prefs.error ? null : { on: (prefs.data as { parent_notices?: boolean } | null)?.parent_notices ?? true, email: (st as { parent_email?: string | null }).parent_email ?? null };
  const open = bills.filter((x) => ["due", "partial", "overdue"].includes(billState(x, payments)));
  const toPay = open.reduce((t, x) => t + owed(x, payments), 0);
  const late = open.some((x) => billState(x, payments) === "overdue");
  const t = a.tasks;
  const strengths = a.strengths.length ? a.strengths : b.strengths;
  const next = a.nextSteps.length ? a.nextSteps : b.nextSteps;
  const words = letter ? splitBi(letter.body) : null;
  // A letter in one language only (written before letters had both) is translated here too.
  const oneLetter = words && !(words.en && words.vi) ? words.en || words.vi : "";
  const howToPay = open.length ? settings.fees.howToPay.trim() : "";
  const all: Tr = translateMany([oneLetter, ...a.teacherNotes, ...b.teacherNotes, ...strengths, ...next, howToPay, ...assessmentTexts(assessed)]).catch(() => new Map<string, string>());

  const sections: Section[] = [
    { id: "overview", label: "Overview", vi: "Tổng quan", icon: "📊", body: <ParentCharts r={report} month={{ days: a.studyDays, handedIn: t.handedIn, set: t.set, missing: t.missing }} /> },
    { id: "all-results", label: "All results", vi: "Mọi kết quả", icon: "🗂️", body: <RecordCharts r={record} today={report.today} both /> },
    ...(letter && words ? [{ id: "letter", label: "Teacher's letter", vi: "Thư của giáo viên", icon: "💌", body: (
          <section className="card">
            <h2 className="h2">Teacher&apos;s letter for {monthName(letter.period)}<Vi>Thư của giáo viên, {viPeriod(letter.period)}</Vi></h2>
            {words.en && <p lang="en" className="mt-3 text-sm leading-7 whitespace-pre-wrap">{words.en}</p>}
            {words.vi && (
              <div lang="vi" className={words.en ? "mt-5 border-t-2 border-ink pt-4" : "mt-3"}>
                {words.en && <p className="text-sm font-bold">Bản tiếng Việt</p>}
                <p className="mt-1 text-sm leading-7 whitespace-pre-wrap">{words.vi}</p>
              </div>
            )}
            {oneLetter && <div className="mt-4 text-sm"><T text={oneLetter} all={all} /></div>}
          </section>
    ) }] : []),
    { id: "by-month", label: "Month by month", vi: "Từng tháng", icon: "📆", body: (
        <div className="grid scroll-mt-6 gap-3 lg:grid-cols-2" id="months">
          <MonthCard f={a} highlight all={all} />
          <MonthCard f={b} all={all} />
        </div>
    ) },
    ...(strengths.length || next.length || assessed.length ? [{ id: "advice", label: "Strengths and next steps", vi: "Điểm mạnh và bước tiếp theo", icon: "🌱", body: (
      <>
        {(strengths.length > 0 || next.length > 0) && (
          <section className="card grid gap-6 sm:grid-cols-2">
            {strengths.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-bold">Doing well<Vi>Con đang làm tốt</Vi></h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{strengths.map((x) => <li key={x}>{x}<T text={x} all={all} /></li>)}</ul>
              </div>
            )}
            {next.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-bold">Next steps<Vi>Bước tiếp theo</Vi></h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{next.map((x) => <li key={x}>{x}<T text={x} all={all} /></li>)}</ul>
              </div>
            )}
          </section>
        )}
          {assessed.length > 0 && (
            <section className="card space-y-3">
              <h2 className="h2">
                The teacher&apos;s assessments
                <span className="block text-base font-normal text-mute">Đánh giá của giáo viên</span>
              </h2>
              <AssessmentList rows={assessed} tr={(x) => <T text={x} all={all} />} />
              <ScaleNote />
            </section>
          )}
      </>
    ) }] : []),
    ...(bills.length ? [{ id: "my-fees", label: "Fees", vi: "Học phí", icon: "💵", badge: open.length, body: <StudentFees bills={bills} payments={payments} classNames={{}} points={null} howToPay={settings.fees.howToPay} who={firstName(name)} bilingual howToPayVi={howToPay ? <div className="text-sm"><T text={howToPay} all={all} /></div> : null} /> }] : []),
    { id: "more", label: "Emails and help", vi: "Email và hướng dẫn", icon: "⚙️", body: (
      <>
        {notices && (
          <section id="email-notices" className="card scroll-mt-6 space-y-2" data-parent-notices>
            <h2 className="font-display text-lg font-bold">Email notices<Vi>Email nhắc</Vi></h2>
            <p className="text-sm text-mute">
              {notices.email ? `We send a short email to ${notices.email}` : "When the teacher adds your email, we send a short email"} if homework is late, a fee is due or a new monthly report is ready. Switch it off to stop these emails.
              <Vi>{notices.email ? `Nhà trường gửi email ngắn tới ${notices.email}` : "Khi giáo viên thêm email của phụ huynh, nhà trường sẽ gửi email ngắn"} nếu con nộp bài muộn, có học phí đến hạn hoặc có báo cáo tháng mới. Phụ huynh tắt nút này nếu không muốn nhận nữa.</Vi>
            </p>
            <ParentNoticeSwitch token={token} initial={notices.on} />
          </section>
        )}
        <HowToUse role="parent" />
        <p className="text-sm text-mute">This page updates every time {firstName(name)} studies. It is private: please do not share the link. Questions? Reply to the teacher&apos;s email or message.<Vi>Trang này tự cập nhật mỗi khi {firstName(name)} học bài. Đây là trang riêng của gia đình, xin đừng chia sẻ đường dẫn. Nếu có câu hỏi, phụ huynh cứ trả lời email hoặc tin nhắn của giáo viên.</Vi></p>
      </>
    ) },
  ];

  return (
    <main className="min-h-screen">
      <div className="container-wide space-y-4 py-5">
        <Workspace
          label="Progress report"
          sections={sections}
          head={
            <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-line pb-3">
              <div>
                <p className="eyebrow">Aenglish · Progress report · Báo cáo học tập</p>
                <h1 className="h1 mt-1">{name}</h1>
                {classes.length > 0 && (
                  <p className="mt-0.5 text-sm text-ink-2">
                    {classes.map((c) => `${c.name}${c.course && courseOfLevel(c.course) ? `: ${courseOfLevel(c.course)!.name}` : ` (${c.level})`}`).join(" · ")}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                {check && (
                  <p className="rounded-xl bg-paper-2 px-3 py-2 text-mute" data-parent-check>
                    Latest level check ({fmtDate(check.taken_at)}): <b className="text-ink">{placementLine(check)}</b>
                    <Vi>Kết quả kiểm tra trình độ gần nhất</Vi>
                  </p>
                )}
                {open.length > 0 && (
                  <a href="#fees" className={`rounded-xl px-3 py-2 hover:underline ${late ? "bg-rose-100" : "bg-butter-100"}`} data-parent-fees>
                    Fees to pay: <b>{vnd(toPay)}</b>
                    <Vi>Còn {vndVi(toPay)} học phí{late ? ", có khoản quá hạn" : ""}</Vi>
                  </a>
                )}
              </div>
            </header>
          }
        />
        <Suspense fallback={null}><AutoNote all={all} /></Suspense>
      </div>
    </main>
  );
}
