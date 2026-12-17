/** Checks the Aenglish points rules in src/lib/points.ts (the same rules as the SQL in update 020). Run: JITI_ALIAS={\"@/\":\"$PWD/src/\"} npx jiti scripts/check-points.ts */
import { boardName, boardSince, computePoints, percentFor, priceExample, summarise, toNextPercent } from "../src/lib/points";

let fails = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    fails++;
    console.error(`✗ ${name}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
  }
};
const S = "s1";
const at = (day: string) => `${day}T03:00:00Z`;
// One week (Mon 7 – Sun 13 Dec 2026): 7 study days, lessons on 2 days, writing and speaking once.
const days = ["07", "08", "09", "10", "11", "12", "13"].map((d) => `2026-12-${d}`);
const study_log = [
  ...days.map((day) => ({ student_id: S, day, kind: "pig" })),
  { student_id: S, day: days[0], kind: "lesson" },
  { student_id: S, day: days[1], kind: "lesson" },
  { student_id: S, day: days[2], kind: "writing" },
  { student_id: S, day: days[3], kind: "speaking" },
  { student_id: "other", day: days[0], kind: "lesson" },
];
const writing_attempts = [0, 1, 2, 3, 4].map(() => ({ user_id: S, created_at: at(days[2]), engine: "ai", overall: 7 }));
const speaking_attempts = [{ user_id: S, created_at: at(days[3]), engine: "rule", overall: 8 }];
const lesson_results = [
  { student_id: S, updated_at: at(days[0]), all_parts: 4, done_parts: 4, score: 9, total: 10 },
  { student_id: S, updated_at: at(days[1]), all_parts: 4, done_parts: 4, score: 5, total: 10 },
  { student_id: S, updated_at: at(days[1]), all_parts: 4, done_parts: 2, score: 2, total: 10 },
];
const test_attempts = [
  { user_id: S, created_at: at(days[4]), skill: "reading", test_id: "r01", band: 6 },
  { user_id: S, created_at: at(days[5]), skill: "reading", test_id: "r01", band: 7.5 },
  { user_id: S, created_at: at(days[5]), skill: "listening", test_id: "l01", band: 6.5 },
];
const assignments = [{ id: "a1", due_at: "2026-12-10T12:00:00Z" }, { id: "a2", due_at: "2026-12-08T12:00:00Z" }];
const submissions = [
  { student_id: S, assignment_id: "a1", submitted_at: "2026-12-09T10:00:00Z" },
  { student_id: S, assignment_id: "a2", submitted_at: "2026-12-09T10:00:00Z" },
];
const points_ledger = [{ student_id: S, kind: "award", points: 50, created_at: at(days[6]) }];
const rows = computePoints(S, { study_log, writing_attempts, speaking_attempts, lesson_results, test_attempts, assignments, submissions, points_ledger });
const by = Object.fromEntries(rows.map((r) => [r.rule, r.points]));
eq("study days", by.study_day, 35);
eq("weekly goal", by.weekly_goal, 20);
eq("lessons: 2 finished, 1 at 80%+", by.lesson, 25);
eq("writing: 3 a day count, AI band 7 bonus", by.writing, 75);
eq("speaking: no bonus for the rule-based estimate", by.speaking, 15);
eq("tests: best band per test", by.test, 25 + 20 + 25 + 10);
eq("homework: 2 handed in, 1 on time", by.homework, 40);
eq("teacher award", by.award, 50);
const sum = summarise([...rows, { rule: "spent", times: 1, points: -100 }]);
eq("balance after spending", { earned: sum.earned, spent: sum.spent, balance: sum.balance, percent: sum.percent }, { earned: 340, spent: 100, balance: 240, percent: 2 });
eq("since filter", computePoints(S, { study_log }, "2026-12-12").find((r) => r.rule === "study_day")?.points, 10);
eq("99 points = 0%", percentFor(99), 0);
eq("100 points = 1%", percentFor(100), 1);
eq("capped at 20%", percentFor(5000), 20);
eq("to next", toNextPercent(240), 60);
eq("Core best price", priceExample(3_000_000, 30), { list: 3_000_000, early: 900_000, points: 600_000, best: 1_500_000 });
eq("IELTS best price", priceExample(6_000_000, 30), { list: 6_000_000, early: 1_800_000, points: 1_200_000, best: 3_000_000 });
eq("board name", boardName("Nguyễn Văn  Bình"), "Văn Bình");
eq("board month", boardSince("month", "2026-12-17"), "2026-12-01");
eq("board week starts Monday", boardSince("week", "2026-12-17"), "2026-12-14");

if (fails) {
  console.error(`${fails} points check(s) failed.`);
  process.exit(1);
}
console.log("Points rules: all checks passed.");
