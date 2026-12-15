/**
 * Fee tracking helpers (migration 017). A record book only: no money moves on the site.
 *   Bill     = a fee_records row: what one student owes for one period (amount is after any discount).
 *   Payment  = a fee_payments row: money received for a bill; several rows = part payments.
 * The state of a bill is worked out here, never stored, so it is always up to date:
 *   paid, partial (some paid, not overdue), overdue (past due date, not fully paid), due, waived.
 */

export type FeeCycle = "month" | "term" | "course";
export const CYCLE_LABEL: Record<FeeCycle, string> = { month: "per month", term: "per term", course: "per course" };

export type Bill = {
  id: string;
  student_id: string;
  class_id: string | null;
  period: string;
  amount: number;
  status: "due" | "paid" | "waived";
  paid_on: string | null;
  due_date?: string | null;
  discount?: number | null;
  reminded_at?: string | null;
  note: string | null;
  created_at: string;
};
export type Payment = { id: string; fee_id: string; amount: number; paid_on: string; method: "cash" | "bank" | "other"; note: string | null; created_at?: string };
export type Discount = { class_id: string; student_id: string; kind: "percent" | "amount"; value: number; reason: string | null };
export type BillState = "paid" | "partial" | "overdue" | "due" | "waived";

export const STATE_LABEL: Record<BillState, string> = { paid: "Paid", partial: "Part paid", overdue: "Overdue", due: "Due", waived: "Waived" };
export const STATE_TONE: Record<BillState, string> = {
  paid: "bg-lime-300",
  partial: "bg-butter-300",
  overdue: "bg-rose-100 text-rose-500",
  due: "bg-sky-100",
  waived: "bg-paper-2",
};

/** Today in Vietnam time, as YYYY-MM-DD. */
export const vnToday = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
export const vnd = (n: number) => `${Math.round(n).toLocaleString("vi-VN")} đ`;
export const dmy = (d: string | null | undefined) => (d ? d.slice(0, 10).split("-").reverse().join("/") : "");

export function paidSoFar(bill: Bill, payments: Payment[]) {
  return payments.filter((p) => p.fee_id === bill.id).reduce((a, p) => a + p.amount, 0);
}

/** Money still owed on a bill (0 for paid or waived bills). */
export function owed(bill: Bill, payments: Payment[]) {
  if (bill.status !== "due") return 0;
  return Math.max(0, bill.amount - paidSoFar(bill, payments));
}

/** Money received for a bill. A bill marked "paid" before payments were recorded counts as fully paid. */
export function received(bill: Bill, payments: Payment[]) {
  const p = paidSoFar(bill, payments);
  return bill.status === "paid" ? Math.max(p, bill.amount) : p;
}

export function billState(bill: Bill, payments: Payment[], today = vnToday()): BillState {
  if (bill.status === "waived") return "waived";
  if (bill.status === "paid") return "paid";
  const p = paidSoFar(bill, payments);
  if (p >= bill.amount) return "paid";
  if (bill.due_date && bill.due_date < today) return "overdue";
  return p > 0 ? "partial" : "due";
}

/** The amount after a student's discount. */
export function applyDiscount(base: number, d: Discount | undefined) {
  if (!d || !d.value) return { amount: base, discount: 0 };
  const off = d.kind === "percent" ? Math.round((base * Math.min(100, d.value)) / 100) : Math.min(base, d.value);
  return { amount: base - off, discount: off };
}

export const discountText = (d: Discount | undefined) => (!d || !d.value ? "" : d.kind === "percent" ? `${d.value}% off` : `${vnd(d.value)} off`);

/** A sensible period name and due date for a new bill from a class plan. */
export function nextPeriod(cycle: FeeCycle | null | undefined, dueDay: number | null | undefined, today = vnToday()) {
  const [y, m] = today.split("-").map(Number);
  const month = new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  const day = String(Math.min(28, Math.max(1, dueDay ?? 5))).padStart(2, "0");
  const due = `${y}-${String(m).padStart(2, "0")}-${day}`;
  if (cycle === "course") return { period: "Course fee", due };
  if (cycle === "term") return { period: `Term from ${month}`, due };
  return { period: month, due };
}

export type Totals = { billed: number; received: number; owed: number; overdue: number; bills: number; overdueBills: number; students: Set<string>; owingStudents: Set<string> };
export const emptyTotals = (): Totals => ({ billed: 0, received: 0, owed: 0, overdue: 0, bills: 0, overdueBills: 0, students: new Set(), owingStudents: new Set() });

export function addToTotals(t: Totals, bill: Bill, payments: Payment[], today = vnToday()) {
  const state = billState(bill, payments, today);
  if (state === "waived") return t;
  const o = owed(bill, payments);
  t.billed += bill.amount;
  t.received += received(bill, payments);
  t.owed += o;
  t.bills++;
  t.students.add(bill.student_id);
  if (o > 0) t.owingStudents.add(bill.student_id);
  if (state === "overdue") {
    t.overdue += o;
    t.overdueBills++;
  }
  return t;
}

export function totalsBy<K extends string>(bills: Bill[], payments: Payment[], key: (b: Bill) => K | null, today = vnToday()) {
  const out = new Map<K, Totals>();
  for (const b of bills) {
    const k = key(b);
    if (k == null) continue;
    addToTotals(out.get(k) ?? out.set(k, emptyTotals()).get(k)!, b, payments, today);
  }
  return out;
}

/** Money received in a month (YYYY-MM), from payment dates; old "paid" bills with no payments count on paid_on. */
export function receivedInMonth(bills: Bill[], payments: Payment[], month: string) {
  let sum = 0;
  const withPayments = new Set(payments.map((p) => p.fee_id));
  for (const p of payments) if (p.paid_on.startsWith(month)) sum += p.amount;
  for (const b of bills) if (b.status === "paid" && !withPayments.has(b.id) && b.paid_on?.startsWith(month)) sum += b.amount;
  return sum;
}

/** Last n months as YYYY-MM, oldest first. */
export function lastMonths(n: number, today = vnToday()) {
  const [y, m] = today.split("-").map(Number);
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 - (n - 1 - i), 1));
    return d.toISOString().slice(0, 7);
  });
}

/** Rows for a CSV file (opens in Excel). */
export function billsCsv(rows: { student: string; cls: string; teacher: string; bill: Bill; payments: Payment[] }[], today = vnToday()) {
  const head = ["Student", "Class", "Teacher", "Period", "Due date", "Amount (VND)", "Discount (VND)", "Received (VND)", "Still owed (VND)", "Status", "Last reminder", "Note"];
  const esc = (v: string | number) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = rows.map(({ student, cls, teacher, bill, payments }) =>
    [student, cls, teacher, bill.period, dmy(bill.due_date), bill.amount, bill.discount ?? 0, received(bill, payments), owed(bill, payments), STATE_LABEL[billState(bill, payments, today)], dmy(bill.reminded_at), bill.note ?? ""].map(esc).join(","),
  );
  return "﻿" + [head.join(","), ...lines].join("\n");
}

/** A polite reminder written without AI (used when the free AI is busy). */
export function templateReminder(opts: { lang: "en" | "vi"; student: string; school: string; items: { period: string; owed: number; due: string | null }[]; overdue: boolean }) {
  const total = opts.items.reduce((a, i) => a + i.owed, 0);
  if (opts.lang === "vi") {
    const list = opts.items.map((i) => `- ${i.period}: ${vnd(i.owed)}${i.due ? ` (hạn ${dmy(i.due)})` : ""}`).join("\n");
    return `Kính gửi phụ huynh và em ${opts.student},\n\n${opts.school} xin gửi lời nhắc nhẹ về học phí${opts.overdue ? " đã quá hạn" : " sắp đến hạn"}:\n${list}\nTổng còn lại: ${vnd(total)}.\n\nNếu gia đình đã nộp, xin vui lòng bỏ qua tin này và báo lại để trung tâm cập nhật. Nếu cần thêm thời gian, gia đình cứ nhắn cho cô nhé.\n\nTrân trọng cảm ơn.`;
  }
  const list = opts.items.map((i) => `- ${i.period}: ${vnd(i.owed)}${i.due ? ` (due ${dmy(i.due)})` : ""}`).join("\n");
  return `Dear ${opts.student} and family,\n\nThis is a friendly reminder from ${opts.school} about ${opts.overdue ? "a fee that is now past its due date" : "an upcoming fee"}:\n${list}\nTotal still to pay: ${vnd(total)}.\n\nIf you have already paid, please ignore this message and let us know so we can update our records. If you need a little more time, just reply and we will work something out.\n\nThank you.`;
}
