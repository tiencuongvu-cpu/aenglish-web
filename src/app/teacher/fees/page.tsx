import Link from "next/link";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import FeeReport from "@/components/fees/FeeReport";
import { requireRole } from "@/lib/auth";
import { contactEmails } from "@/lib/contact-email";
import { loadFees, loadMyClassReceipts, loadPaySplits } from "@/lib/fees-data";
import { periodLabel, vnd, type Payout } from "@/lib/fees";

export const metadata = { title: "Fees", robots: { index: false } };
export const dynamic = "force-dynamic";

/** A teacher's fee overview: every class they lead, and their pay as a teaching assistant. */
export default async function TeacherFeesPage() {
  const { supabase, user, profile } = await requireRole("teacher");
  if (profile.role === "admin") redirect("/admin/fees");
  const [{ data: own }, { data: co }] = await Promise.all([
    supabase.from("classes").select("*").eq("teacher_id", user.id),
    supabase.from("class_teachers").select("class_id, role, classes(*)").eq("teacher_id", user.id),
  ]);
  const assisting = ((co ?? []) as { class_id: string; role: string; classes: unknown }[])
    .filter((r) => r.role === "marking" && r.classes)
    .map((r) => r.classes as { id: string; name: string; teacher_share?: number | null });
  const classes = [
    ...(own ?? []),
    ...((co ?? []).filter((r) => r.role === "full").map((r) => r.classes as unknown as { id: string; name: string; teacher_id: string } | null).filter((c): c is { id: string; name: string; teacher_id: string } => !!c)),
  ];
  const ids = [...new Set(classes.map((c) => c.id))];
  const [fees, payoutsRes, splits, receipts] = await Promise.all([
    loadFees(supabase, { classIds: ids }),
    supabase.from("teacher_payouts").select("id, teacher_id, month, amount, paid_on, method, note").eq("teacher_id", user.id).order("paid_on", { ascending: false }),
    loadPaySplits(supabase, [...ids, ...assisting.map((c) => c.id)]),
    assisting.length ? loadMyClassReceipts(supabase) : Promise.resolve(null),
  ]);
  // Pay as a teaching assistant: the admin's % of each class's teacher share × money received there.
  const assistRows = (receipts ?? []).flatMap((r) => {
    const c = assisting.find((x) => x.id === r.class_id);
    const pct = (splits.get(r.class_id) ?? []).find((s) => s.teacherId === user.id)?.pct ?? 0;
    if (!c || !pct || c.teacher_share == null) return [];
    return [{ ...r, name: c.name, pct: (c.teacher_share * pct) / 100, earned: Math.round((r.received * c.teacher_share * pct) / 10000) }];
  }).sort((a, b) => b.month.localeCompare(a.month) || a.name.localeCompare(b.name));
  const payouts = payoutsRes.error ? undefined : ((payoutsRes.data ?? []) as Payout[]);
  const studentIds = [...new Set(fees.bills.map((b) => b.student_id))];
  const [{ data: people }, emails] = await Promise.all([
    studentIds.length ? supabase.from("profiles").select("id, full_name").in("id", studentIds) : Promise.resolve({ data: [] as { id: string; full_name: string }[] }),
    contactEmails(studentIds),
  ]);

  return (
    <>
      <AppHeader name={profile.full_name} role={profile.role} />
      <main className="container-x space-y-6 py-8 sm:py-10">
        <div>
          <Link href="/teacher" className="text-sm font-bold text-brand-600 hover:underline">← All classes</Link>
          <h1 className="h1 mt-3">Fees in my classes</h1>
          <p className="mt-2 max-w-2xl text-sm text-mute">
            Bills, payments and what is still owed in the classes you manage. To set a class fee plan, create bills or give a discount, open the class and go to its Fees part. Nothing here takes or sends money.
          </p>
        </div>
        {!fees.enabled ? (
          <p className="rounded-2xl bg-butter-100 p-4 font-semibold">Fee tracking is ready but not switched on yet: it needs database update 017.</p>
        ) : !ids.length ? (
          <p className="card text-mute">{assisting.length ? "You are a teaching assistant, so fee bills stay with the class's lead teachers and the admin. Your pay is below." : "You don't lead a class yet. Fees are kept by each class's lead teachers and the admin."}</p>
        ) : (
          <>
            <ul className="flex flex-wrap gap-2">
              {classes.map((c) => (
                <li key={c.id}><Link href={`/teacher/classes/${c.id}#fees`} className="chip bg-white hover:bg-paper-2">💵 {c.name}</Link></li>
              ))}
            </ul>
            <FeeReport
              bills={fees.bills}
              payments={fees.payments}
              students={Object.fromEntries((people ?? []).map((p) => [p.id, { name: p.full_name, email: emails.get(p.id) ?? null }]))}
              classes={classes.map((c) => ({ id: c.id, name: c.name, teacherId: c.teacher_id, share: (c as { teacher_share?: number | null }).teacher_share ?? null, split: splits.get(c.id) }))}
              teachers={{ [user.id]: profile.full_name }}
              payouts={payouts}
              isAdmin={false}
            />
          </>
        )}
        {assisting.length > 0 && (
          <section className="card space-y-3" data-assistant-pay>
            <h2 className="h2 text-xl">Your pay as a teaching assistant</h2>
            <p className="text-sm text-mute">Your share in each class, as the admin set it, of the money the class received that month. A record book only: no money moves on the site.</p>
            {assistRows.length ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-mute"><th className="py-1 pr-3">Month</th><th className="pr-3">Class</th><th className="pr-3 text-right">Received</th><th className="pr-3 text-right">Your %</th><th className="text-right">You earned</th></tr></thead>
                  <tbody className="divide-y divide-line">
                    {assistRows.map((r) => (
                      <tr key={`${r.month}-${r.class_id}`}><td className="py-1.5 pr-3">{periodLabel(r.month)}</td><td className="pr-3">{r.name}</td><td className="pr-3 text-right">{vnd(r.received)}</td><td className="pr-3 text-right">{Math.round(r.pct * 10) / 10}%</td><td className="text-right font-bold">{vnd(r.earned)}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm">Nothing earned yet. Pay starts when the admin gives you a share of a class and its students pay.</p>
            )}
            {payouts && payouts.length > 0 && (
              <p className="text-sm">Paid to you so far: <b>{vnd(payouts.reduce((t, p) => t + p.amount, 0))}</b></p>
            )}
          </section>
        )}
      </main>
    </>
  );
}
