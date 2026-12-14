import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import StudentWork from "@/components/progress/StudentWork";
import { requireRole } from "@/lib/auth";
import { firstName } from "@/lib/format";
import { loadCustomIelts } from "@/lib/ielts-custom";
import { isWorkTab } from "@/lib/progress/work";

export const metadata = { title: "Student work", robots: { index: false } };

/**
 * All of one student's work for their teacher (or the admin). Reads with the teacher's own client:
 * Row Level Security (teaches_student) decides what can be seen; teachers only reach their own students.
 */
export default async function StudentWorkForTeacher({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ tab?: string; open?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { supabase, profile } = await requireRole("teacher");
  const { data: st } = await supabase.from("profiles").select("id, full_name, username, role").eq("id", id).maybeSingle();
  if (!st || st.role !== "student") notFound();
  if (profile.role !== "admin") {
    // A teacher sees a student only through one of their own classes.
    const { data: mine } = await supabase.from("class_members").select("class_id, classes!inner(teacher_id)").eq("student_id", id).eq("classes.teacher_id", profile.id).limit(1);
    if (!mine?.length) notFound();
  }
  await loadCustomIelts();
  const tab = isWorkTab(sp.tab) ? sp.tab : "recent";
  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8 sm:py-10">
        <Link href={`/teacher/students/${id}`} className="text-sm font-bold text-brand-600 hover:underline">← {st.full_name}: progress</Link>
        <header>
          <p className="eyebrow">Student work</p>
          <h1 className="h1 mt-1">{st.full_name}</h1>
          <p className="mt-2 max-w-2xl text-mute">Every answer and every piece of writing {firstName(st.full_name)} has done, newest first.{st.username ? ` @${st.username}` : ""}</p>
        </header>
        <StudentWork supabase={supabase} studentId={id} you={false} base={`/teacher/students/${id}/work`} tab={tab} open={sp.open ?? null} />
      </main>
    </>
  );
}
