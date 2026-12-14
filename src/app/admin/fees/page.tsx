import FeeBoard, { type Fee } from "@/components/admin/FeeBoard";
import { requireRole } from "@/lib/auth";

export const metadata = { title: "Fees", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function FeesPage() {
  const { supabase } = await requireRole("admin");
  const [fees, { data: people }, { data: classes }, { data: members }] = await Promise.all([
    supabase.from("fee_records").select("id, student_id, class_id, period, amount, status, paid_on, note, created_at").order("created_at", { ascending: false }).limit(2000),
    supabase.from("profiles").select("id, full_name").eq("role", "student").eq("status", "active").order("full_name"),
    supabase.from("classes").select("id, name").order("name"),
    supabase.from("class_members").select("class_id, student_id"),
  ]);
  const byStudent = new Map<string, string[]>();
  for (const m of members ?? []) byStudent.set(m.student_id, [...(byStudent.get(m.student_id) ?? []), m.class_id]);
  const students = (people ?? []).map((p) => ({ id: p.id, full_name: p.full_name, classIds: byStudent.get(p.id) ?? [] }));
  return (
    <>
      <div>
        <p className="eyebrow">Fees</p>
        <h1 className="h1 mt-2">Fee records</h1>
        <p className="mt-2 max-w-2xl text-sm text-mute">A simple record of who has paid. Nothing here takes or sends money, and only you can see it. Each student sees only their own records on their dashboard.</p>
      </div>
      {fees.error ? (
        <p className="rounded-2xl bg-butter-100 p-4 font-semibold">Fee records are ready but not switched on yet: they need database update 015.</p>
      ) : (
        <FeeBoard fees={(fees.data ?? []) as Fee[]} students={students} classes={classes ?? []} />
      )}
    </>
  );
}
