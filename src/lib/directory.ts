/**
 * The school directory for the admin (Vu, 17 Dec 2026): every teacher, student and parent with
 * contact details, classes and courses, and a live summary of attendance, homework, marks and fees.
 * Built from live tables on each request, so it is always up to date and already in the daily backup.
 * Admin only: the page and the export both call requireRole("admin") / check the admin role.
 */
import { dsatName } from "@/lib/class-course";
import { formView, ratingSummary } from "@/lib/assessment-entries";
import { createAdminClient, type createClient } from "@/lib/supabase/server";
import { courseOfLevel } from "@/lib/course/catalogue";
import { billState, owed, teacherPay, vnToday, type Bill, type ClassPay, type Payment, type Payout } from "@/lib/fees";
import { loadFees, loadPaySplits } from "@/lib/fees-data";
import { realAuthEmail } from "@/lib/school-accounts";

type Supa = Awaited<ReturnType<typeof createClient>>;

export type DirClass = { id: string; name: string; course: string | null; role?: "Lead teacher" | "Teaching assistant"; share?: number | null };

export type DirStudent = {
  id: string;
  name: string;
  username: string | null;
  email: string;
  status: string;
  joined: string;
  age: number | null;
  parentName: string | null;
  parentEmail: string | null;
  parentPhone: string | null;
  classes: DirClass[];
  attendance: { marked: number; present: number; late: number; absent: number };
  homework: { set: number; done: number; marked: number; avg: number | null };
  lastMark: { title: string; score: number | null; max: number | null; at: string } | null;
  lastAssessment: { title: string; summary: string; at: string } | null; // the teacher's latest form (migration 032)
  fees: { owed: number; overdue: number; paid: number };
  lastActive: string | null; // last sign-in
  isTest: boolean;
};

export type DirTeacher = {
  id: string;
  name: string;
  email: string;
  status: string;
  role: string;
  joined: string;
  classes: DirClass[];
  sessionsTaught: number;
  students: number;
  payDue: number; // earned from fees received, minus pay already given (needs update 020)
  lastActive: string | null;
  isTest: boolean;
};

export type DirParent = { name: string; email: string; phone: string; children: { name: string; classes: string }[] };

export type Directory = {
  students: DirStudent[];
  teachers: DirTeacher[];
  parents: DirParent[];
  classes: { id: string; name: string; course: string | null }[];
};

const ageOf = (birth: string | null, today = vnToday()) => {
  if (!birth) return null;
  const [y, m, d] = birth.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  return ty - y - (tm < m || (tm === m && td < d) ? 1 : 0);
};

export const courseName = (code: string | null | undefined) => (code ? courseOfLevel(code)?.name ?? dsatName(code) ?? code : "No course");

/** Every sign-in email and last sign-in, by user id (the admin client; server only). */
async function signInEmails(): Promise<Map<string, { email: string; last: string | null }>> {
  const out = new Map<string, { email: string; last: string | null }>();
  try {
    const admin = createAdminClient();
    for (let page = 1; page <= 20; page++) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error || !data?.users?.length) break;
      for (const u of data.users) out.set(u.id, { email: realAuthEmail(u.email), last: u.last_sign_in_at ?? null });
      if (data.users.length < 1000) break;
    }
  } catch {
    /* no emails is fine: contact emails still show */
  }
  return out;
}

type Prof = {
  id: string; full_name: string; username: string | null; role: string; status: string; created_at: string;
  contact_email: string | null; parent_email: string | null; parent_name: string | null; parent_phone: string | null;
  birth_date: string | null; is_test: boolean | null;
};

/** `only`: count attendance and fees of these classes alone (ADSAT's people page). */
export async function loadDirectory(supabase: Supa, only?: (c: { course?: string | null; course_request?: string | null }) => unknown): Promise<Directory> {
  const today = vnToday();
  const nowIso = new Date().toISOString();
  const [profs, cls, members, team, sessions, attendance, assignments, subs, fees, emails, assessed, splits, payoutRes] = await Promise.all([
    supabase.from("profiles").select("id, full_name, username, role, status, created_at, contact_email, parent_email, parent_name, parent_phone, birth_date, is_test").order("full_name").limit(5000),
    supabase.from("classes").select("*").order("name"),
    supabase.from("class_members").select("class_id, student_id, joined_at").limit(20000),
    supabase.from("class_teachers").select("*"),
    supabase.from("class_sessions").select("id, class_id, starts_at").lte("starts_at", nowIso).limit(20000),
    supabase.from("attendance").select("session_id, student_id, status").limit(50000),
    supabase.from("assignments").select("id, class_id, title, max_score").limit(20000),
    supabase.from("submissions").select("assignment_id, student_id, score, graded_at, submitted_at").limit(50000),
    loadFees(supabase),
    signInEmails(),
    supabase.from("assessment_entries").select("student_id, form_id, ratings, updated_at").order("updated_at", { ascending: false }).limit(20000),
    loadPaySplits(supabase),
    supabase.from("teacher_payouts").select("id, teacher_id, month, amount, paid_on, method, note"),
  ]);
  // Newest assessment form per student; empty until migration 032 has run.
  const lastForm = new Map<string, { title: string; summary: string; at: string }>();
  for (const e of (assessed.error ? [] : (assessed.data ?? [])) as { student_id: string; form_id: string; ratings: Record<string, number>; updated_at: string }[]) {
    if (lastForm.has(e.student_id)) continue;
    const f = formView(e.form_id);
    lastForm.set(e.student_id, { title: f ? `${f.stageLabel}: ${f.title}` : e.form_id, summary: ratingSummary(e.ratings ?? {}), at: e.updated_at });
  }

  const people = (profs.data ?? []) as Prof[];
  const classes = (cls.data ?? []) as { id: string; name: string; course: string | null; teacher_id: string | null; teacher_share?: number | null }[];
  const classById = new Map(classes.map((c) => [c.id, c]));

  // Students per class and classes per student.
  const membersOf = new Map<string, string[]>();
  const studentClasses = new Map<string, string[]>();
  for (const m of (members.data ?? []) as { class_id: string; student_id: string }[]) {
    membersOf.set(m.class_id, [...(membersOf.get(m.class_id) ?? []), m.student_id]);
    studentClasses.set(m.student_id, [...(studentClasses.get(m.student_id) ?? []), m.class_id]);
  }

  // Teachers per class: the first lead (classes.teacher_id), then class_teachers.
  const teacherClasses = new Map<string, DirClass[]>();
  const addT = (tid: string, c: DirClass) => teacherClasses.set(tid, [...(teacherClasses.get(tid) ?? []), c]);
  const teamRows = (team.data ?? []) as { class_id: string; teacher_id: string; role: string; share_pct?: number | null }[];
  const others = new Map<string, number>();
  for (const r of teamRows) others.set(r.class_id, (others.get(r.class_id) ?? 0) + (r.share_pct ?? 0));
  for (const c of classes) {
    if (c.teacher_id) addT(c.teacher_id, { id: c.id, name: c.name, course: c.course, role: "Lead teacher", share: Math.max(0, 100 - (others.get(c.id) ?? 0)) });
  }
  for (const r of teamRows) {
    const c = classById.get(r.class_id);
    if (c) addT(r.teacher_id, { id: c.id, name: c.name, course: c.course, role: r.role === "marking" ? "Teaching assistant" : "Lead teacher", share: r.share_pct ?? 0 });
  }

  // Past sessions per class.
  const sessionClass = new Map<string, string>();
  const pastSessions = new Map<string, number>();
  for (const s of (sessions.data ?? []) as { id: string; class_id: string }[]) {
    sessionClass.set(s.id, s.class_id);
    pastSessions.set(s.class_id, (pastSessions.get(s.class_id) ?? 0) + 1);
  }

  const keep = only ? new Set(((cls.data ?? []) as { id: string; course?: string | null; course_request?: string | null }[]).filter(only).map((c) => c.id)) : null;
  const att = new Map<string, DirStudent["attendance"]>();
  for (const a of (attendance.data ?? []) as { session_id: string; student_id: string; status: string }[]) {
    if (keep && !keep.has(sessionClass.get(a.session_id) ?? "")) continue;
    const t = att.get(a.student_id) ?? { marked: 0, present: 0, late: 0, absent: 0 };
    t.marked++;
    if (a.status === "present") t.present++;
    else if (a.status === "late") t.late++;
    else if (a.status === "absent") t.absent++;
    att.set(a.student_id, t);
  }

  const asg = (assignments.data ?? []) as { id: string; class_id: string; title: string; max_score: number | null }[];
  const asgById = new Map(asg.map((a) => [a.id, a]));
  const setPerClass = new Map<string, number>();
  for (const a of asg) setPerClass.set(a.class_id, (setPerClass.get(a.class_id) ?? 0) + 1);
  const subsOf = new Map<string, { assignment_id: string; score: number | null; graded_at: string | null }[]>();
  for (const s of (subs.data ?? []) as { assignment_id: string; student_id: string; score: number | null; graded_at: string | null }[]) {
    subsOf.set(s.student_id, [...(subsOf.get(s.student_id) ?? []), s]);
  }

  const feeOf = new Map<string, DirStudent["fees"]>();
  for (const b of fees.bills as Bill[]) {
    if (keep && !keep.has(b.class_id ?? "")) continue;
    const pays = fees.payments.filter((p: Payment) => p.fee_id === b.id);
    const f = feeOf.get(b.student_id) ?? { owed: 0, overdue: 0, paid: 0 };
    const st = billState(b, pays, today);
    const o = owed(b, pays);
    f.owed += o;
    if (st === "overdue") f.overdue += o;
    f.paid += pays.reduce((s, p) => s + p.amount, 0);
    feeOf.set(b.student_id, f);
  }

  const email = (p: Prof) => p.contact_email || emails.get(p.id)?.email || "";
  const lastActive = (p: Prof) => emails.get(p.id)?.last ?? null;
  // Teacher pay still to give: the same sums as Fees > Teacher pay, added up over all months.
  const payDue = new Map<string, number>();
  if (!payoutRes.error) {
    const payMap = new Map<string, ClassPay>(classes.map((c) => [c.id, { teacherId: c.teacher_id, share: c.teacher_share ?? null, split: splits.get(c.id) }]));
    for (const r of teacherPay(fees.bills as Bill[], fees.payments as Payment[], payMap, (payoutRes.data ?? []) as Payout[])) {
      payDue.set(r.teacherId, (payDue.get(r.teacherId) ?? 0) + r.owed);
    }
  }
  const students: DirStudent[] = [];
  const teachers: DirTeacher[] = [];
  for (const p of people) {
    if (p.role === "student") {
      const cids = studentClasses.get(p.id) ?? [];
      const mine = (subsOf.get(p.id) ?? []).filter((s) => asgById.has(s.assignment_id));
      const graded = mine.filter((s) => s.graded_at && s.score != null);
      const pcts = graded.map((s) => {
        const max = Number(asgById.get(s.assignment_id)?.max_score ?? 100) || 100;
        return (Number(s.score) / max) * 100;
      });
      const last = [...graded].sort((a, b) => String(b.graded_at).localeCompare(String(a.graded_at)))[0];
      const la = last ? asgById.get(last.assignment_id) : null;
      students.push({
        id: p.id,
        name: p.full_name || p.username || "No name",
        username: p.username,
        email: email(p),
        status: p.status,
        joined: p.created_at,
        age: ageOf(p.birth_date, today),
        parentName: p.parent_name,
        parentEmail: p.parent_email,
        parentPhone: p.parent_phone,
        classes: cids.map((id) => classById.get(id)).filter(Boolean).map((c) => ({ id: c!.id, name: c!.name, course: c!.course })),
        attendance: att.get(p.id) ?? { marked: 0, present: 0, late: 0, absent: 0 },
        homework: {
          set: cids.reduce((s, id) => s + (setPerClass.get(id) ?? 0), 0),
          done: new Set(mine.map((s) => s.assignment_id)).size,
          marked: graded.length,
          avg: pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : null,
        },
        lastMark: last && la ? { title: la.title, score: last.score, max: la.max_score, at: String(last.graded_at) } : null,
        lastAssessment: lastForm.get(p.id) ?? null,
        fees: feeOf.get(p.id) ?? { owed: 0, overdue: 0, paid: 0 },
        lastActive: lastActive(p),
        isTest: !!p.is_test,
      });
    } else {
      const tc = teacherClasses.get(p.id) ?? [];
      teachers.push({
        id: p.id,
        name: p.full_name || p.username || "No name",
        email: email(p),
        status: p.status,
        role: p.role,
        joined: p.created_at,
        classes: tc,
        sessionsTaught: tc.reduce((s, c) => s + (pastSessions.get(c.id) ?? 0), 0),
        students: new Set(tc.flatMap((c) => membersOf.get(c.id) ?? [])).size,
        payDue: payDue.get(p.id) ?? 0,
        lastActive: lastActive(p),
        isTest: !!p.is_test,
      });
    }
  }

  // Parents, grouped by email or phone, with their children.
  const parentMap = new Map<string, DirParent>();
  for (const s of students) {
    if (!s.parentName && !s.parentEmail && !s.parentPhone) continue;
    const key = (s.parentEmail || s.parentPhone || s.parentName || "").toLowerCase();
    const p = parentMap.get(key) ?? { name: s.parentName ?? "", email: s.parentEmail ?? "", phone: s.parentPhone ?? "", children: [] };
    p.name ||= s.parentName ?? "";
    p.email ||= s.parentEmail ?? "";
    p.phone ||= s.parentPhone ?? "";
    p.children.push({ name: s.name, classes: s.classes.map((c) => c.name).join(", ") || "No class" });
    parentMap.set(key, p);
  }

  return {
    students,
    teachers,
    parents: [...parentMap.values()].sort((a, b) => a.name.localeCompare(b.name)),
    classes: classes.map(({ id, name, course }) => ({ id, name, course })),
  };
}

export type DirFilter = { q?: string; status?: string; course?: string; cls?: string; teacher?: string; tests?: string };

const has = (hay: (string | null | undefined)[], q: string) => hay.some((h) => (h ?? "").toLowerCase().includes(q));

/** Students who match the filters. Teacher = students in that teacher's classes. */
export function filterStudents(d: Directory, f: DirFilter): DirStudent[] {
  const q = (f.q ?? "").trim().toLowerCase();
  const teacherClassIds = f.teacher ? new Set(d.teachers.find((t) => t.id === f.teacher)?.classes.map((c) => c.id) ?? []) : null;
  return d.students.filter((s) => {
    if (!f.tests && s.isTest) return false;
    if (f.status === "noclass") { if (s.classes.length || s.status !== "active") return false; }
    else if (f.status && s.status !== f.status) return false;
    if (f.course && !s.classes.some((c) => (c.course ?? "") === (f.course === "none" ? "" : f.course))) return false;
    if (f.cls && !s.classes.some((c) => c.id === f.cls)) return false;
    if (teacherClassIds && !s.classes.some((c) => teacherClassIds.has(c.id))) return false;
    if (q && !has([s.name, s.username, s.email, s.parentName, s.parentEmail, s.parentPhone, ...s.classes.map((c) => c.name)], q)) return false;
    return true;
  });
}

export function filterTeachers(d: Directory, f: DirFilter): DirTeacher[] {
  const q = (f.q ?? "").trim().toLowerCase();
  return d.teachers.filter((t) => {
    if (!f.tests && t.isTest) return false;
    if (f.status && f.status !== "noclass" && t.status !== f.status) return false;
    if (f.status === "noclass" && t.classes.length) return false;
    if (f.course && !t.classes.some((c) => (c.course ?? "") === (f.course === "none" ? "" : f.course))) return false;
    if (f.cls && !t.classes.some((c) => c.id === f.cls)) return false;
    if (f.teacher && t.id !== f.teacher) return false;
    if (q && !has([t.name, t.email, ...t.classes.map((c) => c.name)], q)) return false;
    return true;
  });
}

export function filterParents(d: Directory, f: DirFilter): DirParent[] {
  const ids = new Set(filterStudents(d, f).map((s) => s.name));
  const q = (f.q ?? "").trim().toLowerCase();
  return d.parents.filter((p) => p.children.some((c) => ids.has(c.name)) || (q && has([p.name, p.email, p.phone], q)));
}

export const pctText = (n: number, of: number) => (of ? `${Math.round((n / of) * 100)}%` : "–");
export const attendancePct = (a: DirStudent["attendance"]) => pctText(a.present + a.late, a.marked);
export const STATUS_LABEL: Record<string, string> = { active: "Active", pending: "Waiting", rejected: "Declined" };

const cell = (v: unknown) => {
  const s = v == null ? "" : String(v);
  // Stop spreadsheet formulas from text that starts with = + - @.
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};
const csv = (rows: unknown[][]) => "\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
const day = (iso: string) => iso.slice(0, 10);

export function studentsCsv(list: DirStudent[]) {
  return csv([
    ["Name", "Username", "Email", "Status", "Joined", "Age", "Classes", "Courses", "Parent name", "Parent email", "Parent mobile", "Attendance %", "Sessions marked", "Absent", "Homework set", "Homework done", "Average mark %", "Latest mark", "Latest assessment", "Fees owed (VND)", "Overdue (VND)", "Paid (VND)", "Last signed in"],
    ...list.map((s) => [
      s.name, s.username ?? "", s.email, STATUS_LABEL[s.status] ?? s.status, day(s.joined), s.age ?? "",
      s.classes.map((c) => c.name).join("; "), [...new Set(s.classes.map((c) => courseName(c.course)))].join("; "),
      s.parentName ?? "", s.parentEmail ?? "", s.parentPhone ?? "",
      attendancePct(s.attendance), s.attendance.marked, s.attendance.absent,
      s.homework.set, s.homework.done, s.homework.avg ?? "",
      s.lastMark ? `${s.lastMark.title}: ${s.lastMark.score ?? ""}/${s.lastMark.max ?? ""}` : "",
      s.lastAssessment ? `${s.lastAssessment.title} (${day(s.lastAssessment.at)}): ${s.lastAssessment.summary}` : "",
      s.fees.owed, s.fees.overdue, s.fees.paid, s.lastActive ? day(s.lastActive) : "never",
    ]),
  ]);
}

export function teachersCsv(list: DirTeacher[]) {
  return csv([
    ["Name", "Email", "Account", "Status", "Joined", "Classes (role, pay %)", "Courses", "Students", "Sessions taught", "Pay still to give (VND)", "Last signed in"],
    ...list.map((t) => [
      t.name, t.email, t.role === "admin" ? "Admin and teacher" : "Teacher", STATUS_LABEL[t.status] ?? t.status, day(t.joined),
      t.classes.map((c) => `${c.name} (${c.role}${c.share != null ? `, ${c.share}%` : ""})`).join("; "),
      [...new Set(t.classes.map((c) => courseName(c.course)))].join("; "),
      t.students, t.sessionsTaught, t.payDue, t.lastActive ? day(t.lastActive) : "never",
    ]),
  ]);
}

export function parentsCsv(list: DirParent[]) {
  return csv([["Parent name", "Email", "Mobile", "Children", "Children's classes"], ...list.map((p) => [p.name, p.email, p.phone, p.children.map((c) => c.name).join("; "), p.children.map((c) => c.classes).join("; ")])]);
}
