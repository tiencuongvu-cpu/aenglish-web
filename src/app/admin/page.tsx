import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { loadReviewQueue } from "@/lib/review-queue";
import { KIND_LABEL, postDate } from "@/lib/posts";
import { firstName, initials, relTime } from "@/lib/format";
import { setPublished, setTeacherStatus } from "./actions";
import HowToUse from "@/components/HowToUse";
import PointsBoardCard from "@/components/points/PointsBoardCard";
import ActionForm from "@/components/ActionForm";
import LevelChip from "@/components/LevelChip";
import { schoolReport } from "@/lib/school-report";
import { loadStudyStats } from "@/lib/progress/study";
import { loadFees } from "@/lib/fees-data";
import { addToTotals, emptyTotals, receivedInMonth, vnd, vnToday } from "@/lib/fees";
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
  const activeLoad = Promise.resolve(supabase.from("profiles").select("id").eq("role", "student").eq("status", "active").eq("is_test", false)).then(async (r) => {
    const ids = ((r.data ?? []) as { id: string }[]).map((x) => x.id);
    return { ids, study: await loadStudyStats(supabase, ids) };
  });
  const pointsBoard = PointsBoardCard();
  const today = vnToday();
  // The whole school today: classes, study this week and money, each read once.
  const [[toCheck, newRegs], [{ count: waitingStudents }, { data: pendingT }, { count: studentCount }, { count: teacherCount }, { count: classCount }, { count: liveCount }, { data: drafts }, { data: msgs }], { ids, study }, report, fees, { data: courseRows }, weekEvents] = await Promise.all([
    firstLoad,
    countsLoad,
    activeLoad,
    schoolReport(supabase),
    loadFees(supabase),
    supabase.from("classes").select("id, course, course_request").then((r) => (r.error ? supabase.from("classes").select("id, course") : r)),
    loadSchoolEvents(supabase, today, addDays(today, 6), today),
  ]);
  const pending = (pendingT ?? []) as Person[];
  const first = firstName(profile.full_name);

  const courseList = (courseRows ?? []) as { id: string; course?: string | null; course_request?: string | null }[];
  const courseOf = new Map(courseList.map((c) => [c.id, c.course ?? null]));
  // Update 029: "Other class" is settled (no course on purpose); a teacher's course pick waits for the admin.
  const settledOther = new Set(courseList.filter((c) => !c.course && c.course_request === "NONE").map((c) => c.id));
  const coursePicks = courseList.filter((c) => !c.course && c.course_request && c.course_request !== "NONE").length;
  const studiedWeek = ids.filter((id) => study.get(id)?.weekDays.some(Boolean)).length;
  const todayEvents = weekEvents.filter((e) => e.day === today);
  const weekCount = (l: (typeof weekEvents)[number]["layer"]) => weekEvents.filter((e) => e.layer === l).length;
  const money = emptyTotals();
  for (const b of fees.bills) addToTotals(money, b, fees.payments, today);
  const owedByClass = new Map<string, number>();
  for (const b of fees.bills) {
    const t = addToTotals(emptyTotals(), b, fees.payments, today);
    if (b.class_id && t.owed) owedByClass.set(b.class_id, (owedByClass.get(b.class_id) ?? 0) + t.owed);
  }
  const thisMonth = receivedInMonth(fees.bills, fees.payments, today.slice(0, 7));
  const handed = report.classes.reduce((t, c) => t + c.handedDue, 0);
  const expected = report.classes.reduce((t, c) => t + c.expected, 0);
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

  const tiles: [string, string, string, string][] = [
    ["Studied this week", `${studiedWeek}/${ids.length}`, "bg-lime-100", "/admin/progress"],
    ["Homework handed in", expected ? `${Math.round((handed / expected) * 100)}%` : "No deadlines yet", "bg-sky-100", "/admin/report"],
    ["Received this month", fees.enabled ? vnd(thisMonth) : "Not on yet", "bg-butter-100", "/admin/fees"],
    ["Owed (overdue)", fees.enabled ? `${vnd(money.owed)} (${vnd(money.overdue)})` : "Not on yet", money.overdue ? "bg-rose-100" : "bg-white", "/admin/fees"],
  ];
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

  return (
    <>
      <div>
        <p className="eyebrow">Aenglish admin</p>
        <h1 className="h1 mt-2">Hello, {first || "admin"}!</h1>
        <p className="mt-2 text-mute">The whole school today: what waits on you, how classes are doing and the money. The menu has everything else.</p>
      </div>

      <section className="card-pop space-y-3" data-needs-you>
        <h2 className="h2 text-2xl">{todoNow.length ? "Needs you today" : "Nothing waits on you today"}</h2>
        {todoNow.length > 0 ? (
          <ul className="divide-y divide-line">
            {todoNow.map(([n, what, act, href]) => (
              <li key={what} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                <span className="font-bold">
                  <span className="mr-2 inline-flex min-w-8 justify-center rounded-full bg-tang-100 px-2 py-0.5 font-display text-lg">{n}</span>
                  {what}
                  {n === 1 ? "" : "s"}
                </span>
                <Link href={href} className="btn-soft">{act} →</Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-mute">No registrations, approvals, overdue bills or drafts are waiting.</p>
        )}
      </section>

      <section className="card space-y-3" data-week-panel>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="h2 text-2xl">🗓️ Today at school</h2>
          <Link href="/admin/calendar" className="btn-soft">School calendar →</Link>
        </div>
        {todayEvents.length ? (
          <ul className="divide-y divide-line">
            {todayEvents.slice(0, 8).map((e) => (
              <li key={e.id} className="flex flex-wrap items-baseline justify-between gap-2 py-2">
                <Link href={e.href} className={`font-bold hover:underline ${e.warn ? "text-rose-500" : ""}`}>
                  <span aria-hidden className="mr-1">{EVENT_ICON[e.layer]}</span>
                  {e.title}
                </Link>
                <span className="text-sm text-mute">{e.sub}</span>
              </li>
            ))}
            {todayEvents.length > 8 && <li className="py-2 text-sm text-mute">and {todayEvents.length - 8} more on the calendar.</li>}
          </ul>
        ) : (
          <p className="text-mute">No classes, homework, fees or requests today.</p>
        )}
        <p className="text-sm font-semibold text-mute">
          Next 7 days: {plural(weekCount("classes"), "class session")} · {plural(weekCount("homework"), "homework day")} · {plural(weekCount("fees"), "fee day")} · {plural(weekCount("people"), "request or level check", "requests and level checks")}
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2" data-people-panel>
        <div className="card space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="h2 text-2xl">🧑‍🏫 Teachers</h2>
            <span className="font-display text-3xl font-bold">{teacherCount ?? 0}</span>
          </div>
          <p className="text-sm text-mute">{pending.length ? `${pending.length} waiting for your approval.` : "Nobody waiting."} New teachers apply at aenglish.online/teach, or you add them yourself.</p>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/teachers" className="btn-soft">Teachers list →</Link>
            <Link href="/admin/teachers#add-teacher" className="btn-soft">+ Add a teacher</Link>
            {pending.length > 0 && <Link href="/admin/people#waiting-teachers" className="btn btn-accent">Approve ({pending.length})</Link>}
          </div>
        </div>
        <div className="card space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="h2 text-2xl">🎒 Students</h2>
            <span className="font-display text-3xl font-bold">{studentCount ?? 0}</span>
          </div>
          <p className="text-sm text-mute">{waitingStudents ? `${waitingStudents} waiting for your approval.` : "Nobody waiting."} {studiedWeek} of {ids.length} studied this week.</p>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/directory?tab=students" className="btn-soft">Students list →</Link>
            <Link href="/admin/progress" className="btn-soft">Who studied</Link>
            {(waitingStudents ?? 0) > 0 && <Link href="/admin/people#waiting-students" className="btn btn-accent">Approve ({waitingStudents})</Link>}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4" data-school-today>
        {tiles.map(([label, n, bg, href]) => (
          <Link key={label} href={href} className={`rounded-3xl border border-line p-4 transition hover:-translate-y-0.5 ${bg}`}>
            <p className="text-xs font-bold text-mute">{label}</p>
            <p className="mt-1 font-display text-2xl font-bold break-words sm:text-3xl">{n}</p>
          </Link>
        ))}
      </div>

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
                  const owedHere = owedByClass.get(c.id) ?? 0;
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

      <section className="card space-y-4">
        <h2 className="h2 text-2xl">Quick actions</h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {quick.map(([href, label, icon]) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3 font-bold transition hover:bg-lime-300">
              <span className="text-xl" aria-hidden="true">{icon}</span> {label}
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-8 xl:grid-cols-2">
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
      {pointsBoard}
      <HowToUse role="admin" />
    </>
  );
}
