import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import Workspace, { type Section } from "@/components/dash/Workspace";
import { classPages } from "@/lib/class-pages";
import ClassCharts from "@/components/report/ClassCharts";
import { PulseTable } from "@/components/progress/StudyCards";
import { requireRole } from "@/lib/auth";
import { loadClassBoard, type Cell } from "@/lib/class-board";
import { contactEmails, nameList } from "@/lib/contact-email";
import { classReport } from "@/lib/report/load";
import { fmtDate, levelColor, relTime } from "@/lib/format";

export const metadata = { title: "Class dashboard", robots: { index: false } };

const KIND_ICON: Record<string, string> = { lesson: "📰", writing: "✍️", speaking: "🎤", other: "📝" };

function CellBadge({ c, max, href }: { c: Cell; max: number; href: string }) {
  const tone =
    c.state === "marked"
      ? c.pct != null && c.pct >= 80
        ? "bg-lime-300"
        : c.pct != null && c.pct < 50
          ? "bg-rose-100"
          : "bg-butter-300"
      : c.state === "to-mark"
        ? "bg-sky-100"
        : c.state === "late"
          ? "bg-tang-100"
          : c.state === "missing"
            ? "bg-rose-100 text-rose-600"
            : "bg-paper-2 text-mute";
  const text = c.state === "missing" ? "missing" : c.state === "open" ? "–" : c.score != null ? `${c.score}/${max}` : "in";
  const title = c.state === "marked" ? "Marked" : c.state === "to-mark" ? "Handed in, waiting for your marking" : c.state === "late" ? "Handed in late" : c.state === "missing" ? "Not handed in, deadline passed" : "Not handed in yet";
  return (
    <Link href={href} title={title} className={`inline-flex min-w-14 justify-center rounded-lg px-2 py-1 text-xs font-bold tabular-nums ${tone} ${c.state === "to-mark" || c.state === "late" ? "ring-2 ring-ink/60" : ""}`}>
      {text}
    </Link>
  );
}

export default async function ClassDashboard({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireRole("teacher");
  const b = await loadClassBoard(supabase, id);
  if (!b) notFound();
  // Who can get task emails (service role, after the class check above).
  const emails = await contactEmails(b.students.map((s) => s.id));
  const noEmail = b.students.filter((s) => !emails.has(s.id));
  const col = levelColor(b.cls.level);
  const n = b.students.length;
  const attention = b.students.filter((s) => s.missing > 0 || (s.avgPct != null && s.avgPct < 60)).sort((a, c) => c.missing - a.missing);

  const sections: Section[] = [
    { id: "overview", label: "Charts", icon: "📈", body: <ClassCharts r={classReport(b)} toMark={b.totals.toMark} /> },
    { id: "marks", label: "Marks table", icon: "🧮", body: (
      <>
              {n > 0 && (
                <p className="mt-1 text-sm" data-email-count>
                  ✉️ {n - noEmail.length}/{n} have an email for tasks
                  {noEmail.length > 0 && (
                    <>
                      {" · "}
                      <span className="text-mute">no email yet: {nameList(noEmail.map((s) => s.name), 6)}</span>{" "}
                      <Link href={`/teacher/classes/${id}#students`} className="font-bold text-brand-600 underline">Add emails</Link>
                    </>
                  )}
                </p>
              )}
        {attention.length > 0 && (
          <section className="rounded-2xl bg-butter-100 p-4">
            <h2 className="font-display font-bold">Needs attention</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {attention.slice(0, 12).map((s) => (
                <li key={s.id}>
                  <Link href={`/teacher/students/${s.id}`} className="chip bg-white hover:bg-lime-100">
                    <b>{s.name}</b>
                    {s.missing > 0 && <span className="text-rose-600">&nbsp;· {s.missing} missing</span>}
                    {s.avgPct != null && s.avgPct < 60 && <span>&nbsp;· {s.avgPct}%</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="card space-y-4">
          <div>
            <h2 className="h2">Marks for every task</h2>
            <p className="text-sm text-mute">Newest tasks first. Click a mark to open the task and mark or comment. Outlined = handed in and waiting for you.</p>
          </div>
          {b.tasks.length && n ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-ink align-bottom">
                    <th className="sticky left-0 z-10 bg-white py-2 pr-3 text-left text-xs font-extrabold tracking-wide text-mute uppercase">Student</th>
                    {b.tasks.map((t) => (
                      <th key={t.id} className="min-w-28 px-1.5 py-2 text-left align-bottom font-semibold">
                        <Link href={`/teacher/assignments/${t.id}`} className="block max-w-40 text-xs leading-4 hover:text-brand-700 hover:underline" title={t.title}>
                          <span aria-hidden>{KIND_ICON[t.kind] ?? "📝"} </span>
                          <span className="line-clamp-2">{t.title}</span>
                        </Link>
                        <span className="mt-1 block text-[11px] font-normal text-mute">{t.due_at ? `due ${fmtDate(t.due_at)}` : "no deadline"} · {t.handed}/{n}</span>
                      </th>
                    ))}
                    <th className="px-2 py-2 text-left text-xs font-extrabold tracking-wide text-mute uppercase">Average</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {b.students.map((s) => (
                    <tr key={s.id}>
                      <td className="sticky left-0 z-10 bg-white py-2 pr-3 font-semibold whitespace-nowrap">
                        <Link href={`/teacher/students/${s.id}`} className="hover:text-brand-700 hover:underline">{s.name}</Link>
                      </td>
                      {b.tasks.map((t) => (
                        <td key={t.id} className="px-1.5 py-2">
                          <CellBadge c={s.cells[t.id]} max={t.max} href={`/teacher/assignments/${t.id}`} />
                        </td>
                      ))}
                      <td className="px-2 py-2 font-bold tabular-nums">{s.avgPct == null ? "–" : `${s.avgPct}%`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-mute">{n ? "No tasks yet. Set a lesson, an IELTS question or a speaking set from the class page." : "No students yet. Share the class code or add students on the class page."}</p>
          )}
        </section>

      </>
    ) },
    { id: "latest", label: "Latest results", icon: "🕑", body: (
          <section className="card space-y-4">
            <h2 className="h2">Latest results</h2>
            <ul className="divide-y divide-line">
              {b.recent.map((r, i) => (
                <li key={i}>
                  <Link href={r.href} className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-brand-700">
                    <span className="min-w-0 truncate">
                      <b>{r.student}</b> · {r.label}
                    </span>
                    <span className="shrink-0 text-xs text-mute">
                      {relTime(r.at)} · <b className="text-ink">{r.score}</b>
                    </span>
                  </Link>
                </li>
              ))}
              {!b.recent.length && <li className="py-2 text-sm text-mute">Nothing handed in yet.</li>}
            </ul>
          </section>
    ) },
    { id: "ielts-bands", label: "IELTS bands", icon: "🎓", body: (
        <section className="card space-y-4">
          <div>
            <h2 className="h2">IELTS bands</h2>
            <p className="text-sm text-mute">Average of each student&apos;s last 5 marked answers on the Writing and Speaking pages (tasks and free practice).</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-extrabold tracking-wide text-mute uppercase">
                  <th className="py-2 pr-3">Student</th>
                  <th className="py-2 pr-3">Answers</th>
                  <th className="py-2 pr-3">Writing</th>
                  <th className="py-2 pr-3">Speaking</th>
                  <th className="py-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {[...b.students].sort((a, c) => c.ieltsCount - a.ieltsCount).map((s) => (
                  <tr key={s.id}>
                    <td className="py-2 pr-3 font-semibold">{s.name}</td>
                    <td className="py-2 pr-3">{s.ieltsCount}</td>
                    <td className="py-2 pr-3 font-bold">{s.writing == null ? "–" : s.writing.toFixed(1)}</td>
                    <td className="py-2 pr-3 font-bold">{s.speaking == null ? "–" : s.speaking.toFixed(1)}</td>
                    <td className="py-2 text-right"><Link href={`/teacher/students/${s.id}`} className="btn-soft">Progress &amp; notes</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
    ) },
    { id: "study", label: "Study this week", icon: "📆", body: (
        <section className="card space-y-4">
          <div>
            <h2 className="h2">Study this week</h2>
            <p className="text-sm text-mute">Lessons, Writing, Speaking and Pig Talk since Monday, streaks and the latest level check.</p>
          </div>
          <PulseTable rows={b.pulse} />
        </section>
    ) },
  ];

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} wide />
      <main className="container-wide py-4 sm:py-5">
        <Workspace
          label="Class menu"
          pages={classPages(id, "dashboard")}
          sections={sections}
          head={
            <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <div>
                <h1 className="h1"><Link href={profile.role === "admin" ? "/admin/classes" : "/teacher"} className="mr-2 text-mute hover:text-ink" aria-label={profile.role === "admin" ? "Back to all classes" : "Back to my classes"}>←</Link>{b.cls.name} <span className={`badge align-middle text-white ${col.solid}`}>{b.cls.level}</span></h1>
                <p className="text-sm text-mute">{n} students · {b.tasks.length} tasks{b.cls.teacher ? ` · teacher ${b.cls.teacher}` : ""}</p>
              </div>
              <div className="flex flex-wrap gap-2">
              <Link href={`/teacher/classes/${id}#set-work`} className="btn btn-accent">+ Set work</Link>
              <a href={`/teacher/classes/${id}/dashboard/csv`} className="btn-soft">⬇ Marks (Excel/CSV)</a>
              </div>
            </header>
          }
        />
      </main>
    </>
  );
}
