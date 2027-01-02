import { andList, SERIES } from "@/lib/course/series";
import Link from "next/link";
import PlacementCard from "@/components/placement/PlacementCard";
import { placementLine, placementsOf } from "@/lib/placement/store";
import { resultHref } from "@/lib/placement/types";
import { coursesStarted, courseTitle, statusFromRows, type Row as CourseRow } from "@/lib/course/certificate";
import { byCourseOrder, isCourseCode, type CourseCode, dsatName } from "@/lib/class-course";
import { isPlanTask, todayLine } from "@/lib/course/homework-plan";
import AppHeader from "@/components/AppHeader";
import EmailReminderCard from "@/components/EmailReminderCard";
import JoinClassForm from "@/components/JoinClassForm";
import { PigFace, PlayPigButton } from "@/components/pig/PigLauncher";
import { stageOf } from "@/lib/pig/engine";
import Workspace, { Kpi, type PageLink, type Section } from "@/components/dash/Workspace";
import LinkColumns from "@/components/dash/LinkColumns";
import { owed, vnd } from "@/lib/fees";
import { addDays, asSkill, longDay, mondayOf, SKILL_HEX } from "@/lib/report/types";
import { vnDay } from "@/lib/pig/engine";

import { publishedPosts } from "@/lib/content/cache";
import { requireRole } from "@/lib/auth";
import { firstName, fmtDate, levelsCovered, relTime, SKILL_COLOR, SKILL_LABEL, youtubeEmbed } from "@/lib/format";
import type { Post } from "@/lib/posts";
import { getPrompt, TASK1, TASK2 } from "@/lib/writing";
import { setTitle } from "@/lib/speaking";
import ProgressSummaryCard from "@/components/ProgressSummaryCard";
import type { ProgressSummary } from "@/lib/progress/summary";
import { refreshMySummary } from "./summary-actions";
import { loadCustomIelts } from "@/lib/ielts-custom";
import LevelSync from "@/components/progress/LevelSync";
import { LessonResultsList, StudyWeekCard } from "@/components/progress/StudyCards";
import StudentCharts from "@/components/report/StudentCharts";
import { loadStudentReport } from "@/lib/report/load";
import { loadRecords } from "@/lib/report/records";
import RecordCharts from "@/components/report/RecordCharts";
import { loadBandSeries } from "@/lib/progress/bands";
import WelcomeCard from "@/components/course/WelcomeCard";
import { startSteps } from "@/lib/course/welcome";
import LessonReminder from "@/components/schedule/LessonReminder";
import DayByDay from "@/components/schedule/DayByDay";
import TimetableList from "@/components/schedule/TimetableList";
import TimetableView from "@/components/schedule/TimetableView";
import { timetableLessons, type SessionRow } from "@/lib/course/timetable-data";
import { vnParts } from "@/lib/schedule";
import NextLesson from "@/components/schedule/NextLesson";
import BadgesCard from "@/components/progress/Badges";
import WeeklyEmailCard from "@/components/student/WeeklyEmailCard";
import NoticesCard from "@/components/student/NoticesCard";
import ParentDetailsForm, { ParentSavedNote } from "@/components/student/ParentDetailsForm";
import { loadParentState, showPhone } from "@/lib/parent-details";
import { loadAchievements } from "@/lib/progress/badges";
import HowToUse from "@/components/HowToUse";
import ActionForm from "@/components/ActionForm";
import StudentFees from "@/components/fees/StudentFees";
import PointsCard from "@/components/points/PointsCard";
import PointsBoard from "@/components/points/PointsBoard";
import { loadFees } from "@/lib/fees-data";
import { loadBoard, loadPoints } from "@/lib/points-data";
import { getSettings } from "@/lib/content/settings";
import { getPricing } from "@/lib/course/pricing-server";
import { courseOfLevel } from "@/lib/course/catalogue";
import { CourseNudge, NewForYou, newLessons } from "@/components/student/NewForYou";
import PickedForYou from "@/components/student/PickedForYou";
import AssessmentList, { ScaleNote } from "@/components/assess/AssessmentList";
import type { EntryRow } from "@/lib/assessment-entries";
import ClassCourseMaterials from "@/components/classes/ClassCourseMaterials";
import CourseGuide from "@/components/CourseGuide";
import { recommend } from "@/lib/recommend";

export const metadata = { title: "My dashboard" };

type Cls = { id: string; name: string; level: string; description: string; course?: string | null };
type Tab = "today" | "timetable" | "practice" | "progress" | "work";
const TABS: [Tab, string, string][] = [
  ["today", "Today", "📅"],
  ["timetable", "Timetable", "🗓️"],
  ["practice", "Practice", "🎯"],
  ["progress", "Progress", "📈"],
  ["work", "My work", "📂"],
];
type Board = { student_id: string; display_name: string; submitted: number; avg_pct: number | null };

/** Monday of the week (Vietnam time) as YYYY-MM-DD. */
function weekKey(d: Date) {
  const vn = new Date(d.getTime() + 7 * 3600_000);
  const day = (vn.getUTCDay() + 6) % 7;
  vn.setUTCDate(vn.getUTCDate() - day);
  return vn.toISOString().slice(0, 10);
}

function greeting() {
  const h = (new Date().getUTCHours() + 7) % 24;
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export default async function StudentHome({ searchParams }: { searchParams: Promise<{ tab?: string; course?: string }> }) {
  const { supabase, user, profile } = await requireRole("student", { allowPending: true });
  // Waiting for approval (Vu, 17 Dec 2026): the free part of the dashboard now; class, marking and courses after approval.
  const waitingApproval = profile.status === "pending";
  const customIelts = loadCustomIelts(); // needed only for the titles below, so it loads alongside the rest
  const sp = await searchParams;
  const tab: Tab = TABS.some(([t]) => t === sp.tab) ? (sp.tab as Tab) : "today";

  // Everything that only needs the student's id starts at once, alongside the class list.
  const mine = Promise.all([
    supabase.from("submissions").select("assignment_id, score, feedback, graded_at, submitted_at, text_answer").eq("student_id", user.id),
    publishedPosts().then((all) => ({ data: all.filter((p) => p.kind === "news") })),
    supabase.from("pig_pens").select("pig_name, kg, streak, talks").eq("student_id", user.id).maybeSingle(),
    supabase.from("writing_attempts").select("id, task, prompt_id, overall, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(3),
    supabase.from("speaking_attempts").select("id, mode, set_id, overall, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(3),
    supabase.from("progress_summaries").select("summary, engine, updated_at").eq("student_id", user.id).maybeSingle(),
    supabase.from("student_notes").select("id, kind, body, author_name, created_at").eq("student_id", user.id).order("created_at", { ascending: false }).limit(6),
  ]);
  // The teacher's assessment forms (migration 032); empty until that update has run.
  const assessed = supabase.from("assessment_entries").select("*").eq("student_id", user.id).eq("shared", true).order("updated_at", { ascending: false }).limit(4).then((r) => (r.error ? [] : ((r.data ?? []) as EntryRow[])));
  const bandSeries = loadBandSeries(supabase, user.id);
  // Fee notices and Aenglish points (migrations 017 and 020); each comes back empty until its update has run.
  const feesAndPoints = Promise.all([loadFees(supabase, { studentId: user.id }), loadPoints(supabase), loadBoard(supabase, "month", 5), getSettings()]);
  const liveReport = tab === "progress" ? loadStudentReport(supabase, user.id) : null;
  const records = tab === "progress" ? loadRecords(supabase, user.id) : null;
  const study = loadAchievements(supabase, user.id);
  const parentInfo = loadParentState(supabase, user.id);
  const myPlacements = placementsOf(supabase, user.id, 10);
  // These cards read their own data. Starting them here (not when the page is drawn, after everything else)
  // saves several trips to the database one after the other.
  const emailReminder = EmailReminderCard();
  const weeklyEmail = tab === "work" ? WeeklyEmailCard() : null;
  const notices = tab === "work" ? NoticesCard() : null;

  const { data: memberships } = await supabase.from("class_members").select("classes(*)").eq("student_id", user.id);
  const allClasses = (memberships ?? []).map((m) => m.classes as unknown as Cls | null).filter((c): c is Cls => !!c);
  // Several courses (Vu, 17 Dec 2026): one dashboard for all of them, with a filter for one course at a time.
  const myCourses = [...new Set(allClasses.flatMap((c) => (isCourseCode(c.course) ? [c.course] : [])))].sort(byCourseOrder);
  const courseFilter = myCourses.length > 1 && sp.course && myCourses.includes(sp.course.toUpperCase() as CourseCode) ? sp.course.toUpperCase() : null;
  const classes = courseFilter ? allClasses.filter((c) => c.course === courseFilter) : allClasses;
  const classIds = allClasses.map((c) => c.id);
  const shownIds = new Set(classes.map((c) => c.id));
  const nextLesson = NextLesson({ userId: user.id, classes });

  const [[{ data: assignments }, { data: materials }, board, { data: sessionRows }], [{ data: subs }, { data: latest }, { data: pigRow }, { data: writingRows }, { data: speakingRows }, { data: summaryRow }, { data: noteRows }]] =
    await Promise.all([
      Promise.all([
        classIds.length
          ? supabase.from("assignments").select("*").in("class_id", classIds).order("due_at", { ascending: true, nullsFirst: false })
          : Promise.resolve({ data: [] as never[] }),
        classIds.length
          ? supabase.from("materials").select("*").in("class_id", classIds).order("created_at", { ascending: false })
          : Promise.resolve({ data: [] as never[] }),
        classes.length ? supabase.rpc("class_leaderboard", { cid: classes[0].id }) : Promise.resolve({ data: null, error: null }),
        classIds.length
          ? supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place").in("class_id", classIds).order("starts_at").limit(1000)
          : Promise.resolve({ data: [] as never[] }),
      ]),
      mine,
    ]);
  const parent = await parentInfo;
  const [[{ stats, input: totals, badges, words, latestLevel: levelCheck, lessons }], [fees, myPoints, pointsBoard, settings], placements] = await Promise.all([Promise.all([study, customIelts]), feesAndPoints, myPlacements]);
  const lastPlacement = placements.find((r) => r.result) ?? null;
  const pig = pigRow as { pig_name: string; kg: number; streak: number; talks: number } | null;
  const writing = (writingRows ?? []) as { id: string; task: number; prompt_id: string; overall: number; created_at: string }[];
  const speaking = (speakingRows ?? []) as { id: string; mode: string; set_id: string; overall: number; created_at: string }[];
  const notes = (noteRows ?? []) as { id: string; kind: string; body: string; author_name: string; created_at: string }[];

  const subBy = new Map((subs ?? []).map((s) => [s.assignment_id, s]));
  const shownMaterials = (materials ?? []).filter((m) => shownIds.has(m.class_id));
  const filePaths = shownMaterials.filter((m) => m.storage_path).map((m) => m.storage_path as string);
  const signed = new Map<string, string>();
  if (filePaths.length) {
    const { data } = await supabase.storage.from("materials").createSignedUrls(filePaths, 3600);
    data?.forEach((d) => d.path && d.signedUrl && signed.set(d.path, d.signedUrl));
  }

  const everything = assignments ?? [];
  const all = everything.filter((a) => shownIds.has(a.class_id));
  const now = Date.now();
  // Course homework is set for the whole course at once: count only what is due within 8 days (or handed in).
  const current = all.filter((a) => subBy.has(a.id) || !a.due_at || new Date(a.due_at).getTime() <= now + 8 * 86_400_000);
  // A course-homework unit is handed in at its first checked exercise; it stays on "To do" until every exercise is done.
  const inProgress = (a: (typeof all)[number]) => {
    const s = subBy.get(a.id);
    if (!s || s.graded_at || a.ielts_kind !== "lesson" || !isPlanTask(a.instructions)) return null;
    const m = /Exercises checked: (\d+) of (\d+)/.exec(String(s.text_answer ?? ""));
    return m && !/\(all done\)/.test(String(s.text_answer ?? "")) ? `${m[1]} of ${m[2]} exercises done` : null;
  };
  const dueSoon = (a: (typeof all)[number]) => !a.due_at || new Date(a.due_at).getTime() <= now + 8 * 86_400_000;
  const todo = all.filter((a) => !subBy.has(a.id) || inProgress(a));
  // What the counts say: a course set for months ahead is not "40 tasks to do" today.
  const todoNow = todo.filter(dueSoon);
  const done = all.length - todo.length;
  const homeworkToday = all.map((a) => ({ a, line: todayLine(a.instructions) })).filter((t): t is { a: typeof t.a; line: string } => !!t.line);
  // The class timetable, if the teacher made one: its own tab, and a reminder on the first page.
  const timetable = timetableLessons(classes, ((sessionRows ?? []) as SessionRow[]).filter((r) => shownIds.has(r.class_id)));
  const graded = all
    .filter((a) => subBy.get(a.id)?.score != null)
    .map((a) => ({ a, s: subBy.get(a.id)!, pct: Math.round((Number(subBy.get(a.id)!.score) / Number(a.max_score)) * 100) }))
    .sort((x, y) => String(x.a.due_at ?? x.s.graded_at).localeCompare(String(y.a.due_at ?? y.s.graded_at)));
  const avg = graded.length ? Math.round(graded.reduce((t, g) => t + g.pct, 0) / graded.length) : null;
  const points = done * 50 + graded.reduce((t, g) => t + g.pct, 0);

  // Weekly streak: consecutive weeks (up to this week) with at least one task handed in
  const weeks = new Set((subs ?? []).map((s) => weekKey(new Date(s.submitted_at))));
  let streak = 0;
  const cursor = new Date();
  if (!weeks.has(weekKey(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 7);
  while (weeks.has(weekKey(cursor))) {
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 7);
  }

  const leaderboard = ((board.data as Board[] | null) ?? [])
    .sort((a, b) => (b.avg_pct ?? -1) - (a.avg_pct ?? -1) || b.submitted - a.submitted);
  const myRank = leaderboard.findIndex((b) => b.student_id === user.id) + 1;

  const feedback = [...graded].reverse().filter((g) => g.s.feedback).slice(0, 3);
  const news = (latest as Post[] | null) ?? [];
  const lesson = news[0];

  // Handed-in tasks, newest first, for "My tasks" at the top of the dashboard.
  const handedIn = all
    .filter((a) => subBy.has(a.id) && !inProgress(a))
    .map((a) => ({ a, s: subBy.get(a.id)! }))
    .sort((x, y) => String(y.s.graded_at ?? y.s.submitted_at).localeCompare(String(x.s.graded_at ?? x.s.submitted_at)));
  const waiting = handedIn.filter((h) => !h.s.graded_at && h.a.ielts_kind !== "lesson").length;

  // "Today": a lesson to study (not started yet, at the student's level if known).
  const started = new Set(lessons.map((l) => l.slug));
  const fresh = news.filter((p) => !started.has(p.slug));
  // The level from the latest level check, or else the lowest level of the student's class.
  const myLevel = levelCheck?.level?.toUpperCase() ?? levelsCovered(classes[0]?.level)[0];
  // The course they worked on most recently; otherwise the Core English book for their level.
  const courseLevel = coursesStarted(lessons)[0] ?? (myLevel && ["A1", "A2", "B1", "B2", "C1", "C2"].includes(myLevel) ? myLevel : null);
  const courseCards = myCourses.map((code) => {
    const ids = new Set(allClasses.filter((c) => c.course === code).map((c) => c.id));
    const work = everything.filter((a) => ids.has(a.class_id));
    return {
      code,
      status: statusFromRows(lessons as CourseRow[], code),
      todo: work.filter((a) => !subBy.has(a.id) && dueSoon(a)).length,
      today: work.filter((a) => !!todayLine(a.instructions)).length,
      classNames: allClasses.filter((c) => ids.has(c.id)).map((c) => c.name),
    };
  });
  const suggested = (myLevel && fresh.find((p) => levelsCovered(p.level).includes(myLevel))) || fresh[0] || lesson || null;
  // Free lessons not finished yet ("New for you"); each counts for points once, because lesson_results has one row per lesson.
  const pricing = await getPricing();
  const forYou = newLessons(news, lessons, myLevel);
  const lessonsFinished = lessons.filter((l) => l.all_parts > 0 && l.done_parts >= l.all_parts).length;
  const todayBadge = todoNow.length + (classes.length ? 0 : forYou.newCount);
  const recs = recommend({
    level: myLevel,
    levelDate: levelCheck ? new Date((levelCheck as { taken_at?: string }).taken_at ?? Date.now()).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "Asia/Ho_Chi_Minh" }) : null,
    lessons,
    bands: await bandSeries,
    posts: news,
    course: classes.find((c) => c.course)?.course ?? null,
    member: !waitingApproval,
    shown: [...(classes.length ? [] : forYou.list.map((x) => x.p.slug)), ...(suggested ? [suggested.slug] : [])],
  });

  // A new course starts with its own page: the card stays until the steps are done or two units are finished.
  const emailCard = await emailReminder;
  const welcomes = (waitingApproval ? [] : classes).flatMap((c) => {
    const card = courseCards.find((x) => x.code === c.course);
    if (!card || card.status.doneUnits >= 2) return [];
    const steps = startSteps(card.code, {
      email: !emailCard,
      details: parent.state.paid ? parent.state.complete : null,
      levelCheck: !!levelCheck,
      words: words.total,
      handedIn: everything.filter((a) => a.class_id === c.id && subBy.has(a.id)).length,
      lessons: lessons.map((l) => l.slug),
    });
    const ok = steps.filter((x) => x.done).length;
    return ok < steps.length ? [{ id: c.id, name: courseOfLevel(card.code)?.name ?? c.name, ok, all: steps.length }] : [];
  });

  const assessedRows = await assessed;
  const withCourse = courseFilter ? `&course=${courseFilter}` : "";
  const pages: PageLink[] = TABS.filter(([t]) => t !== "timetable" || timetable.length > 0 || tab === t).map(([t, label, icon]) => ({ href: t === "today" && !withCourse ? "/student" : `/student?tab=${t}${withCourse}`, label, icon, active: t === tab, badge: t === "today" ? todayBadge : null }));
  const week7 = stats.weekDays.map((n, i) => ({ day: addDays(mondayOf(vnDay()), i), n: Number(n) }));
  const part = (on: unknown, id: string, label: string, icon: string, body: () => React.ReactNode, badge?: number | null): Section[] => (on ? [{ id, label, icon, badge, body: body() }] : []);
  let sections: Section[] = [];

  if (tab === "today") {
    const openBills = fees.enabled ? fees.bills.filter((b) => owed(b, fees.payments) > 0) : [];
    const toPay = openBills.reduce((t, b) => t + owed(b, fees.payments), 0);
    sections = [
      ...part(true, "overview", "Overview", "🏠", () => (
        <>
          {emailCard}
          {welcomes.map((w) => <WelcomeCard key={w.id} href={`/welcome/${w.id}`} course={w.name} done={w.ok} total={w.all} />)}
          <LessonReminder lessons={timetable} plan href={`/student?tab=timetable${withCourse}`} />
          <nav aria-label="My progress in numbers" className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6" data-progress-strip>
            {classes.length > 0 ? <Kpi label="Tasks to do" value={todoNow.length} sub={waiting ? `${waiting} waiting for marking` : `${done} of ${current.length} handed in`} href="#my-tasks" tone={todo.some((a) => a.due_at && new Date(a.due_at).getTime() < now) ? "warn" : ""} /> : <Kpi label="New lessons" value={forYou.newCount} sub="free, with points" href="#for-you" />}
            <Kpi label="Study streak" value={`${stats.streak} day${stats.streak === 1 ? "" : "s"}`} sub={stats.today ? "✓ you studied today" : "study today to keep going"} href="/student?tab=progress#report=study" />
            <Kpi label="Average mark" value={avg == null ? "–" : `${avg}%`} sub={`in ${graded.length} marked task${graded.length === 1 ? "" : "s"}`} href="/student?tab=progress#report=marks" />
            <Kpi label="IELTS answers marked" value={totals.writing + totals.speaking} sub="see my bands" href="/student?tab=progress#report=ielts" />
            <Kpi label="Words to review" value={words.due} sub={words.total ? `${words.total} saved` : "save words from lessons"} href="/student/words" />
            {toPay > 0 ? <Kpi label="Fees to pay" value={vnd(toPay)} sub="how to pay" href="#my-fees" tone="warn" /> : <Kpi label="Lessons" value={lessons.length} sub={`${lessonsFinished} finished`} href="/student?tab=progress#report=lessons" />}
          </nav>
          <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-[1.25fr_1fr_1fr] [&>*]:min-w-0" id="today" data-today>
            <section className="card space-y-3">
              {classes.length > 0 ? (
                <>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="h2">To do</h2>
                    <a href="#my-tasks" className="text-sm font-bold text-brand-600 hover:underline">{todo.length > 5 ? `All ${todo.length}` : "All my tasks"} ›</a>
                  </div>
                  {homeworkToday.length > 0 && (
                    <div className="rounded-xl bg-lime-100 p-3 text-sm" data-homework-today>
                      <p className="text-xs font-extrabold">Today&apos;s homework</p>
                      {homeworkToday.map(({ a, line }) => (
                        <Link key={a.id} href={`/student/assignments/${a.id}`} className="mt-0.5 block leading-5 hover:underline">
                          <b>{a.title.replace(/^Weeks? [\d–]+ · /, "")}:</b> {line}
                        </Link>
                      ))}
                    </div>
                  )}
                  <ul className="divide-y divide-line">
                    {todo.slice(0, 5).map((a) => {
                      const late = !!a.due_at && new Date(a.due_at).getTime() < now;
                      return (
                        <li key={a.id}>
                          <Link href={`/student/assignments/${a.id}`} className="flex items-center gap-3 py-2 hover:text-brand-700" data-task-now>
                            <span className={`badge shrink-0 ${SKILL_COLOR[a.skill][1]}`}>{SKILL_LABEL[a.skill]}</span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-bold">{a.title}</span>
                              {inProgress(a) && <span className="block text-xs text-mute">{inProgress(a)}</span>}
                            </span>
                            {a.due_at && <span className={`shrink-0 text-xs font-bold ${late ? "text-rose-500" : "text-mute"}`}>{late ? `Late · ${relTime(a.due_at)}` : `Due ${relTime(a.due_at)}`}</span>}
                          </Link>
                        </li>
                      );
                    })}
                    {!todo.length && <li className="rounded-xl bg-lime-100 p-3 text-sm font-semibold">Nothing to do right now. Great job! 🎉</li>}
                  </ul>
                </>
              ) : (
                <>
                  <h2 className="h2">Start here</h2>
                  <ul className="divide-y divide-line text-sm">
                    <li><Link href={lastPlacement ? resultHref(lastPlacement.id) : "/level-test"} className="flex justify-between gap-3 py-2 font-bold hover:text-brand-700"><span>🎓 {lastPlacement ? placementLine(lastPlacement) : levelCheck ? `Your level: ${levelCheck.level}` : "Find your level"}</span><span aria-hidden="true">›</span></Link></li>
                    <li><a href="#for-you" className="flex justify-between gap-3 py-2 font-bold hover:text-brand-700"><span>📰 News Lessons picked for you</span><span aria-hidden="true">›</span></a></li>
                    <li><Link href="/student?tab=practice" className="flex justify-between gap-3 py-2 font-bold hover:text-brand-700"><span>🎯 IELTS practice, tests and games</span><span aria-hidden="true">›</span></Link></li>
                    <li><a href="#class-code" className="flex justify-between gap-3 py-2 font-bold hover:text-brand-700"><span>🔑 Join a class with a code</span><span aria-hidden="true">›</span></a></li>
                    <li><Link href="/courses" className="flex justify-between gap-3 py-2 font-bold hover:text-brand-700"><span>📘 See the courses</span><span aria-hidden="true">›</span></Link></li>
                  </ul>
                </>
              )}
              {suggested ? (
                <Link href={`/library/${suggested.slug}`} className="group block rounded-xl bg-paper-2 p-3 text-sm hover:underline" data-today-lesson>
                  <p className="text-xs font-bold text-mute"><span aria-hidden="true">📰</span> Suggested lesson{suggested.level ? ` · ${suggested.level}` : ""}</p>
                  <p className="mt-1 line-clamp-1 font-bold">{suggested.title}</p>
                  <p className="font-bold text-brand-600">Read, listen and take the quiz →</p>
                </Link>
              ) : (
                <Link href="/library" className="block rounded-xl bg-paper-2 p-3 text-sm font-bold">📰 Find a lesson →</Link>
              )}
            </section>
            <section className="card space-y-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="h2">My week</h2>
                  <Link href="/student?tab=progress" className="text-sm font-bold text-brand-600 hover:underline">Progress ›</Link>
                </div>
                <div className="mt-2 grid grid-cols-7 gap-1.5 text-center text-[11px] text-mute">
                  {week7.map((d, i) => (
                    <Link key={d.day} href={`/student?tab=progress#report=day.${d.day}`} prefetch={false} className="rp-mark block" aria-label={`${longDay(d.day)}: ${d.n ? "studied" : "no study"}. Open the report`}>
                      <span className={`rp-fill mx-auto flex h-8 items-center justify-center rounded-lg font-bold ${d.n ? "bg-brand-600 text-white" : "bg-paper-2"}`}>{d.n ? "✓" : ""}</span>
                      {"MTWTFSS"[i]}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold">{graded.length ? "My last marks" : "Marks and feedback"}</h3>
                {graded.length ? (
                  <LinkColumns className="mt-1" max={100} cols={graded.slice(-8).map((g) => ({ key: g.a.id, value: g.pct, text: String(g.pct), tip: `${g.a.title}: ${g.pct}%`, href: `/student?tab=progress#report=task.${g.a.id}`, color: SKILL_HEX[asSkill(g.a.skill)] }))} />
                ) : (
                  <p className="mt-1 text-sm text-mute">Your marks appear here as a chart when your first task is marked.</p>
                )}
              </div>
              {notes[0] && (
                <a href="#from-teacher" className="block rounded-xl bg-butter-100 p-3 text-sm hover:underline">
                  <span className="block text-xs font-bold text-mute">💌 {notes[0].author_name || "Your teacher"} · {fmtDate(notes[0].created_at)}</span>
                  <span className="mt-0.5 line-clamp-2 leading-5">{notes[0].body}</span>
                </a>
              )}
            </section>
            <section className="space-y-3 lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0 xl:col-span-1 xl:block xl:space-y-3 [&_[data-next-lesson]]:!mt-0 [&_[data-next-lesson]]:!grid-cols-1">
              {nextLesson}
              {classes.length > 0 && !myCourses.length && (
                <Link href={courseLevel ? `/course/${courseLevel.toLowerCase()}` : "/course"} className="block rounded-2xl border border-line bg-white p-4 text-sm font-bold hover:border-ink" data-today-course>
                  <span aria-hidden="true">📘</span> My course: {courseLevel ? courseTitle(courseLevel) : "Aenglish Core English"} <span className="text-brand-600">· Open the units →</span>
                </Link>
              )}
            </section>
          </div>
        </>
      )),
      ...part(classes.length, "my-tasks", "My tasks", "📝", () => (
        <>
              <section className="card-pop scroll-mt-24 p-6 sm:p-8" id="tasks" data-teacher-tasks>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="eyebrow">From your teacher</p>
                    <h2 className="h2 mt-1 text-3xl">My tasks</h2>
                  </div>
                  <span className="text-sm font-bold text-mute">
                    {done}/{current.length} handed in{all.length > current.length ? ` · ${all.length - current.length} set for later weeks` : ""}{waiting ? ` · ${waiting} waiting for marking` : ""}
                  </span>
                </div>
                <div className="mt-5 grid gap-6 lg:grid-cols-[1.3fr_1fr] [&>*]:min-w-0">
                  <div>
                    {homeworkToday.length > 0 && (
                      <div className="mb-4 rounded-2xl border-2 border-ink bg-lime-300 p-4" data-homework-today>
                        <p className="text-xs font-extrabold tracking-[0.12em] uppercase">Today&apos;s homework</p>
                        {homeworkToday.map(({ a, line }) => (
                          <Link key={a.id} href={`/student/assignments/${a.id}`} className="mt-1 block leading-6 hover:underline">
                            <b>{a.title.replace(/^Weeks? [\d–]+ · /, "")}:</b> {line}
                          </Link>
                        ))}
                      </div>
                    )}
                    <h3 className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">To do</h3>
                    <ul className="mt-2 space-y-2">
                      {todo.slice(0, 5).map((a) => {
                        const late = !!a.due_at && new Date(a.due_at).getTime() < now;
                        return (
                          <li key={a.id}>
                            <Link href={`/student/assignments/${a.id}`} className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-3 transition hover:bg-paper" data-task-todo>
                              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line text-xs font-extrabold ${SKILL_COLOR[a.skill][1]}`}>
                                {SKILL_LABEL[a.skill].slice(0, 2).toUpperCase()}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate font-bold">{a.title}</span>
                                <span className="block text-sm text-mute">{a.due_at ? `Deadline ${fmtDate(a.due_at)}` : "No deadline"}{inProgress(a) ? ` · ${inProgress(a)}` : ""}</span>
                              </span>
                              {a.due_at && (
                                <span className={`badge shrink-0 ${late ? "bg-rose-100 text-rose-500" : "bg-butter-300"}`}>{late ? `Late · ${relTime(a.due_at)}` : `Due ${relTime(a.due_at)}`}</span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                      {!todo.length && <li className="rounded-2xl bg-lime-100 p-4 font-semibold">Nothing to do right now. Great job! 🎉</li>}
                    </ul>
                    {todo.length > 5 && (
                      <Link href="/student?tab=work" className="mt-2 inline-block text-sm font-bold text-brand-600 hover:underline">See all {todo.length} tasks to do →</Link>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">Handed in: marks and feedback</h3>
                    <ul className="mt-2 space-y-2">
                      {handedIn.slice(0, 4).map(({ a, s }) => (
                        <li key={a.id}>
                          <Link href={`/student/assignments/${a.id}`} className="block rounded-2xl border border-line bg-butter-100 p-3 transition hover:-translate-y-0.5" data-task-done>
                            <span className="flex items-center justify-between gap-2">
                              <span className="truncate text-sm font-bold">{a.title}</span>
                              <span className={`badge shrink-0 ${s.graded_at ? "bg-lime-300 text-ink" : "bg-white text-ink"}`}>
                                {s.graded_at ? (s.score != null ? `${s.score}/${a.max_score}` : "Marked") : a.ielts_kind === "lesson" && s.score != null ? `Auto-marked ${s.score}/${a.max_score}` : "Waiting for marking"}
                              </span>
                            </span>
                            {s.feedback && <span className="mt-1 line-clamp-2 block text-sm leading-6 text-ink-2">{s.feedback}</span>}
                            <span className="mt-1 block text-sm font-bold text-brand-600">{s.graded_at ? "See my answer and feedback →" : "See what I handed in →"}</span>
                          </Link>
                        </li>
                      ))}
                      {!handedIn.length && <li className="text-sm text-mute">When you hand in a task, it appears here. Your score and your teacher&apos;s comments are added when it is marked.</li>}
                    </ul>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link href="/student/work?tab=tasks" className="btn btn-accent" data-review-link>Review all my work and feedback</Link>
                  <Link href="/student?tab=work" className="btn-ghost">All tasks and marks</Link>
                </div>
              </section>
        </>
      ), todoNow.length),
      ...part(!waitingApproval && myCourses.length > 0, "courses", myCourses.length > 1 ? "My courses" : "My course", "📘", () => (
        <div className="space-y-3" id="my-courses" data-my-courses>
          <h2 className="h2">{myCourses.length > 1 ? "My courses" : "My course"}</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {courseCards.filter((c) => !courseFilter || c.code === courseFilter).map((c) => (
                  <div key={c.code} className="rounded-3xl border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_var(--color-ink)]" data-course-card={c.code}>
                    <p className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">{c.classNames.join(" · ")}</p>
                    <p className="mt-1 font-display text-xl font-bold">{courseOfLevel(c.code)?.name ?? dsatName(c.code) ?? c.code}</p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-2" aria-hidden="true">
                      <div className="h-full bg-lime-300" style={{ width: `${Math.round((c.status.doneUnits / c.status.units.length) * 100)}%` }} />
                    </div>
                    <p className="mt-1 text-sm text-ink-2">
                      {c.status.doneUnits} of {c.status.units.length} units done{c.status.test ? ` · final test ${c.status.test.pct}%` : ""}
                    </p>
                    <p className="mt-1 text-sm text-ink-2">
                      {c.today ? `${c.today} homework for today` : "No homework for today"} · {c.todo ? `${c.todo} task${c.todo > 1 ? "s" : ""} to do` : "nothing due now"}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Link href={`/course/${c.code.toLowerCase()}`} className="btn-soft">Open the units</Link>
                      {allClasses.filter((x) => x.course === c.code && isCourseCode(c.code) && courseOfLevel(c.code)).slice(0, 1).map((x) => <Link key={x.id} href={`/welcome/${x.id}`} className="btn-ghost">👋 Start page: how to study</Link>)}
                      {myCourses.length > 1 && <Link href={`/student?tab=today&course=${c.code}`} className="btn-ghost">Only this course</Link>}
                      {c.status.eligible && <Link href={`/course/${c.code.toLowerCase()}/certificate`} className="btn-ghost">🎓 Certificate</Link>}
                    </div>
                    <a href={`#materials-${c.code.toLowerCase()}`} className="mt-3 inline-block text-sm font-bold text-brand-600 hover:underline">All materials for this course ↓</a>
                  </div>
                ))}
              </div>
            {courseCards.filter((c) => !courseFilter || c.code === courseFilter).map((c) => (
              <CourseGuide key={`g-${c.code}`} code={c.code} />
            ))}
            {courseCards.filter((c) => !courseFilter || c.code === courseFilter).map((c) => (
              <details key={`m-${c.code}`} id={`materials-${c.code.toLowerCase()}`} className="scroll-mt-24 rounded-3xl border border-line bg-white" data-student-materials={c.code}>
                <summary className="cursor-pointer p-4 font-bold">📚 All materials for {courseOfLevel(c.code)?.name ?? dsatName(c.code) ?? c.code}: units, Listening, books, practice</summary>
                <ClassCourseMaterials course={c.code} teacher={false} className="border-0 shadow-none" />
              </details>
            ))}
        </div>
      )),
      ...part(true, "for-you", "Picked for you", "✨", () => (
        <>
            {!classes.length && (
              <section className="card-pop space-y-4 bg-sky-100 p-6 sm:p-8" data-free-path>
                <div>
                  <p className="eyebrow">Your path</p>
                  <h2 className="h2 mt-1 text-2xl">Free now, a full course when you are ready</h2>
                </div>
                <ol className="grid gap-3 sm:grid-cols-3">
                  <li className="rounded-2xl border border-line bg-white p-4">
                    <p className="text-xs font-extrabold text-mute uppercase">1 · Find your level</p>
                    <p className="mt-1 font-bold">{lastPlacement ? placementLine(lastPlacement) : levelCheck ? `Your level: ${levelCheck.level}` : "English (A1 to C2) or IELTS: your level and the course for you"}</p>
                    <Link href={lastPlacement ? resultHref(lastPlacement.id) : "/level-test"} className="mt-2 inline-block text-sm font-bold text-brand-600 hover:underline">{lastPlacement ? "Open my report →" : levelCheck ? "Take the full check →" : "Take a level check →"}</Link>
                  </li>
                  <li className="rounded-2xl border border-line bg-white p-4">
                    <p className="text-xs font-extrabold text-mute uppercase">2 · Practise for free</p>
                    <p className="mt-1 font-bold">News Lessons, IELTS practice, tests and games</p>
                    <Link href="/student?tab=practice" className="mt-2 inline-block text-sm font-bold text-brand-600 hover:underline">Open Practice →</Link>
                  </li>
                  <li className="rounded-2xl border border-line bg-white p-4">
                    <p className="text-xs font-extrabold text-mute uppercase">3 · Join a course</p>
                    <p className="mt-1 font-bold">{myLevel && courseOfLevel(myLevel) ? courseOfLevel(myLevel)!.name : andList(SERIES.map((s) => s.tag), "or")}</p>
                    <Link href={myLevel && courseOfLevel(myLevel) ? `/courses/${courseOfLevel(myLevel)!.slug}` : "/courses"} className="mt-2 inline-block text-sm font-bold text-brand-600 hover:underline">See the course →</Link>
                  </li>
                </ol>
              </section>
            )}
          {!classes.length && <NewForYou items={forYou.list} />}
          <PickedForYou recs={recs} />
          {!classes.length && <CourseNudge level={myLevel} lessonsDone={lessonsFinished} checked={!!levelCheck} pricing={pricing} />}
        </>
      ), classes.length ? null : forYou.newCount),
      ...part(classes.length || notes.length, "from-teacher", "From my teacher", "💌", () => (
        <>
              <div className="rounded-3xl border border-line bg-butter-100 p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="h2 text-2xl">From your teacher</h2>
                  <span className="text-2xl" aria-hidden="true">💌</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {notes.map((n) => (
                    <li key={n.id} className="rounded-2xl bg-white p-3">
                      <p className="text-xs font-bold text-mute">{n.kind === "praise" ? "🎉 Well done" : n.kind === "reminder" ? "⏰ Reminder" : "💡 Advice"} · {n.author_name || "Your teacher"} · {fmtDate(n.created_at)}</p>
                      <p className="mt-1 text-sm leading-6 whitespace-pre-wrap">{n.body}</p>
                    </li>
                  ))}
                  {!notes.length && <li className="text-sm text-ink-2">Advice, reminders and encouragement from your teacher will appear here.</li>}
                </ul>
                {assessedRows.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <h3 className="font-bold">
                      Your teacher&apos;s assessments
                      <span className="block text-sm font-normal text-mute">Đánh giá của giáo viên</span>
                    </h3>
                    <AssessmentList rows={assessedRows} />
                    <ScaleNote />
                  </div>
                )}
              </div>
        </>
      )),
      ...part(fees.enabled && fees.bills.length, "my-fees", "Fees", "💵", () => (
        <StudentFees bills={fees.bills} payments={fees.payments} classNames={Object.fromEntries(classes.map((c) => [c.id, c.name]))} points={myPoints} howToPay={settings.fees.howToPay} />
      ), openBills.length),
      ...part(true, "class-code", "Join a class", "🔑", () => (
        <>
                <div className="scroll-mt-24 rounded-3xl border border-line bg-white p-6" id="join">
                  {waitingApproval ? (
                    <p className="text-sm text-ink-2"><span className="font-bold text-ink">Joining a class</span> opens once Aenglish approves your account. Then you can enter your teacher&apos;s 6-character class code here.</p>
                  ) : (
                    <JoinClassForm />
                  )}
                </div>
        </>
      )),
      ...part(true, "guide", "How to use", "🧭", () => <HowToUse role="student" free={!classes.length} open />),
    ];
  } else if (tab === "timetable") {
    const dues = all.filter((a) => a.due_at).map((a) => ({ id: a.id as string, title: a.title as string, date: vnParts(a.due_at).date, href: `/student/assignments/${a.id}`, done: subBy.has(a.id) && !inProgress(a) }));
    sections = timetable.length
      ? [
          ...part(true, "calendar", "Calendar", "📅", () => <TimetableView lessons={timetable} now={now} dues={dues} />),
          ...part(timetable.some((l) => l.work), "day-by-day", "Day by day", "🗒️", () => <DayByDay lessons={timetable.filter((l) => l.work || l.homework)} now={now} />),
          ...part(true, "all-lessons", "All lessons", "📋", () => <TimetableList lessons={timetable} now={now} />),
        ]
      : part(true, "calendar", "Calendar", "📅", () => <p className="card text-mute">Your teacher has not made a timetable for this class. Your tasks and their deadlines are under <Link href="/student#my-tasks" className="font-bold text-brand-700 underline">My tasks</Link>.</p>);
  } else if (tab === "practice") {
    sections = part(true, "practise", "Practice", "🎯", () => (
      <>
            <section className="flex flex-wrap items-center gap-3 rounded-3xl border border-line bg-white p-5">
              <p className="min-w-0 flex-1 text-sm text-ink-2">
                <span className="font-bold text-ink">Learn before you practise.</span> Free IELTS practice has a short lesson for every question type, then practice and full mock tests with an Aenglish Predicted Score Report.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/ielts" className="btn btn-accent">IELTS practice</Link>
                <Link href="/books" className="btn-ghost">Books</Link>
              </div>
            </section>

            <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr] [&>*]:min-w-0">
              <div className="flex flex-col gap-6">
                {lesson && (
                  <Link href={`/library/${lesson.slug}`} className="group flex-1 rounded-3xl border border-line bg-lime-300 p-6 transition hover:-translate-y-0.5 ">
                    <p className="text-xs font-extrabold tracking-[0.12em] uppercase">This week&apos;s story</p>
                    <p className="mt-2 font-display text-2xl leading-tight font-bold">{lesson.title}</p>
                    <p className="mt-3 text-sm font-bold">Read, listen and take the quiz <span className="inline-block transition group-hover:translate-x-1">→</span></p>
                  </Link>
                )}
              </div>
              <Link href="/word-game" className="group rounded-3xl border border-line bg-butter-100 p-6 transition hover:-translate-y-0.5">
                <p className="text-xs font-extrabold tracking-[0.12em] uppercase">Word of the week</p>
                <p className="mt-2 font-display text-2xl font-bold">Play the word game</p>
                <p className="mt-3 text-sm font-bold">Play now <span className="inline-block transition group-hover:translate-x-1">→</span></p>
              </Link>
            </section>
            {/* Practice */}
            <section className="grid gap-6 md:grid-cols-3 [&>*]:min-w-0" id="practice">
              <section className="rounded-3xl border border-line bg-rose-100 p-6">
                <div className="flex items-center gap-3">
                  <PigFace className="pig-bob h-12 w-12" />
                  <div>
                    <h2 className="h2 text-2xl">Pig Talk</h2>
                    <p className="text-sm text-ink-2">
                      {pig && pig.talks > 0
                        ? `${pig.pig_name} weighs ${Number(pig.kg).toFixed(1)} kg (${stageOf(Number(pig.kg)).name})${pig.streak > 1 ? ` · ${pig.streak}-day streak` : ""}.`
                        : "Take a break: talk about the news and grow your pig."}
                    </p>
                  </div>
                </div>
                <PlayPigButton className="btn btn-accent mt-4 w-full">{pig && pig.talks > 0 ? `Feed ${pig.pig_name}` : "Play now"}</PlayPigButton>
              </section>
              <section className="rounded-3xl border border-line bg-sky-100 p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="h2 text-2xl">IELTS Writing</h2>
                  <span className="text-2xl" aria-hidden="true">✍️</span>
                </div>
                {writing.length ? (
                  <ul className="mt-3 space-y-2">
                    {writing.map((w) => (
                      <li key={w.id}>
                        <Link href={`/writing/attempts/${w.id}`} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 text-sm hover:bg-paper-2">
                          <span className="min-w-0 truncate font-semibold">
                            Task {w.task} · {getPrompt(w.prompt_id)?.title ?? w.prompt_id}
                          </span>
                          <span className="shrink-0 font-extrabold">Band {Number(w.overall).toFixed(1)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-ink-2">{TASK1.length + TASK2.length} Task 1 and Task 2 questions with plans, Band 9 samples and instant marking.</p>
                )}
                <div className="mt-4 flex gap-2">
                  <Link href="/writing" className="btn btn-accent flex-1">{writing.length ? "Write again" : "Start writing"}</Link>
                  {writing.length > 0 && <Link href="/writing/progress" className="btn-ghost flex-1">My progress</Link>}
                </div>
              </section>
              <section className="rounded-3xl border border-line bg-lime-100 p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="h2 text-2xl">IELTS Speaking</h2>
                  <span className="text-2xl" aria-hidden="true">🎤</span>
                </div>
                {speaking.length ? (
                  <ul className="mt-3 space-y-2">
                    {speaking.map((w) => (
                      <li key={w.id}>
                        <Link href={`/speaking/attempts/${w.id}`} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 text-sm hover:bg-paper-2">
                          <span className="min-w-0 truncate font-semibold">{setTitle(w.set_id)}</span>
                          <span className="shrink-0 font-extrabold">Band {Number(w.overall).toFixed(1)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-ink-2">Part 1, 2 and 3 practice with Band 9 answers to listen to, a full mock test and instant marking.</p>
                )}
                <div className="mt-4 flex gap-2">
                  <Link href="/speaking/mock" className="btn btn-accent flex-1">{speaking.length ? "Mock test" : "Start speaking"}</Link>
                  <Link href={speaking.length ? "/speaking/progress" : "/speaking"} className="btn-ghost flex-1">{speaking.length ? "My progress" : "All questions"}</Link>
                </div>
              </section>
            </section>

            {/* Full Reading and Listening tests */}
            <section className="flex flex-wrap items-center gap-4 rounded-3xl border-2 border-ink bg-butter-100 p-5">
              <span className="text-3xl" aria-hidden="true">🎧📖</span>
              <div className="min-w-0 flex-1">
                <h2 className="h2 text-2xl">IELTS Reading &amp; Listening tests</h2>
                <p className="text-sm text-ink-2">Full 40-question tests with real timing, natural UK and US voices, your band at once and every answer explained.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/tests" className="btn btn-accent">Take a test</Link>
                <Link href="/tests/progress" className="btn-ghost">My results</Link>
                <Link href="/student/plan" className="btn-ghost">My study plan</Link>
              </div>
            </section>
      </>
    ));
  } else if (tab === "progress") {
    const [report, record] = await Promise.all([liveReport, records]);
    sections = [
      ...part(report, "charts", "Charts", "📊", () => <StudentCharts r={report!} you />),
      ...part(record, "all-results", "All results", "🗂️", () => <RecordCharts r={record!} today={report!.today} work="/student/work" you />),
      ...part(true, "week-level", "This week and level", "📆", () => (
        <>
            <section className="grid gap-6 lg:grid-cols-2 [&>*]:min-w-0" id="my-week">
              <StudyWeekCard stats={stats} you level={levelCheck} />
              <PlacementCard rows={placements} who="student" />
            </section>
        </>
      )),
      ...part(true, "ielts-summary", "IELTS summary", "🎓", () => (
        <>
            <nav aria-label="Progress pages" className="flex flex-wrap gap-2" data-progress-links>
              <span className="text-sm font-bold text-mute">More detail:</span>
              <Link href="/writing/progress" className="chip bg-sky-100 hover:bg-white">✍️ Writing bands</Link>
              <Link href="/speaking/progress" className="chip bg-lime-100 hover:bg-white">🎤 Speaking bands</Link>
              <Link href="/tests/progress" className="chip bg-butter-100 hover:bg-white">🎧 Test results</Link>
              <Link href="/student/plan" className="chip bg-lilac-100 hover:bg-white">🗺️ My study plan</Link>
              <Link href="/record" className="chip bg-rose-100 hover:bg-white">🖨️ My study record (print or PDF)</Link>
            </nav>
            <section id="progress">
            <div className="card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="h2 text-2xl">My IELTS progress</h2>
                {summaryRow && (
                  <ActionForm action={refreshMySummary}><button className="btn-soft" title="Update the summary (once every 10 minutes)">↻ Update</button></ActionForm>
                )}
              </div>
              <div className="mt-3">
                <ProgressSummaryCard summary={(summaryRow?.summary as ProgressSummary) ?? null} engine={summaryRow?.engine} updatedAt={summaryRow?.updated_at}>
                  {!summaryRow && (writing.length > 0 || speaking.length > 0) && (
                    <ActionForm action={refreshMySummary} className="mt-3"><button className="btn-soft">Make my summary now</button></ActionForm>
                  )}
                </ProgressSummaryCard>
              </div>
            </div>
            </section>
        </>
      )),
      ...part(true, "results", "Lessons and ranking", "🏅", () => (
        <>
            <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
              <LessonResultsList rows={lessons} you limit={8} />
              <section className="card-pop">
                <div className="flex items-center justify-between">
                  <h2 className="h2">Class leaderboard</h2>
                  <span className="text-2xl" aria-hidden="true">🏆</span>
                </div>
                <p className="text-sm text-mute">{classes[0]?.name ?? "Join a class to see it"}</p>
                <ol className="mt-4 space-y-2">
                  {leaderboard.slice(0, 6).map((b, i) => {
                    const me = b.student_id === user.id;
                    return (
                      <li key={b.student_id} className={`flex items-center gap-3 rounded-2xl px-3 py-2 ${me ? "border border-line bg-lime-100" : "bg-paper"}`}>
                        <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold ${i < 3 ? ["bg-butter-300", "bg-line", "bg-tang-100"][i] : "bg-white"}`}>{i + 1}</span>
                        <span className="flex-1 truncate font-semibold">{me ? "You" : b.display_name}</span>
                        <span className="text-xs font-bold text-mute">{b.submitted} tasks</span>
                        <span className="w-11 text-right font-display text-lg font-bold">{b.avg_pct == null ? "–" : `${b.avg_pct}%`}</span>
                      </li>
                    );
                  })}
                  {!leaderboard.length && <li className="text-sm text-mute">The leaderboard appears once your class has marked work.</li>}
                </ol>
              </section>
            </section>
        </>
      )),
      ...part(myPoints, "rewards", "Points", "⭐", () => (
        <>
            {myPoints && (
              <section className="grid gap-6 lg:grid-cols-[1.3fr_1fr] [&>*]:min-w-0" id="points">
                <PointsCard s={myPoints} />
                <PointsBoard rows={pointsBoard ?? []} me={user.id} title="Points board this month" note="Only given names are shown. You can leave the board on the points page." />
              </section>
            )}
        </>
      )),
      ...part(true, "badges", "Badges and certificate", "📜", () => (
        <>
            <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
              <BadgesCard {...badges} nextLimit={20} />
              <div className="card-pop flex flex-col justify-between gap-4 bg-sky-100 p-6" data-certificate-card>
                <div>
                  <p className="text-3xl" aria-hidden="true">📜</p>
                  <h2 className="h2 mt-2 text-2xl">My level certificate</h2>
                  <p className="mt-1 text-sm text-ink-2">
                    {levelCheck ? `A printable Aenglish certificate with your name and your level (${levelCheck.level}).` : "Take the free level check, then print an Aenglish certificate with your name and level."}
                  </p>
                </div>
                <Link href={levelCheck ? "/student/certificate" : "/level-test"} className="btn self-start">{levelCheck ? "Open my certificate" : "Take the level check"}</Link>
              </div>
            </section>
        </>
      )),
    ];
  } else {
    sections = [
      ...part(true, "all-tasks", "Tasks and marks", "📝", () => (
        <>
            <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["⭐", points.toLocaleString("en-GB"), "points"],
                ["🎯", avg == null ? "–" : `${avg}%`, "average mark"],
                ["🏆", myRank ? `#${myRank}` : "–", "in class"],
                ["📆", `${streak}`, `week${streak === 1 ? "" : "s"} in a row`],
              ].map(([e, n, t]) => (
                <div key={t} className="rounded-2xl border border-line bg-white p-3">
                  <p className="text-xs font-bold text-mute"><span aria-hidden="true">{e}</span> {t}</p>
                  <p className="mt-0.5 font-display text-3xl font-bold">{n}</p>
                </div>
              ))}
            </section>
          <div className="grid gap-3 lg:grid-cols-2 [&>*]:min-w-0">
                <section className="card">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="h2 text-2xl">Up next</h2>
                    <span className="text-sm font-bold text-mute">{done}/{all.length} handed in</span>
                  </div>
                  <div className="mt-3 h-3 overflow-hidden rounded-full border border-line bg-paper">
                    <div className="h-full bg-lime-500" style={{ width: `${all.length ? (done / all.length) * 100 : 0}%` }} />
                  </div>
                  <ul className="mt-5 space-y-3">
                    {todo.map((a) => {
                      const late = a.due_at && new Date(a.due_at).getTime() < now;
                      return (
                        <li key={a.id}>
                          <Link href={`/student/assignments/${a.id}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition hover:bg-paper">
                            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line text-xs font-extrabold ${SKILL_COLOR[a.skill][1]}`}>
                              {SKILL_LABEL[a.skill].slice(0, 2).toUpperCase()}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate font-bold">{a.title}</span>
                              <span className="block text-sm text-mute">{SKILL_LABEL[a.skill]} · due {fmtDate(a.due_at)}</span>
                            </span>
                            <span className={`badge hidden sm:inline-flex ${late ? "bg-rose-100 text-rose-500" : "bg-butter-300"}`}>{late ? `Late · ${relTime(a.due_at)}` : `Due ${relTime(a.due_at)}`}</span>
                          </Link>
                        </li>
                      );
                    })}
                    {!todo.length && <li className="rounded-2xl bg-lime-100 p-4 font-semibold">Nothing to do right now. Great job! 🎉</li>}
                  </ul>
                </section>
                <section className="card">
                  <h2 className="h2 text-2xl">All tasks</h2>
                  <ul className="mt-4 divide-y divide-line">
                    {all.map((a) => {
                      const s = subBy.get(a.id);
                      return (
                        <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                          <Link href={`/student/assignments/${a.id}`} className="font-semibold hover:text-brand-600">{a.title}</Link>
                          <span className="flex items-center gap-2 text-sm text-mute">
                            {SKILL_LABEL[a.skill]}
                            {!s && <span className="badge bg-butter-300 text-ink">To do</span>}
                            {s && !s.graded_at && <span className="badge bg-sky-100 text-sky-700">Handed in</span>}
                            {s?.graded_at && <span className="badge bg-lime-300 text-ink">Marked{s.score != null ? ` · ${s.score}/${a.max_score}` : ""}</span>}
                          </span>
                        </li>
                      );
                    })}
                    {!all.length && <li className="py-3 text-mute">No tasks yet.</li>}
                  </ul>
                </section>
          </div>
          <Link href="/student/work" className="btn-soft self-start">My work: every answer and piece of writing →</Link>
        </>
      ), todoNow.length),
      ...part(true, "feedback", "Feedback", "💬", () => (
        <>
                <section className="card">
                  <h2 className="h2">Latest feedback</h2>
                  <div className="mt-4 space-y-3">
                    {feedback.map((g) => (
                      <Link key={g.a.id} href={`/student/assignments/${g.a.id}`} className="block rounded-2xl border border-line bg-butter-100 p-4 transition hover:-translate-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-bold">{g.a.title}</p>
                          <span className="badge bg-white">{g.s.score}/{g.a.max_score}</span>
                        </div>
                        <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-2">{g.s.feedback}</p>
                      </Link>
                    ))}
                    {!feedback.length && <p className="text-sm text-mute">Your teacher&apos;s comments will appear here.</p>}
                  </div>
                </section>
        </>
      )),
      ...part(true, "files", "Class materials", "📎", () => (
        <>
                <section className="card">
                  <h2 className="h2">Class materials</h2>
                  <ul className="mt-4 space-y-2">
                    {shownMaterials.map((m) => {
                      const embed = m.kind === "video" ? youtubeEmbed(m.url) : null;
                      const href = m.storage_path ? signed.get(m.storage_path) : m.url;
                      const icon = m.kind === "file" ? "📄" : m.kind === "video" ? "▶️" : "🔗";
                      return (
                        <li key={m.id} className="rounded-2xl border border-line bg-paper p-3">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg" aria-hidden="true">{icon}</span>
                            <span className="min-w-0 flex-1 text-sm font-semibold">{m.title}</span>
                            {!embed && href && (
                              <a href={href} target={href.startsWith("/") ? undefined : "_blank"} rel="noreferrer" className="btn-soft shrink-0">
                                {m.kind === "file" ? "Download" : "Open"}
                              </a>
                            )}
                          </div>
                          {embed && (
                            <iframe className="mt-3 aspect-video w-full rounded-xl border border-line" src={embed} title={m.title} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
                          )}
                        </li>
                      );
                    })}
                    {!shownMaterials.length && <li className="text-sm text-mute">No materials yet.</li>}
                  </ul>
                </section>
        </>
      )),
      ...part(true, "settings", "My things and emails", "⚙️", () => (
        <>
            <section className="grid gap-6 lg:grid-cols-[1fr_1fr] [&>*]:min-w-0">
              <div className="card space-y-3" data-quick-links>
                <h2 className="h2 text-2xl">My things</h2>
                <div className="flex flex-col items-start gap-2">
                  <Link href="/student/work" className="btn-soft">My work: every answer and piece of writing →</Link>
                  <Link href="/student/words" className="btn-soft">My words: {words.total} saved{words.due ? `, ${words.due} to review today` : ""} →</Link>
                  <Link href="/student/certificate" className="btn-soft">My level certificate →</Link>
                  <Link href="/word-game" className="btn-soft">Play the Word of the Week →</Link>
                </div>
              </div>
              {weeklyEmail}
              {notices}
              {!parent.state.required && (
                <section id="parent-details" className="card scroll-mt-24 space-y-3" data-parent-details>
                  <div>
                    <h2 className="font-display text-lg font-bold">Parent details</h2>
                    <p className="text-xs font-semibold text-mute">Thông tin phụ huynh</p>
                    <p className="mt-1 text-sm text-ink-2">
                      {parent.fields?.parent_email
                        ? `${parent.fields.parent_name ?? "Your parent"} gets your monthly report${parent.fields.parent_phone ? ` (mobile ${showPhone(parent.fields.parent_phone)})` : ""}.`
                        : "Add a parent so they can get your monthly report. Needed for paid classes if you are under 18."}
                    </p>
                    <p className="text-xs text-mute">
                      {parent.fields?.parent_email ? "Phụ huynh của bạn nhận báo cáo hằng tháng." : "Thêm phụ huynh để họ nhận báo cáo hằng tháng. Bắt buộc với lớp có đóng phí nếu bạn dưới 18 tuổi."}
                    </p>
                  </div>
                  <ParentDetailsForm initial={parent.fields ?? { birth_date: null, parent_name: null, parent_email: null, parent_phone: null }} />
                </section>
              )}
            </section>
        </>
      )),
    ];
  }

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} wide />
      <main className="container-wide py-4 sm:py-5" data-tab={tab}>
        <LevelSync />
        <Workspace
          label="Dashboard sections"
          pages={pages}
          sections={sections}
          head={
            <>
              <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2" data-greeting>
                <div className="min-w-0">
                  <h1 className="h1">{greeting()}, {firstName(profile.full_name)}!</h1>
                  <p className="mt-0.5 max-w-3xl text-sm text-ink-2">
                {classes.length
                  ? todoNow.length
                    ? `You have ${todoNow.length} task${todoNow.length > 1 ? "s" : ""} to do.${streak > 1 ? ` ${streak} weeks in a row of handing in work!` : ""}`
                    : "You're all caught up with your class work."
                  : <>{forYou.newCount > 0 && <><Link href="/student#new-lessons" className="font-bold text-brand-600 underline">{forYou.newCount} new News Lesson{forYou.newCount > 1 ? "s" : ""}</Link> waiting for you. </>}{waitingApproval ? "Welcome! News Lessons, the level check and Aenglish points are open to you now." : <>You&apos;re a free learner: every lesson, IELTS practice and game is open to you. Got a class code from a teacher? <Link href="/student#join" className="font-bold text-brand-600 underline">Join a class</Link>.</>}</>}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
              {myCourses.length > 1 && (
                <nav aria-label="Show one course" className="flex flex-wrap gap-2" data-course-filter>
                  <Link href={`/student?tab=${tab}`} className={`chip ${!courseFilter ? "bg-ink text-white" : "bg-white"}`} aria-current={!courseFilter ? "page" : undefined}>All my courses</Link>
                  {myCourses.map((code) => (
                    <Link key={code} href={`/student?tab=${tab}&course=${code}`} className={`chip ${courseFilter === code ? "bg-ink text-white" : "bg-white"}`} aria-current={courseFilter === code ? "page" : undefined}>
                      {code.startsWith("I") ? `IELTS ${courseOfLevel(code)?.short ?? code}` : courseOfLevel(code)?.series === "core" ? `Core English ${code}` : (courseOfLevel(code)?.name ?? dsatName(code) ?? code)}
                    </Link>
                  ))}
                </nav>
              )}
              {classes.map((c) => (
                <span key={c.id} className="chip bg-paper-2">{c.name} · {isCourseCode(c.course) ? courseOfLevel(c.course)?.short ?? c.course : c.level}</span>
              ))}
              {levelCheck && <span className="chip bg-sky-100">My level: {levelCheck.level}</span>}
                </div>
              </header>
            {courseFilter && <p className="text-sm text-ink-2">Showing only <b>{courseOfLevel(courseFilter)?.name}</b>: its tasks, homework, timetable and marks. <Link href={`/student?tab=${tab}`} className="font-bold text-brand-600 hover:underline">Show all my courses</Link></p>}
        {waitingApproval && (
          <section className="rounded-3xl border-2 border-ink bg-butter-100 p-5 sm:p-6" data-waiting-approval>
            <p className="font-display text-xl font-bold">Your sign-up is with Aenglish for approval</p>
            <p className="mt-1 text-sm text-ink-2">
              While you wait, study the News Lessons below (they count for Aenglish points) and take the level check, so your teacher can put you in the right class.
              Classes, teacher marking, Writing and Speaking marking and the courses open once your account is approved. We&apos;ll email you.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href="/level-test" className="btn-soft">Take the level check</Link>
              <Link href="/courses" className="btn-ghost">See the courses</Link>
            </div>
          </section>
        )}
        <ParentSavedNote />
        {parent.state.required && (
          <details id="parent-details" className="group scroll-mt-24 rounded-xl border-2 border-tang-500 bg-tang-100 px-4 py-2.5" data-parent-required>
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <span>
                <span className="block font-bold">One step before your class: your parent&apos;s details</span>
                <span className="block text-sm text-ink-2">Một bước trước khi vào lớp: thông tin phụ huynh</span>
              </span>
              <span className="btn btn-accent group-open:hidden">Fill in now / Điền ngay</span>
            </summary>
            <div className="pb-4">
              <p className="mt-2 text-sm text-ink-2">
                You are in a paid class. Please give your date of birth. If you are under 18, we also need your parent&apos;s name, email and mobile, so the school can send
                them your monthly report and important notices. Only you, your teachers and the school can see these details. Your class pages open as soon as you save.
              </p>
              <p className="mt-1 text-sm text-mute">
                Bạn đang học lớp có đóng phí. Vui lòng nhập ngày sinh. Nếu bạn dưới 18 tuổi, cần thêm họ tên, email và số di động của phụ huynh để trường gửi báo cáo hằng
                tháng và các thông báo quan trọng. Chỉ bạn, giáo viên và nhà trường xem được thông tin này. Trang lớp học sẽ mở ngay khi bạn lưu.
              </p>
            </div>
            <ParentDetailsForm initial={parent.fields ?? { birth_date: null, parent_name: null, parent_email: null, parent_phone: null }} />
          </details>
        )}
            </>
          }
        />
      </main>
    </>
  );
}
