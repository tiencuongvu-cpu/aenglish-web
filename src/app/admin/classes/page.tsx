import { dsatName } from "@/lib/class-course";
import Link from "next/link";
import ClassForm from "@/components/admin/ClassForm";
import ConfirmButton from "@/components/ConfirmButton";
import LevelChip from "@/components/LevelChip";
import { requireRole } from "@/lib/auth";
import { deleteClassAdmin, setClassCourse } from "../actions";
import ClassCoursePicker from "@/components/admin/ClassCoursePicker";
import { courseOfLevel } from "@/lib/course/catalogue";
import { addClassTeacher, createClassFor, removeClassTeacher, setClassTeacherRole } from "../teacher-actions";
import { AddClassTeacher, CreateClassForTeacher } from "@/components/admin/ClassTeacherForms";
import { ROLE_LABEL } from "@/lib/class-access";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "Classes" };

type Cls = { id: string; name: string; level: string; description: string; join_code: string; teacher_id: string; profiles: { full_name: string } | null; class_members: { count: number }[] };

export default async function Classes() {
  const { supabase } = await requireRole("admin");
  const [{ data }, { data: staff }, { data: coRows }, courseRows] = await Promise.all([
    supabase.from("classes").select("id, name, level, description, join_code, teacher_id, profiles!classes_teacher_id_fkey(full_name), class_members(count)").order("created_at", { ascending: false }),
    supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"]).eq("status", "active").order("full_name"),
    supabase.from("class_teachers").select("*"),
    // "course" comes with update 021; before it, every class shows "No course yet".
    // "course_request" (update 029): the course a teacher picked when opening the class, waiting for the admin.
    supabase.from("classes").select("id, course, course_request").then((r) => (r.error ? supabase.from("classes").select("id, course") : r)),
  ]);
  type CourseRow = { id: string; course: string | null; course_request?: string | null };
  const courseList = ((courseRows.error ? [] : courseRows.data) ?? []) as CourseRow[];
  const courseOf = new Map(courseList.map((r) => [String(r.id), r.course ?? null]));
  const otherOf = new Set(courseList.filter((r) => !r.course && r.course_request === "NONE").map((r) => String(r.id)));
  const requestOf = new Map(courseList.filter((r) => !r.course && r.course_request && r.course_request !== "NONE").map((r) => [String(r.id), String(r.course_request)]));
  const co = (coRows ?? []) as { class_id: string; teacher_id: string; role: "full" | "marking"; share_pct?: number | null }[];
  // Pay split (migration 031): each added teacher's % of the class's teacher share; the first lead teacher gets the rest.
  const hasShares = co.length === 0 || co.some((t) => t.share_pct !== undefined);
  const classes = (data ?? []) as unknown as Cls[];
  const teachers = (staff ?? []) as { id: string; full_name: string }[];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Classes</p>
          <h1 className="h1 mt-2">All classes</h1>
          <p className="mt-2 max-w-2xl text-mute">Every class in the school, whoever teaches it. Open a class for a teacher, add more teachers to a class and choose what each may do. The teacher then runs the class from their own My classes page.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/report" className="btn-ghost">📋 Report on all classes</Link>
          <Link href="/admin/teachers" className="btn-ghost">🧑‍🏫 Teachers</Link>
        </div>
      </div>

      <section className="card-pop space-y-3" id="new-class">
        <h2 className="h2 text-2xl">Open a new class</h2>
        <p className="text-sm text-mute">Choose its first lead teacher (you can pick yourself). They see the class straight away and can add students, set tasks, mark and send emails. Add more lead teachers or teaching assistants on the class below.</p>
        <CreateClassForTeacher action={createClassFor} teachers={teachers} />
      </section>

      <div className="space-y-4">
        {classes.map((c) => (
          <section key={c.id} className="card space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <LevelChip level={c.level} />
                  <h2 className="font-display text-xl font-bold">{c.name}</h2>
                </div>
                <p className="mt-1 text-sm text-mute">
                  {c.profiles?.full_name ?? "—"} · {c.class_members?.[0]?.count ?? 0} students · join code <b className="font-mono text-ink">{c.join_code}</b>
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm" data-class-course>
                  <span className={courseOf.get(c.id) ? "badge bg-lime-100" : "badge bg-butter-100"}>{courseOf.get(c.id) ? courseOfLevel(courseOf.get(c.id)!)?.name ?? dsatName(courseOf.get(c.id)) ?? courseOf.get(c.id) : otherOf.has(c.id) ? "Other class (no course)" : "No course yet"}</span>
                  <ClassCoursePicker compact action={setClassCourse.bind(null, c.id)} course={courseOf.get(c.id) ?? null} />
                </div>
                {requestOf.has(c.id) && (
                  <ActionForm action={setClassCourse.bind(null, c.id)} className="mt-2 flex flex-wrap items-center gap-2 rounded-2xl border-2 border-ink bg-tang-100 p-2 text-sm" data-course-request>
                    <input type="hidden" name="course" value={requestOf.get(c.id)} />
                    <span>
                      <b>{c.profiles?.full_name ?? "The teacher"}</b> chose{" "}
                      <b>{courseOfLevel(requestOf.get(c.id)!)?.name ?? dsatName(requestOf.get(c.id)) ?? requestOf.get(c.id)}</b>. Confirm it so the students open the right course.
                    </span>
                    <button className="btn-soft min-h-9 py-1">Confirm</button>
                  </ActionForm>
                )}
              </div>
              <div className="flex gap-2">
                <Link href={`/teacher/classes/${c.id}/dashboard`} className="btn-soft">📊 Dashboard</Link>
                <Link href={`/teacher/classes/${c.id}`} className="btn-soft">Open class</Link>
                <ActionForm action={deleteClassAdmin.bind(null, c.id)}>
                  <ConfirmButton message={`Delete the class "${c.name}"? Its materials, homework and marks are deleted too. Student accounts stay.`}>Delete</ConfirmButton>
                </ActionForm>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-white p-3" data-class-teachers>
              <p className="text-sm font-bold">Teaching team</p>
              <p className="text-xs text-mute">Lead teachers teach and run the class. Teaching assistants take attendance, write lesson notes and mark, but can&apos;t change the course, timetable, tasks, students or fees. Pay: give each added teacher a % of the class&apos;s teacher share; the first lead teacher gets the rest.</p>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="flex flex-wrap items-center gap-2"><b>{c.profiles?.full_name ?? "—"}</b><span className="badge bg-lime-100">{ROLE_LABEL.main} (first)</span>{hasShares && <span className="text-xs text-mute" data-first-share>Pay: {100 - Math.min(100, co.filter((t) => t.class_id === c.id).reduce((n, t) => n + (t.share_pct ?? 0), 0))}% of the class&apos;s teacher share</span>}</li>
                {co.filter((t) => t.class_id === c.id).map((t) => (
                  <li key={t.teacher_id} className="flex flex-wrap items-center gap-2">
                    <b>{teachers.find((x) => x.id === t.teacher_id)?.full_name ?? "Teacher"}</b>
                    <ActionForm action={setClassTeacherRole.bind(null, c.id, t.teacher_id)} className="flex items-center gap-1">
                      <select name="role" defaultValue={t.role} className="input min-h-8 py-1 text-sm" aria-label="Rights">
                        <option value="full">{ROLE_LABEL.full}</option>
                        <option value="marking">{ROLE_LABEL.marking}</option>
                      </select>
                      {hasShares && (
                        <label className="flex items-center gap-1 text-xs text-mute">
                          Pay
                          <input name="share_pct" type="number" min={0} max={100} step={1} defaultValue={t.share_pct ?? 0} className="input min-h-8 w-16 py-1 text-sm" aria-label="Pay share %" />%
                        </label>
                      )}
                      <button className="btn-soft min-h-8 py-1">Save</button>
                    </ActionForm>
                    <ActionForm action={removeClassTeacher.bind(null, c.id, t.teacher_id)}>
                      <ConfirmButton className="btn-soft min-h-8 py-1" message="Take this teacher off the class? The class and its work stay.">Remove</ConfirmButton>
                    </ActionForm>
                  </li>
                ))}
              </ul>
              <div className="mt-3">
                <AddClassTeacher action={addClassTeacher.bind(null, c.id)} classId={c.id} teachers={teachers.filter((t) => t.id !== c.teacher_id && !co.some((x) => x.class_id === c.id && x.teacher_id === t.id))} />
              </div>
            </div>
            <details className="rounded-2xl bg-paper p-3">
              <summary className="cursor-pointer text-sm font-bold">Edit name, level, first lead teacher or description</summary>
              <div className="mt-3">
                <ClassForm c={c} teachers={teachers} />
              </div>
            </details>
          </section>
        ))}
        {!classes.length && <p className="card text-center text-mute">No classes yet.</p>}
      </div>
    </>
  );
}
