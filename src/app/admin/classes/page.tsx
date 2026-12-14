import Link from "next/link";
import ClassForm from "@/components/admin/ClassForm";
import ConfirmButton from "@/components/ConfirmButton";
import LevelChip from "@/components/LevelChip";
import { requireRole } from "@/lib/auth";
import { deleteClassAdmin } from "../actions";

export const metadata = { title: "Classes" };

type Cls = { id: string; name: string; level: string; description: string; join_code: string; teacher_id: string; profiles: { full_name: string } | null; class_members: { count: number }[] };

export default async function Classes() {
  const { supabase } = await requireRole("admin");
  const [{ data }, { data: staff }] = await Promise.all([
    supabase.from("classes").select("id, name, level, description, join_code, teacher_id, profiles!classes_teacher_id_fkey(full_name), class_members(count)").order("created_at", { ascending: false }),
    supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"]).eq("status", "active").order("full_name"),
  ]);
  const classes = (data ?? []) as unknown as Cls[];
  const teachers = (staff ?? []) as { id: string; full_name: string }[];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Classes</p>
          <h1 className="h1 mt-2">All classes</h1>
          <p className="mt-2 max-w-2xl text-mute">Every class in the school, whoever teaches it. Open a class to add students, materials and homework. To start a new class of your own, go to <Link href="/teacher" className="font-bold text-brand-700 underline">My classes</Link>.</p>
        </div>
        <Link href="/teacher" className="btn">+ New class</Link>
      </div>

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
              </div>
              <div className="flex gap-2">
                <Link href={`/teacher/classes/${c.id}/dashboard`} className="btn-soft">📊 Dashboard</Link>
                <Link href={`/teacher/classes/${c.id}`} className="btn-soft">Open class</Link>
                <form action={deleteClassAdmin.bind(null, c.id)}>
                  <ConfirmButton message={`Delete the class "${c.name}"? Its materials, homework and marks are deleted too. Student accounts stay.`}>Delete</ConfirmButton>
                </form>
              </div>
            </div>
            <details className="rounded-2xl bg-paper p-3">
              <summary className="cursor-pointer text-sm font-bold">Edit name, level, teacher or description</summary>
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
