import RedeemButton from "@/components/points/RedeemButton";
import { billBreakdown, billState, dmy, owed, paidSoFar, STATE_LABEL, STATE_TONE, vnd, vndVi, type Bill, type BillState, type Payment } from "@/lib/fees";
import { viPeriod } from "@/lib/bilingual";
import type { PointsSummary } from "@/lib/points";

const STATE_VI: Record<BillState, string> = { paid: "Đã đóng", partial: "Đóng một phần", overdue: "Quá hạn", due: "Cần đóng", waived: "Miễn" };

/**
 * Fee notices on the student dashboard: what the student owes, by when, how the price was worked out,
 * how to pay, and a "Use my points" button on bills that can still take points. Shown only when there are bills.
 */
export default function StudentFees({ bills, payments, classNames, points, howToPay, who, bilingual = false, howToPayVi }: { bills: Bill[]; payments: Payment[]; classNames: Record<string, string>; points: PointsSummary | null; howToPay: string; who?: string; /** Vietnamese under the English (the parent page). */ bilingual?: boolean; howToPayVi?: React.ReactNode }) {
  const vi = (t: string) => (bilingual ? <span lang="vi" className="block text-[0.95em] font-normal text-ink-2">{t}</span> : null);
  const open = bills.filter((b) => ["due", "partial", "overdue"].includes(billState(b, payments)));
  const paid = bills.filter((b) => billState(b, payments) === "paid").slice(0, 3);
  if (!open.length && !paid.length) return null;
  const total = open.reduce((a, b) => a + owed(b, payments), 0);
  const late = open.some((b) => billState(b, payments) === "overdue");
  return (
    <section className={`scroll-mt-24 rounded-3xl border-2 border-ink p-6 sm:p-8 ${late ? "bg-rose-100" : open.length ? "bg-butter-100" : "bg-white"}`} id="fees" data-student-fees>
      <p className="eyebrow">Fees{bilingual ? " · Học phí" : ""}</p>
      <h2 className="h2 mt-1 text-2xl">{open.length ? `${who ? `${who} has` : "You have"} ${vnd(total)} to pay${late ? ", and some of it is past its due date" : ""}` : `${who ? `${who}'s` : "Your"} fees are all paid. Thank you!`}</h2>
      {bilingual && <p lang="vi" className="mt-1 text-ink-2">{open.length ? `Còn ${vndVi(total)} học phí cần đóng${late ? ", trong đó có khoản đã quá hạn" : ""}` : "Học phí đã đóng đủ. Xin cảm ơn gia đình!"}</p>}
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
                    {bilingual && viPeriod(b.period) !== b.period ? <span lang="vi" className="font-normal text-mute"> · {viPeriod(b.period)}</span> : null}
                    {b.class_id && classNames[b.class_id] ? <span className="font-normal text-mute"> · {classNames[b.class_id]}</span> : null}
                  </p>
                  <span className={`chip ${STATE_TONE[st]}`}>{STATE_LABEL[st]}{bilingual ? ` · ${STATE_VI[st]}` : ""}</span>
                </div>
                <dl className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                  {p.early + p.points + p.other > 0 && (
                    <div className="flex justify-between gap-3"><dt className="text-ink-2">Full price{vi("Giá gốc")}</dt><dd>{vnd(p.list)}</dd></div>
                  )}
                  {p.early > 0 && <div className="flex justify-between gap-3"><dt className="text-ink-2">Early-bird offer{vi("Ưu đãi đăng ký sớm")}</dt><dd>−{vnd(p.early)}</dd></div>}
                  {p.points > 0 && <div className="flex justify-between gap-3"><dt className="text-ink-2">Aenglish points{vi("Điểm Aenglish")}</dt><dd>−{vnd(p.points)}</dd></div>}
                  {p.other > 0 && <div className="flex justify-between gap-3"><dt className="text-ink-2">Other discount{vi("Giảm giá khác")}</dt><dd>−{vnd(p.other)}</dd></div>}
                  <div className="flex justify-between gap-3"><dt className="text-ink-2">Fee{vi("Học phí")}</dt><dd className="font-semibold">{vnd(b.amount)}</dd></div>
                  {paidSoFar(b, payments) > 0 && <div className="flex justify-between gap-3"><dt className="text-ink-2">Paid so far{vi("Đã đóng")}</dt><dd>{vnd(paidSoFar(b, payments))}</dd></div>}
                  <div className="flex justify-between gap-3"><dt className="font-bold">Still to pay{vi("Còn phải đóng")}</dt><dd className="font-bold">{vnd(owed(b, payments))}</dd></div>
                  {b.due_date && <div className="flex justify-between gap-3"><dt className="text-ink-2">Due by{vi("Hạn đóng")}</dt><dd className={st === "overdue" ? "font-bold text-rose-500" : ""}>{dmy(b.due_date)}</dd></div>}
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
      {open.length > 0 && howToPay.trim() && <p className="mt-4 text-sm whitespace-pre-wrap text-ink-2"><strong>How to pay{bilingual ? " · Cách đóng" : ""}:</strong> {howToPay.trim()}</p>}
      {open.length > 0 && howToPayVi}
      {paid.length > 0 && (
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer font-bold">Paid recently{bilingual ? " · Đã đóng gần đây" : ""}</summary>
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
