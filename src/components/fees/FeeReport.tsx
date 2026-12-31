"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BillList from "@/components/fees/BillList";
import ReminderBox from "@/components/fees/ReminderBox";
import RevenueTable from "@/components/fees/RevenueTable";
import TeacherPayPanel from "@/components/fees/TeacherPayPanel";
import { addToTotals, billsCsv, billState, emptyTotals, lastMonths, receivedInMonth, totalsBy, vnd, vnToday, type Bill, type ClassPay, type Payment, type Payout, type Totals } from "@/lib/fees";

type Cls = { id: string; name: string; teacherId: string | null; share?: number | null; split?: { teacherId: string; pct: number }[] };
type Tab = "overview" | "revenue" | "pay" | "class" | "teacher" | "student" | "bills";

/** Fee and revenue report: totals by month, class, teacher and student, every bill, and a CSV export. */
export default function FeeReport({
  bills,
  payments,
  students,
  classes,
  teachers,
  isAdmin,
  canRemind = true,
  payouts,
}: {
  bills: Bill[];
  payments: Payment[];
  students: Record<string, { name: string; email: string | null }>;
  classes: Cls[];
  teachers: Record<string, string>;
  isAdmin: boolean;
  canRemind?: boolean;
  /** Teacher pay records (update 020). Undefined = not switched on yet, so the pay tab is hidden. */
  payouts?: Payout[];
}) {
  const today = vnToday();
  const [tab, setTab] = useState<Tab>("overview");
  const [show, setShow] = useState<"open" | "overdue" | "all">("open");
  const [q, setQ] = useState("");
  const [remind, setRemind] = useState<string | null>(null);
  const cls = useMemo(() => new Map(classes.map((c) => [c.id, c])), [classes]);
  const names = useMemo(() => Object.fromEntries(Object.entries(students).map(([k, v]) => [k, v.name])), [students]);
  const classNames = useMemo(() => Object.fromEntries(classes.map((c) => [c.id, c.name])), [classes]);
  const pay = useMemo(() => new Map<string, ClassPay>(classes.map((c) => [c.id, { teacherId: c.teacherId, share: c.share ?? null, split: c.split }])), [classes]);

  const all = useMemo(() => bills.reduce((t, b) => addToTotals(t, b, payments, today), emptyTotals()), [bills, payments, today]);
  const byClass = useMemo(() => totalsBy(bills, payments, (b) => b.class_id ?? "none", today), [bills, payments, today]);
  const byTeacher = useMemo(() => totalsBy(bills, payments, (b) => (b.class_id ? cls.get(b.class_id)?.teacherId ?? "none" : "none"), today), [bills, payments, cls, today]);
  const byStudent = useMemo(() => totalsBy(bills, payments, (b) => b.student_id, today), [bills, payments, today]);
  const months = lastMonths(6, today);
  const monthly = months.map((m) => ({ m, v: receivedInMonth(bills, payments, m) }));
  const maxMonth = Math.max(1, ...monthly.map((x) => x.v));
  const thisMonth = monthly[monthly.length - 1].v;

  const list = bills
    .filter((b) => {
      const s = billState(b, payments, today);
      return show === "all" ? true : show === "overdue" ? s === "overdue" : s === "due" || s === "partial" || s === "overdue";
    })
    .filter((b) => !q || `${names[b.student_id] ?? ""} ${b.period} ${classNames[b.class_id ?? ""] ?? ""} ${b.note ?? ""}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (a.due_date ?? "9999").localeCompare(b.due_date ?? "9999"));

  const exportCsv = () => {
    const rows = bills.map((bill) => {
      const c = bill.class_id ? cls.get(bill.class_id) : undefined;
      return { student: names[bill.student_id] ?? "Former student", cls: c?.name ?? "", teacher: c?.teacherId ? teachers[c.teacherId] ?? "" : "", bill, payments };
    });
    const blob = new Blob([billsCsv(rows, today)], { type: "text/csv;charset=utf-8" });
    const viewer = (window as { openFile?: (file: Blob, name: string) => boolean }).openFile; // installed app: see public/andsat/js/file-view.js
    if (viewer?.(blob, `aenglish-fees-${today}.csv`)) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `aenglish-fees-${today}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const TABS: [Tab, string][] = [["overview", "Overview"], ["revenue", "Revenue"], ...(payouts ? ([["pay", "Teacher pay"]] as [Tab, string][]) : []), ["class", "By class"], ...(isAdmin ? ([["teacher", "By teacher"]] as [Tab, string][]) : []), ["student", "By student"], ["bills", "All bills"]];

  const Row = ({ label, t, href, extra }: { label: React.ReactNode; t: Totals; href?: string; extra?: React.ReactNode }) => (
    <tr>
      <td className="py-2 pr-3 font-semibold">{href ? <Link href={href} className="hover:underline">{label}</Link> : label}</td>
      <td className="pr-3 whitespace-nowrap">{vnd(t.billed)}</td>
      <td className="pr-3 whitespace-nowrap text-lime-700">{vnd(t.received)}</td>
      <td className="pr-3 whitespace-nowrap font-semibold">{t.owed ? vnd(t.owed) : "–"}</td>
      <td className={`pr-3 whitespace-nowrap ${t.overdue ? "font-bold text-rose-500" : "text-mute"}`}>{t.overdue ? vnd(t.overdue) : "–"}</td>
      <td className="pr-3 text-mute">{t.billed ? `${Math.round((t.received / t.billed) * 100)}%` : "–"}</td>
      {extra !== undefined && <td className="py-2 text-right">{extra}</td>}
    </tr>
  );
  const Head = ({ first, extra }: { first: string; extra?: boolean }) => (
    <thead>
      <tr className="text-left text-mute"><th className="py-2 pr-3">{first}</th><th className="pr-3">Billed</th><th className="pr-3">Received</th><th className="pr-3">Still to pay</th><th className="pr-3">Overdue</th><th className="pr-3">Collected</th>{extra && <th />}</tr>
    </thead>
  );
  const sorted = (m: Map<string, Totals>, label: (k: string) => string) => [...m.entries()].sort((a, b) => b[1].owed - a[1].owed || label(a[0]).localeCompare(label(b[0]), "vi"));

  return (
    <div className="space-y-5" data-fee-report>
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ["Received this month", vnd(thisMonth), "from payments recorded", "bg-lime-100"],
          ["Still to pay", vnd(all.owed), `${all.owingStudents.size} student${all.owingStudents.size === 1 ? "" : "s"}`, "bg-butter-100"],
          ["Overdue", vnd(all.overdue), `${all.overdueBills} bill${all.overdueBills === 1 ? "" : "s"}`, all.overdue ? "bg-rose-100" : "bg-paper-2"],
          ["Collected so far", all.billed ? `${Math.round((all.received / all.billed) * 100)}%` : "–", `${vnd(all.received)} of ${vnd(all.billed)}`, "bg-sky-100"],
        ].map(([k, v, s, bg]) => (
          <div key={k} className={`rounded-2xl border border-line p-4 ${bg}`}>
            <p className="text-xs font-bold text-mute">{k}</p>
            <p className="font-display text-xl font-bold">{v}</p>
            <p className="text-xs text-mute">{s}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <nav className="flex flex-wrap gap-1" aria-label="Fee report views">
          {TABS.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${tab === k ? "bg-ink text-paper" : "bg-paper"}`}>{label}</button>
          ))}
        </nav>
        <button type="button" className="btn-soft ml-auto text-sm" onClick={exportCsv} disabled={!bills.length}>⬇ Download CSV (Excel)</button>
      </div>

      {tab === "overview" && (
        <section className="card space-y-3">
          <h2 className="h2 text-2xl">Money received, last 6 months</h2>
          <div className="flex h-44 items-end gap-3" role="img" aria-label={monthly.map((x) => `${x.m}: ${vnd(x.v)}`).join(", ")}>
            {monthly.map(({ m, v }) => (
              <div key={m} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[11px] font-semibold text-mute">{v ? `${Math.round(v / 100000) / 10}m` : ""}</span>
                <div className="w-full rounded-t-lg border-2 border-ink bg-lime-300" style={{ height: `${Math.max(2, (v / maxMonth) * 120)}px` }} />
                <span className="text-xs font-bold">{m.slice(5)}/{m.slice(2, 4)}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-mute">Amounts in millions of đồng (m), by the date each payment was received.</p>
        </section>
      )}

      {tab === "revenue" && <RevenueTable bills={bills} payments={payments} classes={pay} classNames={classNames} showPay={isAdmin && !!payouts} />}

      {tab === "pay" && payouts && <TeacherPayPanel bills={bills} payments={payments} classes={pay} payouts={payouts} teachers={teachers} isAdmin={isAdmin} />}

      {tab === "class" && (
        <section className="card overflow-x-auto">
          <table className="w-full text-sm">
            <Head first="Class" />
            <tbody className="divide-y divide-line">
              {sorted(byClass, (k) => classNames[k] ?? "").map(([k, t]) => (
                <Row key={k} label={k === "none" ? "No class" : classNames[k] ?? "Old class"} t={t} href={k !== "none" && classNames[k] ? `/teacher/classes/${k}#fees` : undefined} />
              ))}
            </tbody>
          </table>
          {!byClass.size && <p className="py-3 text-mute">No bills yet.</p>}
        </section>
      )}

      {tab === "teacher" && (
        <section className="card overflow-x-auto">
          <table className="w-full text-sm">
            <Head first="First lead teacher" />
            <tbody className="divide-y divide-line">
              {sorted(byTeacher, (k) => teachers[k] ?? "").map(([k, t]) => (
                <Row key={k} label={k === "none" ? "No class" : teachers[k] ?? "Former teacher"} t={t} />
              ))}
            </tbody>
          </table>
          {!byTeacher.size && <p className="py-3 text-mute">No bills yet.</p>}
          <p className="mt-2 text-xs text-mute">Each bill counts for the first lead teacher of its class. Teacher pay (in the Pay tab) follows the split you set for each class.</p>
        </section>
      )}

      {tab === "student" && (
        <section className="card overflow-x-auto">
          <table className="w-full text-sm">
            <Head first="Student" extra />
            <tbody className="divide-y divide-line">
              {sorted(byStudent, (k) => names[k] ?? "").map(([k, t]) => (
                <Row
                  key={k}
                  label={
                    <>
                      {names[k] ?? "Former student"}
                      {remind === k && (
                        <div className="font-normal">
                          <ReminderBox studentId={k} studentName={names[k] ?? "student"} email={students[k]?.email} classId={null} onClose={() => setRemind(null)} />
                        </div>
                      )}
                    </>
                  }
                  t={t}
                  extra={canRemind && t.owed > 0 && remind !== k ? <button type="button" className="text-sm font-bold text-tang-600 hover:underline" onClick={() => setRemind(k)}>Remind</button> : null}
                />
              ))}
            </tbody>
          </table>
          {!byStudent.size && <p className="py-3 text-mute">No bills yet.</p>}
        </section>
      )}

      {tab === "bills" && (
        <section className="card space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input className="input mr-auto max-w-64 py-1.5 text-sm" placeholder="Search name, class or period" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search bills" />
            {(["open", "overdue", "all"] as const).map((k) => (
              <button key={k} type="button" aria-pressed={show === k} onClick={() => setShow(k)} className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${show === k ? "bg-ink text-paper" : "bg-paper"}`}>{k === "open" ? "Still to pay" : k === "overdue" ? "Overdue" : "All"}</button>
            ))}
          </div>
          <BillList bills={list} payments={payments} names={names} classNames={classNames} isAdmin={isAdmin} empty={bills.length ? "Nothing here." : "No bills yet."} />
        </section>
      )}
    </div>
  );
}
