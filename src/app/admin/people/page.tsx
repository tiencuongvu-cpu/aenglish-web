import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { initials, relTime } from "@/lib/format";
import { setTeacherStatus } from "../actions";

export const metadata = { title: "People" };

type Person = { id: string; full_name: string; username: string | null; email?: string | null; role: string; status: string; created_at: string };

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
  let query = supabase.from("profiles").select("id, full_name, username, role, status, created_at").order("created_at", { ascending: false }).limit(500);
  if (role) query = query.eq("role", role);
  if (q.trim()) query = query.ilike("full_name", `%${q.trim().replace(/[%,()]/g, " ")}%`);
  const [{ data }, { data: members }] = await Promise.all([query, supabase.from("class_members").select("student_id, classes(name)")]);
  const people = (data ?? []) as Person[];
  const classesOf = new Map<string, string[]>();
  for (const m of (members ?? []) as unknown as { student_id: string; classes: { name: string } | null }[]) {
    if (m.classes) classesOf.set(m.student_id, [...(classesOf.get(m.student_id) ?? []), m.classes.name]);
  }
  const pending = people.filter((p) => p.role === "teacher" && p.status === "pending");

  return (
    <>
      <div>
        <p className="eyebrow">People</p>
        <h1 className="h1 mt-2">Students, teachers and admins</h1>
        <p className="mt-2 max-w-2xl text-mute">Click a name to change it, change someone&apos;s role, set a new password or delete the account. Teachers add students to their classes from <Link href="/teacher" className="font-bold text-brand-700 underline">My classes</Link>.</p>
      </div>

      {pending.length > 0 && (
        <section className="card-pop space-y-3">
          <h2 className="h2 text-2xl">Teachers waiting for approval</h2>
          {pending.map((t) => (
            <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-paper p-3">
              <Link href={`/admin/people/${t.id}`} className="font-bold hover:underline">{t.full_name}</Link>
              <div className="flex gap-2">
                <form action={setTeacherStatus.bind(null, t.id, "active")}><button className="btn btn-lime min-h-9 px-4">Approve</button></form>
                <form action={setTeacherStatus.bind(null, t.id, "rejected")}><button className="btn-soft">Decline</button></form>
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
          <form className="ml-auto flex gap-2" action="/admin/people">
            {role && <input type="hidden" name="role" value={role} />}
            <input name="q" defaultValue={q} placeholder="Search names…" className="input min-h-10 w-56 py-1.5" aria-label="Search names" />
            <button className="btn-soft">Search</button>
          </form>
        </div>
        <p className="text-sm text-mute">{people.length} {people.length === 1 ? "person" : "people"}</p>
        <ul className="divide-y divide-line">
          {people.map((p) => {
            const [label, bg] = STATUS_BADGE[p.status] ?? [p.status, "bg-white"];
            return (
              <li key={p.id}>
                <Link href={`/admin/people/${p.id}`} className="flex flex-wrap items-center gap-3 py-3 hover:bg-paper">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-lime-300 text-sm font-extrabold">{initials(p.full_name)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{p.full_name || "(no name)"}</p>
                    <p className="text-xs text-mute">
                      {p.username ? `@${p.username} · ` : ""}
                      {classesOf.get(p.id)?.join(", ") || (p.role === "student" ? "No class yet" : "")} · joined {relTime(p.created_at)}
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
