import { latestPlacement, placementLine } from "@/lib/placement/store";
import { notFound } from "next/navigation";
import { monthFacts, monthName, vnMonth, type MonthFacts } from "@/lib/parent-report";
import { createAdminClient } from "@/lib/supabase/server";
import { firstName, fmtDate } from "@/lib/format";
import HowToUse from "@/components/HowToUse";
import AssessmentList, { ScaleNote } from "@/components/assess/AssessmentList";
import type { EntryRow } from "@/lib/assessment-entries";
import ParentNoticeSwitch from "@/components/ParentNoticeSwitch";
import StudentFees from "@/components/fees/StudentFees";
import { getSettings } from "@/lib/content/settings";
import { billState, owed, vnd, type Bill, type Payment } from "@/lib/fees";
import { courseOfLevel } from "@/lib/course/catalogue";

/**
 * A student's progress for their parents, opened from the private link a teacher made (migration 013).
 * No sign-in: the long random token is the key. Read with the service role, only for that one student.
 */
export const dynamic = "force-dynamic";
export const metadata = { title: "Progress report", description: "A private progress report from Aenglish: lessons, homework, test scores and teacher notes for one student.", robots: { index: false, follow: false } };

function MonthCard({ f, highlight }: { f: MonthFacts; highlight?: boolean }) {
  const t = f.tasks;
  const rows: [string, string][] = [
    ["Days studied", String(f.studyDays)],
    ["Lessons practised", String(f.lessons)],
    ["Class tasks handed in", t.set ? `${t.handedIn} (of ${t.set} set)` : String(t.handedIn)],
    ["On time / late", `${t.onTime} / ${t.late}`],
    ...(t.missing ? ([["Not handed in yet", String(t.missing)]] as [string, string][]) : []),
    ...(t.avgPct != null ? ([["Average task mark", `${t.avgPct}%`]] as [string, string][]) : []),
    ...(f.writing.n ? ([["IELTS Writing practice", `${f.writing.n} essays, average band ${f.writing.avg}`]] as [string, string][]) : []),
    ...(f.speaking.n ? ([["IELTS Speaking practice", `${f.speaking.n} tries, average band ${f.speaking.avg}`]] as [string, string][]) : []),
  ];
  return (
    <section className={`card ${highlight ? "card-pop" : ""}`}>
      <h2 className="h2">{f.month}</h2>
      <dl className="mt-3 divide-y divide-line">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2 text-sm">
            <dt className="text-ink-2">{k}</dt>
            <dd className="text-right font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      {f.teacherNotes.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-bold">Notes from the teacher</p>
          <ul className="mt-2 space-y-2">
            {f.teacherNotes.map((n, i) => (
              <li key={i} className="rounded-xl bg-paper-2 px-3 py-2 text-sm leading-6 whitespace-pre-wrap">{n}</li>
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
  const [a, b, { data: letters }, { data: cls }, feeRes, settings, check, assessRes, prefs] = await Promise.all([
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
  ]);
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
  const glance: [string, string, string][] = [
    ["Days studied this month", String(a.studyDays), a.studyDays ? "bg-lime-100" : "bg-white"],
    ["Homework handed in", t.set ? `${t.handedIn} of ${t.set}` : String(t.handedIn), t.missing ? "bg-butter-100" : "bg-sky-100"],
    ["Fees", open.length ? `${vnd(toPay)} to pay` : bills.length ? "All paid" : "No bills", late ? "bg-rose-100" : "bg-white"],
  ];
  const strengths = a.strengths.length ? a.strengths : b.strengths;
  const next = a.nextSteps.length ? a.nextSteps : b.nextSteps;

  return (
    <main className="paper-grid min-h-screen">
      <div className="container-x max-w-3xl space-y-6 py-10 sm:py-14">
        <header>
          <p className="eyebrow">Aenglish · Progress report</p>
          <h1 className="section-title mt-3">{name}</h1>
          {classes.length > 0 && (
            <p className="mt-2 text-ink-2">
              {classes.map((c) => `${c.name}${c.course && courseOfLevel(c.course) ? `: ${courseOfLevel(c.course)!.name}` : ` (${c.level})`}`).join(" · ")}
            </p>
          )}
          {check && (
            <p className="mt-1 text-sm text-mute" data-parent-check>
              Latest level check ({fmtDate(check.taken_at)}): <b className="text-ink">{placementLine(check)}</b>
            </p>
          )}
        </header>
        <div className="grid grid-cols-3 gap-3" data-parent-glance>
          {glance.map(([k, v, bg]) => (
            <a key={k} href={k === "Fees" && bills.length ? "#fees" : "#months"} className={`rounded-2xl border border-line p-3 sm:p-4 ${bg}`}>
              <p className="text-xs font-bold text-mute">{k}</p>
              <p className="mt-1 font-display text-lg font-bold sm:text-2xl">{v}</p>
            </a>
          ))}
        </div>
        {letter && (
          <section className="card">
            <h2 className="h2">Teacher&apos;s letter for {monthName(letter.period)}</h2>
            <p className="mt-3 text-sm leading-7 whitespace-pre-wrap">{letter.body}</p>
          </section>
        )}
        <div className="grid scroll-mt-6 gap-6 sm:grid-cols-2" id="months">
          <MonthCard f={a} highlight />
          <MonthCard f={b} />
          {assessed.length > 0 && (
            <section className="card space-y-3">
              <h2 className="h2">
                The teacher&apos;s assessments
                <span className="block text-base font-normal text-mute">Đánh giá của giáo viên</span>
              </h2>
              <AssessmentList rows={assessed} />
              <ScaleNote />
            </section>
          )}
        </div>
        {(strengths.length > 0 || next.length > 0) && (
          <section className="card grid gap-6 sm:grid-cols-2">
            {strengths.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-bold">Doing well</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{strengths.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            )}
            {next.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-bold">Next steps</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{next.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            )}
          </section>
        )}
        {bills.length > 0 && <StudentFees bills={bills} payments={payments} classNames={{}} points={null} howToPay={settings.fees.howToPay} who={firstName(name)} />}
        {notices && (
          <section id="email-notices" className="card scroll-mt-6 space-y-2" data-parent-notices>
            <h2 className="font-display text-lg font-bold">Email notices</h2>
            <p className="text-sm text-mute">
              {notices.email ? `We send a short email to ${notices.email}` : "When the teacher adds your email, we send a short email"} if homework is late, a fee is due or a new monthly report is ready. Switch it off to stop these emails.
            </p>
            <ParentNoticeSwitch token={token} initial={notices.on} />
          </section>
        )}
        <HowToUse role="parent" />
        <p className="text-xs text-mute">This page updates every time {firstName(name)} studies. It is private: please do not share the link. Questions? Reply to the teacher&apos;s email or message.</p>
      </div>
    </main>
  );
}
