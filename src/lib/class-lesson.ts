/** Server helpers for one timetable lesson: who may see it, its meeting link and its attendance. */
import { classRole, type ClassRole } from "@/lib/class-access";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { meetLink } from "@/lib/online-class";

type Supa = Awaited<ReturnType<typeof createClient>>;

export type LessonRow = {
  id: string;
  class_id: string;
  starts_at: string;
  minutes: number;
  topic: string | null;
  place: string | null;
};

export type LessonAccess = {
  lesson: LessonRow;
  className: string;
  course: string | null; // the class's course level code ("B1", "I7"), if it has one
  classRole: ClassRole | null; // a teacher of this class (or the admin)
  student: boolean; // a student in this class
};

/** The lesson, if this person may see it (Row Level Security: the class's students and teachers). */
export async function lessonFor(
  supabase: Supa,
  userId: string,
  id: string,
): Promise<LessonAccess | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data: lesson } = await supabase
    .from("class_sessions")
    .select("id, class_id, starts_at, minutes, topic, place")
    .eq("id", id)
    .maybeSingle<LessonRow>();
  if (!lesson) return null;
  const [{ data: cls }, role, { data: member }] = await Promise.all([
    supabase
      .from("classes")
      .select("name, course")
      .eq("id", lesson.class_id)
      .maybeSingle(),
    classRole(supabase, lesson.class_id),
    supabase
      .from("class_members")
      .select("student_id")
      .eq("class_id", lesson.class_id)
      .eq("student_id", userId)
      .maybeSingle(),
  ]);
  if (!role && !member) return null;
  return {
    lesson,
    className: (cls?.name as string | undefined) ?? "Your class",
    course: (cls?.course as string | null | undefined) ?? null,
    classRole: role,
    student: !!member,
  };
}

/** The link the Join button opens: the lesson's own meeting link, else the class's link. */
export async function joinLink(lesson: LessonRow): Promise<string | null> {
  const own = meetLink(lesson.place);
  if (own) return own;
  const { data } = await createAdminClient()
    .from("class_rooms")
    .select("meet_url")
    .eq("class_id", lesson.class_id)
    .maybeSingle();
  return meetLink((data?.meet_url as string | undefined) ?? null);
}

/** Which of these classes have a class meeting link (for the timetable and the dashboards). */
export async function classesWithLink(
  classIds: string[],
): Promise<Set<string>> {
  if (!classIds.length) return new Set();
  const { data } = await createAdminClient()
    .from("class_rooms")
    .select("class_id, meet_url")
    .in("class_id", classIds);
  return new Set(
    ((data ?? []) as { class_id: string; meet_url: string }[])
      .filter((r) => meetLink(r.meet_url))
      .map((r) => r.class_id),
  );
}
