import FeeBoard from "@/components/admin/FeeBoard";
import FeeReport from "@/components/fees/FeeReport";
import { requireRole } from "@/lib/auth";
import { contactEmails } from "@/lib/contact-email";
import { loadFees, loadPaySplits } from "@/lib/fees-data";
import type { Payout } from "@/lib/fees";

export const metadata = { title: "Fees", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function FeesPage() {
  const { supabase } = await requireRole("admin");
  const [fees, splits, { data: people }, { data: classes }, { data: members }, { data: staff }, payoutsRes] = await Promise.all([
    loadFees(supabase),
    loadPaySplits(supabase),
    supabase.from("profiles").select("id, full_name, status").eq("role", "student").order("full_name"),
    supabase.from("classes").select("*").order("name"),
    supabase.from("class_members").select("class_id, student_id"),
    supabase.from("profiles").select("id, full_name").in("role", ["teacher", "admin"]),
    supabase.from("teacher_payouts").select("id, teacher_id, month, amount, paid_on, method, note").order("paid_on", { ascending: false }),
  ]);
  // Teacher pay needs update 020; until then the tab stays hidden.
  const payouts = payoutsRes.error ? undefined : ((payoutsRes.data ?? []) as Payout[]);
  const byStudent = new Map<string, string[]>();
  for (const m of members ?? []) byStudent.set(m.student_id, [...(byStudent.get(m.student_id) ?? []), m.class_id]);
  const active = (people ?? []).filter((p) => p.status === "active");
  const emails = await contactEmails([...new Set(fees.bills.map((b) => b.student_id))]);
  const studentMap = Object.fromEntries((people ?? []).map((p) => [p.id, { name: p.full_name, email: emails.get(p.id) ?? null }]));

  return (
    <>
      <div>
        <p className="eyebrow">Fees</p>
        <h1 className="h1 mt-2">Fees and revenue</h1>
        <p className="mt-2 max-w-2xl text-sm text-mute">
          What each student owes and has paid, by class, teacher and month. Nothing here takes or sends money. Class teachers see the same for their own classes; each student sees only their own bills.
        </p>
      </div>
      {!fees.enabled ? (
        <p className="rounded-2xl bg-butter-100 p-4 font-semibold">Fee tracking is ready but not switched on yet: it needs database update 017.</p>
      ) : (
        <>
          <FeeReport
            bills={fees.bills}
            payments={fees.payments}
            students={studentMap}
            classes={(classes ?? []).map((c) => ({ id: c.id, name: c.name, teacherId: c.teacher_id, share: (c as { teacher_share?: number | null }).teacher_share ?? null, split: splits.get(c.id) }))}
            payouts={payouts}
            teachers={Object.fromEntries((staff ?? []).map((t) => [t.id, t.full_name]))}
            isAdmin
          />
          <FeeBoard students={active.map((p) => ({ id: p.id, full_name: p.full_name, classIds: byStudent.get(p.id) ?? [] }))} classes={(classes ?? []).map((c) => ({ id: c.id, name: c.name }))} />
        </>
      )}
    </>
  );
}
