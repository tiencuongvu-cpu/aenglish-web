/** Checks the rules behind the live reports. Run: npx jiti scripts/check-reports.ts */
import assert from "node:assert/strict";
import { addDays, attendancePct, BINS, critAverages, CRITERIA, dm, dueTasks, handedPct, initials, longDay, lowest, meanPct, mondayOf, seen, studyWeeks, sumTypes, taskState, type Attempt, type ClassReport } from "../src/lib/report/types";

// Every mark from 0 to 100, and a bonus above it, falls in exactly one column.
for (let p = 0; p <= 110; p++) assert.equal(BINS.filter(([, lo, hi]) => p >= lo && p < hi).length, 1, `mark ${p}`);

const now = Date.parse("2027-01-02T03:00:00Z");
assert.equal(taskState({ graded_at: "2027-01-01T00:00:00Z" }, "2026-12-01T00:00:00Z", now), "marked");
assert.equal(taskState({ graded_at: null }, null, now), "waiting");
assert.equal(taskState(undefined, "2027-01-01T00:00:00Z", now), "missing");
assert.equal(taskState(undefined, "2027-01-03T00:00:00Z", now), "todo");
assert.equal(taskState(undefined, null, now), "todo", "no deadline is never missing");

assert.equal(mondayOf("2027-01-02"), "2026-12-28");
assert.equal(mondayOf("2027-01-03"), "2026-12-28", "Sunday belongs to the week before");
assert.equal(mondayOf("2026-12-28"), "2026-12-28");
assert.equal(addDays("2026-12-31", 1), "2027-01-01");
assert.equal(dm("2026-12-04"), "4 Dec");
assert.equal(longDay("2027-01-02"), "Saturday 2 Jan");
assert.deepEqual([seen(null, "2027-01-02"), seen("2027-01-02", "2027-01-02"), seen("2027-01-01", "2027-01-02"), seen("2026-12-30", "2027-01-02")], ["never", "today", "yesterday", "3 days ago"]);

assert.equal(meanPct([null, 50, 75]), 63);
assert.equal(meanPct([null]), null, "no marks is not 0%");
assert.equal(lowest([6, 5.5, 6, 6]), 1);
assert.equal(lowest([5.91, 6.3, 5.93, 5.94]), -1, "no single lowest when two show the same number");
assert.deepEqual(critAverages([[1, 1, 1, 1], [6, 6, 6, 6], [6, 6, 6, 6], [6, 6, 6, 6], [6, 6, 6, 6], [6, 6, 6, 7]]), [6, 6, 6, 6.2], "only the newest five");
assert.equal(critAverages([[6, NaN, 6, 6]]), null);
assert.ok(Object.values(CRITERIA).every((c) => c.length === 4));
assert.equal(initials("Nguyễn Minh Anh"), "MA");

const a = (types: Attempt["types"]) => ({ types }) as Attempt;
assert.deepEqual(sumTypes([a([{ label: "x", right: 1, total: 4 }, { label: "y", right: 4, total: 4 }]), a([{ label: "x", right: 2, total: 4 }])]).map((t) => [t.label, t.pct]), [["x", 38], ["y", 100]]);

const wk = studyWeeks([{ day: "2026-12-28", student_id: "a" }, { day: "2027-01-02", student_id: "a" }, { day: "2027-01-02", student_id: "b" }, { day: "2026-12-27", student_id: "b" }], "2027-01-02", 3);
assert.equal(wk.length, 8);
assert.deepEqual(wk.slice(-2), [{ monday: "2026-12-21", active: 1, of: 3 }, { monday: "2026-12-28", active: 2, of: 3 }], "each student counts once a week");

assert.equal(attendancePct([]), null, "no register is not 0%");
assert.equal(attendancePct([{ status: "excused" }]), null);
assert.equal(attendancePct([{ status: "present" }, { status: "late" }, { status: "absent" }, { status: "excused" }]), 67, "late counts as here, excused lessons do not count");

const room = {
  today: "2027-01-02",
  tasks: [{ id: "a", due: "2027-01-01" }, { id: "b", due: "2027-01-05" }, { id: "c", due: null }, { id: "d", due: "2026-12-20" }],
  students: [{ cells: { a: { s: "marked", p: 80 }, b: { s: "marked", p: 90 }, d: { s: "waiting", p: null } } }, { cells: { a: { s: "missing", p: null }, b: { s: "todo", p: null }, d: { s: "missing", p: null } } }],
} as unknown as ClassReport;
assert.deepEqual(dueTasks(room), ["a", "d"], "only work past its deadline");
assert.equal(handedPct(room.students, dueTasks(room)), 50);
assert.equal(handedPct(room.students, []), null);
console.log("Live reports: all checks passed.");
