import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { loadReviewQueue } from "@/lib/review-queue";
import { KIND_LABEL, postDate } from "@/lib/posts";
import { firstName, initials, relTime } from "@/lib/format";
import { setPublished, setTeacherStatus } from "./actions";
import Workspace, { type Section } from "@/components/dash/Workspace";
import AdminCharts, { type AdminReport } from "@/components/report/AdminCharts";
import { loadRegister } from "@/lib/report/load";
import { attendancePct, studyWeeks } from "@/lib/report/types";
import { vnDay } from "@/lib/pig/engine";
import HowToUse from "@/components/HowToUse";
import PointsBoardCard from "@/components/points/PointsBoardCard";
import ActionForm from "@/components/ActionForm";
import LevelChip from "@/components/LevelChip";
import { schoolReport } from "@/lib/school-report";
import { loadStudyLog } from "@/lib/progress/study";
import { loadFees } from "@/lib/fees-data";
import { addToTotals, billState, emptyTotals, lastMonths, receivedInMonth, vnd, vnToday } from "@/lib/fees";
import { courseOfLevel } from "@/lib/course/catalogue";
import { EVENT_ICON, plural, loadSchoolEvents } from "@/lib/school-calendar";
import { addDays } from "@/lib/schedule";

export const metadata = { title: "Overview" };

type Person = { id: string; full_name: string; bio: string | null; status: string; created_at: string };

export default async function AdminHome() {
  const { supabase, profile, user } = await requireRole("admin");
  // Nothing below needs the answer of another group, so all groups are asked at the same time.
  const firstLoad = Promise.all([
    loadReviewQueue(supabase, user.id, 100).then((x) => x.length),
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("topic", "course").eq("status", "new").then((r) => (r.error ? 0 : (r.count ?? 0))),
  ]);
  const countsLoad = Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "student").eq("status", "pending"),
    supabase.from("profiles").select("id, full_name, bio, status, created_at").eq("role", "teacher").eq("status", "pending").order("created_at", { ascending: false }),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "student").eq("status", "active").eq("is_test", false),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "teacher").eq("status", "active").eq("is_test", false),
    supabase.from("classes").select("id", { count: "exact", head: true }),
    supabase.from("posts").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("posts").select("id, kind, title, slug, created_at, published_at, profiles(full_name)").eq("published", false).order("created_at", { ascending: false }).limit(6),
    supabase.from("messages").select("id, name, topic, body, created_at").eq("handled", false).order("created_at", { ascending: false }).limit(4),
  ]);
  const activeLoad = Promise.resolve(supabase.from("profiles").select("id, full_name, created_at").eq("role", "student").eq("status", "active").eq("is_test", false)).then(async (r) => {
    const people = (r.data ?? []) as { id: string; full_name: string | null; created_at: string }[];
    return { people, log: await loadStudyLog(supabase, people.map((x) => x.id)) };
  });
  const pointsBoard = PointsBoardCard();
  const registerLoad = Promise.resolve(supabase.from("classes").select("id")).then((c) => loadRegister(supabase, ((c.data ?? []) as { id: string }[]).map((x) => x.id)));
  const today = vnToday();
  // The whole school today: classes, study this week and money, each read once.
  const [[toCheck, newRegs], [{ count: waitingStudents }, { data: pendingT }, { count: studentCount }, { count: teacherCount }, { count: classCount }, { count: liveCount }, { data: drafts }, { data: msgs }], { people, log }, report, fees, { data: courseRows }, weekEvents, register] = await Promise.all([
    firstLoad,
    countsLoad,
    activeLoad,
    schoolReport(supabase),
    loadFees(supabase),
    supabase.from("classes").select("id, course, course_request").then((r) => (r.error ? supabase.from("classes").select("id, course") : r)),
    loadSchoolEvents(supabase, today, addDays(today, 6), today),
    registerLoad,
  ]);
  const pending = (pendingT ?? []) as Person[];
  const first = firstName(profile.full_name);

  const courseList = (courseRows ?? []) as { id: string; course?: string | null; course_request?: string | null }[];
  const courseOf = new Map(courseList.map((c) => [c.id, c.course ?? null]));
  // Update 029: "Other class" is settled (no course on purpose); a teacher's course pick waits for the admin.
  const settledOther = new Set(courseList.filter((c) => !c.course && c.course_request === "NONE").map((c) => c.id));
  const coursePicks = courseList.filter((c) => !c.course && c.course_request && c.course_request !== "NONE").length;
  const todayEvents = weekEvents.filter((e) => e.day === today);
  const weekCount = (l: (typeof weekEvents)[number]["layer"]) => weekEvents.filter((e) => e.layer === l).length;
  const money = emptyTotals();
  for (const b of fees.bills) addToTotals(money, b, fees.payments, today);
  const owedByClass = new Map<string, { owed: number; overdue: number }>();
  const billCount = { paid: 0, partial: 0, due: 0, overdue: 0 };
  for (const b of fees.bills) {
    const st = billState(b, fees.payments, today);
    if (st !== "waived") billCount[st]++;
    const t = addToTotals(emptyTotals(), b, fees.payments, today);
    if (!b.class_id || !t.owed) continue;
    const was = owedByClass.get(b.class_id) ?? { owed: 0, overdue: 0 };
    owedByClass.set(b.class_id, { owed: was.owed + t.owed, overdue: was.overdue + t.overdue });
  }
  const className = new Map(report.classes.map((c) => [c.id, c.name]));
  const courseName = (id: string) => (courseOf.get(id) ? courseOfLevel(courseOf.get(id)!)?.short ?? courseOf.get(id)! : "");
  const paidFor = [...new Set(fees.bills.map((b) => b.class_id))];
  const school: AdminReport = {
    feesOn: fees.enabled, bills: billCount, owed: money.owed, overdue: money.overdue, students: studentCount ?? 0, teachers: teacherCount ?? 0,
    weeks: studyWeeks(log, today, people.length),
    months: lastMonths(6, today).map((month) => ({
      month,
      received: receivedInMonth(fees.bills, fees.payments, month),
      byClass: paidFor
        .map((id) => {
          const bills = fees.bills.filter((b) => b.class_id === id);
          const ids = new Set(bills.map((b) => b.id));
          return { name: (id && className.get(id)) || "Not in a class", amount: receivedInMonth(bills, fees.payments.filter((p) => ids.has(p.fee_id)), month) };
        })
        .filter((x) => x.amount > 0)
        .sort((x, y) => y.amount - x.amount),
      joined: people.filter((p) => vnDay(new Date(p.created_at)).startsWith(month)).map((p) => ({ id: p.id, name: p.full_name || "Student" })),
    })),
    classes: report.classes.map((c) => ({
      id: c.id, name: c.name, course: courseName(c.id), teachers: c.teachers.map((t) => t.name).filter(Boolean).join(", "), students: c.students, avg: c.avgPct, toMark: c.toMark, missing: c.missing, quiet: c.quiet,
      handed: c.expected ? Math.round((c.handedDue / c.expected) * 100) : null, here: attendancePct(register.filter((x) => x.class_id === c.id)), owed: owedByClass.get(c.id)?.owed ?? 0, overdue: owedByClass.get(c.id)?.overdue ?? 0,
    })),
  };
  const toMark = report.classes.reduce((t, c) => t + c.toMark, 0);
  const noCourse = report.classes.filter((c) => !courseOf.get(c.id) && !settledOther.has(c.id)).length - coursePicks;

  // One list of everything that waits on the admin, most urgent first; empty lines are left out.
  const todo: [number, string, string, string][] = [
    [newRegs, "new course registration", "Place in a class", "/admin/registrations"],
    [waitingStudents ?? 0, "student waiting for approval", "Review", "/admin/people#waiting-students"],
    [pending.length, "teacher application", "Review", "/admin/people#waiting-teachers"],
    [money.overdueBills, "overdue bill", "See fees", "/admin/fees"],
    [toCheck, "AI mark to check", "Check", "/teacher/review"],
    [toMark, "hand-in waiting for marking", "See classes", "/admin/report"],
    [drafts?.length ?? 0, "draft to review", "Open drafts", "/admin/posts?status=draft"],
    [msgs?.length ?? 0, "new message", "Open inbox", "/admin/messages"],
    [coursePicks, "teacher's course choice to confirm", "Confirm", "/admin/classes"],
    [Math.max(0, noCourse), "class with no course set", "Set course", "/admin/classes"],
  ];
  const todoNow = todo.filter(([n]) => n > 0);

  const counts: [string, number, string][] = [
    ["Students", studentCount ?? 0, "/admin/directory?tab=students"],
    ["Teachers", teacherCount ?? 0, "/admin/teachers"],
    ["Classes", classCount ?? 0, "/admin/classes"],
    ["Posts on the website", liveCount ?? 0, "/admin/posts?status=live"],
  ];

  const quick: [string, string, string][] = [
    ["/admin/posts/generate", "Make a lesson with AI", "✨"],
    ["/admin/posts/new?kind=news", "Write a News Lesson", "📰"],
    ["/admin/posts/new?kind=shoutout", "Add a Hall of Fame note", "⭐"],
    ["/admin/posts/new?kind=blog", "Write a study tip", "💡"],
    ["/admin/site#home", "Change the home page text", "✏️"],
    ["/admin/site#word", "Change the word of the week", "🔤"],
    ["/admin/progress", "See who studied this week", "📈"],
    ["/admin/game", "Check the Pig Talk board", "🐷"],
  ];

  const pointsCard = await pointsBoard;
  const needs = (
    <section className="card" data-needs-you>
      <h2 className="h2">{todoNow.length ? "Needs you today" : "Nothing waits on you today"}</h2>
      {todoNow.length > 0 ? (
        <ul className="dash-scroll mt-1 divide-y divide-line" style={{ "--scroll": "216px" } as React.CSSProperties}>
          {todoNow.map(([n, what, act, href]) => (
            <li key={what}>
              <Link href={href} className="group flex items-center gap-2.5 py-1.5 text-sm" title={act}>
                <span className="inline-flex min-w-7 justify-center rounded-full bg-tang-100 px-1.5 font-bold tabular-nums">{n}</span>
                <span className="min-w-0 flex-1 font-semibold group-hover:underline">{n === 1 ? what : what.replace(/^(new course registration|student|teacher application|overdue bill|AI mark|hand-in|draft|new message|teacher's course choice|class)/, (x) => (x === "class" ? "classes" : `${x}s`))}</span>
                <span className="text-mute" aria-hidden="true">›</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm text-mute">No registrations, approvals, overdue bills or drafts are waiting.</p>
      )}
    </section>
  );
  const todayCard = (
    <section className="card" data-week-panel>
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="h2">Today at school</h2>
        <Link href="/admin/calendar" className="text-sm font-bold text-brand-600 hover:underline">Calendar ›</Link>
      </div>
      {todayEvents.length ? (
        <ul className="dash-scroll mt-1 divide-y divide-line" style={{ "--scroll": "200px" } as React.CSSProperties}>
          {todayEvents.map((e) => (
            <li key={e.id} className="py-1.5 text-sm">
              <Link href={e.href} className={`font-semibold hover:underline ${e.warn ? "text-rose-500" : ""}`}><span aria-hidden className="mr-1">{EVENT_ICON[e.layer]}</span>{e.title}</Link>
              <span className="block text-xs text-mute">{e.sub}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm text-mute">No classes, homework, fees or requests today.</p>
      )}
      <p className="mt-2 text-xs font-semibold text-mute">
        Next 7 days: {plural(weekCount("classes"), "class session")} · {plural(weekCount("homework"), "homework day")} · {plural(weekCount("fees"), "fee day")} · {plural(weekCount("people"), "request or level check", "requests and level checks")}
      </p>
    </section>
  );
  const waiting = pending.length + (drafts?.length ?? 0) + (msgs?.length ?? 0);
  const sections: Section[] = [
    { id: "overview", label: "Overview", icon: "📊", body: <AdminCharts r={school} needs={needs} today={todayCard} /> },
    { id: "classes", label: "Classes", icon: "🏫", body: (
      <section className="card space-y-3" data-class-table>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="h2 text-2xl">Classes</h2>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/report" className="btn-soft">Full report →</Link>
            <Link href="/admin/classes" className="btn-soft">Manage →</Link>
          </div>
        </div>
        {report.classes.length === 0 ? (
          <p className="text-mute">No classes yet. Make one in Classes.</p>
        ) : (
          <div className="-mx-2 overflow-x-auto px-2">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs text-mute uppercase">
                <tr>
                  <th className="py-2 pr-3">Class</th>
                  <th className="py-2 pr-3">Course</th>
                  <th className="py-2 pr-3">Students</th>
                  <th className="py-2 pr-3">Handed in</th>
                  <th className="py-2 pr-3">To mark</th>
                  <th className="py-2 pr-3">Quiet 7 days</th>
                  <th className="py-2">Owed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {report.classes.map((c) => {
                  const course = courseOf.get(c.id);
                  const owedHere = owedByClass.get(c.id)?.owed ?? 0;
                  return (
                    <tr key={c.id}>
                      <td className="py-2 pr-3">
                        <Link href={`/teacher/classes/${c.id}`} className="font-bold underline-offset-2 hover:underline">{c.name}</Link>
                        <span className="ml-2 align-middle"><LevelChip level={c.level} /></span>
                      </td>
                      <td className="py-2 pr-3">{course ? courseOfLevel(course)?.short ?? course : <Link href="/admin/classes" className="font-bold text-tang-600">Set course</Link>}</td>
                      <td className="py-2 pr-3">{c.students}</td>
                      <td className="py-2 pr-3">{c.expected ? `${Math.round((c.handedDue / c.expected) * 100)}%` : "–"}</td>
                      <td className={`py-2 pr-3 ${c.toMark ? "font-bold" : ""}`}>{c.toMark}</td>
                      <td className={`py-2 pr-3 ${c.quiet.length ? "font-bold text-tang-600" : ""}`}>{c.quiet.length}</td>
                      <td className="py-2">{owedHere ? vnd(owedHere) : "–"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p className="text-xs text-mute">
          {counts.map(([label, n, href], i) => (
            <span key={label}>
              {i > 0 && " · "}
              <Link href={href} className="hover:underline">{n} {label.toLowerCase()}</Link>
            </span>
          ))}
        </p>
      </section>
    ) },
    { id: "approvals", label: "Approvals and messages", icon: "⏳", badge: waiting, body: (
      <>
      <div className="grid gap-3 xl:grid-cols-2">
        <section className="card space-y-4" id="teacher-applications">
          <h2 className="h2 text-2xl">Teacher applications</h2>
          {pending.length === 0 && <p className="text-mute">No applications waiting.</p>}
          {pending.map((t) => (
            <div key={t.id} className="rounded-2xl border border-line bg-paper p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-lilac-300 text-sm font-extrabold">{initials(t.full_name)}</span>
                <div>
                  <p className="font-bold">{t.full_name || "(no name)"}</p>
                  <p className="text-xs text-mute">Applied {relTime(t.created_at)}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 whitespace-pre-wrap">{t.bio || "No introduction."}</p>
              <div className="mt-4 flex gap-2">
                <ActionForm action={setTeacherStatus.bind(null, t.id, "active")}><button className="btn btn-lime min-h-9 px-4">Approve</button></ActionForm>
                <ActionForm action={setTeacherStatus.bind(null, t.id, "rejected")}><button className="btn-soft">Decline</button></ActionForm>
              </div>
            </div>
          ))}
        </section>

        <section className="card space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="h2 text-2xl">Drafts to review</h2>
            <Link href="/admin/posts?status=draft" className="btn-soft">All drafts →</Link>
          </div>
          <ul className="divide-y divide-line">
            {(drafts ?? []).map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-xs text-mute">
                    {KIND_LABEL[p.kind as keyof typeof KIND_LABEL] ?? p.kind} · {(p.profiles as unknown as { full_name: string } | null)?.full_name ?? "—"} · {postDate(p)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/admin/posts/${p.id}`} className="btn-soft">Edit</Link>
                  <ActionForm action={setPublished.bind(null, p.id, true)}><button className="btn min-h-9 px-4">Publish</button></ActionForm>
                </div>
              </li>
            ))}
            {!drafts?.length && <li className="py-3 text-mute">Nothing to review.</li>}
          </ul>
        </section>
      </div>

      <section className="card space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="h2 text-2xl">New messages</h2>
          <Link href="/admin/messages" className="btn-soft">Open inbox →</Link>
        </div>
        <ul className="divide-y divide-line">
          {(msgs ?? []).map((m) => (
            <li key={m.id} className="py-3">
              <p className="font-semibold">{m.name} <span className="text-xs font-normal text-mute">· {relTime(m.created_at)}</span></p>
              <p className="line-clamp-1 text-sm text-mute">{m.body}</p>
            </li>
          ))}
          {!msgs?.length && <li className="py-3 text-mute">No new messages.</li>}
        </ul>
      </section>
      </>
    ) },
    { id: "quick", label: "Quick actions", icon: "⚡", body: (
      <section className="card space-y-4">
        <h2 className="h2 text-2xl">Quick actions</h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {quick.map(([href, label, icon]) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-2 text-sm font-bold transition hover:bg-lime-300">
              <span className="text-xl" aria-hidden="true">{icon}</span> {label}
            </Link>
          ))}
        </div>
      </section>
    ) },
    ...(pointsCard ? [{ id: "points", label: "Points board", icon: "⭐", body: pointsCard }] : []),
    { id: "guide", label: "How to use", icon: "🧭", body: <HowToUse role="admin" open /> },
  ];
  return <Workspace label="Overview sections" side={false} sections={sections} head={<h1 className="h1">Hello, {first || "admin"}!</h1>} />;
}
