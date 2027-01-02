import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import Workspace, { type Section } from "@/components/dash/Workspace";
import { classPages } from "@/lib/class-pages";
import Registers, { AddLesson, type Mark, type Session } from "@/components/schedule/ClassSchedule";
import DayByDay from "@/components/schedule/DayByDay";
import TimetableList from "@/components/schedule/TimetableList";
import TimetableMaker from "@/components/schedule/TimetableMaker";
import TimetableView from "@/components/schedule/TimetableView";
import { courseOfLevel } from "@/lib/course/catalogue";
import { dsatName, isCourseCode } from "@/lib/class-course";
import { nextMonday } from "@/lib/course/homework-plan";
import { lessonKey, slotsOf } from "@/lib/course/timetable";
import { courseLessonOf, planLessons, timetableLessons, type SessionRow } from "@/lib/course/timetable-data";
import { vnParts, vnToday } from "@/lib/schedule";
import ClassRoomForm from "@/components/schedule/ClassRoomForm";
import { requireRole } from "@/lib/auth";
import { canManage, classRole } from "@/lib/class-access";

export const metadata = { title: "Timetable and attendance", robots: { index: false } };

export default async function SchedulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireRole("teacher");
  const [{ data: cls }, role, { data: members }, sess, { data: room }] = await Promise.all([
    supabase.from("classes").select("*").eq("id", id).maybeSingle(),
    classRole(supabase, id),
    supabase.from("class_members").select("profiles(id, full_name)").eq("class_id", id),
    supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place").eq("class_id", id).order("starts_at"),
    supabase.from("class_rooms").select("meet_url").eq("class_id", id).maybeSingle(),
  ]);
  if (!cls || !role) notFound();
  const sessions = (sess.data ?? []) as (Session & SessionRow)[];
  const plans = canManage(role);
  const { data: att } = sessions.length ? await supabase.from("attendance").select("session_id, student_id, status, note, source, joined_at").in("session_id", sessions.map((s) => s.id)) : { data: [] };
  const students = (members ?? [])
    .map((m) => m.profiles as unknown as { id: string; full_name: string } | null)
    .filter((p): p is { id: string; full_name: string } => !!p)
    .sort((a, b) => a.full_name.localeCompare(b.full_name, "vi"));

  const now = Date.now();
  const today = vnToday(now);
  const level = (cls.course as string | null) ?? null;
  const course = isCourseCode(level) ? courseOfLevel(level) : undefined;
  const asked = (cls as { course_request?: string | null }).course_request;
  const lessons = timetableLessons([{ id, name: cls.name, course: level }], sessions);
  const over = lessons.filter((l) => Date.parse(l.starts) <= now);
  const coming = lessons.filter((l) => Date.parse(l.starts) > now);

  // What the form starts with: the class's own days if it has a timetable, else a course from next Monday.
  const plan = planLessons(level, 0);
  const lessonOf = courseLessonOf(level);
  const byHand = !sessions.some((x) => lessonOf(x.topic));
  const taught = course ? sessions.filter((x) => Date.parse(x.starts_at) <= now).flatMap((x) => { const k = lessonOf(x.topic); return k ? [k.topic] : []; }) : over.map((l) => lessonKey(l.topic));
  const firstLeft = plan.findIndex((l) => !taught.includes(l.topic)) + 1;
  const usual = (coming.length ? coming : over).map((l) => ({ date: l.date, time: l.time }));
  const numberedNow = sessions.filter((x) => /^Lesson \d+$/.test(lessonKey(x.topic))).length;
  const init = {
    start: coming[0]?.date ?? (over.length ? today : nextMonday(now)),
    slots: usual.length ? slotsOf(usual) : [{ day: 0, time: "18:00" }, { day: 3, time: "18:00" }],
    minutes: coming[0]?.minutes ?? over[over.length - 1]?.minutes ?? plan[0]?.minutes ?? 90,
    from: course ? (byHand ? Math.min(plan.length, over.length + 1) : Math.max(1, firstLeft)) : 1,
    count: numberedNow || 24,
    place: "",
  };
  const maker = (
    <TimetableMaker
      key={level ?? "none"}
      classId={id}
      courseName={course?.name ?? null}
      waiting={!level && asked && asked !== "NONE" ? (courseOfLevel(asked)?.name ?? dsatName(asked)) : null}
      lessons={plan}
      taught={taught}
      coming={coming.length}
      init={init}
    />
  );
  const { data: tasks } = sessions.length ? await supabase.from("assignments").select("id, title, due_at").eq("class_id", id).not("due_at", "is", null).limit(500) : { data: [] };
  const dues = ((tasks ?? []) as { id: string; title: string; due_at: string }[]).map((t) => ({ id: t.id, title: t.title, date: vnParts(t.due_at).date, href: `/teacher/assignments/${t.id}` }));
  const marksAll = (att ?? []) as Mark[];
  const toTake = students.length ? over.filter((l) => !marksAll.some((m) => m.session_id === l.id && m.source !== "join")).length : 0;

  const sections: Section[] = sess.error
    ? [{ id: "timetable", label: "Timetable", icon: "📅", body: <p className="rounded-2xl bg-butter-100 p-4 font-semibold">The timetable is ready but not switched on yet: it needs database update 015. Ask the site owner to run it.</p> }]
    : [
        ...(lessons.length
          ? [
              { id: "timetable", label: "Calendar", icon: "📅", body: <TimetableView lessons={lessons} now={now} dues={dues} planFor={plans ? id : undefined} teacher /> },
              ...(course ? [{ id: "day-by-day", label: "Day by day", icon: "🗒️", body: <DayByDay lessons={lessons} now={now} /> }] : []),
              { id: "all", label: "All lessons", icon: "📋", body: <TimetableList lessons={lessons} now={now} /> },
            ]
          : !plans
            ? [{ id: "timetable", label: "Calendar", icon: "📅", body: <p className="card text-mute">This class has no timetable yet. A lead teacher can make one.</p> }]
            : []),
        ...(plans ? [{ id: "plan", label: lessons.length ? "Change the days" : "Make the timetable", icon: "🪄", body: maker }, { id: "add", label: "Add one lesson", icon: "➕", body: <AddLesson classId={id} now={now} /> }] : []),
        { id: "registers", label: "Registers", icon: "✅", badge: toTake, body: <Registers classId={id} sessions={sessions} marks={marksAll} students={students} canEdit={plans || role === "marking"} now={now} /> },
        {
          id: "online", label: "Online class", icon: "🎥", body: (
            <div className="space-y-3">
              <ClassRoomForm classId={id} initial={(room?.meet_url as string | undefined) ?? ""} canEdit={plans} />
              <p className="text-sm"><Link href={`/lesson/notebook/${id}`} className="font-bold text-brand-700 underline">📓 Class notebook</Link>: every lesson&apos;s notes and files in order.</p>
            </div>
          ),
        },
      ];

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} wide />
      <main className="container-wide py-4 sm:py-5">
        <Workspace
          label="Class menu"
          pages={classPages(id, "schedule")}
          sections={sections}
          head={
            <header>
              <h1 className="h1"><Link href="/teacher" className="mr-2 text-mute hover:text-ink" aria-label="Back to my classes">←</Link>{cls.name}: timetable</h1>
              <p className="max-w-4xl text-sm text-mute">
                {coming.length ? <>{over.length} of {lessons.length} lessons finished. Students see the same calendar, and both dashboards remind you of the next lesson.</> : "Set the first day once and the whole course is on the calendar, for you and your students. A class without a timetable works as before."}
                {course && <> <Link href={`/welcome/${id}`} className="font-bold text-brand-700 underline">See the start page your students get</Link></>}
              </p>
            </header>
          }
        />
      </main>
    </>
  );
}
