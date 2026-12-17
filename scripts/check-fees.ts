/** Checks the fee rules in src/lib/fees.ts. Run: npx jiti scripts/check-fees.ts */
import { billBreakdown, earlyBirdOff, lastPeriods, periodKey, revenueRows, teacherPay, addToTotals, applyDiscount, billsCsv, billState, emptyTotals, lastMonths, nextPeriod, owed, received, receivedInMonth, templateReminder, type Bill, type Payment } from "../src/lib/fees";

let fails = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    fails++;
    console.error(`✗ ${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
  }
};
const bill = (o: Partial<Bill>): Bill => ({ id: "b1", student_id: "s1", class_id: "c1", period: "December 2026", amount: 1_500_000, status: "due", paid_on: null, due_date: "2026-12-05", note: null, created_at: "2026-12-01T00:00:00Z", ...o });
const pay = (fee_id: string, amount: number, paid_on = "2026-12-03"): Payment => ({ id: `${fee_id}-${amount}`, fee_id, amount, paid_on, method: "cash", note: null });
const T = "2026-12-15";

eq("due before date", billState(bill({ due_date: "2026-12-20" }), [], T), "due");
eq("overdue after date", billState(bill({}), [], T), "overdue");
eq("part paid, not late", billState(bill({ due_date: "2026-12-20" }), [pay("b1", 500_000)], T), "partial");
eq("part paid, late = overdue", billState(bill({}), [pay("b1", 500_000)], T), "overdue");
eq("fully paid by payments", billState(bill({}), [pay("b1", 1_000_000), pay("b1", 500_000)], T), "paid");
eq("old paid bill", billState(bill({ status: "paid", paid_on: "2026-11-30" }), [], T), "paid");
eq("waived", billState(bill({ status: "waived" }), [], T), "waived");
eq("no due date never overdue", billState(bill({ due_date: null }), [], T), "due");
eq("owed after part", owed(bill({}), [pay("b1", 400_000)]), 1_100_000);
eq("owed on paid", owed(bill({ status: "paid" }), []), 0);
eq("received old paid", received(bill({ status: "paid" }), []), 1_500_000);
eq("other bill's payments ignored", owed(bill({}), [pay("b2", 400_000)]), 1_500_000);
eq("10% off", applyDiscount(1_500_000, { class_id: "c", student_id: "s", kind: "percent", value: 10, reason: null }), { amount: 1_350_000, discount: 150_000 });
eq("fixed off capped", applyDiscount(500_000, { class_id: "c", student_id: "s", kind: "amount", value: 900_000, reason: null }), { amount: 0, discount: 500_000 });
eq("no discount", applyDiscount(1_000, undefined), { amount: 1_000, discount: 0 });
eq("monthly period", nextPeriod("month", 5, T), { period: "December 2026", due: "2026-12-05" });
eq("course period", nextPeriod("course", 31, T), { period: "Course fee", due: "2026-12-28" });
eq("last months", lastMonths(3, "2027-01-10"), ["2026-11", "2026-12", "2027-01"]);

const bills = [bill({ id: "a" }), bill({ id: "b", student_id: "s2", status: "paid", paid_on: "2026-12-02" }), bill({ id: "c", student_id: "s3", status: "waived" }), bill({ id: "d", student_id: "s4", due_date: "2026-12-30" })];
const pays = [pay("a", 500_000, "2026-12-10"), pay("d", 1_500_000, "2026-11-28")];
const t = bills.reduce((acc, b) => addToTotals(acc, b, pays, T), emptyTotals());
eq("totals billed (waived left out)", t.billed, 4_500_000);
eq("totals received", t.received, 3_500_000);
eq("totals owed", t.owed, 1_000_000);
eq("totals overdue", [t.overdue, t.overdueBills], [1_000_000, 1]);
eq("owing students", t.owingStudents.size, 1);
eq("received in Dec", receivedInMonth(bills, pays, "2026-12"), 2_000_000);
eq("received in Nov", receivedInMonth(bills, pays, "2026-11"), 1_500_000);

const csv = billsCsv([{ student: 'Lê "Bé", An', cls: "B1", teacher: "An", bill: bills[0], payments: pays }], T);
eq("csv has BOM and quoting", csv.startsWith("﻿Student,") && csv.includes('"Lê ""Bé"", An"'), true);
const vi = templateReminder({ lang: "vi", student: "Linh", school: "Aenglish", items: [{ period: "December 2026", owed: 1_000_000, due: "2026-12-05" }], overdue: true });
eq("vi template has amount and date", vi.includes("1.000.000 đ") && vi.includes("05/12/2026") && vi.includes("quá hạn"), true);
const en = templateReminder({ lang: "en", student: "Linh", school: "Aenglish", items: [{ period: "December 2026", owed: 1_000_000, due: null }], overdue: false });
eq("en template", en.startsWith("Dear Linh") && en.includes("1.000.000 đ"), true);

// Update 020: early-bird, breakdown, revenue by month/quarter, teacher pay.
eq("early-bird joined in time", earlyBirdOff(3_000_000, 30, "2026-12-31", "2026-12-31T16:00:00Z"), 900_000);
eq("early-bird joined late (VN 1 Jan)", earlyBirdOff(3_000_000, 30, "2026-12-31", "2026-12-31T17:30:00Z"), 0);
eq("no early-bird", earlyBirdOff(3_000_000, null, "2026-12-31", "2026-12-01T00:00:00Z"), 0);
eq("breakdown", billBreakdown(bill({ amount: 4_080_000, discount: 1_920_000, list_price: 6_000_000, early_discount: 1_800_000, points_discount: 120_000 })), { list: 6_000_000, early: 1_800_000, points: 120_000, other: 0, amount: 4_080_000 });
eq("breakdown old bill", billBreakdown(bill({ amount: 1_350_000, discount: 150_000 })), { list: 1_500_000, early: 0, points: 0, other: 150_000, amount: 1_350_000 });
eq("quarter key", periodKey("2026-11-20", "quarter"), "2026-Q4");
eq("last 2 quarters", lastPeriods("quarter", 2, "2026-12-15"), ["2026-Q3", "2026-Q4"]);
{
  const bills = [bill({ id: "a", amount: 2_100_000, discount: 900_000, list_price: 3_000_000, early_discount: 900_000, created_at: "2026-12-01T00:00:00Z" }), bill({ id: "b", class_id: "c2", amount: 1_000_000, status: "paid", paid_on: "2026-11-10", created_at: "2026-11-01T00:00:00Z" })];
  const payments = [pay("a", 1_000_000, "2026-12-03"), pay("a", 1_100_000, "2026-12-09")];
  const classes = new Map([["c1", { teacherId: "t1", share: 40 }], ["c2", { teacherId: "t2", share: null }]]);
  const months = revenueRows(bills, payments, classes, "month", ["2026-11", "2026-12"]);
  eq("Nov revenue", { r: months[0].received, t: months[0].teacherPay, s: months[0].school }, { r: 1_000_000, t: 0, s: 1_000_000 });
  eq("Dec revenue", { r: months[1].received, t: months[1].teacherPay, s: months[1].school, e: months[1].early }, { r: 2_100_000, t: 840_000, s: 1_260_000, e: 900_000 });
  const q = revenueRows(bills, payments, classes, "quarter", ["2026-Q4"]);
  eq("Q4 revenue", q[0].received, 3_100_000);
  const tp = teacherPay(bills, payments, classes, [{ id: "p", teacher_id: "t1", month: "2026-12", amount: 500_000, paid_on: "2026-12-10", method: "bank", note: null }]);
  eq("teacher pay", tp.map((r) => [r.teacherId, r.month, r.earned, r.paid, r.owed]), [["t1", "2026-12", 840_000, 500_000, 340_000]]);
}

if (fails) {
  console.error(`${fails} fee check(s) failed.`);
  process.exit(1);
}
console.log("Fee rules: all checks passed.");
