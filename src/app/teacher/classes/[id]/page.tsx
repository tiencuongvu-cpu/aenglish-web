import { dsatName } from "@/lib/class-course";
import { SERIES } from "@/lib/course/series";
import { createClient } from "@/lib/supabase/server";
import Workspace, { type Section } from "@/components/dash/Workspace";
import { classPages } from "@/lib/class-pages";
import ClassCodeCard from "@/components/teacher/ClassCodeCard";
import { SITE_URL } from "@/lib/story-email-format";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { SkillBars } from "@/components/Charts";
import ConfirmButton from "@/components/ConfirmButton";
import ContactEmailForm from "@/components/ContactEmailForm";
import MaterialUpload from "@/components/MaterialUpload";
import { AddStudentForm, ImportStudentsForm, PickStudentsForm } from "@/components/StudentForms";
import { requireRole } from "@/lib/auth";
import { getPrompt } from "@/lib/writing";
import { setTitle } from "@/lib/speaking";
import { AssignWorkForm } from "@/components/ClassWork";
import { libraryOptions } from "@/lib/class-work";
import { aiOwnTask, aiTaskNote, assignWork } from "../../class-work-actions";
import { studentCandidates } from "@/lib/class-roster";
import { loadContactEmails, nameList } from "@/lib/contact-email";
import { PulseTable } from "@/components/progress/StudyCards";
import { lastSeen as lastSeenText, loadPulse, quietFor } from "@/lib/progress/study";
import { fmtDate, initials, levelColor, SKILL_COLOR, SKILL_LABEL, SKILLS } from "@/lib/format";
import {
  addExistingStudents,
  addLinkMaterial,
  addStudent,
  deleteClass,
  deleteMaterial,
  deleteStudent,
  importStudents,
  removeFromClass,
  resetPassword,
  setStudentEmail,
  updateStudentName,
} from "../../actions";
import { loadCustomIelts } from "@/lib/ielts-custom";
import { canManage, classRole, ROLE_LABEL } from "@/lib/class-access";
import ClassFees from "@/components/fees/ClassFees";
import { loadFees } from "@/lib/fees-data";
import ActionForm from "@/components/ActionForm";
import CoursePlanForm from "@/components/course/CoursePlanForm";
import ClassCourseMaterials from "@/components/classes/ClassCourseMaterials";
import { courseHomework } from "../../course-plan-actions";
import { COURSES, courseOfLevel, learnHref } from "@/lib/course/catalogue";
import { getPricing } from "@/lib/course/pricing-server";
import { offerOpen } from "@/lib/course/pricing";
import ClassCoursePicker from "@/components/admin/ClassCoursePicker";
import { setClassCourse } from "@/app/admin/actions";

type Student = { id: string; full_name: string; username: string | null };

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("classes").select("name").eq("id", id).maybeSingle();
  return { title: data?.name ? `${data.name} · Class` : "Class", robots: { index: false } };
}

export default async function ClassPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireRole("teacher");

  const pickerP = studentCandidates(supabase, id); // needs only the class id; checks the role itself
  // Everything that only needs the class id starts at once (Row Level Security keeps other teachers' classes out).
  const [{ data: cls }, { data: members }, { data: materials }, { data: assignments }, { data: subs }, , role, { data: staffRows }, pricing] = await Promise.all([
    supabase.from("classes").select("*").eq("id", id).single(),
    supabase.from("class_members").select("student_id, profiles(id, full_name, username)").eq("class_id", id),
    supabase.from("materials").select("*").eq("class_id", id).order("created_at", { ascending: false }),
    supabase.from("assignments").select("id, title, skill, due_at, max_score, ielts_kind, ielts_item, submissions(count)").eq("class_id", id).order("created_at", { ascending: false }).order("due_at", { ascending: true }),
    supabase.from("submissions").select("student_id, assignment_id, score, graded_at, assignments!inner(class_id, max_score, skill)").eq("assignments.class_id", id),
    loadCustomIelts(),
    // What this teacher may do here (the database enforces the same rules).
    classRole(supabase, id),
    supabase.rpc("class_staff", { cid: id }),
    getPricing(),
  ]);
  if (!cls) notFound();
  if (!role) notFound();
  const manage = canManage(role);
  const staff = ((staffRows ?? []) as { teacher_id: string; full_name: string; role: "main" | "full" | "marking" }[]);

  const students = (members ?? [])
    .map((m) => m.profiles as unknown as Student | null)
    .filter((p): p is Student => !!p)
    .sort((a, b) => a.full_name.localeCompare(b.full_name, "vi"));
  const ids = students.map((s) => s.id);

  // Then everything that needs the student list, together.
  // Emails are read with the service role, only after the class check above (notFound for other classes).
  const feesP = manage ? loadFees(supabase, { classIds: [id] }) : Promise.resolve(null);
  const [{ data: writingRows }, { data: speakingRows }, pulse, picker, workOptions, emailInfo] = await Promise.all([
    ids.length
      ? supabase.from("writing_attempts").select("id, user_id, task, prompt_id, overall, engine, created_at").in("user_id", ids).order("created_at", { ascending: false }).limit(200)
      : Promise.resolve({ data: [] }),
    ids.length
      ? supabase.from("speaking_attempts").select("id, user_id, mode, set_id, overall, created_at").in("user_id", ids).order("created_at", { ascending: false }).limit(200)
      : Promise.resolve({ data: [] }),
    loadPulse(supabase, students),
    pickerP,
    libraryOptions(cls.level),
    loadContactEmails(ids),
  ]);
  const noEmail = students.filter((s) => !emailInfo.get(s.id)?.email);
  const emailNote = !students.length
    ? ""
    : noEmail.length
      ? `${noEmail.length} of ${students.length} student${students.length === 1 ? "" : "s"} ${noEmail.length === 1 ? "has" : "have"} no email yet (${nameList(noEmail.map((s) => s.full_name))}): they see the task on their dashboard but don't get the email.`
      : `All ${students.length} student${students.length === 1 ? " has" : "s have"} an email for tasks.`;
  const writing = (writingRows ?? []) as { id: string; user_id: string; task: number; prompt_id: string; overall: number; engine: string; created_at: string }[];
  const speaking = (speakingRows ?? []) as { id: string; user_id: string; mode: string; set_id: string; overall: number; created_at: string }[];
  const quietIds = new Set(pulse.filter((r) => quietFor(r)).map((r) => r.id));
  const pulseBy = new Map(pulse.map((r) => [r.id, r]));
  const nameOf = new Map(students.map((s) => [s.id, s.full_name]));
  const latestIelts = [
    ...writing.map((w) => ({ href: `/writing/attempts/${w.id}`, user_id: w.user_id, overall: w.overall, created_at: w.created_at, label: `Writing Task ${w.task} · ${getPrompt(w.prompt_id)?.title ?? w.prompt_id}` })),
    ...speaking.map((w) => ({ href: `/speaking/attempts/${w.id}`, user_id: w.user_id, overall: w.overall, created_at: w.created_at, label: `Speaking · ${setTitle(w.set_id)}` })),
  ].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const ieltsBy = students
    .map((s) => {
      const mine = writing.filter((w) => w.user_id === s.id);
      const avg = (t: number) => {
        const list = mine.filter((w) => w.task === t).slice(0, 5);
        return list.length ? Math.round((list.reduce((x, w) => x + Number(w.overall), 0) / list.length) * 2) / 2 : null;
      };
      const sp = speaking.filter((w) => w.user_id === s.id).slice(0, 5);
      return { s, n: mine.length, t1: avg(1), t2: avg(2), sn: speaking.filter((w) => w.user_id === s.id).length, sp: sp.length ? Math.round((sp.reduce((x, w) => x + Number(w.overall), 0) / sp.length) * 2) / 2 : null };
    })
    .filter((r) => r.n > 0 || r.sn > 0)
    .sort((a, b) => b.n + b.sn - a.n - a.sn);

  const tasks = assignments ?? [];
  const now = Date.now();
  const dueTasks = tasks.filter((a) => a.due_at && new Date(a.due_at).getTime() < now);
  type Sub = { student_id: string; assignment_id: string; score: number | null; graded_at: string | null; assignments: { max_score: number; skill: string } };
  const allSubs = (subs ?? []) as unknown as Sub[];
  const gradedSubs = allSubs.filter((s) => s.score != null);
  const pctOf = (s: Sub) => (Number(s.score) / Number(s.assignments.max_score)) * 100;

  const ranking = students
    .map((st) => {
      const mine = allSubs.filter((x) => x.student_id === st.id);
      const graded = mine.filter((x) => x.score != null);
      const pct = graded.length ? Math.round(graded.reduce((t, x) => t + pctOf(x), 0) / graded.length) : null;
      const missing = dueTasks.filter((a) => !mine.some((m) => m.assignment_id === a.id)).length;
      return { ...st, done: mine.length, pct, missing };
    })
    .sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1) || b.done - a.done);

  const classAvg = gradedSubs.length ? Math.round(gradedSubs.reduce((t, s) => t + pctOf(s), 0) / gradedSubs.length) : null;
  const handedDue = allSubs.filter((s) => dueTasks.some((a) => a.id === s.assignment_id)).length;
  const completion = dueTasks.length && students.length ? Math.round((handedDue / (dueTasks.length * students.length)) * 100) : null;
  const toMark = allSubs.filter((s) => !s.graded_at).length;
  const skillData: Record<string, number | null> = {};
  for (const sk of SKILLS) {
    const v = gradedSubs.filter((s) => s.assignments.skill === sk).map(pctOf);
    skillData[sk] = v.length ? Math.round(v.reduce((x, y) => x + y, 0) / v.length) : null;
  }
  const attention = ranking.filter((r) => r.missing >= 1 || (r.pct != null && r.pct < 65) || quietIds.has(r.id)).slice(0, 6);
  const col = levelColor(cls.level);

  const fees = await feesP;
  const sections: Section[] = [
    { id: "overview", label: "At a glance", icon: "👀", body: (
      <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["Class average", classAvg == null ? "–" : `${classAvg}%`, "bg-lime-100"],
              ["Handed in on time", completion == null ? "–" : `${completion}%`, "bg-sky-100"],
              ["Waiting for marking", toMark, toMark ? "bg-tang-100" : "bg-white"],
              ["Students", students.length, "bg-lilac-100"],
            ].map(([l, v, bg]) => (
              <div key={l as string} className={`rounded-xl border border-line px-4 py-2.5 ${bg}`}>
                <p className="text-sm font-bold text-mute">{l}</p>
                <p className="mt-1 font-display text-2xl font-extrabold">{v}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-3 lg:grid-cols-3">
            <div className="card">
              <h2 className="h2">Class skills</h2>
              <p className="mb-5 text-sm text-mute">Average mark in each skill.</p>
              <SkillBars data={skillData} />
            </div>
            <div className="card">
              <h2 className="h2">Needs attention</h2>
              <p className="mb-4 text-sm text-mute">Missing work, an average below 65%, or no study for 7 days.</p>
              <ul className="space-y-2">
                {attention.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-2 rounded-2xl bg-paper px-3 py-2.5 text-sm">
                    <span className="font-bold">{r.full_name}</span>
                    <span className="flex gap-1.5">
                      {r.missing > 0 && <span className="badge bg-rose-100 text-rose-500">{r.missing} missing</span>}
                      {r.pct != null && r.pct < 65 && <span className="badge bg-butter-300">{r.pct}%</span>}
                      {quietIds.has(r.id) && <span className="badge bg-paper-2 text-ink">quiet {pulseBy.get(r.id)?.stats.lastDay ? "7+ days" : "· never studied"}</span>}
                    </span>
                  </li>
                ))}
                {!attention.length && <li className="rounded-2xl bg-lime-100 p-3 text-sm font-semibold">Everyone is on track. 🎉</li>}
              </ul>
            </div>
            <div className="card-pop">
              <h2 className="h2">Leaderboard</h2>
              <p className="mb-4 text-sm text-mute">Average of marked work; tasks handed in show effort.</p>
              <ol className="space-y-1.5">
                {ranking.map((st, i) => (
                  <li key={st.id} className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto_2.75rem] items-center gap-2 text-sm">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ${i < 3 && st.pct != null ? ["bg-butter-300", "bg-line", "bg-tang-100"][i] : "bg-paper"}`}>{i + 1}</span>
                    <span className="truncate font-semibold">{st.full_name}</span>
                    <span className="text-xs text-mute">{st.done}/{tasks.length}</span>
                    <span className="text-right font-bold">{st.pct == null ? "–" : `${st.pct}%`}</span>
                  </li>
                ))}
                {!ranking.length && <li className="text-sm text-mute">No students yet.</li>}
              </ol>
            </div>
          </div>
      </>
    ) },
    { id: "tasks", label: "Tasks", icon: "📝", badge: toMark, body: (
        <section className="card scroll-mt-24 space-y-5">
          <h2 className="h2 text-2xl">Tasks</h2>
          <ul className="divide-y divide-line">
            {tasks.map((a) => {
              const n = a.submissions?.[0]?.count ?? 0;
              return (
                <li key={a.id}>
                  <Link href={`/teacher/assignments/${a.id}`} className="group flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-paper-2">
                    <span className={`badge shrink-0 ${SKILL_COLOR[a.skill][1]} ${SKILL_COLOR[a.skill][2]}`}>{SKILL_LABEL[a.skill]}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold group-hover:text-brand-700">{a.title}</span>
                      <span className="mt-0.5 block text-sm text-mute">Due {fmtDate(a.due_at)}</span>
                    </span>
                    <span className={`badge shrink-0 ${n >= students.length && students.length ? "bg-lime-300 text-ink" : "bg-white"}`}>{n}/{students.length}<span className="hidden sm:inline">&nbsp;handed in</span></span>
                  </Link>
                </li>
              );
            })}
            {!tasks.length && <li className="text-mute">No tasks yet.</li>}
          </ul>
        </section>
    ) },
    ...(manage ? [{ id: "set-work", label: "Set work", icon: "➕", body: (
        <section className="card space-y-5">
          {manage && (
            <CoursePlanForm
              classId={id}
              action={courseHomework.bind(null, id)}
              classLevel={cls.course ?? cls.level}
              planned={COURSES.map((c) => ({ name: c.name, units: 15, set: tasks.filter((a) => a.ielts_kind === "lesson" && String(a.ielts_item ?? "").startsWith(`course-${c.level.toLowerCase()}-`) && !/-(prep|extra)$/.test(String(a.ielts_item))).length })).filter((p) => p.set > 0)}
            />
          )}
          {manage && <AssignWorkForm action={assignWork.bind(null, id)} draft={aiTaskNote.bind(null, id)} draftOwn={aiOwnTask.bind(null, id)} options={workOptions} isAdmin={profile.role === "admin"} emailNote={emailNote} />}
          {manage && <p className="text-sm text-mute">Looking for something? <Link href="/teacher/bank" className="font-bold text-brand-600 underline">Search the whole teaching bank</Link> and set it from there.</p>}
        </section>
    ) }] : []),
    { id: "students", label: `Students (${students.length})`, icon: "🎒", body: (
        <section className="card scroll-mt-24 space-y-5">
          <h2 className="h2 text-2xl">Students</h2>
          {noEmail.length > 0 && (
            <p className="rounded-2xl bg-butter-100 p-3 text-sm" data-no-email>
              <b>✉️ {noEmail.length} student{noEmail.length === 1 ? " has" : "s have"} no email yet:</b> {nameList(noEmail.map((s) => s.full_name), 8)}. They see every task on their dashboard but don&apos;t get task emails. Add an email under <b>Manage</b>, or ask them to add one in <b>My account</b> (they see a reminder when they sign in).
            </p>
          )}
          <ul className="divide-y divide-line">
            {students.map((s) => (
              <li key={s.id} className="py-3">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-lilac-100 text-xs font-extrabold">{initials(s.full_name)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{s.full_name}</span>
                      <span className="block text-xs font-semibold text-mute">
                        {s.username ? `@${s.username} · ` : ""}
                        {pulseBy.get(s.id)?.stats.streak ? `🔥 ${pulseBy.get(s.id)!.stats.streak} · ` : ""}active {pulseBy.get(s.id) ? lastSeenText(pulseBy.get(s.id)!.stats.lastDay) : "never"}
                        {pulseBy.get(s.id)?.level ? ` · level check ${pulseBy.get(s.id)!.level!.level}` : ""}
                        {" · "}
                        {emailInfo.get(s.id)?.email ? <span className="text-lime-700">✉️ has email</span> : <span className="text-rose-500">no email yet</span>}
                      </span>
                    </span>
                    <Link href={`/teacher/students/${s.id}`} className="btn-soft hidden sm:inline-flex">Progress &amp; notes</Link>
                    {manage && <span className="btn-soft pointer-events-none group-open:bg-ink group-open:text-paper">Manage</span>}
                  </summary>
                  {manage && <div className="mt-3 grid gap-3 rounded-2xl bg-paper p-4 sm:grid-cols-2">
                    <ActionForm action={updateStudentName.bind(null, id, s.id)} className="space-y-1.5">
                      <label className="label" htmlFor={`name-${s.id}`}>Full name</label>
                      <div className="flex gap-2">
                        <input className="input" id={`name-${s.id}`} name="full_name" defaultValue={s.full_name} />
                        <button className="btn-soft shrink-0">Save</button>
                      </div>
                    </ActionForm>
                    <ActionForm reset action={resetPassword.bind(null, id, s.id)} className="space-y-1.5">
                      <label className="label" htmlFor={`pw-${s.id}`}>New password</label>
                      <div className="flex gap-2">
                        <input className="input" id={`pw-${s.id}`} name="password" placeholder="At least 6 characters" minLength={6} required />
                        <button className="btn-soft shrink-0">Reset</button>
                      </div>
                    </ActionForm>
                    <div className="sm:col-span-2">
                      <ContactEmailForm
                        action={setStudentEmail.bind(null, s.id)}
                        id={`email-${s.id}`}
                        label={emailInfo.get(s.id)?.source === "signin" ? "Email for tasks (their sign-in email)" : "Email for tasks"}
                        initial={emailInfo.get(s.id)?.email ?? ""}
                        placeholder="Not set yet: e.g. name@gmail.com"
                        compact
                      />
                    </div>
                    <div className="flex flex-wrap gap-2 sm:col-span-2">
                      <ActionForm action={removeFromClass.bind(null, id, s.id)}>
                        <ConfirmButton className="btn-soft" message="Remove this student from the class? Their account stays.">Remove from class</ConfirmButton>
                      </ActionForm>
                      <ActionForm action={deleteStudent.bind(null, id, s.id)}>
                        <ConfirmButton message="Delete this account and all its work? This cannot be undone.">Delete account</ConfirmButton>
                      </ActionForm>
                    </div>
                  </div>}
                </details>
              </li>
            ))}
            {!students.length && <li className="py-3 text-mute">No students yet. Share the class code, or add students below.</li>}
          </ul>
        </section>
    ) },
    ...(manage ? [{ id: "add-students", label: "Add students", icon: "👋", body: (
      <>
        <div className="rounded-3xl bg-paper p-5">
            <PickStudentsForm action={addExistingStudents.bind(null, id)} candidates={picker.list} more={picker.more} />
          </div>
          <div className="space-y-5 rounded-3xl border-2 border-dashed border-ink/40 p-5">
            <div>
              <p className="font-display text-lg font-bold">New student</p>
              <p className="text-sm text-mute">Make an account with a username and password (or many at once), and it joins this class straight away.</p>
            </div>
            <AddStudentForm action={addStudent.bind(null, id)} />
            <ImportStudentsForm action={importStudents.bind(null, id)} />
          </div>
      </>
    ) }] : []),
    { id: "study", label: "Study this week", icon: "📆", body: (
          <div className="card" id="study-week">
            <h2 className="h2">Study this week</h2>
            <p className="mb-4 text-sm text-mute">Saved automatically when students check lesson quizzes, get Writing or Speaking marked, chat with Pig Talk or take the level check.</p>
            <PulseTable rows={pulse} />
          </div>
    ) },
    { id: "ielts", label: "IELTS answers", icon: "🎓", body: (
        <section className="card scroll-mt-24 space-y-5">
          <div>
            <h2 className="h2 text-2xl">IELTS Writing and Speaking</h2>
            <p className="text-sm text-mute">
              Everything your students did on the <Link href="/writing" className="font-semibold underline">IELTS Writing</Link> and <Link href="/speaking" className="font-semibold underline">IELTS Speaking</Link> pages, with estimated bands (average of the last 5). Open a student for their AI summary and to write notes.
            </p>
          </div>
          <p className="rounded-2xl bg-paper p-3 text-sm">To set an IELTS Writing question, a Speaking set or a mock test as homework, use <a href="#set-work" className="font-bold underline">Set work</a>.</p>
          {ieltsBy.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs font-extrabold tracking-wide text-mute uppercase">
                    <th className="py-2 pr-3">Student</th>
                    <th className="py-2 pr-3">Writing</th>
                    <th className="py-2 pr-3">Task 1</th>
                    <th className="py-2 pr-3">Task 2</th>
                    <th className="py-2 pr-3">Speaking</th>
                    <th className="py-2 pr-3">Band</th>
                    <th className="py-2" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {ieltsBy.map((r) => (
                    <tr key={r.s.id}>
                      <td className="py-2 pr-3 font-semibold">{r.s.full_name}</td>
                      <td className="py-2 pr-3">{r.n}</td>
                      <td className="py-2 pr-3 font-bold">{r.t1 == null ? "–" : r.t1.toFixed(1)}</td>
                      <td className="py-2 pr-3 font-bold">{r.t2 == null ? "–" : r.t2.toFixed(1)}</td>
                      <td className="py-2 pr-3">{r.sn}</td>
                      <td className="py-2 pr-3 font-bold">{r.sp == null ? "–" : r.sp.toFixed(1)}</td>
                      <td className="py-2 text-right"><Link href={`/teacher/students/${r.s.id}`} className="btn-soft">Progress &amp; notes</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-mute">No IELTS answers yet. Set an IELTS task above, or share the links /writing and /speaking with your class.</p>
          )}
          {latestIelts.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-bold">Latest answers</h3>
              <ul className="divide-y divide-line rounded-2xl border border-line">
                {latestIelts.slice(0, 12).map((w) => (
                  <li key={w.href}>
                    <Link href={w.href} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-paper-2">
                      <span className="min-w-0 truncate">
                        <b>{nameOf.get(w.user_id) ?? "Student"}</b> · {w.label}
                      </span>
                      <span className="shrink-0 text-mute">{fmtDate(w.created_at)} · <b className="text-ink">Band {Number(w.overall).toFixed(1)}</b></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
    ) },
    ...(cls.course && courseOfLevel(cls.course) ? [{ id: "course", label: "Course materials", icon: "📘", body: <ClassCourseMaterials course={cls.course} teacher classId={id} className="scroll-mt-24" /> }] : []),
    { id: "materials", label: `Files (${materials?.length ?? 0})`, icon: "📎", body: (
        <section className="card scroll-mt-24 space-y-5">
          <h2 className="h2 text-2xl">Materials</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {(materials ?? []).map((m) => (
              <li key={m.id} className="flex items-center gap-3 rounded-2xl border border-line bg-paper p-3">
                <span className="text-lg" aria-hidden="true">{m.kind === "file" ? "📄" : m.kind === "video" ? "▶️" : "🔗"}</span>
                <span className="min-w-0 flex-1 text-sm font-semibold">
                  {m.url ? <a href={m.url} target="_blank" rel="noreferrer" className="hover:text-brand-600">{m.title}</a> : m.title}
                </span>
                {manage && <ActionForm action={deleteMaterial.bind(null, id, m.id)}>
                  <ConfirmButton className="btn-soft" message="Delete this material?">Delete</ConfirmButton>
                </ActionForm>}
              </li>
            ))}
            {!materials?.length && <li className="text-mute">No materials yet.</li>}
          </ul>
          {manage && <div className="space-y-5 rounded-3xl bg-paper p-5">
            <MaterialUpload classId={id} />
            <ActionForm reset action={addLinkMaterial.bind(null, id)} className="grid gap-3 sm:grid-cols-3 sm:items-end">
              <div>
                <label className="label">Video or link title</label>
                <input className="input" name="title" required />
              </div>
              <div>
                <label className="label">YouTube or web address</label>
                <input className="input" name="url" type="url" required />
              </div>
              <button className="btn-ghost">Add link</button>
            </ActionForm>
          </div>}
        </section>
    ) },
    ...(fees ? [{ id: "fees", label: "Fees", icon: "💵", body: (
          <section className="card scroll-mt-24 space-y-5">
            <div>
              <h2 className="h2 text-2xl">Fees</h2>
              <p className="mt-1 text-sm text-mute">A record of what each student owes and has paid. Nothing here takes or sends money. Students see only their own bills.</p>
            </div>
            {fees.enabled ? (
              <ClassFees
                classId={id}
                plan={{ amount: (cls as { fee_amount?: number | null }).fee_amount ?? null, cycle: (cls as { fee_cycle?: "month" | "term" | "course" | null }).fee_cycle ?? null, dueDay: (cls as { fee_due_day?: number | null }).fee_due_day ?? null, earlyPercent: (cls as { fee_early_percent?: number | null }).fee_early_percent ?? null, earlyUntil: (cls as { fee_early_until?: string | null }).fee_early_until ?? null, teacherShare: (cls as { teacher_share?: number | null }).teacher_share ?? null }}
                students={students.map((s) => ({ id: s.id, name: s.full_name, email: emailInfo.get(s.id)?.email ?? null }))}
                bills={fees.bills}
                payments={fees.payments}
                discounts={fees.discounts}
                manage={manage}
                isAdmin={profile.role === "admin"}
presets={SERIES.map((x) => ({ label: `${x.name} course: ${pricing[x.id].toLocaleString("en-US")} đ`, amount: pricing[x.id], earlyPercent: offerOpen(pricing) ? pricing.offer.pct : 0, earlyUntil: pricing.offer.ends }))}
              />
            ) : (
              <p className="rounded-2xl bg-butter-100 p-4 text-sm font-semibold">Fee tracking is ready but not switched on yet: it needs database update 017.</p>
            )}
          </section>
    ) }] : []),
    { id: "class-settings", label: "Code and settings", icon: "⚙️", body: (
      <>
        <ClassCodeCard code={cls.join_code} className={cls.name} site={SITE_URL} />
        <section className="card">
          <h2 className="h2">Course and teachers</h2>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm" data-class-course>
                <span className="text-mute">Course:</span>
                {dsatName(cls.course) ? <a href={`/andsat/teacher/classes/${id}`} className="badge bg-butter-300 hover:underline">{dsatName(cls.course)}</a> : cls.course ? <Link href={learnHref(courseOfLevel(cls.course) ?? COURSES[0])} className="badge bg-lime-100 hover:underline">{courseOfLevel(cls.course)?.name ?? cls.course}</Link> : (cls as { course_request?: string | null }).course_request === "NONE" ? <span className="badge bg-paper-2">Other class (no course)</span> : (cls as { course_request?: string | null }).course_request ? <span className="badge bg-butter-100">{courseOfLevel((cls as { course_request?: string | null }).course_request!)?.name ?? dsatName((cls as { course_request?: string | null }).course_request) ?? "Course"}: waiting for the school to confirm</span> : <span className="badge bg-butter-100">No course yet</span>}
                {profile.role === "admin" && <ClassCoursePicker compact action={setClassCourse.bind(null, id)} course={cls.course ?? null} />}
                {profile.role !== "admin" && !cls.course && (cls as { course_request?: string | null }).course_request !== "NONE" && <span className="text-mute">The school confirms the course. Students then open exactly that course.</span>}
              </div>
              {staff.length > 0 && (
                <p className="mt-1 text-sm text-mute" data-class-staff>
                  Teachers: {staff.map((t, i) => (
                    <span key={t.teacher_id}>{i ? " · " : ""}<b className="text-ink">{t.full_name || "Teacher"}</b> ({ROLE_LABEL[t.role].toLowerCase()})</span>
                  ))}
                </p>
              )}
        </section>
        {role === "owner" && <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-rose-500/40 bg-rose-100/50 p-5">
          <p className="text-sm"><span className="font-bold">Delete this class.</span> All its tasks and handed-in work are deleted too.</p>
          <ActionForm action={deleteClass.bind(null, id)}>
            <ConfirmButton message="Delete this class with all its tasks and handed-in work? This cannot be undone.">Delete class</ConfirmButton>
          </ActionForm>
        </section>}
      </>
    ) },
  ];

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} wide />
      <main className="container-wide py-4 sm:py-5">
        <Workspace
          label="Class menu"
          pages={classPages(id, "class")}
          sections={sections}
          head={
            <header>
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <h1 className="h1"><Link href="/teacher" className="mr-2 text-mute hover:text-ink" aria-label="Back to my classes">←</Link>{cls.name} <span className={`badge align-middle text-white ${col.solid}`}>{cls.level}</span></h1>
                <div className="flex flex-wrap items-center gap-2">
                  <a href="#class-settings" className="chip" title="Students type this code in Join a class">Code <span className="font-mono text-sm tracking-widest">{cls.join_code}</span></a>
                  {manage && <a href="#set-work" className="btn btn-accent">+ Set work</a>}
                </div>
              </div>
              {cls.description && <p className="text-sm text-mute">{cls.description}</p>}
              {role === "marking" && (
                <p className="mt-2 rounded-2xl bg-butter-100 px-3 py-2 text-sm" data-marking-only>
                  You are a teaching assistant in this class. You can see its materials, students and their work, take attendance, write lesson notes, mark and give feedback. Adding students, setting tasks, the timetable, course and fees are done by the lead teachers.
                </p>
              )}
            </header>
          }
        />
      </main>
    </>
  );
}
