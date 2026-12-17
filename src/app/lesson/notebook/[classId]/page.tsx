import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import NoteText from "@/components/notes/NoteText";
import { getSessionProfile } from "@/lib/auth";
import { classRole } from "@/lib/class-access";
import { lessonWhen } from "@/lib/online-class";

export const metadata = { title: "Class notebook", robots: { index: false } };
export const dynamic = "force-dynamic";

type NoteRow = {
  session_id: string;
  author_id: string;
  body: string;
  shared: boolean;
  profiles: { full_name: string; role: string } | null;
};

/** Every lesson of one class with its notes, in order, so the course reads as one continuous notebook. */
export default async function NotebookPage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile)
    redirect(
      `/login?next=${encodeURIComponent(`/lesson/notebook/${classId}`)}`,
    );
  if (profile.status !== "active") redirect("/pending");
  if (!/^[0-9a-f-]{36}$/i.test(classId)) notFound();
  const [{ data: cls }, role, { data: member }] = await Promise.all([
    supabase.from("classes").select("name").eq("id", classId).maybeSingle(),
    classRole(supabase, classId),
    supabase
      .from("class_members")
      .select("student_id")
      .eq("class_id", classId)
      .eq("student_id", user.id)
      .maybeSingle(),
  ]);
  if (!cls || (!role && !member)) notFound();
  const teacher = !!role;

  const [{ data: sessions }, { data: notes }, { data: files }] =
    await Promise.all([
      supabase
        .from("class_sessions")
        .select("id, starts_at, topic")
        .eq("class_id", classId)
        .lte("starts_at", new Date(Date.now() + 14 * 86_400_000).toISOString())
        .order("starts_at"),
      supabase
        .from("lesson_notes")
        .select(
          "session_id, author_id, body, shared, profiles(full_name, role)",
        )
        .eq("class_id", classId),
      supabase
        .from("session_files")
        .select("session_id")
        .eq("class_id", classId),
    ]);
  const bySession = new Map<string, NoteRow[]>();
  for (const n of (notes ?? []) as unknown as NoteRow[]) {
    if (!n.body.trim()) continue;
    bySession.set(n.session_id, [...(bySession.get(n.session_id) ?? []), n]);
  }
  const fileCount = new Map<string, number>();
  for (const f of (files ?? []) as { session_id: string }[])
    fileCount.set(f.session_id, (fileCount.get(f.session_id) ?? 0) + 1);
  const list = (sessions ?? []) as {
    id: string;
    starts_at: string;
    topic: string | null;
  }[];

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x max-w-4xl space-y-6 py-8">
        <div>
          <Link
            href={teacher ? `/teacher/classes/${classId}/schedule` : "/student"}
            className="text-sm font-bold text-brand-600 hover:underline"
          >
            ← {teacher ? "Timetable" : "My dashboard"}
          </Link>
          <p className="eyebrow mt-3">{cls.name as string}</p>
          <h1 className="h1 mt-1">Class notebook</h1>
          <p className="mt-1 text-mute">
            {teacher
              ? "Every lesson's notes in order. Students see the notes you share, plus their own private notes."
              : "Every lesson's notes in order: your teacher's notes and your own. Open a lesson to add to your notes."}
          </p>
        </div>
        {!list.length && (
          <p className="card text-mute">No lessons on the timetable yet.</p>
        )}
        <ol className="space-y-4">
          {list.map((s, i) => {
            const rows = bySession.get(s.id) ?? [];
            const staff = rows.filter(
              (n) => n.author_id !== user.id && (teacher || n.shared),
            );
            const mine = !teacher
              ? rows.find((n) => n.author_id === user.id)
              : undefined;
            const files = fileCount.get(s.id) ?? 0;
            return (
              <li key={s.id} className="card space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-xl font-bold">
                    <span className="text-mute">{i + 1}.</span>{" "}
                    <Link href={`/lesson/${s.id}`} className="hover:underline">
                      {s.topic || "Class lesson"}
                    </Link>
                  </h2>
                  <span className="text-sm text-mute">
                    {lessonWhen(s.starts_at)}
                    {files
                      ? ` · 📎 ${files} file${files === 1 ? "" : "s"}`
                      : ""}
                  </span>
                </div>
                {staff.map((n) => (
                  <div
                    key={n.author_id}
                    className="rounded-2xl border border-line bg-white p-4"
                  >
                    <p className="mb-2 text-xs font-bold text-mute">
                      {n.profiles?.full_name ?? "Teacher"}
                      {teacher && !n.shared ? " (not shared yet)" : ""}
                    </p>
                    <NoteText text={n.body} />
                  </div>
                ))}
                {mine && (
                  <div className="rounded-2xl border border-line bg-lilac-100 p-4">
                    <p className="mb-2 text-xs font-bold text-mute">My notes</p>
                    <NoteText text={mine.body} />
                  </div>
                )}
                {!staff.length && !mine && (
                  <p className="text-sm text-mute">
                    No notes yet.{" "}
                    <Link
                      href={`/lesson/${s.id}`}
                      className="font-bold underline"
                    >
                      Open the lesson
                    </Link>
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </main>
    </>
  );
}
