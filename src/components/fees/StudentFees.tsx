import RedeemButton from "@/components/points/RedeemButton";
import { billBreakdown, billState, dmy, owed, paidSoFar, STATE_LABEL, STATE_TONE, vnd, type Bill, type Payment } from "@/lib/fees";
import type { PointsSummary } from "@/lib/points";

/**
 * Fee notices on the student dashboard: what the student owes, by when, how the price was worked out,
 * how to pay, and a "Use my points" button on bills that can still take points. Shown only when there are bills.
 */
export default function StudentFees({ bills, payments, classNames, points, howToPay, who }: { bills: Bill[]; payments: Payment[]; classNames: Record<string, string>; points: PointsSummary | null; howToPay: string; who?: string }) {
  const open = bills.filter((b) => ["due", "partial", "overdue"].includes(billState(b, payments)));
  const paid = bills.filter((b) => billState(b, payments) === "paid").slice(0, 3);
  if (!open.length && !paid.length) return null;
  const total = open.reduce((a, b) => a + owed(b, payments), 0);
  const late = open.some((b) => billState(b, payments) === "overdue");
  return (
    <section className={`scroll-mt-24 rounded-3xl border-2 border-ink p-6 sm:p-8 ${late ? "bg-rose-100" : open.length ? "bg-butter-100" : "bg-white"}`} id="fees" data-student-fees>
      <p className="eyebrow">Fees</p>
      <h2 className="h2 mt-1 text-2xl">{open.length ? `${who ? `${who} has` : "You have"} ${vnd(total)} to pay${late ? ", and some of it is past its due date" : ""}` : `${who ? `${who}'s` : "Your"} fees are all paid. Thank you!`}</h2>
      {open.length > 0 && (
        <ul className="mt-4 space-y-3">
          {open.map((b) => {
            const st = billState(b, payments);
            const p = billBreakdown(b);
            const canRedeem = !!points && points.percent > 0 && b.status === "due" && !paidSoFar(b, payments) && !p.points;
            return (
              <li key={b.id} className="rounded-2xl border border-line bg-white p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="mr-auto font-bold">
                    {b.period}
                    {b.class_id && classNames[b.class_id] ? <span className="font-normal text-mute"> · {classNames[b.class_id]}</span> : null}
                  </p>
                  <span className={`chip ${STATE_TONE[st]}`}>{STATE_LABEL[st]}</span>
                </div>
                <dl className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                  {p.early + p.points + p.other > 0 && (
                    <div className="flex justify-between gap-3"><dt className="text-ink-2">Full price</dt><dd>{vnd(p.list)}</dd></div>
                  )}
                  {p.early > 0 && <div className="flex justify-between gap-3"><dt className="text-ink-2">Early-bird offer</dt><dd>−{vnd(p.early)}</dd></div>}
                  {p.points > 0 && <div className="flex justify-between gap-3"><dt className="text-ink-2">Aenglish points</dt><dd>−{vnd(p.points)}</dd></div>}
                  {p.other > 0 && <div className="flex justify-between gap-3"><dt className="text-ink-2">Other discount</dt><dd>−{vnd(p.other)}</dd></div>}
                  <div className="flex justify-between gap-3"><dt className="text-ink-2">Fee</dt><dd className="font-semibold">{vnd(b.amount)}</dd></div>
                  {paidSoFar(b, payments) > 0 && <div className="flex justify-between gap-3"><dt className="text-ink-2">Paid so far</dt><dd>{vnd(paidSoFar(b, payments))}</dd></div>}
                  <div className="flex justify-between gap-3"><dt className="font-bold">Still to pay</dt><dd className="font-bold">{vnd(owed(b, payments))}</dd></div>
                  {b.due_date && <div className="flex justify-between gap-3"><dt className="text-ink-2">Due by</dt><dd className={st === "overdue" ? "font-bold text-rose-500" : ""}>{dmy(b.due_date)}</dd></div>}
                </dl>
                {canRedeem && (
                  <div className="mt-3">
                    <RedeemButton feeId={b.id} percent={points!.percent} points={points!.percent * 100} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {open.length > 0 && howToPay.trim() && <p className="mt-4 text-sm whitespace-pre-wrap text-ink-2"><strong>How to pay:</strong> {howToPay.trim()}</p>}
      {paid.length > 0 && (
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer font-bold">Paid recently</summary>
          <ul className="mt-2 space-y-1">
            {paid.map((b) => (
              <li key={b.id} className="flex justify-between gap-3">
                <span>{b.period}</span>
                <span>{vnd(b.amount)} ✓</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
