import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import Workspace, { type Section } from "@/components/dash/Workspace";
import TimetableList from "@/components/schedule/TimetableList";
import TimetableView from "@/components/schedule/TimetableView";
import { requireRole } from "@/lib/auth";
import { isDsat } from "@/lib/class-course";
import { timetableLessons, type SessionRow } from "@/lib/course/timetable-data";
import { allRows } from "@/lib/progress/study";

export const metadata = { title: "My timetable", robots: { index: false } };

/** Every class the teacher teaches, on one calendar. The admin sees her own classes, or all of them with ?view=all. */
export default async function TeacherTimetable({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { supabase, profile } = await requireRole("teacher");
  const all = profile.role === "admin" && (await searchParams).view === "all";
  const [{ data: classRows }, { data: helps }] = await Promise.all([
    supabase.from("classes").select("*").order("created_at"),
    supabase.from("class_teachers").select("class_id").eq("teacher_id", profile.id),
  ]);
  const helping = new Set((helps ?? []).map((h) => h.class_id as string));
  const classes = ((classRows ?? []) as { id: string; name: string; course: string | null; teacher_id: string | null }[]).filter((c) => !isDsat(c.course) && (all || profile.role !== "admin" || c.teacher_id === profile.id || helping.has(c.id)));
  const ids = classes.map((c) => c.id);
  const rows = ids.length ? await allRows<SessionRow>((a, b) => supabase.from("class_sessions").select("id, class_id, starts_at, minutes, topic, place").in("class_id", ids).order("starts_at").order("id").range(a, b)) : [];
  const now = Date.now();
  const lessons = timetableLessons(classes, rows, { light: true });
  const without = classes.filter((c) => !rows.some((r) => r.class_id === c.id && Date.parse(r.starts_at) > now));
  const sections: Section[] = [
    { id: "calendar", label: "Calendar", icon: "📅", body: lessons.length ? <TimetableView lessons={lessons} now={now} teacher /> : <p className="card text-mute">No class has a timetable yet. Choose a class below to make one.</p> },
    ...(lessons.length ? [{ id: "all", label: "All lessons", icon: "📋", body: <TimetableList lessons={lessons} now={now} /> }] : []),
  ];
  const view = all ? "?view=all" : "";
  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} wide />
      <main className="container-wide py-4 sm:py-5">
        <Workspace
          label="Timetable menu"
          pages={[{ href: `/teacher${view}`, label: all ? "All classes" : "My classes", icon: "🏫" }, { href: `/teacher/timetable${view}`, label: "Timetable", icon: "📅", active: true }]}
          sections={sections}
          head={
            <header>
              <h1 className="h1">{all ? "Timetable of every class" : "My timetable"}</h1>
              {without.length > 0 && (
                <p className="text-sm text-mute">
                  Without coming lessons: {without.slice(0, 6).map((c, i) => <span key={c.id}>{i ? ", " : ""}<Link href={`/teacher/classes/${c.id}/schedule#plan`} className="font-bold text-brand-700 underline">{c.name}</Link></span>)}{without.length > 6 ? ` and ${without.length - 6} more` : ""}. Open one to make its timetable.
                </p>
              )}
            </header>
          }
        />
      </main>
    </>
  );
}
