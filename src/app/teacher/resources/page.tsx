/**
 * Teaching resources (Vu, 17 Dec 2026): for each course, everything a teacher needs to teach it, in one place:
 * the course plan and assessment forms, a lesson plan for every unit, the student's book, the homework book and
 * the teacher's book (PDF, view or download), and the teacher's notes. Teachers and the admin only: the teacher's
 * book and lesson plans hold the answer keys. The teacher's own courses come first.
 */
import { statSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import { requireRole } from "@/lib/auth";
import { COURSES, courseColor, introHref, learnHref, type Course } from "@/lib/course/catalogue";
import { coursePath, levelItems } from "@/lib/course/online";
import { TEACHER_FILES } from "@/lib/course/teacher-files";
import { unitLabel } from "@/lib/course/types";

export const metadata = { title: "Teaching resources", robots: { index: false } };
export const dynamic = "force-dynamic";

const fileOf = (lv: string, part: "course" | "homework" | "teacher") => {
  const ielts = /^i[578]$/.test(lv);
  const name =
    part === "teacher"
      ? ielts ? `aenglish-academic-ielts-teachers-book-${lv}.pdf` : `aenglish-core-english-teachers-book-${lv}.pdf`
      : part === "homework"
        ? ielts ? `aenglish-academic-ielts-homework-${lv}.pdf` : `aenglish-core-english-homework-${lv}.pdf`
        : ielts ? `aenglish-academic-ielts-course-${lv}.pdf` : `aenglish-core-english-${lv}.pdf`;
  try {
    return statSync(path.join(process.cwd(), "private", "downloads", name)).size > 0;
  } catch {
    return false;
  }
};

function Pdf({ title, about, href, ready }: { title: string; about: string; href: string; ready: boolean }) {
  return (
    <li className="flex flex-wrap items-center gap-2 rounded-2xl bg-paper p-3">
      <div className="mr-auto min-w-0">
        <p className="font-bold">{title}</p>
        <p className="text-xs text-mute">{about}</p>
      </div>
      {ready ? (
        <>
          <a href={`${href}${href.includes("?") ? "&" : "?"}view=1`} target="_blank" rel="noopener" className="btn-soft min-h-9 py-1">Read</a>
          <a href={href} className="btn-soft min-h-9 py-1" download>Download</a>
        </>
      ) : (
        <span className="badge bg-butter-100">Being prepared</span>
      )}
    </li>
  );
}

/** A course this teacher doesn't teach yet: its resources open when they teach a class on it (Vu, 18 Dec 2026). */
function LockedCourse({ c }: { c: Course }) {
  const col = courseColor(c);
  return (
    <div className="card flex flex-wrap items-center gap-2" data-course-resources-locked={c.level}>
      <span className={`badge text-white ${col.solid}`}>{c.short}</span>
      <span className="font-display text-xl font-bold">{c.name}</span>
      <span className="ml-auto text-sm text-mute">🔒 Opens when you teach a class on this course</span>
      <Link href={introHref(c)} className="text-sm font-bold text-brand-600 hover:underline">Programme →</Link>
    </div>
  );
}

function CourseResources({ c, open, classes }: { c: Course; open: boolean; classes: string[] }) {
  const lv = c.level.toLowerCase();
  const items = levelItems(c.level);
  const col = courseColor(c);
  return (
    <details open={open} id={c.level.toLowerCase()} className="card scroll-mt-24 space-y-4" data-course-resources={c.level}>
      <summary className="flex cursor-pointer flex-wrap items-center gap-2">
        <span className={`badge text-white ${col.solid}`}>{c.short}</span>
        <span className="font-display text-xl font-bold">{c.name}</span>
        {classes.length > 0 && <span className="text-sm text-mute">You teach: {classes.join(", ")}</span>}
      </summary>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="space-y-2">
          <h3 className="font-bold">1. The course</h3>
          <p className="text-sm text-mute">
            {c.weeks} weeks, {c.classes} classes of {c.classMinutes} minutes, {c.series === "ielts" ? "a Starter unit, " : ""}12 units, 2 reviews and a final test. The course plan shows every session, what to teach, the homework and the assessment form for each session and stage.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href={`/course/${lv}/assessment`} className="btn min-h-9 py-1">Course plan and assessment forms</Link>
            <Link href={learnHref(c)} className="btn-soft min-h-9 py-1">What students see</Link>
            <Link href={introHref(c)} className="btn-soft min-h-9 py-1">Course intro page</Link>
          </div>
          <h3 className="pt-2 font-bold">2. Books (PDF)</h3>
          <ul className="space-y-2">
            <Pdf title="Teacher's book" about="Programme, a lesson plan for every unit with timings, and all answer keys." href={`/course/${lv}/book?part=teacher`} ready={fileOf(lv, "teacher")} />
            <Pdf title="Student's book" about="The units, reviews and final test, as students use them." href={`/course/${lv}/book`} ready={fileOf(lv, "course")} />
            <Pdf title="Homework book" about="Every homework day with its exercises and answer key." href={`/course/${lv}/book?part=homework`} ready={fileOf(lv, "homework")} />
          </ul>
        </section>
        <section className="space-y-2">
          <h3 className="font-bold">3. Lesson plan for each unit</h3>
          <p className="text-sm text-mute">Aims, timings, step-by-step plan, Before class and Extra practice sheets, answer keys. Audio plays inside each unit page.</p>
          <ol className="grid gap-1 text-sm sm:grid-cols-2">
            {items.map((i) =>
              i.kind === "unit" ? (
                <li key={i.code}>
                  {i.ready ? (
                    <Link href={`${coursePath(i.code)}/teacher`} className="block rounded-xl px-2 py-1 hover:bg-paper-2">
                      <b>{unitLabel(i.no)}</b> · {i.title}
                    </Link>
                  ) : (
                    <span className="block px-2 py-1 text-mute">{unitLabel(i.no)} · {i.title} (coming)</span>
                  )}
                </li>
              ) : (
                <li key={i.code}>
                  <Link href={coursePath(i.code)} className="block rounded-xl px-2 py-1 text-mute hover:bg-paper-2">
                    <b className="text-ink">{i.kind === "test" ? "Final test" : i.title}</b>
                  </Link>
                </li>
              ),
            )}
          </ol>
        </section>
      </div>
    </details>
  );
}

export default async function TeacherResources() {
  const { supabase, profile } = await requireRole("teacher");
  // The courses of the classes this teacher (or the admin, as a teacher) teaches come first and open.
  const [{ data: own }, { data: co }] = await Promise.all([
    supabase.from("classes").select("id, name, course").eq("teacher_id", profile.id),
    supabase.from("class_teachers").select("classes(id, name, course)").eq("teacher_id", profile.id),
  ]);
  const mine = [...(own ?? []), ...((co ?? []).map((r) => r.classes as unknown as { id: string; name: string; course: string | null } | null).filter(Boolean) as { id: string; name: string; course: string | null }[])];
  const classesOf = (level: string) => [...new Set(mine.filter((m) => m.course === level).map((m) => m.name))];
  const myCourses = COURSES.filter((c) => classesOf(c.level).length);
  const others = COURSES.filter((c) => !classesOf(c.level).length);
  const general = TEACHER_FILES.filter((f) => !f.course);
  // Only the school opens every course; a teacher opens the courses of the classes they teach.
  const admin = profile.role === "admin";

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8 sm:py-10">
        <div>
          <Link href="/teacher" className="text-sm font-bold text-brand-600 hover:underline">← My classes</Link>
          <p className="eyebrow mt-3">For teachers</p>
          <h1 className="h1 mt-2">Teaching resources</h1>
          <p className="mt-2 max-w-2xl text-mute">
            Everything you need to teach each course: the course plan, a lesson plan for every unit, assessment forms and the books to read online or download. Only teachers and the school can open this page, because it has the answer keys. Each course opens for the teachers of its classes.
          </p>
        </div>

        {myCourses.length > 0 ? (
          <section className="space-y-3">
            <h2 className="h2 text-2xl">Your courses</h2>
            {myCourses.map((c) => <CourseResources key={c.level} c={c} open classes={classesOf(c.level)} />)}
          </section>
        ) : (
          <p className="card text-mute">{admin ? "When you teach a class with a course, its resources appear here first. As the school, you can open every course below." : "Each course opens here when you teach a class on it (lead teacher or teaching assistant). Ask the school to add you to a class, or create a class for the course."}</p>
        )}

        <section className="space-y-3">
          <h2 className="h2 text-2xl">{myCourses.length ? "Other courses" : "All courses"}</h2>
          {others.map((c) => (admin ? <CourseResources key={c.level} c={c} open={false} classes={[]} /> : <LockedCourse key={c.level} c={c} />))}
        </section>

        <section className="card space-y-3">
          <h2 className="h2 text-xl">More for teachers</h2>
          <ul className="space-y-2">
            {general.map((f) => (
              <Pdf key={f.key} title={f.title} about={f.about} href={`/downloads/teacher/${f.key}`} ready={(() => { try { return statSync(path.join(process.cwd(), "private", "downloads", path.basename(f.file))).size > 0; } catch { return false; } })()} />
            ))}
            <li className="flex flex-wrap items-center gap-2 rounded-2xl bg-paper p-3">
              <div className="mr-auto">
                <p className="font-bold">Teaching bank</p>
                <p className="text-xs text-mute">Ready tasks, IELTS prompts and lessons to set for your classes.</p>
              </div>
              <Link href="/teacher/bank" className="btn-soft min-h-9 py-1">Open</Link>
            </li>
            <li className="flex flex-wrap items-center gap-2 rounded-2xl bg-paper p-3">
              <div className="mr-auto">
                <p className="font-bold">Study tips</p>
                <p className="text-xs text-mute">Tips by skill, question type and course to share with students.</p>
              </div>
              <Link href="/tips" className="btn-soft min-h-9 py-1">Open</Link>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
