import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import Workspace from "@/components/dash/Workspace";
import { classPages } from "@/lib/class-pages";
import ClassSchedule, { type Mark, type Session } from "@/components/schedule/ClassSchedule";
import ClassRoomForm from "@/components/schedule/ClassRoomForm";
import { requireRole } from "@/lib/auth";
import { canManage, classRole } from "@/lib/class-access";

export const metadata = { title: "Timetable and attendance", robots: { index: false } };

export default async function SchedulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireRole("teacher");
  const [{ data: cls }, role, { data: members }, sess, { data: room }] = await Promise.all([
    supabase.from("classes").select("id, name").eq("id", id).maybeSingle(),
    classRole(supabase, id),
    supabase.from("class_members").select("profiles(id, full_name)").eq("class_id", id),
    supabase.from("class_sessions").select("id, starts_at, minutes, topic, place").eq("class_id", id).order("starts_at"),
    supabase.from("class_rooms").select("meet_url").eq("class_id", id).maybeSingle(),
  ]);
  if (!cls || !role) notFound();
  const sessions = (sess.data ?? []) as Session[];
  const { data: att } = sessions.length ? await supabase.from("attendance").select("session_id, student_id, status, note, source, joined_at").in("session_id", sessions.map((s) => s.id)) : { data: [] };
  const students = (members ?? [])
    .map((m) => m.profiles as unknown as { id: string; full_name: string } | null)
    .filter((p): p is { id: string; full_name: string } => !!p)
    .sort((a, b) => a.full_name.localeCompare(b.full_name, "vi"));

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} wide />
      <main className="container-wide py-4 sm:py-5">
        <Workspace
          label="Class menu"
          pages={classPages(id, "schedule")}
          sections={[{ id: "timetable", label: "Timetable", icon: "📅", body: (
            <>
        {sess.error ? (
          <p className="rounded-2xl bg-butter-100 p-4 font-semibold">The timetable is ready but not switched on yet: it needs database update 015. Ask the site owner to run it.</p>
        ) : (
          <>
          <ClassRoomForm classId={id} initial={(room?.meet_url as string | undefined) ?? ""} canEdit={canManage(role)} />
          <p className="text-sm">
            <Link href={`/lesson/notebook/${id}`} className="font-bold text-brand-700 underline">📓 Class notebook</Link>: every lesson&apos;s notes and files in order. Open a lesson to write notes, attach files and start the class.
          </p>
          <ClassSchedule classId={id} sessions={sessions} marks={(att ?? []) as Mark[]} students={students} canEdit={!!role && (canManage(role) || role === "marking")} canPlan={canManage(role)} now={Date.now()} />
          </>
        )}
            </>
          ) }]}
          head={
            <header>
              <h1 className="h1"><Link href="/teacher" className="mr-2 text-mute hover:text-ink" aria-label="Back to my classes">←</Link>{cls.name}: timetable and attendance</h1>
              <p className="max-w-4xl text-sm text-mute">Plan the lessons, take the register after each one, and see who is missing classes. Students see their next lesson and their own attendance on their dashboard.</p>
            </header>
          }
        />
      </main>
    </>
  );
}
