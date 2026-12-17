"use client";

import { useMemo, useState } from "react";
import { lastPeriods, periodLabel, revenueRows, vnd, vnToday, type Bill, type ClassPay, type Payment, type Unit } from "@/lib/fees";

/**
 * Revenue by month or quarter: money received, the teachers' share, what the school keeps, and the
 * early-bird, points and other discounts given on bills made in that period. One class or all of them.
 */
export default function RevenueTable({ bills, payments, classes, classNames, showPay }: { bills: Bill[]; payments: Payment[]; classes: Map<string, ClassPay>; classNames: Record<string, string>; showPay: boolean }) {
  const [unit, setUnit] = useState<Unit>("month");
  const [cls, setCls] = useState("");
  const today = vnToday();
  const keys = useMemo(() => lastPeriods(unit, unit === "month" ? 12 : 6, today).reverse(), [unit, today]);
  const picked = useMemo(() => (cls ? bills.filter((b) => b.class_id === cls) : bills), [bills, cls]);
  const rows = useMemo(() => revenueRows(picked, payments, classes, unit, keys), [picked, payments, classes, unit, keys]);
  const sum = rows.reduce((a, r) => ({ received: a.received + r.received, teacherPay: a.teacherPay + r.teacherPay, school: a.school + r.school, early: a.early + r.early, points: a.points + r.points, other: a.other + r.other }), { received: 0, teacherPay: 0, school: 0, early: 0, points: 0, other: 0 });
  const ids = [...new Set(bills.map((b) => b.class_id).filter((x): x is string => !!x))];
  return (
    <section className="card space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="h2 mr-auto text-2xl">Revenue by {unit}</h2>
        {(["month", "quarter"] as const).map((u) => (
          <button key={u} type="button" aria-pressed={unit === u} onClick={() => setUnit(u)} className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold ${unit === u ? "bg-ink text-paper" : "bg-paper"}`}>{u === "month" ? "Months" : "Quarters"}</button>
        ))}
        {ids.length > 1 && (
          <select className="input w-auto py-1.5 text-sm" value={cls} onChange={(e) => setCls(e.target.value)} aria-label="Class">
            <option value="">All classes</option>
            {ids.map((id) => <option key={id} value={id}>{classNames[id] ?? "Old class"}</option>)}
          </select>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-mute">
              <th className="py-2 pr-3">{unit === "month" ? "Month" : "Quarter"}</th>
              <th className="pr-3">Received</th>
              {showPay && <th className="pr-3">Teacher pay</th>}
              {showPay && <th className="pr-3">School keeps</th>}
              <th className="pr-3">Early-bird given</th>
              <th className="pr-3">Points given</th>
              <th className="pr-3">Other discounts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r.key}>
                <td className="py-2 pr-3 font-semibold whitespace-nowrap">{periodLabel(r.key)}</td>
                <td className="pr-3 whitespace-nowrap text-lime-700">{r.received ? vnd(r.received) : "–"}</td>
                {showPay && <td className="pr-3 whitespace-nowrap">{r.teacherPay ? vnd(r.teacherPay) : "–"}</td>}
                {showPay && <td className="pr-3 whitespace-nowrap font-semibold">{r.received ? vnd(r.school) : "–"}</td>}
                <td className="pr-3 whitespace-nowrap text-mute">{r.early ? vnd(r.early) : "–"}</td>
                <td className="pr-3 whitespace-nowrap text-mute">{r.points ? vnd(r.points) : "–"}</td>
                <td className="pr-3 whitespace-nowrap text-mute">{r.other ? vnd(r.other) : "–"}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-ink font-bold">
              <td className="py-2 pr-3">Total</td>
              <td className="pr-3 whitespace-nowrap">{vnd(sum.received)}</td>
              {showPay && <td className="pr-3 whitespace-nowrap">{vnd(sum.teacherPay)}</td>}
              {showPay && <td className="pr-3 whitespace-nowrap">{vnd(sum.school)}</td>}
              <td className="pr-3 whitespace-nowrap">{vnd(sum.early)}</td>
              <td className="pr-3 whitespace-nowrap">{vnd(sum.points)}</td>
              <td className="pr-3 whitespace-nowrap">{vnd(sum.other)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="text-xs text-mute">
        Received counts payments by the day they were paid. {showPay ? "Teacher pay = each class's teacher share × money received in that class. " : ""}Discounts count on bills made in that {unit}.
      </p>
    </section>
  );
}
