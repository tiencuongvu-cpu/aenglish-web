import Link from "next/link";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import FeeReport from "@/components/fees/FeeReport";
import { requireRole } from "@/lib/auth";
import { contactEmails } from "@/lib/contact-email";
import { loadFees } from "@/lib/fees-data";
import type { Payout } from "@/lib/fees";

export const metadata = { title: "Fees", robots: { index: false } };
export const dynamic = "force-dynamic";

/** A teacher's fee overview: every class they manage (main teacher or full rights). */
export default async function TeacherFeesPage() {
  const { supabase, user, profile } = await requireRole("teacher");
  if (profile.role === "admin") redirect("/admin/fees");
  const [{ data: own }, { data: co }] = await Promise.all([
    supabase.from("classes").select("*").eq("teacher_id", user.id),
    supabase.from("class_teachers").select("class_id, classes(*)").eq("teacher_id", user.id).eq("role", "full"),
  ]);
  const classes = [
    ...(own ?? []),
    ...((co ?? []).map((r) => r.classes as unknown as { id: string; name: string; teacher_id: string } | null).filter((c): c is { id: string; name: string; teacher_id: string } => !!c)),
  ];
  const ids = [...new Set(classes.map((c) => c.id))];
  const [fees, payoutsRes] = await Promise.all([
    loadFees(supabase, { classIds: ids }),
    supabase.from("teacher_payouts").select("id, teacher_id, month, amount, paid_on, method, note").eq("teacher_id", user.id).order("paid_on", { ascending: false }),
  ]);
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
          <p className="card text-mute">You don&apos;t manage any classes yet. Fees are kept by each class&apos;s main teacher and the admin.</p>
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
              classes={classes.map((c) => ({ id: c.id, name: c.name, teacherId: c.teacher_id, share: (c as { teacher_share?: number | null }).teacher_share ?? null }))}
              teachers={{ [user.id]: profile.full_name }}
              payouts={payouts}
              isAdmin={false}
            />
          </>
        )}
      </main>
    </>
  );
}
