import Form from "next/form";
import Link from "next/link";
import { cvOwners } from "@/lib/teacher-cv";
import { latestPlacements, placementLine, type PlacementRow } from "@/lib/placement/store";
import { resultHref } from "@/lib/placement/types";
import { requireRole } from "@/lib/auth";
import { initials, relTime } from "@/lib/format";
import StudentApproval, { loadClassOptions } from "@/components/admin/StudentApproval";
import { createAdminClient } from "@/lib/supabase/server";
import { setTeacherStatus } from "../actions";
import TestAccountsCard from "@/components/admin/TestAccountsCard";
import ActionForm from "@/components/ActionForm";
import { realAuthEmail } from "@/lib/school-accounts";

export const metadata = { title: "People" };

type Person = { id: string; full_name: string; username: string | null; email?: string | null; role: string; status: string; created_at: string; is_test?: boolean };

const ROLES: [string, string][] = [
  ["", "Everyone"],
  ["student", "Students"],
  ["teacher", "Teachers"],
  ["admin", "Admins"],
];
const STATUS_BADGE: Record<string, [string, string]> = {
  active: ["Active", "bg-lime-300"],
  pending: ["Waiting", "bg-butter-300"],
  rejected: ["Declined", "bg-rose-100"],
};

export default async function People({ searchParams }: { searchParams: Promise<{ role?: string; q?: string }> }) {
  const { supabase } = await requireRole("admin");
  const { role = "", q = "" } = await searchParams;
  let query = supabase.from("profiles").select("id, full_name, username, role, status, created_at, is_test").order("created_at", { ascending: false }).limit(500);
  if (role) query = query.eq("role", role);
  if (q.trim()) query = query.ilike("full_name", `%${q.trim().replace(/[%,()]/g, " ")}%`);
  const [{ data }, { data: members }, { data: waitingRows }] = await Promise.all([
    query,
    supabase.from("class_members").select("student_id, classes(name)"),
    // Waiting people are read on their own, so a filter or search below never hides them.
    supabase.from("profiles").select("id, full_name, username, role, status, created_at, is_test, bio").eq("status", "pending").in("role", ["student", "teacher"]).order("created_at", { ascending: false }),
  ]);
  const people = (data ?? []) as Person[];
  const classesOf = new Map<string, string[]>();
  for (const m of (members ?? []) as unknown as { student_id: string; classes: { name: string } | null }[]) {
    if (m.classes) classesOf.set(m.student_id, [...(classesOf.get(m.student_id) ?? []), m.classes.name]);
  }
  const waitingAll = (waitingRows ?? []) as (Person & { bio?: string | null })[];
  const pending = waitingAll.filter((p) => p.role === "teacher");
  const withCv = pending.length ? await cvOwners(pending.map((t) => t.id)) : new Set<string>();
  const waitingStudents = waitingAll.filter((p) => p.role === "student");
  // For waiting students, together: class choices, level checks taken while waiting (they help to pick the right class) and emails.
  const [classOptions, levelOf, emailPairs] = waitingAll.length
    ? await Promise.all([
        loadClassOptions(supabase),
        latestPlacements(supabase, waitingStudents.map((p) => p.id)),
        (async () => {
          const admin = createAdminClient();
          return Promise.all([...waitingStudents, ...pending].map(async (p) => [p.id, realAuthEmail((await admin.auth.admin.getUserById(p.id)).data?.user?.email)] as [string, string]));
        })(),
      ])
    : [[], new Map<string, PlacementRow>(), []];
  const emails = new Map<string, string>(emailPairs);

  return (
    <>
      <div>
        <p className="eyebrow">People</p>
        <h1 className="h1 mt-2">Waiting for approval, and every account</h1>
        <p className="mt-2 max-w-2xl text-mute">Click a name to change it, change someone&apos;s role, set a new password or delete the account. Teachers add students to their classes from <Link href="/teacher" className="font-bold text-brand-700 underline">My classes</Link>.</p>
      </div>

      <TestAccountsCard exists={people.some((p) => p.is_test)} />

      {waitingAll.length === 0 && (
        <section id="waiting-students" className="card space-y-1" data-nobody-waiting>
          <h2 className="h2 text-2xl">Nobody is waiting for approval</h2>
          <p className="text-sm text-mute">New students sign up at aenglish.online/join and new teachers apply at aenglish.online/teach. They appear here, and you get an email. You can also <Link href="/admin/teachers#add-teacher" className="font-bold text-brand-700 underline">add a teacher yourself</Link>.</p>
        </section>
      )}

      {waitingStudents.length > 0 && (
        <section id="waiting-students" className="card-pop space-y-3">
          <div>
            <h2 className="h2 text-2xl">Students waiting for approval</h2>
            <p className="mt-1 text-sm text-mute">They signed up on the website and can&apos;t open the student area yet. Put each one in a class, or choose &ldquo;Free learner&rdquo; to give them lessons and practice without a class.</p>
          </div>
          {waitingStudents.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper p-3">
              <div className="min-w-0">
                <Link href={`/admin/people/${p.id}`} className="font-bold hover:underline">{p.full_name || "(no name)"}</Link>
                <p className="text-xs text-mute">
                  {emails.get(p.id) || "no email"} · signed up {relTime(p.created_at)} ·{" "}
                  {levelOf.get(p.id) ? <Link href={resultHref(levelOf.get(p.id)!.id)} className="font-bold text-ink hover:underline">{placementLine(levelOf.get(p.id)!)}</Link> : "no level check yet"}
                </p>
              </div>
              <StudentApproval studentId={p.id} classes={classOptions} compact />
            </div>
          ))}
        </section>
      )}

      {pending.length > 0 && (
        <section id="waiting-teachers" className="card-pop space-y-3">
          <div>
            <h2 className="h2 text-2xl">Teachers waiting for approval</h2>
            <p className="mt-1 text-sm text-mute">They applied at aenglish.online/teach. Read what they wrote and their CV, then approve or decline: they get an email either way. After you approve, give them a class on the Classes page.</p>
          </div>
          {pending.map((t) => (
            <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper p-3">
              <div className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <Link href={`/admin/people/${t.id}`} className="font-bold hover:underline">{t.full_name || "(no name)"}</Link>
                  {withCv.has(t.id) ? (
                    <a href={`/admin/people/${t.id}/cv`} className="chip bg-lilac-300">CV</a>
                  ) : (
                    <span className="text-xs text-mute">no CV</span>
                  )}
                </span>
                <p className="text-xs text-mute">{emails.get(t.id) || "no email"} · applied {relTime(t.created_at)}</p>
                {t.bio && <p className="mt-1 line-clamp-3 text-sm">{t.bio}</p>}
              </div>
              <div className="flex gap-2">
                <ActionForm action={setTeacherStatus.bind(null, t.id, "active")}><button className="btn btn-lime min-h-9 px-4">Approve</button></ActionForm>
                <ActionForm action={setTeacherStatus.bind(null, t.id, "rejected")}><button className="btn-soft">Decline</button></ActionForm>
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="card space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {ROLES.map(([v, l]) => (
            <Link key={v} href={`/admin/people${v ? `?role=${v}` : ""}`} className={`chip ${role === v ? "bg-ink text-paper" : "bg-white"}`}>{l}</Link>
          ))}
          <Form className="ml-auto flex gap-2" action="/admin/people">
            {role && <input type="hidden" name="role" value={role} />}
            <input name="q" defaultValue={q} placeholder="Search names…" className="input min-h-10 w-56 py-1.5" aria-label="Search names" />
            <button className="btn-soft">Search</button>
          </Form>
        </div>
        <p className="text-sm text-mute">{people.length} {people.length === 1 ? "person" : "people"}</p>
        <ul className="divide-y divide-line">
          {people.map((p) => {
            const [label, bg] = STATUS_BADGE[p.status] ?? [p.status, "bg-white"];
            return (
              <li key={p.id}>
                <Link href={`/admin/people/${p.id}`} className="flex flex-wrap items-center gap-3 py-3 hover:bg-paper">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-lime-300 text-sm font-extrabold">{initials(p.full_name)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{p.full_name || "(no name)"}{p.is_test && <span className="badge ml-2 bg-sky-100 text-ink">Test</span>}</p>
                    <p className="text-xs text-mute">
                      {p.username ? `@${p.username} · ` : ""}
                      {classesOf.get(p.id)?.join(", ") || (p.role === "student" ? (p.status === "active" ? "Free learner" : "No class yet") : "")} · joined {relTime(p.created_at)}
                    </p>
                  </div>
                  <span className="badge bg-sky-100 text-ink capitalize">{p.role}</span>
                  <span className={`badge ${bg} text-ink`}>{label}</span>
                </Link>
              </li>
            );
          })}
          {!people.length && <li className="py-6 text-center text-mute">Nobody matches.</li>}
        </ul>
      </section>
    </>
  );
}
