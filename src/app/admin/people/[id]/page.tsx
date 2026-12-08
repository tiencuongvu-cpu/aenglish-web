import Link from "next/link";
import { notFound } from "next/navigation";
import { PasswordForm, PersonForm } from "@/components/admin/PersonForms";
import ConfirmButton from "@/components/ConfirmButton";
import { requireRole } from "@/lib/auth";
import { relTime } from "@/lib/format";
import { deleteAccount } from "../../actions";

export const metadata = { title: "Person" };

export default async function PersonPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase, user } = await requireRole("admin");
  const { id } = await params;
  const { data: p } = await supabase.from("profiles").select("id, full_name, username, role, status, bio, created_at").eq("id", id).maybeSingle();
  if (!p) notFound();
  const [{ data: memberships }, { data: teaches }, { data: pen }, { count: subs }] = await Promise.all([
    supabase.from("class_members").select("classes(id, name)").eq("student_id", id),
    supabase.from("classes").select("id, name").eq("teacher_id", id),
    supabase.from("pig_pens").select("pig_name, kg, talks").eq("student_id", id).maybeSingle(),
    supabase.from("submissions").select("id", { count: "exact", head: true }).eq("student_id", id),
  ]);
  const classes = ((memberships ?? []) as unknown as { classes: { id: string; name: string } | null }[]).map((m) => m.classes).filter(Boolean) as { id: string; name: string }[];
  const own = id === user.id;

  return (
    <>
      <div>
        <Link href="/admin/people" className="text-sm font-bold text-mute hover:text-ink">← All people</Link>
        <h1 className="h1 mt-2">{p.full_name || "(no name)"}</h1>
        <p className="mt-1 text-mute">
          {p.username ? `Username: ${p.username} · ` : ""}Joined {relTime(p.created_at)}
        </p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.4fr_1fr]">
        <section className="card space-y-4">
          <h2 className="h2 text-2xl">Details</h2>
          <PersonForm p={{ id: p.id, full_name: p.full_name, role: p.role, status: p.status, bio: p.bio ?? "" }} />
        </section>

        <div className="space-y-8">
          <section className="card space-y-3">
            <h2 className="h2 text-2xl">Activity</h2>
            <ul className="space-y-2 text-sm">
              {p.role === "student" && <li><b>Classes:</b> {classes.length ? classes.map((c) => c.name).join(", ") : "none yet"}</li>}
              {p.role === "student" && <li><b>Work handed in:</b> {subs ?? 0}</li>}
              {p.role !== "student" && (
                <li>
                  <b>Teaches:</b>{" "}
                  {(teaches ?? []).length ? (teaches ?? []).map((c, i) => (
                    <span key={c.id}>{i > 0 && ", "}<Link href={`/teacher/classes/${c.id}`} className="text-brand-700 underline">{c.name}</Link></span>
                  )) : "no classes"}
                </li>
              )}
              {pen && <li><b>Pig Talk:</b> {pen.pig_name}, {Number(pen.kg).toFixed(1)} kg after {pen.talks} answers · <Link href="/admin/game" className="text-brand-700 underline">manage</Link></li>}
            </ul>
          </section>

          <section className="card space-y-3">
            <h2 className="h2 text-2xl">Password</h2>
            <p className="text-sm text-mute">Forgotten password? Set a new one here and tell the person.</p>
            <PasswordForm id={p.id} />
          </section>

          {!own && (
            <section className="card space-y-3 border-rose-500/40">
              <h2 className="h2 text-2xl">Delete account</h2>
              <p className="text-sm text-mute">Removes the account, their class places, handed-in work and pig. This can&apos;t be undone.</p>
              <form action={deleteAccount.bind(null, p.id)}>
                <ConfirmButton message={`Delete ${p.full_name}'s account and all their work for good?`}>Delete this account</ConfirmButton>
              </form>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
