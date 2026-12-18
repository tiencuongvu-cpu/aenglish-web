import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { COURSES } from "@/lib/course/catalogue";
import PrintButton from "@/components/PrintButton";
import {
  attendancePct,
  courseName,
  filterParents,
  filterStudents,
  filterTeachers,
  loadDirectory,
  STATUS_LABEL,
  type DirFilter,
} from "@/lib/directory";

export const metadata = { title: "Students and teachers" };
export const dynamic = "force-dynamic";

type Tab = "students" | "teachers" | "parents";
const TABS: [Tab, string][] = [
  ["students", "Students"],
  ["teachers", "Teachers"],
  ["parents", "Parents"],
];

const vnd = (n: number) => `${n.toLocaleString("en-US")}đ`;
const seen = (iso: string | null) => {
  if (!iso) return "never signed in";
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  return days <= 0 ? "signed in today" : days === 1 ? "signed in yesterday" : `signed in ${days} days ago`;
};
const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

/** cô An's directory of every teacher, student and parent, with a live report and exports (admin only). */
export default async function Directory({ searchParams }: { searchParams: Promise<DirFilter & { tab?: string }> }) {
  const { supabase } = await requireRole("admin");
  const sp = await searchParams;
  const tab: Tab = sp.tab === "teachers" || sp.tab === "parents" ? sp.tab : "students";
  const f: DirFilter = { q: sp.q ?? "", status: sp.status ?? "", course: sp.course ?? "", cls: sp.cls ?? "", teacher: sp.teacher ?? "", tests: sp.tests ?? "" };
  const d = await loadDirectory(supabase);

  const real = d.students.filter((s) => !s.isTest);
  const realT = d.teachers.filter((t) => !t.isTest);
  const under18NoParent = real.filter((s) => s.classes.length && s.age != null && s.age < 18 && !(s.parentName && s.parentEmail && s.parentPhone)).length;
  const noBirth = real.filter((s) => s.classes.length && s.age == null).length;
  const counts = {
    activeStudents: real.filter((s) => s.status === "active").length,
    inClass: real.filter((s) => s.status === "active" && s.classes.length).length,
    free: real.filter((s) => s.status === "active" && !s.classes.length).length,
    waitingStudents: real.filter((s) => s.status === "pending").length,
    teachers: realT.filter((t) => t.status === "active").length,
    waitingTeachers: realT.filter((t) => t.status === "pending").length,
    parents: d.parents.length,
    owed: real.reduce((s, x) => s + x.fees.owed, 0),
    overdue: real.reduce((s, x) => s + x.fees.overdue, 0),
  };

  const students = filterStudents(d, f);
  const teachers = filterTeachers(d, f);
  const parents = filterParents(d, f);
  const shown = tab === "students" ? students.length : tab === "teachers" ? teachers.length : parents.length;

  const qs = (extra: Record<string, string>) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...f, tab, ...extra })) if (v) p.set(k, String(v));
    return p.toString();
  };
  const usedCourses = COURSES.filter((c) => d.classes.some((k) => k.course === c.level));
  const anyFilter = !!(f.q || f.status || f.course || f.cls || f.teacher);

  return (
    <>
      <style>{`@media print { header, nav[aria-label="Admin"], .no-print, [data-print-button] { display: none !important; } body { background: #fff; } .dir-table { font-size: 10px; } .card { box-shadow: none !important; } }`}</style>
      <div>
        <p className="eyebrow">People</p>
        <h1 className="h1">Students and teachers list</h1>
        <p className="mt-2 max-w-2xl text-mute">
          Every teacher, student and parent, with contact details, classes, attendance, homework, marks and fees. It is read from the live records each time you open it, so it is always up to date, and it is part of the daily backup. Only you can see it.
        </p>
        <p className="mt-1 text-sm text-mute">Report made {day(new Date().toISOString())}.</p>
      </div>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat n={counts.inClass} label="students in classes" />
        <Stat n={counts.free} label="free learners" />
        <Stat n={counts.waitingStudents} label="students waiting" href="/admin/people#waiting-students" />
        <Stat n={counts.teachers} label="teachers" sub={counts.waitingTeachers ? `${counts.waitingTeachers} waiting` : undefined} href="/admin/teachers" />
        <Stat n={counts.parents} label="parents on file" />
        <Stat n={under18NoParent} label="under 18, parent details missing" warn={under18NoParent > 0} />
        <Stat n={noBirth} label="in a class, no date of birth" warn={noBirth > 0} />
        <Stat text={vnd(counts.owed)} label={counts.overdue ? `fees owed, ${vnd(counts.overdue)} overdue` : "fees owed"} href="/admin/fees" warn={counts.overdue > 0} />
      </section>

      <form className="card no-print grid gap-3 sm:grid-cols-6" method="get">
        <input type="hidden" name="tab" value={tab} />
        <label className="sm:col-span-2">
          <span className="label">Search</span>
          <input className="input" name="q" defaultValue={f.q} placeholder="Name, email, phone, class" />
        </label>
        <label>
          <span className="label">Status</span>
          <select className="input" name="status" defaultValue={f.status}>
            <option value="">Any</option>
            <option value="active">Active</option>
            <option value="pending">Waiting</option>
            <option value="rejected">Declined</option>
            <option value="noclass">Active, no class</option>
          </select>
        </label>
        <label>
          <span className="label">Course</span>
          <select className="input" name="course" defaultValue={f.course}>
            <option value="">Any</option>
            {usedCourses.map((c) => (
              <option key={c.level} value={c.level}>{c.name}</option>
            ))}
            <option value="none">No course set</option>
          </select>
        </label>
        <label>
          <span className="label">Class</span>
          <select className="input" name="cls" defaultValue={f.cls}>
            <option value="">Any</option>
            {d.classes.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="label">Teacher</span>
          <select className="input" name="teacher" defaultValue={f.teacher}>
            <option value="">Any</option>
            {d.teachers.filter((t) => t.classes.length).map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm sm:col-span-3">
          <input type="checkbox" name="tests" value="1" defaultChecked={!!f.tests} /> Include test accounts
        </label>
        <div className="flex flex-wrap items-end gap-2 sm:col-span-3 sm:justify-end">
          {anyFilter && <Link href={`/admin/directory?tab=${tab}`} className="btn-ghost">Clear</Link>}
          <button className="btn">Show</button>
        </div>
      </form>

      <div className="no-print flex flex-wrap items-center gap-2">
        {TABS.map(([k, label]) => (
          <Link key={k} href={`/admin/directory?${qs({ tab: k })}`} className={`chip ${tab === k ? "bg-ink text-paper" : ""}`}>
            {label} ({k === "students" ? students.length : k === "teachers" ? teachers.length : parents.length})
          </Link>
        ))}
        <span className="grow" />
        <a href={`/admin/directory/export?${qs({})}`} className="btn-ghost">⬇ Excel (CSV)</a>
        <PrintButton className="btn-ghost">🖨 Print / Save as PDF</PrintButton>
      </div>

      <section className="card overflow-x-auto p-0">
        <h2 className="sr-only">{tab}</h2>
        {shown === 0 ? (
          <p className="p-5 text-mute">Nobody matches these filters.</p>
        ) : tab === "students" ? (
          <table className="dir-table w-full min-w-[980px] text-left text-sm">
            <thead className="bg-paper-2 text-xs uppercase text-mute">
              <tr>
                <th className="p-3">Student</th>
                <th className="p-3">Classes and course</th>
                <th className="p-3">Parent</th>
                <th className="p-3">Attendance</th>
                <th className="p-3">Homework</th>
                <th className="p-3">Latest mark</th>
                <th className="p-3">Fees</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-t border-line align-top">
                  <td className="p-3">
                    <Link href={`/admin/people/${s.id}`} className="font-bold hover:underline">{s.name}</Link>
                    <div className="text-xs text-mute">{s.email || (s.username ? `@${s.username}` : "No email")}</div>
                    <div className="text-xs text-mute">
                      {STATUS_LABEL[s.status] ?? s.status}{s.age != null ? ` · age ${s.age}` : ""} · joined {day(s.joined)}
                    </div>
                    <div className="text-xs text-mute">{seen(s.lastActive)}</div>
                  </td>
                  <td className="p-3">
                    {s.classes.length ? s.classes.map((c) => (
                      <div key={c.id}><span className="font-semibold">{c.name}</span> <span className="text-xs text-mute">{courseName(c.course)}</span></div>
                    )) : <span className="text-mute">{s.status === "active" ? "Free learner" : "No class"}</span>}
                  </td>
                  <td className="p-3">
                    {s.parentName || s.parentEmail || s.parentPhone ? (
                      <>
                        <div className="font-semibold">{s.parentName || "No name"}</div>
                        <div className="text-xs text-mute">{[s.parentEmail, s.parentPhone].filter(Boolean).join(" · ")}</div>
                      </>
                    ) : s.age != null && s.age < 18 && s.classes.length ? (
                      <span className="badge bg-rose-100 text-rose-500">Missing (under 18)</span>
                    ) : (
                      <span className="text-mute">–</span>
                    )}
                  </td>
                  <td className="p-3">
                    <div className="font-semibold">{attendancePct(s.attendance)}</div>
                    <div className="text-xs text-mute">{s.attendance.marked ? `${s.attendance.marked} sessions · ${s.attendance.late} late · ${s.attendance.absent} absent` : "No sessions marked"}</div>
                  </td>
                  <td className="p-3">
                    <div className="font-semibold">{s.homework.done}/{s.homework.set}</div>
                    <div className="text-xs text-mute">{s.homework.avg != null ? `average ${s.homework.avg}%` : "nothing marked yet"}</div>
                  </td>
                  <td className="p-3 text-xs">
                    {s.lastMark ? (
                      <>
                        <div className="font-semibold">{s.lastMark.score ?? "–"}/{s.lastMark.max ?? "–"}</div>
                        <div className="text-mute">{s.lastMark.title}</div>
                      </>
                    ) : <span className="text-mute">–</span>}
                    {s.lastAssessment && (
                      <div className="mt-1 border-t border-line pt-1">
                        <div className="font-semibold">{s.lastAssessment.summary || "Comment only"}</div>
                        <div className="text-mute">{s.lastAssessment.title}</div>
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-xs">
                    {s.fees.owed ? (
                      <span className={`badge ${s.fees.overdue ? "bg-rose-100 text-rose-500" : "bg-sky-100"}`}>{vnd(s.fees.owed)} {s.fees.overdue ? "overdue" : "due"}</span>
                    ) : s.fees.paid ? <span className="badge bg-lime-300">Paid up</span> : <span className="text-mute">–</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : tab === "teachers" ? (
          <table className="dir-table w-full min-w-[820px] text-left text-sm">
            <thead className="bg-paper-2 text-xs uppercase text-mute">
              <tr>
                <th className="p-3">Teacher</th>
                <th className="p-3">Classes, role and pay %</th>
                <th className="p-3">Students</th>
                <th className="p-3">Sessions taught</th>
                <th className="p-3">Pay still to give</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((t) => (
                <tr key={t.id} className="border-t border-line align-top">
                  <td className="p-3">
                    <Link href={`/admin/people/${t.id}`} className="font-bold hover:underline">{t.name}</Link>
                    {t.role === "admin" && <span className="badge ml-1 bg-butter-300">School owner</span>}
                    <div className="text-xs text-mute">{t.email || "No email"}</div>
                    <div className="text-xs text-mute">{STATUS_LABEL[t.status] ?? t.status} · joined {day(t.joined)}</div>
                    <div className="text-xs text-mute">{seen(t.lastActive)}</div>
                  </td>
                  <td className="p-3">
                    {t.classes.length ? t.classes.map((c) => (
                      <div key={`${c.id}-${c.role}`}>
                        <span className="font-semibold">{c.name}</span> <span className="text-xs text-mute">{courseName(c.course)} · {c.role}{c.share != null ? ` · ${c.share}% of class pay` : ""}</span>
                      </div>
                    )) : <span className="text-mute">No classes yet</span>}
                  </td>
                  <td className="p-3 font-semibold">{t.students}</td>
                  <td className="p-3 font-semibold">{t.sessionsTaught}</td>
                  <td className="p-3 font-semibold">{t.payDue ? <Link href="/admin/fees" className="hover:underline">{vnd(t.payDue)}</Link> : "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="dir-table w-full min-w-[700px] text-left text-sm">
            <thead className="bg-paper-2 text-xs uppercase text-mute">
              <tr>
                <th className="p-3">Parent</th>
                <th className="p-3">Email</th>
                <th className="p-3">Mobile</th>
                <th className="p-3">Children and classes</th>
              </tr>
            </thead>
            <tbody>
              {parents.map((p, i) => (
                <tr key={`${p.email}-${p.phone}-${i}`} className="border-t border-line align-top">
                  <td className="p-3 font-bold">{p.name || "No name"}</td>
                  <td className="p-3">{p.email ? <a href={`mailto:${p.email}`} className="underline">{p.email}</a> : "–"}</td>
                  <td className="p-3">{p.phone ? <a href={`tel:${p.phone}`} className="underline">{p.phone}</a> : "–"}</td>
                  <td className="p-3">
                    {p.children.map((c) => (
                      <div key={c.name}><span className="font-semibold">{c.name}</span> <span className="text-xs text-mute">{c.classes}</span></div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <p className="no-print text-sm text-mute">
        Attendance counts present and late. Homework is what each student handed in out of everything set in their classes. Parent details come from students in paid classes (required under 18). Teachers can still see only the students of their own classes.
      </p>
    </>
  );
}

function Stat({ n, text, label, sub, href, warn }: { n?: number; text?: string; label: string; sub?: string; href?: string; warn?: boolean }) {
  const body = (
    <div className={`card h-full p-4 ${warn ? "border-rose-500" : ""}`}>
      <div className={`font-display text-2xl font-bold ${warn ? "text-rose-500" : ""}`}>{text ?? n}</div>
      <div className="text-sm text-mute">{label}</div>
      {sub && <div className="text-xs text-mute">{sub}</div>}
    </div>
  );
  return href ? <Link href={href} className="block hover:opacity-90">{body}</Link> : body;
}
