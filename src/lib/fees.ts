/**
 * Fee tracking helpers (migration 017). A record book only: no money moves on the site.
 *   Bill     = a fee_records row: what one student owes for one period (amount is after any discount).
 *   Payment  = a fee_payments row: money received for a bill; several rows = part payments.
 * The state of a bill is worked out here, never stored, so it is always up to date:
 *   paid, partial (some paid, not overdue), overdue (past due date, not fully paid), due, waived.
 */
import { joinBi, viPeriod } from "./bilingual";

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
  /** Migration 020: the full price before any discount, the early-bird part and the points part of `discount`. */
  list_price?: number | null;
  early_discount?: number | null;
  points_discount?: number | null;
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
/** Money on the site: "3,000,000đ", the same as the course pages. Vietnamese reminder texts use vndVi ("3.000.000 đ"). */
export const vnd = (n: number) => `${Math.round(n).toLocaleString("en-US")}đ`;
export const vndVi = (n: number) => `${Math.round(n).toLocaleString("vi-VN")} đ`;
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
export function templateReminder(opts: { lang: "en" | "vi" | "both"; student: string; school: string; items: { period: string; owed: number; due: string | null }[]; overdue: boolean }): string {
  const total = opts.items.reduce((a, i) => a + i.owed, 0);
  if (opts.lang === "both") return joinBi({ en: templateReminder({ ...opts, lang: "en" }), vi: templateReminder({ ...opts, lang: "vi" }) });
  if (opts.lang === "vi") {
    const list = opts.items.map((i) => `- ${viPeriod(i.period).replace(/^t/, "T")}: ${vndVi(i.owed)}${i.due ? ` (hạn ${dmy(i.due)})` : ""}`).join("\n");
    return `Kính gửi phụ huynh và em ${opts.student},\n\n${opts.school} xin gửi lời nhắc nhẹ về học phí${opts.overdue ? " đã quá hạn" : " sắp đến hạn"}:\n${list}\nTổng còn lại: ${vndVi(total)}.\n\nNếu gia đình đã nộp, xin vui lòng bỏ qua tin này và báo lại để trung tâm cập nhật. Nếu cần thêm thời gian, gia đình cứ nhắn cho cô nhé.\n\nTrân trọng cảm ơn.`;
  }
  const list = opts.items.map((i) => `- ${i.period}: ${vnd(i.owed)}${i.due ? ` (due ${dmy(i.due)})` : ""}`).join("\n");
  return `Dear ${opts.student} and family,\n\nThis is a friendly reminder from ${opts.school} about ${opts.overdue ? "a fee that is now past its due date" : "an upcoming fee"}:\n${list}\nTotal still to pay: ${vnd(total)}.\n\nIf you have already paid, please ignore this message and let us know so we can update our records. If you need a little more time, just reply and we will work something out.\n\nThank you.`;
}

/** The parts of a bill's price: full price, early-bird, points and any other discount, then what it costs. */
export function billBreakdown(b: Bill) {
  const discount = b.discount ?? 0;
  const list = b.list_price ?? b.amount + discount;
  const early = b.early_discount ?? 0;
  const points = b.points_discount ?? 0;
  const other = Math.max(0, discount - early - points);
  return { list, early, points, other, amount: b.amount };
}

/**
 * Early-bird money off (update 020): the class's percent, for a student who joined the class on or before
 * the last day of the offer (Vietnam time). 0 when there is no offer or the student joined later.
 */
export function earlyBirdOff(base: number, percent: number | null | undefined, until: string | null | undefined, joinedAt: string | null | undefined) {
  if (!percent || !until || !joinedAt) return 0;
  const joinedDay = new Date(new Date(joinedAt).getTime() + 7 * 3600_000).toISOString().slice(0, 10);
  return joinedDay <= until ? Math.round((base * Math.min(100, percent)) / 100) : 0;
}

/** Money received, one row per payment (old "paid" bills with no payments count once, on paid_on). */
export function receipts(bills: Bill[], payments: Payment[]) {
  const byId = new Map(bills.map((b) => [b.id, b]));
  const withPayments = new Set(payments.map((p) => p.fee_id));
  const out: { bill: Bill; amount: number; day: string }[] = [];
  for (const p of payments) {
    const b = byId.get(p.fee_id);
    if (b) out.push({ bill: b, amount: p.amount, day: p.paid_on });
  }
  for (const b of bills) if (b.status === "paid" && !withPayments.has(b.id) && b.paid_on) out.push({ bill: b, amount: b.amount, day: b.paid_on });
  return out;
}

export type Unit = "month" | "quarter";
/** "2026-12" for a month, "2026-Q4" for a quarter. */
export const periodKey = (day: string, unit: Unit) => (unit === "month" ? day.slice(0, 7) : `${day.slice(0, 4)}-Q${Math.floor((Number(day.slice(5, 7)) - 1) / 3) + 1}`);
export const periodLabel = (key: string) => {
  if (key.includes("Q")) return `${key.slice(5)} ${key.slice(0, 4)}`;
  return new Date(`${key}-01T00:00:00Z`).toLocaleString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
};
/** The last n months or quarters as keys, oldest first. */
export function lastPeriods(unit: Unit, n: number, today = vnToday()) {
  if (unit === "month") return lastMonths(n, today);
  const keys = lastMonths(n * 3, today).map((m) => periodKey(`${m}-01`, "quarter"));
  return [...new Set(keys)].slice(-n);
}

export type Payout = { id: string; teacher_id: string; month: string; amount: number; paid_on: string; method: "cash" | "bank" | "other"; note: string | null };
/**
 * Who earns a class's teacher share (classes.teacher_share, % of money received). `split` lists the other lead
 * teachers and teaching assistants with the % of that share the admin gave them (migration 031); the first lead
 * teacher (teacherId) gets what is left, 100% when nobody else has a share.
 */
export type ClassPay = { teacherId: string | null; share: number | null; split?: { teacherId: string; pct: number }[] };

/** Each teacher's % of the money received in a class, after the admin's split. */
export function payShares(c: ClassPay): { teacherId: string; pct: number }[] {
  if (c.share == null) return [];
  const others = (c.split ?? []).filter((s) => s.pct > 0);
  const given = Math.min(100, others.reduce((t, s) => t + s.pct, 0));
  const out = others.map((s) => ({ teacherId: s.teacherId, pct: (c.share! * s.pct) / 100 }));
  if (c.teacherId && given < 100) out.push({ teacherId: c.teacherId, pct: (c.share * (100 - given)) / 100 });
  return out;
}

/**
 * Revenue for each month or quarter: money received, the teachers' share of it (class share × money received
 * in that class), what the school keeps, and the early-bird and points discounts on bills made in that period.
 */
export function revenueRows(bills: Bill[], payments: Payment[], classes: Map<string, ClassPay>, unit: Unit, keys: string[]) {
  const rows = new Map(keys.map((k) => [k, { key: k, received: 0, teacherPay: 0, early: 0, points: 0, other: 0 }]));
  for (const r of receipts(bills, payments)) {
    const row = rows.get(periodKey(r.day, unit));
    if (!row) continue;
    row.received += r.amount;
    const share = r.bill.class_id ? classes.get(r.bill.class_id)?.share ?? 0 : 0;
    row.teacherPay += Math.round((r.amount * (share ?? 0)) / 100);
  }
  for (const b of bills) {
    const row = rows.get(periodKey(vnDayOf(b.created_at), unit));
    if (!row || b.status === "waived") continue;
    const p = billBreakdown(b);
    row.early += p.early;
    row.points += p.points;
    row.other += p.other;
  }
  return [...rows.values()].map((r) => ({ ...r, school: r.received - r.teacherPay }));
}

const vnDayOf = (iso: string) => new Date(new Date(iso).getTime() + 7 * 3600_000).toISOString().slice(0, 10);

/** Teacher pay by teacher and month: earned (share of money received in their classes), paid, still to pay. */
export function teacherPay(bills: Bill[], payments: Payment[], classes: Map<string, ClassPay>, payouts: Payout[]) {
  const key = (t: string, m: string) => `${t}|${m}`;
  const rows = new Map<string, { teacherId: string; month: string; received: number; earned: number; paid: number }>();
  const get = (t: string, m: string) => rows.get(key(t, m)) ?? rows.set(key(t, m), { teacherId: t, month: m, received: 0, earned: 0, paid: 0 }).get(key(t, m))!;
  for (const r of receipts(bills, payments)) {
    const c = r.bill.class_id ? classes.get(r.bill.class_id) : undefined;
    if (!c) continue;
    for (const s of payShares(c)) {
      const row = get(s.teacherId, r.day.slice(0, 7));
      row.received += r.amount;
      row.earned += Math.round((r.amount * s.pct) / 100);
    }
  }
  for (const p of payouts) get(p.teacher_id, p.month).paid += p.amount;
  return [...rows.values()].map((r) => ({ ...r, owed: Math.max(0, r.earned - r.paid) })).sort((a, b) => b.month.localeCompare(a.month));
}
