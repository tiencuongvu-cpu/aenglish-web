import { courseOfLevel } from "@/lib/course/catalogue";
import ParentInfoLine from "@/components/student/ParentInfoLine";
import type { ParentFields } from "@/lib/parent-details";
import Link from "next/link";
import PlacementCard from "@/components/placement/PlacementCard";
import { placementsOf } from "@/lib/placement/store";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import ConfirmButton from "@/components/ConfirmButton";
import ContactEmailForm from "@/components/ContactEmailForm";
import NoteForm from "@/components/NoteForm";
import ProgressSummaryCard from "@/components/ProgressSummaryCard";
import { addStudentNote, deleteStudentNote, honourAttempt, refreshStudentSummary } from "@/app/teacher/ielts-actions";
import { setStudentEmail } from "@/app/teacher/actions";
import { setParentEmail } from "@/app/teacher/parent-report-actions";
import ParentReportCard from "@/components/teacher/ParentReportCard";
import ParentLinkCard from "@/components/teacher/ParentLinkCard";
import { monthName, vnMonth } from "@/lib/parent-report";
import { loadContactEmails } from "@/lib/contact-email";
import { requireRole } from "@/lib/auth";
import { firstName, fmtDate } from "@/lib/format";
import type { ProgressSummary } from "@/lib/progress/summary";
import { setTitle } from "@/lib/speaking";
import { getPrompt } from "@/lib/writing";
import { loadCustomIelts } from "@/lib/ielts-custom";
import { LessonResultsList, StudyWeekCard, type LevelCheck } from "@/components/progress/StudyCards";
import { EMPTY_STATS, loadStudyStats, type LessonResult } from "@/lib/progress/study";
import Workspace, { type Section } from "@/components/dash/Workspace";
import StudentCharts from "@/components/report/StudentCharts";
import { loadStudentReport } from "@/lib/report/load";
import { loadRecords } from "@/lib/report/records";
import RecordCharts from "@/components/report/RecordCharts";
import ActionForm from "@/components/ActionForm";

import PointsCard from "@/components/points/PointsCard";
import AwardForm from "@/components/points/AwardForm";
import { loadPoints } from "@/lib/points-data";
import { certificateNo, coursesStarted, courseTitle, PASS_PCT, statusFromRows } from "@/lib/course/certificate";

export const metadata = { title: "Student progress", robots: { index: false } };
const NOTE_STYLE: Record<string, [string, string]> = { praise: ["🎉 Praise", "bg-lime-100"], advice: ["💡 Advice", "bg-sky-100"], reminder: ["⏰ Reminder", "bg-butter-100"] };

export default async function StudentProgressForTeacher({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile, user } = await requireRole("teacher");
  // Everything needs only the student's id, so it is all read at once; the database itself decides what this teacher may see.
  const studentLoad = Promise.all([supabase.from("profiles").select("id, full_name, username, role, parent_email").eq("id", id).maybeSingle(), supabase.from("profiles").select("birth_date, parent_name, parent_email, parent_phone").eq("id", id).maybeSingle(), loadCustomIelts()]);

  const recordLoad = Promise.all([
    supabase.from("class_members").select("classes(id, name, level, course)").eq("student_id", id),
    supabase.from("progress_summaries").select("summary, engine, updated_at").eq("student_id", id).maybeSingle(),
    supabase.from("student_notes").select("id, kind, body, author_id, author_name, created_at").eq("student_id", id).order("created_at", { ascending: false }),
    supabase.from("writing_attempts").select("id, task, prompt_id, overall, ta, cc, lr, gra, engine, created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(30),
    supabase.from("speaking_attempts").select("id, mode, set_id, overall, fc, lr, gra, pr, engine, created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(30),
    loadStudyStats(supabase, [id]),
    supabase.from("lesson_results").select("slug, title, level, score, total, done_parts, all_parts, updated_at").eq("student_id", id).order("updated_at", { ascending: false }).limit(200),
    placementsOf(supabase, id, 10),
  ]);
  // Monthly report for parents: this month and the two before (Vietnam time).
  const reportMonths = [0, -1, -2].map((o) => vnMonth(o)).map((v) => ({ value: v, label: monthName(v) }));
  const reportLoad = Promise.all([
    supabase.from("parent_reports").select("period, body, sent_at, sent_to").eq("student_id", id).in("period", reportMonths.map((m) => m.value)),
    supabase.from("parent_links").select("token").eq("student_id", id).maybeSingle(),
    loadPoints(supabase, id),
    supabase.from("points_ledger").select("id, points, kind, reason, created_at").eq("student_id", id).order("created_at", { ascending: false }).limit(10),
  ]);
  const liveReport = Promise.all([loadStudentReport(supabase, id, true), loadRecords(supabase, id)]);
  const [{ data: st }, { data: pf }] = await studentLoad;
  if (!st || st.role !== "student") notFound();
  const parentFields = (pf as ParentFields | null) ?? null;
  const [[{ data: classes }, { data: sum }, { data: notes }, { data: w }, { data: s }, statsMap, { data: lessonRows }, placements], [{ data: reportRows }, { data: linkRow }, points, { data: awardRows }]] = await Promise.all([recordLoad, reportLoad]);
  const stats = statsMap.get(id) ?? EMPTY_STATS;
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online").replace(/\/$/, "");
  const lessons = (lessonRows ?? []) as LessonResult[];
  const levelChecks: LevelCheck[] = placements;
  const cls = (classes ?? []).map((c) => c.classes as unknown as { id: string; name: string; level: string; course?: string | null } | null).filter(Boolean) as { id: string; name: string; level: string; course?: string | null }[];
  const writing = (w ?? []) as { id: string; task: number; prompt_id: string; overall: number; ta: number; cc: number; lr: number; gra: number; engine: string; created_at: string }[];
  const speaking = (s ?? []) as { id: string; mode: string; set_id: string; overall: number; fc: number; lr: number; gra: number; pr: number; engine: string; created_at: string }[];
  const fname = firstName(st.full_name);
  // The email for tasks: only for the admin or a teacher of one of this student's classes (RLS shows only those classes).
  const canEmail = profile.role === "admin" || cls.length > 0;
  const mail = canEmail ? (await loadContactEmails([id])).get(id) : undefined;

  const [report, record] = await liveReport;
  const sections: Section[] = [
    { id: "charts", label: "Charts", icon: "📈", body: <StudentCharts r={report} you={false} name={fname} /> },
    { id: "all-results", label: "All results", icon: "🗂️", body: <RecordCharts r={record} today={report.today} work={`/teacher/students/${id}/work`} /> },
    { id: "notes", label: "Summary and notes", icon: "💬", body: (
        <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
          <section className="card space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="h2">AI summary</h2>
              <ActionForm action={refreshStudentSummary.bind(null, id)}><button className="btn-soft">↻ Update now</button></ActionForm>
            </div>
            <ProgressSummaryCard summary={(sum?.summary as ProgressSummary) ?? null} engine={sum?.engine} updatedAt={sum?.updated_at} you={false} />
          </section>

          <section className="card space-y-4">
            <h2 className="h2">Notes for {fname}</h2>
            <p className="-mt-2 text-sm text-mute">Advice, reminders and encouragement. {fname} sees them on their dashboard.</p>
            <NoteForm action={addStudentNote.bind(null, id)} firstName={fname} studentId={id} />
            <ul className="space-y-2">
              {(notes ?? []).map((n) => {
                const [label, bg] = NOTE_STYLE[n.kind] ?? NOTE_STYLE.advice;
                const by = n.author_name || "Teacher";
                return (
                  <li key={n.id} className={`rounded-2xl p-3 ${bg}`}>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span>{label} · {by} · {fmtDate(n.created_at)}</span>
                      {(n.author_id === user.id || profile.role === "admin") && (
                        <ActionForm action={deleteStudentNote.bind(null, id, n.id)}><ConfirmButton className="text-xs underline" message="Delete this note?">Delete</ConfirmButton></ActionForm>
                      )}
                    </div>
                    <p className="mt-1 text-sm leading-6 whitespace-pre-wrap">{n.body}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
    ) },
    { id: "answers", label: "IELTS answers", icon: "🎓", body: (
        <section className="grid gap-3 lg:grid-cols-2 [&>*]:min-w-0">
          {([
            ["IELTS Writing", writing.map((x) => ({ id: x.id, kind: "writing" as const, href: `/writing/attempts/${x.id}`, label: `Task ${x.task} · ${getPrompt(x.prompt_id)?.title ?? x.prompt_id}`, detail: `TA/TR ${x.ta} · CC ${x.cc} · LR ${x.lr} · GRA ${x.gra}`, overall: x.overall, engine: x.engine, created_at: x.created_at }))],
            ["IELTS Speaking", speaking.map((x) => ({ id: x.id, kind: "speaking" as const, href: `/speaking/attempts/${x.id}`, label: setTitle(x.set_id), detail: `FC ${x.fc} · LR ${x.lr} · GRA ${x.gra} · P ${x.pr}`, overall: x.overall, engine: x.engine, created_at: x.created_at }))],
          ] as const).map(([title, rows]) => (
            <div key={title} className="card">
              <h2 className="h2">{title}</h2>
              <ul className="dash-scroll mt-3 divide-y divide-line" style={{ "--scroll": "calc(100dvh - 260px)" } as React.CSSProperties}>
                {rows.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center gap-3 py-2.5">
                    <span className="flex h-9 min-w-9 items-center justify-center rounded-xl bg-paper-2 px-1.5 font-display font-extrabold">{Number(r.overall).toFixed(1)}</span>
                    <Link href={r.href} className="min-w-0 flex-1 hover:text-brand-600">
                      <span className="block truncate text-sm font-semibold">{r.label}</span>
                      <span className="block text-xs text-mute">{fmtDate(r.created_at)} · {r.detail}{r.engine === "estimate" ? " · quick estimate" : ""}</span>
                    </Link>
                    {Number(r.overall) >= 6.5 && (
                      <ActionForm action={honourAttempt.bind(null, r.kind, r.id)}>
                        <button className="btn-soft" title="Create a Hall of Fame shout-out">🏆 Honour</button>
                      </ActionForm>
                    )}
                  </li>
                ))}
                {!rows.length && <li className="py-2 text-sm text-mute">Nothing yet.</li>}
              </ul>
            </div>
          ))}
        </section>
    ) },
    { id: "lessons", label: "Lessons and level", icon: "📰", body: (
        <div className="grid gap-3 lg:grid-cols-[1fr_1.4fr] [&>*]:min-w-0" id="study">
          <div className="space-y-3">
            <StudyWeekCard stats={stats} you={false} name={fname} level={levelChecks[0] ?? null} />
            <PlacementCard rows={placements} who="staff" />
          </div>
          <LessonResultsList rows={lessons} you={false} />
        </div>
    ) },
    ...(coursesStarted(lessons).length > 0 ? [{ id: "courses", label: "Course progress", icon: "📘", body: (
          <section className="card space-y-3" >
            <h2 className="h2">Course progress</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {coursesStarted(lessons).map((lv) => {
                const cs = statusFromRows(lessons, lv);
                return (
                  <div key={lv} className="rounded-2xl bg-paper-2 p-4">
                    <p className="font-bold">{courseTitle(lv)}</p>
                    <p className="text-sm text-ink-2">
                      Units done: {cs.doneUnits} of {cs.units.length} · End-of-course test: {cs.test ? `${cs.test.pct}%` : "not taken yet"}
                    </p>
                    <p className="mt-1 text-sm font-semibold">{cs.eligible ? `✓ Certificate issued (${certificateNo(id, lv)})` : `Certificate when all ${cs.units.length} units are done and the test is ${PASS_PCT}% or more`}</p>
                  </div>
                );
              })}
            </div>
          </section>
    ) }] : []),
    ...(points ? [{ id: "points", label: "Points", icon: "⭐", body: (
          <section className="grid gap-3 lg:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
            <PointsCard s={points} title={`${fname}'s Aenglish points`} link={false} />
            <div className="card space-y-4">
              <h2 className="h2 text-2xl">Give points</h2>
              <p className="-mt-2 text-sm text-mute">For great work, effort or helping others. {fname} sees the points and your reason. Every 100 points is 1% off a course, up to 20%.</p>
              <AwardForm studentId={id} />
              {(awardRows ?? []).length > 0 && (
                <ul className="divide-y divide-line text-sm">
                  {((awardRows ?? []) as { id: string; points: number; kind: string; reason: string; created_at: string }[]).map((r) => (
                    <li key={r.id} className="flex justify-between gap-3 py-1.5">
                      <span>{r.kind === "award" ? "⭐" : "💵"} {r.reason} <span className="text-mute">· {fmtDate(r.created_at)}</span></span>
                      <span className="font-bold">{r.points > 0 ? `+${r.points}` : r.points}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
    ) }] : []),
    { id: "parents", label: "Parents", icon: "👪", body: (
        <section className="card space-y-4" id="parent-report">
          <div>
            <h2 className="h2">Monthly report for parents</h2>
            <p className="mt-1 text-sm text-mute">The AI writes a short letter in English and Vietnamese from {fname}&apos;s saved work for the month. You read and edit it; nothing is sent until you press Send.</p>
          </div>
          <div className="max-w-md">
            <ContactEmailForm action={setParentEmail.bind(null, id)} id="parent-email" label={(st as { parent_email?: string | null }).parent_email ? "👪 Parent's email" : "👪 Parent's email: not set yet"} initial={(st as { parent_email?: string | null }).parent_email ?? ""} placeholder="e.g. parent@gmail.com" compact />
            <div className="mt-2"><ParentInfoLine fields={parentFields} /></div>
          </div>
          <ParentReportCard
            studentId={id}
            firstName={fname}
            months={reportMonths}
            saved={(reportRows ?? []) as { period: string; body: string; sent_at: string | null; sent_to: string | null }[]}
            parentEmail={(st as { parent_email?: string | null }).parent_email ?? null}
          />
          <ParentLinkCard studentId={id} firstName={fname} initialToken={(linkRow as { token?: string } | null)?.token ?? null} site={site} />
        </section>
    ) },
    ...(canEmail ? [{ id: "email", label: "Email for tasks", icon: "✉️", badge: mail?.email ? null : "!", body: (
      <section className="card">
              <div className="max-w-md" data-student-email>
                <ContactEmailForm
                  action={setStudentEmail.bind(null, id)}
                  id="student-email"
                  label={mail?.email ? (mail.source === "signin" ? "✉️ Email for tasks (their sign-in email)" : "✉️ Email for tasks") : "✉️ Email for tasks: not set yet"}
                  initial={mail?.email ?? ""}
                  placeholder="e.g. name@gmail.com"
                  compact
                />
              </div>
      </section>
    ) }] : []),
  ];

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} wide />
      <main className="container-wide py-4 sm:py-5">
        <Workspace
          label="Student menu"
          sections={sections}
          head={
            <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <div>
                <h1 className="h1"><Link href={cls[0] ? `/teacher/classes/${cls[0].id}#students` : "/teacher"} className="mr-2 text-mute hover:text-ink" aria-label={cls[0] ? `Back to ${cls[0].name}` : "Back to my classes"}>←</Link>{st.full_name}</h1>
                <p className="text-sm text-mute">{st.username ? `@${st.username} · ` : ""}{cls.map((c) => `${c.name} (${c.course && courseOfLevel(c.course) ? courseOfLevel(c.course)!.name : c.level})`).join(", ") || "Not in a class"}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/teacher/students/${id}/work`} className="btn btn-accent">All work: answers and writing →</Link>
                <Link href={`/record?student=${id}`} className="btn-ghost">🖨️ Study record (print or PDF)</Link>
              </div>
            </header>
          }
        />
      </main>
    </>
  );
}
