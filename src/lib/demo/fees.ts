/** Demo fee data for class IELTS B1–B2 · Cohort 1 (demo mode only; never written to the real database). */
import { C1 } from "./fixtures";

const S = (n: number) => `d1000000-0000-4000-8000-0000000000${String(n).padStart(2, "0")}`;
const F = (n: number) => `df000000-0000-4000-8000-0000000000${String(n).padStart(2, "0")}`;
const P = (n: number) => `d9000000-0000-4000-8000-0000000000${String(n).padStart(2, "0")}`;
const ym = (offset: number) => {
  const d = new Date(Date.now() + 7 * 3600_000);
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + offset);
  return d.toISOString().slice(0, 7);
};
const monthName = (offset: number) => new Date(`${ym(offset)}-01T00:00:00Z`).toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export function demoFees() {
  const last = ym(-1);
  const now = ym(0);
  const fee = 1_500_000;
  const discounts = [{ class_id: C1, student_id: S(2), kind: "percent", value: 10, reason: "Sibling in the Speaking Club", updated_by: null, updated_at: `${last}-01T02:00:00Z` }];
  const amountFor = (i: number) => (i === 2 ? fee - 150_000 : fee);
  const bills = [1, 2, 3, 4, 5, 6].flatMap((i, k) => [
    { id: F(k * 2 + 1), student_id: S(i), class_id: C1, period: monthName(-1), amount: amountFor(i), discount: i === 2 ? 150_000 : 0, status: "paid", paid_on: `${last}-04`, due_date: `${last}-05`, reminded_at: null, note: null, created_by: null, created_at: `${last}-01T02:00:00Z` },
    { id: F(k * 2 + 2), student_id: S(i), class_id: C1, period: monthName(0), amount: amountFor(i), discount: i === 2 ? 150_000 : 0, status: i === 1 || i === 3 ? "paid" : "due", paid_on: i === 1 || i === 3 ? `${now}-03` : null, due_date: `${now}-05`, reminded_at: i === 5 ? `${now}-08T03:00:00Z` : null, note: null, created_by: null, created_at: `${now}-01T02:00:00Z` },
  ]);
  const payments = [
    ...bills.filter((b) => b.status === "paid").map((b, n) => ({ id: P(n + 1), fee_id: b.id, amount: b.amount, paid_on: b.paid_on!, method: n % 2 ? "bank" : "cash", note: null, created_by: null, created_at: `${b.paid_on}T03:00:00Z` })),
    // A part payment this month for student 4.
    { id: P(40), fee_id: F(8), amount: 700_000, paid_on: `${now}-06`, method: "cash", note: "Rest next week", created_by: null, created_at: `${now}-06T03:00:00Z` },
  ];
  return { fee_records: bills, fee_payments: payments, fee_discounts: discounts };
}
