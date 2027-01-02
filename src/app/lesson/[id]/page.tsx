import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import CourseSessionCard from "@/components/classes/CourseSessionCard";
import { courseSessions } from "@/lib/course/assessment";
import { matchLessons, timetableLessons, type SessionRow } from "@/lib/course/timetable-data";
import LessonFiles, { type LessonFile } from "@/components/notes/LessonFiles";
import NoteText from "@/components/notes/NoteText";
import NotesEditor from "@/components/notes/NotesEditor";
import { getSessionProfile } from "@/lib/auth";
import { joinLink, lessonFor } from "@/lib/class-lesson";
import { isDsat } from "@/lib/class-course";
import { PARENT_GATE_URL, parentGate } from "@/lib/parent-details";
import {
  LATE_AFTER_MIN,
  lessonState,
  lessonWhen,
  meetService,
  OPEN_BEFORE_MIN,
  startsIn,
  vnClock,
} from "@/lib/online-class";

export const metadata = { title: "Class lesson", robots: { index: false } };
export const dynamic = "force-dynamic";

type NoteRow = {
  author_id: string;
  body: string;
  shared: boolean;
  updated_at: string;
  profiles: { full_name: string; role: string } | null;
};

const MARK: Record<string, string> = {
  present: "Present",
  late: "Late",
  absent: "Absent",
  excused: "Excused",
};

export default async function LessonPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ closed?: string; nolink?: string }>;
}) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile)
    redirect(`/login?next=${encodeURIComponent(`/lesson/${id}`)}`);
  if (profile.status !== "active") redirect("/pending");
  const access = await lessonFor(supabase, user.id, id);
  if (!access) notFound();
  const { lesson, className } = access;
  if (isDsat(access.course)) redirect(`/andsat/buoi-hoc/${id}`);
  // Paid class, under 18 or no date of birth yet: parent details first (Vu, 17 Dec 2026).
  if (access.student && !access.classRole && (await parentGate(supabase, user.id, lesson.class_id))) redirect(PARENT_GATE_URL);
  const teacher = !!access.classRole;
  const now = Date.now();
  const state = lessonState(lesson, now);
  const start = new Date(lesson.starts_at).getTime();

  const [
    link,
    { data: notes },
    { data: files },
    { data: all },
    { data: mine },
    { data: marks },
  ] = await Promise.all([
    joinLink(lesson),
    supabase
      .from("lesson_notes")
      .select("author_id, body, shared, updated_at, profiles(full_name, role)")
      .eq("session_id", id),
    supabase
      .from("session_files")
      .select("id, name, mime, size")
      .eq("session_id", id)
      .order("created_at"),
    supabase
      .from("class_sessions")
      .select("id, class_id, starts_at, minutes, topic, place")
      .eq("class_id", lesson.class_id)
      .order("starts_at"),
    access.student && !teacher
      ? supabase
          .from("attendance")
          .select("status, source, joined_at")
          .eq("session_id", id)
          .eq("student_id", user.id)
          .maybeSingle()
      : Promise.resolve({ data: null }),
    teacher
      ? supabase
          .from("attendance")
          .select("status, source")
          .eq("session_id", id)
      : Promise.resolve({ data: [] as { status: string; source: string }[] }),
  ]);
  const list = (all ?? []) as SessionRow[];
  const at = list.findIndex((s) => s.id === id);
  // The course plan for this lesson: by its topic when the timetable was made by the site, else by order.
  const plan = access.course ? courseSessions(access.course) : [];
  const match = matchLessons(access.course, list);
  const planned = plan.find((x) => x.no === match.get(id)?.no) ?? null;
  const dated = planned ? timetableLessons([{ id: lesson.class_id, name: className, course: access.course }], list).find((l) => l.id === id) : undefined;
  const prev = at > 0 ? list[at - 1] : null;
  const next = at >= 0 && at < list.length - 1 ? list[at + 1] : null;
  const until = next
    ? new Date(next.starts_at).toISOString()
    : new Date(start + 8 * 86_400_000).toISOString();
  const { data: homework } = await supabase
    .from("assignments")
    .select("id, title, due_at")
    .eq("class_id", lesson.class_id)
    .gte("due_at", new Date(start).toISOString())
    .lte("due_at", until)
    .order("due_at")
    .limit(8);

  const rows = ((notes ?? []) as unknown as NoteRow[]).map((n) => ({
    ...n,
    staff: n.author_id !== user.id,
  })); // RLS lets others see only staff notes;
  const myNote = rows.find((n) => n.author_id === user.id) ?? null;
  const teacherNotes = rows.filter(
    (n) =>
      n.staff &&
      n.author_id !== user.id &&
      (teacher || n.shared) &&
      n.body.trim(),
  );
  const myMark = mine as {
    status: string;
    source: string;
    joined_at: string | null;
  } | null;
  const joined = ((marks ?? []) as { status: string; source: string }[]).filter(
    (m) => m.source === "join",
  ).length;
  const service = link ? meetService(link) : null;
  const inPerson = lesson.place && !link ? lesson.place : null;
  const fmtDue = (iso: string) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8">
        <div>
          <Link
            href={
              teacher
                ? `/teacher/classes/${lesson.class_id}/schedule`
                : "/student?tab=timetable"
            }
            className="block w-fit text-sm font-bold text-brand-600 hover:underline"
          >
            ← {teacher ? `${className}: timetable` : "My timetable"}
          </Link>
          <p className="eyebrow mt-3">{className} · class lesson</p>
          <h1 className="h1 mt-1">{lesson.topic || "Class lesson"}</h1>
          <p className="mt-1 text-mute">
            {lessonWhen(lesson.starts_at)} (Vietnam time) · {lesson.minutes}{" "}
            minutes{inPerson ? ` · ${inPerson}` : ""}
          </p>
        </div>

        {sp.closed && !teacher && (
          <p className="rounded-2xl bg-butter-100 p-4 font-semibold">
            {sp.closed === "soon"
              ? `The class opens ${OPEN_BEFORE_MIN} minutes before it starts. Come back then and press Join class.`
              : "This lesson has finished. Read the notes and files below, and do the homework."}
          </p>
        )}
        {sp.nolink && (
          <p className="rounded-2xl bg-butter-100 p-4 font-semibold">
            This lesson has no meeting link yet.{" "}
            {teacher
              ? "Add one on the timetable page."
              : "Your teacher will add it before the class."}
          </p>
        )}

        <section
          className="card-pop grid gap-4 sm:grid-cols-[2fr_1fr] sm:items-center"
          data-join
        >
          <div>
            <p className="text-xs font-bold text-mute">
              <span aria-hidden="true">🎥</span>{" "}
              {link
                ? `Online class on ${service}`
                : inPerson
                  ? "Class in person"
                  : "Online class"}
            </p>
            <p className="mt-1 font-display text-2xl font-bold">
              {state === "open"
                ? "The class is open now"
                : state === "soon"
                  ? `Starts ${startsIn(lesson.starts_at, now)}`
                  : "This lesson has finished"}
            </p>
            <p className="mt-1 text-sm text-ink-2">
              {teacher
                ? `Students can join from ${OPEN_BEFORE_MIN} minutes before ${vnClock(lesson.starts_at)}. Joining through this page marks them present (late after ${LATE_AFTER_MIN} minutes); you can still change the register.${state !== "soon" ? ` ${joined} joined through the site.` : ""}`
                : state === "over"
                  ? "Read the notes, open the files and do the homework below."
                  : link
                    ? `Press Join class from ${OPEN_BEFORE_MIN} minutes before the start. It opens ${service} and marks you present (late after ${LATE_AFTER_MIN} minutes).`
                    : inPerson
                      ? `See you at ${inPerson}.`
                      : "Your teacher will add the meeting link before the class."}
            </p>
            {myMark && (
              <p className="mt-2 text-sm font-semibold">
                Your attendance: {MARK[myMark.status] ?? myMark.status}
                {myMark.joined_at
                  ? ` (joined ${vnClock(myMark.joined_at)})`
                  : ""}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            {link && (state === "open" || teacher) ? (
              <a
                href={`/lesson/${id}/join`}
                className="btn btn-accent btn-lg"
                data-join-button
              >
                {teacher ? "Start the class" : "Join class"}
              </a>
            ) : link && state === "soon" ? (
              <span
                className="btn btn-lg cursor-not-allowed opacity-60"
                aria-disabled="true"
              >
                Join opens at{" "}
                {vnClock(
                  new Date(start - OPEN_BEFORE_MIN * 60_000).toISOString(),
                )}
              </span>
            ) : null}
            {teacher && (
              <Link
                href={`/teacher/classes/${lesson.class_id}/schedule#registers`}
                className="btn-soft"
              >
                Take the register
              </Link>
            )}
          </div>
        </section>

        {access.course && plan.length > 0 && at >= 0 && (
          <CourseSessionCard level={access.course} session={planned} total={plan.length} lessonNo={at + 1} teacher={teacher} classId={lesson.class_id} lessonId={id} dated={dated} />
        )}

        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-6">
            <section className="card space-y-3">
              <h2 className="h2 text-2xl">
                {teacher ? "Lesson notes for the class" : "Teacher's notes"}
              </h2>
              {teacher ? (
                <>
                  <NotesEditor
                    sessionId={id}
                    teacher
                    initial={myNote?.body ?? ""}
                    initialShared={myNote?.shared ?? false}
                    savedAt={myNote?.updated_at ?? null}
                  />
                  {teacherNotes.map((n) => (
                    <div
                      key={n.author_id}
                      className="rounded-2xl border border-line bg-white p-4"
                    >
                      <p className="mb-2 text-xs font-bold text-mute">
                        {n.profiles?.full_name ?? "Your teacher"}&apos;s notes{" "}
                        {n.shared ? "(shared)" : "(not shared yet)"}
                      </p>
                      <NoteText text={n.body} />
                    </div>
                  ))}
                </>
              ) : teacherNotes.length ? (
                teacherNotes.map((n) => (
                  <div
                    key={n.author_id}
                    className="rounded-2xl border border-line bg-white p-4"
                  >
                    {teacherNotes.length > 1 && (
                      <p className="mb-2 text-xs font-bold text-mute">
                        From {n.profiles?.full_name ?? "your teacher"}
                      </p>
                    )}
                    <NoteText text={n.body} />
                  </div>
                ))
              ) : (
                <p className="text-mute">
                  {state === "over"
                    ? "Your teacher hasn't shared notes for this lesson yet."
                    : "Your teacher's notes appear here after the lesson."}
                </p>
              )}
            </section>

            {!teacher && (
              <section className="card space-y-3">
                <h2 className="h2 text-2xl">My notes</h2>
                <p className="text-sm text-mute">
                  Write what you learned in your own words. Only you can see
                  these notes, and they stay with every lesson in your{" "}
                  <Link
                    href={`/lesson/notebook/${lesson.class_id}`}
                    className="font-bold underline"
                  >
                    class notebook
                  </Link>
                  .
                </p>
                <NotesEditor
                  sessionId={id}
                  teacher={false}
                  initial={myNote?.body ?? ""}
                  savedAt={myNote?.updated_at ?? null}
                />
              </section>
            )}
          </div>

          <div className="space-y-6">
            <section className="card space-y-3">
              <h2 className="h2 text-2xl">Files</h2>
              <LessonFiles
                sessionId={id}
                classId={lesson.class_id}
                files={(files ?? []) as LessonFile[]}
                teacher={teacher}
              />
            </section>

            <section className="card space-y-3">
              <h2 className="h2 text-2xl">Homework</h2>
              {(homework ?? []).length ? (
                <ul className="space-y-2">
                  {(homework ?? []).map((h) => (
                    <li
                      key={h.id as string}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-white p-3 text-sm"
                    >
                      <Link
                        href={
                          teacher
                            ? `/teacher/classes/${lesson.class_id}`
                            : `/student/assignments/${h.id}`
                        }
                        className="font-bold text-brand-700 underline"
                      >
                        {h.title as string}
                      </Link>
                      <span className="text-mute">
                        due {fmtDue(h.due_at as string)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-mute">
                  No class task has its deadline between this lesson and the next one.
                </p>
              )}
            </section>

            <section className="card space-y-2 text-sm">
              <h2 className="h2 text-2xl">Lessons in this class</h2>
              {prev && (
                <p>
                  ← Previous:{" "}
                  <Link
                    href={`/lesson/${prev.id}`}
                    className="font-bold text-brand-700 underline"
                  >
                    {prev.topic || lessonWhen(prev.starts_at)}
                  </Link>
                </p>
              )}
              {next && (
                <p>
                  Next →:{" "}
                  <Link
                    href={`/lesson/${next.id}`}
                    className="font-bold text-brand-700 underline"
                  >
                    {next.topic || lessonWhen(next.starts_at)}
                  </Link>
                </p>
              )}
              <p>
                <Link
                  href={`/lesson/notebook/${lesson.class_id}`}
                  className="font-bold text-brand-700 underline"
                >
                  📓 Class notebook
                </Link>
                : every lesson&apos;s notes in one place.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
