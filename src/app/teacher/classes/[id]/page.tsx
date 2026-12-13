import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { SkillBars } from "@/components/Charts";
import ConfirmButton from "@/components/ConfirmButton";
import MaterialUpload from "@/components/MaterialUpload";
import { AddStudentForm, ImportStudentsForm } from "@/components/StudentForms";
import { requireRole } from "@/lib/auth";
import { getPrompt, TASK1, TASK2 } from "@/lib/writing";
import { mockSet, PART1, PART2, setTitle } from "@/lib/speaking";
import { createIeltsTask } from "../../ielts-actions";
import { PulseTable } from "@/components/progress/StudyCards";
import { lastSeen as lastSeenText, loadPulse, quietFor } from "@/lib/progress/study";
import { fmtDate, initials, levelColor, SKILL_COLOR, SKILL_LABEL, SKILLS } from "@/lib/format";
import {
  addLinkMaterial,
  addStudent,
  createAssignment,
  deleteClass,
  deleteMaterial,
  deleteStudent,
  importStudents,
  removeFromClass,
  resetPassword,
  updateStudentName,
} from "../../actions";
import { loadCustomIelts } from "@/lib/ielts-custom";

type Student = { id: string; full_name: string; username: string | null };

export default async function ClassPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireRole("teacher");
  await loadCustomIelts();

  const { data: cls } = await supabase.from("classes").select("*").eq("id", id).single();
  if (!cls) notFound();

  const [{ data: members }, { data: materials }, { data: assignments }, { data: subs }] = await Promise.all([
    supabase.from("class_members").select("student_id, profiles(id, full_name, username)").eq("class_id", id),
    supabase.from("materials").select("*").eq("class_id", id).order("created_at", { ascending: false }),
    supabase.from("assignments").select("id, title, skill, due_at, max_score, submissions(count)").eq("class_id", id).order("created_at", { ascending: false }),
    supabase.from("submissions").select("student_id, assignment_id, score, graded_at, assignments!inner(class_id, max_score, skill)").eq("assignments.class_id", id),
  ]);

  const students = (members ?? [])
    .map((m) => m.profiles as unknown as Student | null)
    .filter((p): p is Student => !!p)
    .sort((a, b) => a.full_name.localeCompare(b.full_name, "vi"));

  const { data: writingRows } = students.length
    ? await supabase
        .from("writing_attempts")
        .select("id, user_id, task, prompt_id, overall, engine, created_at")
        .in("user_id", students.map((s) => s.id))
        .order("created_at", { ascending: false })
        .limit(200)
    : { data: [] };
  const writing = (writingRows ?? []) as { id: string; user_id: string; task: number; prompt_id: string; overall: number; engine: string; created_at: string }[];
  const { data: speakingRows } = students.length
    ? await supabase
        .from("speaking_attempts")
        .select("id, user_id, mode, set_id, overall, created_at")
        .in("user_id", students.map((s) => s.id))
        .order("created_at", { ascending: false })
        .limit(200)
    : { data: [] };
  const speaking = (speakingRows ?? []) as { id: string; user_id: string; mode: string; set_id: string; overall: number; created_at: string }[];
  const pulse = await loadPulse(supabase, students);
  const quietIds = new Set(pulse.filter((r) => quietFor(r)).map((r) => r.id));
  const pulseBy = new Map(pulse.map((r) => [r.id, r]));
  const nameOf = new Map(students.map((s) => [s.id, s.full_name]));
  const todayMock = mockSet();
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

  const NAV = [["overview", "Overview"], ["tasks", `Tasks (${tasks.length})`], ["students", `Students (${students.length})`], ["ielts", `IELTS (${writing.length + speaking.length})`], ["materials", `Materials (${materials?.length ?? 0})`]];

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-8 py-8 sm:py-10">
        <div>
          <Link href="/teacher" className="text-sm font-bold text-brand-600 hover:underline">← All classes</Link>
          <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className={`badge text-white ${col.solid}`}>{cls.level}</span>
              <h1 className="h1 mt-2">{cls.name}</h1>
              {cls.description && <p className="mt-1 text-mute">{cls.description}</p>}
            </div>
            <div className="rounded-3xl border border-line bg-ink px-5 py-3 text-paper">
              <p className="text-xs font-bold text-paper/70">Class code</p>
              <p className="font-mono text-3xl font-bold tracking-[0.25em] text-lime-300">{cls.join_code}</p>
            </div>
          </div>
          <nav className="mt-6 flex gap-2 overflow-x-auto pb-1" aria-label="Class sections">
            {NAV.map(([href, label]) => (
              <a key={href} href={`#${href}`} className="chip bg-white whitespace-nowrap hover:bg-paper-2">{label}</a>
            ))}
          </nav>
        </div>

        {/* Overview */}
        <section id="overview" className="scroll-mt-24 space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              ["Class average", classAvg == null ? "–" : `${classAvg}%`, "bg-lime-100"],
              ["Handed in on time", completion == null ? "–" : `${completion}%`, "bg-sky-100"],
              ["Waiting for marking", toMark, toMark ? "bg-tang-100" : "bg-white"],
              ["Students", students.length, "bg-lilac-100"],
            ].map(([l, v, bg]) => (
              <div key={l as string} className={`rounded-3xl border border-line p-5 ${bg}`}>
                <p className="text-sm font-bold text-mute">{l}</p>
                <p className="mt-1 font-display text-4xl font-bold">{v}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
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
          <div className="card" id="study-week">
            <h2 className="h2">Study this week</h2>
            <p className="mb-4 text-sm text-mute">Saved automatically when students check lesson quizzes, get Writing or Speaking marked, chat with Pig Talk or take the level check.</p>
            <PulseTable rows={pulse} />
          </div>
        </section>

        {/* Tasks */}
        <section id="tasks" className="card scroll-mt-24 space-y-5">
          <h2 className="h2 text-2xl">Tasks</h2>
          <ul className="space-y-2">
            {tasks.map((a) => {
              const n = a.submissions?.[0]?.count ?? 0;
              return (
                <li key={a.id}>
                  <Link href={`/teacher/assignments/${a.id}`} className="group flex items-center gap-3 rounded-2xl border border-line bg-paper p-3.5 transition hover:border-ink">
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
          <form action={createAssignment.bind(null, id)} className="grid gap-3 rounded-3xl border-2 border-dashed border-ink/40 p-5 sm:grid-cols-4">
            <p className="font-display text-lg font-bold sm:col-span-4">Set a new task</p>
            <div className="sm:col-span-2">
              <label className="label">Title</label>
              <input className="input" name="title" required placeholder="e.g. Writing Task 2 – Online learning" />
            </div>
            <div>
              <label className="label">Skill</label>
              <select className="input" name="skill" defaultValue="writing">
                {SKILLS.map((k) => (
                  <option key={k} value={k}>{SKILL_LABEL[k]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Marked out of</label>
              <input className="input" name="max_score" type="number" min={1} defaultValue={9} />
            </div>
            <div className="sm:col-span-3">
              <label className="label">Instructions</label>
              <textarea className="input h-24" name="instructions" placeholder="The task, what to include, which materials to use…" />
            </div>
            <div>
              <label className="label">Deadline (Vietnam time)</label>
              <input className="input" name="due_at" type="datetime-local" />
              <button className="btn mt-3 w-full">Set task</button>
            </div>
          </form>
        </section>

        {/* Students */}
        <section id="students" className="card scroll-mt-24 space-y-5">
          <h2 className="h2 text-2xl">Students</h2>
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
                      </span>
                    </span>
                    <Link href={`/teacher/students/${s.id}`} className="btn-soft hidden sm:inline-flex">Progress &amp; notes</Link>
                    <span className="btn-soft pointer-events-none group-open:bg-ink group-open:text-paper">Manage</span>
                  </summary>
                  <div className="mt-3 grid gap-3 rounded-2xl bg-paper p-4 sm:grid-cols-2">
                    <form action={updateStudentName.bind(null, id, s.id)} className="space-y-1.5">
                      <label className="label" htmlFor={`name-${s.id}`}>Full name</label>
                      <div className="flex gap-2">
                        <input className="input" id={`name-${s.id}`} name="full_name" defaultValue={s.full_name} />
                        <button className="btn-soft shrink-0">Save</button>
                      </div>
                    </form>
                    <form action={resetPassword.bind(null, id, s.id)} className="space-y-1.5">
                      <label className="label" htmlFor={`pw-${s.id}`}>New password</label>
                      <div className="flex gap-2">
                        <input className="input" id={`pw-${s.id}`} name="password" placeholder="At least 6 characters" minLength={6} required />
                        <button className="btn-soft shrink-0">Reset</button>
                      </div>
                    </form>
                    <div className="flex flex-wrap gap-2 sm:col-span-2">
                      <form action={removeFromClass.bind(null, id, s.id)}>
                        <ConfirmButton className="btn-soft" message="Remove this student from the class? Their account stays.">Remove from class</ConfirmButton>
                      </form>
                      <form action={deleteStudent.bind(null, id, s.id)}>
                        <ConfirmButton message="Delete this account and all its work? This cannot be undone.">Delete account</ConfirmButton>
                      </form>
                    </div>
                  </div>
                </details>
              </li>
            ))}
            {!students.length && <li className="py-3 text-mute">No students yet. Share the class code, or add students below.</li>}
          </ul>
          <div className="space-y-5 rounded-3xl bg-paper p-5">
            <AddStudentForm action={addStudent.bind(null, id)} />
            <ImportStudentsForm action={importStudents.bind(null, id)} />
          </div>
        </section>

        {/* IELTS practice */}
        <section id="ielts" className="card scroll-mt-24 space-y-5">
          <div>
            <h2 className="h2 text-2xl">IELTS Writing and Speaking</h2>
            <p className="text-sm text-mute">
              Everything your students did on the <Link href="/writing" className="font-semibold underline">IELTS Writing</Link> and <Link href="/speaking" className="font-semibold underline">IELTS Speaking</Link> pages, with estimated bands (average of the last 5). Open a student for their AI summary and to write notes.
            </p>
          </div>
          <form action={createIeltsTask.bind(null, id)} className="grid gap-3 rounded-3xl border-2 border-dashed border-ink/40 p-5 sm:grid-cols-4">
            <p className="font-display text-lg font-bold sm:col-span-4">Set an IELTS task</p>
            <p className="-mt-2 text-sm text-mute sm:col-span-4">Students open it from their dashboard. Their marked answer is handed in automatically with the AI band (out of 9); you can add feedback and change the score on the task page.</p>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="ielts-item">Question or speaking set</label>
              <select className="input" id="ielts-item" name="item" required defaultValue="">
                <option value="" disabled>Choose…</option>
                <option value={`speaking:${todayMock.id}`}>Speaking: full mock test ({todayMock.p1.title} + {todayMock.p2.title})</option>
                <optgroup label="Speaking Part 1">{PART1.map((x) => <option key={x.id} value={`speaking:${x.id}`}>{x.title}</option>)}</optgroup>
                <optgroup label="Speaking Parts 2 & 3">{PART2.map((x) => <option key={x.id} value={`speaking:${x.id}`}>{x.title}</option>)}</optgroup>
                <optgroup label="Writing Task 1">{TASK1.map((x) => <option key={x.id} value={`writing:${x.id}`}>{x.title}</option>)}</optgroup>
                <optgroup label="Writing Task 2">{TASK2.map((x) => <option key={x.id} value={`writing:${x.id}`}>{x.title}</option>)}</optgroup>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="ielts-due">Deadline (Vietnam time)</label>
              <input className="input" id="ielts-due" name="due_at" type="datetime-local" />
            </div>
            <div className="flex items-end"><button className="btn w-full">Set IELTS task</button></div>
            <div className="sm:col-span-4">
              <label className="label" htmlFor="ielts-ins">Note for students (optional)</label>
              <input className="input" id="ielts-ins" name="instructions" placeholder="e.g. Study the Band 9 answers first, then answer without looking." />
            </div>
          </form>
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

        {/* Materials */}
        <section id="materials" className="card scroll-mt-24 space-y-5">
          <h2 className="h2 text-2xl">Materials</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {(materials ?? []).map((m) => (
              <li key={m.id} className="flex items-center gap-3 rounded-2xl border border-line bg-paper p-3">
                <span className="text-lg" aria-hidden="true">{m.kind === "file" ? "📄" : m.kind === "video" ? "▶️" : "🔗"}</span>
                <span className="min-w-0 flex-1 text-sm font-semibold">
                  {m.url ? <a href={m.url} target="_blank" rel="noreferrer" className="hover:text-brand-600">{m.title}</a> : m.title}
                </span>
                <form action={deleteMaterial.bind(null, id, m.id)}>
                  <ConfirmButton className="btn-soft" message="Delete this material?">Delete</ConfirmButton>
                </form>
              </li>
            ))}
            {!materials?.length && <li className="text-mute">No materials yet.</li>}
          </ul>
          <div className="space-y-5 rounded-3xl bg-paper p-5">
            <MaterialUpload classId={id} />
            <form action={addLinkMaterial.bind(null, id)} className="grid gap-3 sm:grid-cols-3 sm:items-end">
              <div>
                <label className="label">Video or link title</label>
                <input className="input" name="title" required />
              </div>
              <div>
                <label className="label">YouTube or web address</label>
                <input className="input" name="url" type="url" required />
              </div>
              <button className="btn-ghost">Add link</button>
            </form>
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-rose-500/40 bg-rose-100/50 p-5">
          <p className="text-sm"><span className="font-bold">Delete this class.</span> All its tasks and handed-in work are deleted too.</p>
          <form action={deleteClass.bind(null, id)}>
            <ConfirmButton message="Delete this class with all its tasks and handed-in work? This cannot be undone.">Delete class</ConfirmButton>
          </form>
        </section>
      </main>
    </>
  );
}
