import { dsatName } from "@/lib/class-course";
import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import EmailReminderCard from "@/components/EmailReminderCard";
import { requireRole } from "@/lib/auth";
import { loadReviewQueue } from "@/lib/review-queue";
import { firstName, levelColor, LEVELS, relTime, SKILL_COLOR, SKILL_LABEL } from "@/lib/format";
import { createClass } from "./actions";
import ClassCourseFields from "@/components/course/ClassCourseFields";
import Workspace, { Kpi, type PageLink, type Section } from "@/components/dash/Workspace";
import { mondayOf, studyWeeks } from "@/lib/report/types";
import HowToUse from "@/components/HowToUse";
import LessonReminder from "@/components/schedule/LessonReminder";
import { timetableLessons, type SessionRow } from "@/lib/course/timetable-data";
import PointsBoardCard from "@/components/points/PointsBoardCard";
import ActionForm from "@/components/ActionForm";
import { allRows, loadStudyLog, statsFromLog } from "@/lib/progress/study";
import SchoolCharts from "@/components/report/SchoolCharts";
import { classGlances, loadRegister } from "@/lib/report/load";
import { loadFees } from "@/lib/fees-data";
import { addToTotals, emptyTotals, vnd, vnToday } from "@/lib/fees";
import { courseOfLevel } from "@/lib/course/catalogue";

export const metadata = { title: "My classes" };

type Queue = {
  id: string;
  submitted_at: string;
  assignment_id: string;
  profiles: { full_name: string } | null;
  assignments: { title: string; skill: string; class_id: string } | null;
};

export default async function TeacherHome({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { supabase, profile, user } = await requireRole("teacher");
  // The admin (cô An) is also a teacher: by default she sees only the classes she teaches, like any teacher;
  // "All classes" shows every class she manages (Vu, 17 Dec 2026: one account, two views).
  const isAdmin = profile.role === "admin";
  const showAll = isAdmin && (await searchParams).view === "all";
  // Read at the same time as the rest, not after the page is drawn.
  const emailReminder = EmailReminderCard();
  const pointsBoard = PointsBoardCard();
  const reviewP = loadReviewQueue(supabase, user.id, 100);
  const [{ data: classes }, { data: queueRows, count: toMarkAll }, assignments, subs, { data: me }, { data: coRows }] = await Promise.all([
    supabase
      .from("classes")
      .select("id, name, level, description, join_code, teacher_id, class_members(count), assignments(count)")
      .order("created_at", { ascending: false }),
    supabase
      .from("submissions")
      .select("id, submitted_at, assignment_id, profiles(full_name), assignments!inner(title, skill, class_id)", { count: "exact" })
      .is("graded_at", null)
      .order("submitted_at", { ascending: true })
      .limit(400),
    allRows<{ id: string; class_id: string; title: string; skill: string; max_score: number; due_at: string | null; created_at: string }>((a, b) => supabase.from("assignments").select("id, class_id, title, skill, max_score, due_at, created_at").order("id").range(a, b)),
    allRows<{ assignment_id: string; student_id: string; score: number | null; graded_at: string | null }>((a, b) => supabase.from("submissions").select("assignment_id, student_id, score, graded_at").order("id").range(a, b)),
    supabase.from("profiles").select("can_create_classes").eq("id", profile.id).maybeSingle(),
    supabase.from("class_teachers").select("class_id, role").eq("teacher_id", profile.id),
  ]);
  // Classes the admin added this teacher to (not their own): show how they help there.
  const coRole = new Map((coRows ?? []).map((r) => [r.class_id as string, r.role as "full" | "marking"]));
  const canCreate = profile.role === "admin" || (me as { can_create_classes?: boolean } | null)?.can_create_classes !== false;

  const allClasses = classes ?? [];
  const mine = (c: { id: string; teacher_id: string | null }) => c.teacher_id === profile.id || coRole.has(c.id);
  const list = isAdmin && !showAll ? allClasses.filter(mine) : allClasses;
  const listIds = new Set(list.map((c) => c.id));
  const queueAll = ((queueRows ?? []) as unknown as Queue[]).filter((q) => !q.assignments || listIds.has(q.assignments.class_id));
  const queue = queueAll.slice(0, 8);
  const toMark = isAdmin && !showAll ? queueAll.length : (toMarkAll ?? 0);
  const ids = list.map((c) => c.id);
  // Who has been quiet for a week, what is overdue and which course each class studies (update 021), for "Needs you today".
  const [{ members, study, log }, { data: courseRows }, fees, reviewQueue, register, { sessionRows, taken }] = await Promise.all([
    (async () => {
      const { data } = ids.length ? await supabase.from("class_members").select("class_id, student_id, profiles(full_name)").in("class_id", ids) : { data: [] };
      const members = ((data ?? []) as unknown as { class_id: string; student_id: string; profiles: { full_name: string } | null }[]).map((m) => ({ class_id: m.class_id, student_id: m.student_id, name: m.profiles?.full_name || "Student" }));
      const everyone = [...new Set(members.map((m) => m.student_id))];
      const log = await loadStudyLog(supabase, everyone);
      return { members, log, study: statsFromLog(log, everyone) };
    })(),
    ids.length ? supabase.from("classes").select("id, course, course_request").in("id", ids).then((r) => (r.error ? supabase.from("classes").select("id, course").in("id", ids) : r)) : Promise.resolve({ data: [] as { id: string; course: string | null }[] }),
    loadFees(supabase, { classIds: ids }),
    reviewP,
    loadRegister(supabase, ids),
    // Lessons around today, for the reminder: two weeks back (registers to take) and the next 60 days.
    (async () => {
      if (!ids.length) return { sessionRows: [] as SessionRow[], taken: new Set<string>() };
      const at = (d: number) => new Date(Date.now() + d * 86_400_000).toISOString();
      const { data } = await supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place").in("class_id", ids).gte("starts_at", at(-14)).lte("starts_at", at(60)).order("starts_at").limit(1000);
      const sessionRows = (data ?? []) as SessionRow[];
      const past = sessionRows.filter((r) => Date.parse(r.starts_at) + r.minutes * 60_000 < Date.now()).map((r) => r.id);
      const { data: marks } = past.length ? await supabase.from("attendance").select("session_id, source").in("session_id", past).neq("source", "join") : { data: [] };
      return { sessionRows, taken: new Set(((marks ?? []) as { session_id: string }[]).map((m) => m.session_id)) };
    })(),
  ]);
  const toCheck = reviewQueue.length;
  const courseOf = new Map(((courseRows ?? []) as { id: string; course?: string | null }[]).map((c) => [c.id, c.course ?? null]));
  const requestOf = new Map(((courseRows ?? []) as { id: string; course_request?: string | null }[]).map((c) => [c.id, c.course_request ?? null]));
  const today = vnToday();
  const around = timetableLessons(list.map((c) => ({ id: c.id, name: c.name, course: courseOf.get(c.id) })), sessionRows, { light: true, partOnly: true });
  const registers = around.filter((l) => Date.parse(l.starts) + l.minutes * 60_000 < Date.now() && !taken.has(l.id) && members.some((m) => m.class_id === l.classId));
  const quietIn = (classId: string) =>
    members.filter((m) => m.class_id === classId && (() => {
      const last = study.get(m.student_id)?.lastDay;
      return !last || (Date.parse(today) - Date.parse(last)) / 86_400_000 >= 7;
    })()).length;
  const money = emptyTotals();
  for (const b of fees.bills) addToTotals(money, b, fees.payments, today);
  const quietTotal = list.reduce((t, c) => t + quietIn(c.id), 0);
  const students = list.reduce((t, c) => t + (c.class_members?.[0]?.count ?? 0), 0);
  const className = new Map(list.map((c) => [c.id, c.name]));

  // Completion: handed-in tasks / (tasks already due × students), per class
  const subCount = new Map<string, number>();
  for (const s of subs) subCount.set(s.assignment_id, (subCount.get(s.assignment_id) ?? 0) + 1);
  const completion = new Map<string, number | null>();
  for (const c of list) {
    const due = assignments.filter((a) => a.class_id === c.id && a.due_at && new Date(a.due_at).getTime() < Date.now());
    const n = c.class_members?.[0]?.count ?? 0;
    const handed = due.reduce((t, a) => t + (subCount.get(a.id) ?? 0), 0);
    completion.set(c.id, due.length && n ? Math.round((handed / (due.length * n)) * 100) : null);
  }

  const noClass = isAdmin && !showAll ? "You don't teach a class yet. Add yourself as a lead teacher in Manage classes, or open All classes." : canCreate ? "No classes yet. Create your first class below." : "No classes yet. The admin will add you to a class.";
  const glances = classGlances({ classes: list, members, tasks: assignments, subs, log, register });
  const pct = (of: number, n: number) => (n ? `${Math.round((of / n) * 100)}%` : "–");
  const dueAll = glances.filter((c) => c.handed != null);
  const handedAll = dueAll.length ? Math.round(dueAll.reduce((t, c) => t + c.handed! * c.students, 0) / Math.max(1, dueAll.reduce((t, c) => t + c.students, 0))) : null;
  const active = new Set(log.filter((r) => r.day >= mondayOf(today)).map((r) => r.student_id)).size;
  const people = new Set(members.map((m) => m.student_id)).size;
  const pages: PageLink[] = [
    { href: showAll ? "/teacher?view=all" : "/teacher", label: showAll ? "All classes" : "My classes", icon: "🏫", active: true },
    { href: `/teacher/timetable${showAll ? "?view=all" : ""}`, label: "Timetable", icon: "📅", badge: registers.length },
    { href: "/teacher/review", label: "AI marks to check", icon: "🎯", badge: toCheck },
    { href: "/teacher/fees", label: "Fees", icon: "💵", badge: money.overdueBills },
    { href: "/teacher/resources", label: "Resources", icon: "📘" },
    { href: "/teacher/bank", label: "Teaching bank", icon: "📚" },
    { href: "/teacher/posts", label: "Posts", icon: "✍️" },
  ];
  const sections: Section[] = [
    { id: "overview", label: "Overview", icon: "📊", body: (
      <>
        {emailReminder}
        <LessonReminder teacher lessons={around} registers={registers} href={`/teacher/timetable${showAll ? "?view=all" : ""}`} />
        <nav aria-label="My classes in numbers" className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6" data-needs-you>
          <Kpi label="To mark" value={toMark} sub={toMark ? "answers waiting for you" : "everything is marked"} href="#needs-marking" tone={toMark ? "warn" : ""} />
          <Kpi label="AI marks to check" value={toCheck} sub="the AI examiners disagreed" href="/teacher/review" tone={toCheck ? "warn" : ""} />
          <Kpi label="Studied this week" value={`${active}/${people}`} sub={`${pct(active, people)} of students`} href="#my-classes" />
          <Kpi label="Quiet for 7 days" value={quietTotal} sub="students to contact" href="#my-classes" tone={quietTotal ? "warn" : ""} />
          <Kpi label="Work handed in" value={handedAll == null ? "–" : `${handedAll}%`} sub="of work past its deadline" href="#my-classes" />
          {fees.enabled ? <Kpi label="Fees still to pay" value={vnd(money.owed)} sub={`${money.overdueBills} overdue bill${money.overdueBills === 1 ? "" : "s"}`} href="/teacher/fees" tone={money.overdueBills ? "warn" : ""} /> : <Kpi label="Tasks set" value={assignments.filter((a) => listIds.has(a.class_id)).length} sub="in these classes" href="#my-classes" />}
        </nav>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] [&>*]:min-w-0">
          {list.length > 0 ? <SchoolCharts classes={glances} today={today} weeks={studyWeeks(log, today, people)} /> : <p className="card text-mute">{noClass}</p>}
          <section className="card scroll-mt-24" id="needs-marking">
            <div className="flex items-center justify-between">
              <h2 className="h2">Needs marking</h2>
              <span className="badge bg-tang-500 text-ink">{toMark ?? 0}</span>
            </div>
            <ul className="dash-scroll mt-3 space-y-2" style={{ "--scroll": "430px" } as React.CSSProperties}>
              {((queue ?? []) as unknown as Queue[]).map((q) => (
                <li key={q.id}>
                  <Link href={`/teacher/assignments/${q.assignment_id}`} className="flex items-center gap-3 rounded-2xl bg-paper p-3 transition hover:bg-paper-2">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold ${SKILL_COLOR[q.assignments?.skill ?? "writing"][1]}`}>
                      {SKILL_LABEL[q.assignments?.skill ?? "writing"].slice(0, 2).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold">{q.profiles?.full_name}</span>
                      <span className="block truncate text-xs text-mute">{q.assignments?.title} · {className.get(q.assignments?.class_id ?? "")}</span>
                    </span>
                    <span className="text-xs font-semibold whitespace-nowrap text-mute">{relTime(q.submitted_at)}</span>
                  </Link>
                </li>
              ))}
              {!queue?.length && <li className="rounded-2xl bg-lime-100 p-3 text-sm font-semibold">All marked. Nice work! 🎉</li>}
            </ul>
          </section>
        </div>
      </>
    ) },
    { id: "my-classes", label: showAll ? "Every class" : "Class list", icon: "🏫", body: (
      <div id="classes">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((c) => {
                const col = levelColor(c.level);
                const pct = completion.get(c.id);
                return (
                  <Link key={c.id} href={`/teacher/classes/${c.id}`} className="group overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-0.5 ">
                    <div className={`flex items-center justify-between border-b border-line px-5 py-3 text-white ${col.solid}`}>
                      <span className="font-display text-2xl font-bold">{c.level}</span>
                      <span className="rounded-lg bg-white/90 px-2 py-0.5 text-sm font-bold text-ink" title="Class join code: students type it in Join a class">Code <span className="font-mono tracking-widest">{c.join_code}</span></span>
                    </div>
                    <div className="p-5">
                      <p className="font-display text-xl font-bold group-hover:text-brand-700">{c.name}</p>
                      {coRole.has(c.id) && (
                        <span className={`badge mt-1 ${coRole.get(c.id) === "marking" ? "bg-butter-100" : "bg-sky-100"}`} data-co-teacher>
                          {coRole.get(c.id) === "marking" ? "You are a teaching assistant" : "You are a lead teacher"}
                        </span>
                      )}
                      {c.description && <p className="mt-1 line-clamp-2 text-sm text-mute">{c.description}</p>}
                      <p className="mt-2 text-sm">
                        <span className="font-bold">Course:</span> {courseOf.get(c.id) ? courseOfLevel(courseOf.get(c.id)!)?.name ?? dsatName(courseOf.get(c.id)) ?? courseOf.get(c.id) : requestOf.get(c.id) === "NONE" ? <span className="text-mute">Other class (no course)</span> : requestOf.get(c.id) ? <span className="text-mute">{courseOfLevel(requestOf.get(c.id)!)?.name ?? dsatName(requestOf.get(c.id)) ?? requestOf.get(c.id)}, waiting for the school to confirm</span> : <span className="text-mute">not set yet</span>}
                      </p>
                      <p className="mt-2 text-sm font-semibold">
                        {c.class_members?.[0]?.count ?? 0} students · {c.assignments?.[0]?.count ?? 0} tasks
                        {quietIn(c.id) > 0 && <span className="text-tang-600"> · {quietIn(c.id)} quiet this week</span>}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-xs font-bold text-mute">
                        <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-paper-2">
                          <span className={`block h-full ${col.solid}`} style={{ width: `${pct ?? 0}%` }} />
                        </span>
                        {pct == null ? "No tasks due yet" : `${pct}% handed in`}
                      </div>
                    </div>
                  </Link>
                );
              })}
              {!list.length && <p className="card text-mute sm:col-span-2">{noClass}</p>}
            </div>
      </div>
    ) },
    ...(canCreate ? [{ id: "new", label: "New class", icon: "➕", body: (
        <ActionForm id="new-class" action={createClass} reset className="card grid scroll-mt-24 gap-4 sm:grid-cols-4 sm:items-end">
          <h2 className="h2 sm:col-span-4">Create a new class</h2>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="name">Class name</label>
            <input className="input" id="name" name="name" placeholder="e.g. B1 Evening · Cohort 2" required />
          </div>
          <ClassCourseFields levels={LEVELS} idPrefix="new" teacherNote={profile.role !== "admin"} />
          <button className="btn sm:col-start-4">Create class</button>
          <div className="sm:col-span-4">
            <label className="label" htmlFor="description">Description (optional)</label>
            <input className="input" id="description" name="description" placeholder="Schedule, goals of the course…" />
          </div>
        </ActionForm>
    ) }] : []),
    ...(pointsBoard ? [{ id: "points", label: "Points board", icon: "⭐", body: pointsBoard }] : []),
    { id: "guide", label: "How to use", icon: "🧭", body: <HowToUse role="teacher" open /> },
  ];

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} wide />
      <main className="container-wide py-4 sm:py-5">
        <Workspace
          label="Teacher menu"
          pages={pages}
          sections={sections}
          head={
            <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <div>
                <h1 className="h1">{showAll ? "All classes" : `Hello, ${firstName(profile.full_name)}!`}</h1>
                <p className="text-sm text-mute">{list.length} class{list.length === 1 ? "" : "es"} · {students} student{students === 1 ? "" : "s"}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
            {isAdmin && (
              <div className="flex flex-wrap items-center gap-2 text-sm" data-class-view>
                <Link href="/teacher" className={`chip ${showAll ? "" : "bg-ink text-white"}`} aria-current={showAll ? undefined : "page"}>Classes I teach ({allClasses.filter(mine).length})</Link>
                <Link href="/teacher?view=all" className={`chip ${showAll ? "bg-ink text-white" : ""}`} aria-current={showAll ? "page" : undefined}>All classes ({allClasses.length})</Link>
                <Link href="/admin/classes" className="font-semibold text-brand-700 underline">Manage classes and teachers →</Link>
              </div>
            )}
                {canCreate && <a href="#new-class" className="btn">+ New class</a>}
              </div>
            </header>
          }
        />
      </main>
    </>
  );
}
