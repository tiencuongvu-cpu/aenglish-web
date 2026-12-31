/**
 * Self-test for Reading and Listening marking, as the real test marks (24 Dec 2026, Vu: "chấm điểm chuẩn xác nhất").
 * Checks answer rules (word limits, UK/US spelling, numbers, times, dates, articles, plurals), True/False/Not Given
 * and multiple-answer scoring, every answer key in every test, the raw-score-to-band tables at every score,
 * and the overall band rounding. Run: npx jiti scripts/check-ielts-marking.ts
 */
import { LISTENING_TESTS, READING_TESTS } from "../src/lib/ielts-tests/index";
import { bandFor, keyOf, markTest } from "../src/lib/ielts-tests/marking";
import { canon, gapAnswerOk, withinLimit } from "../src/lib/ielts-tests/answer-rules";
import { criteriaBand } from "../src/lib/ielts-rounding";
import { overallBand, writingBand } from "../src/lib/ielts-tests/mock";
import type { Answers, ReadingTest, Section, Test } from "../src/lib/ielts-tests/types";
import { createJiti } from "jiti";
import path from "node:path";

// The level-check files use the "@/" import alias.
const jiti = createJiti(__filename, { alias: { "@": path.resolve(__dirname, "../src") } });
const { languagePart } = (await jiti.import("../src/lib/placement/ielts")) as typeof import("../src/lib/placement/ielts");
const { partOne, partTwo } = (await jiti.import("../src/lib/placement/general")) as typeof import("../src/lib/placement/general");

const problems: string[] = [];
const ok = (cond: boolean, msg: string) => cond || problems.push(msg);

// 1. Completion answers.
const right: [string, string[], string?][] = [
  ["color", ["colour"], "ONE WORD ONLY"],
  ["Colour", ["color"], "ONE WORD ONLY"],
  ["centers", ["centres"], "ONE WORD ONLY"],
  ["neighborhood", ["neighbourhood"], "ONE WORD ONLY"],
  ["organized", ["organised"], "ONE WORD ONLY"],
  ["travelers", ["travellers"], "ONE WORD ONLY"],
  ["program", ["programme"], "ONE WORD ONLY"],
  ["analyze", ["analyse"], "ONE WORD ONLY"],
  ["fifteen", ["15"], "ONE WORD AND/OR A NUMBER"],
  ["15", ["fifteen"], "ONE WORD AND/OR A NUMBER"],
  ["£15", ["15"], "ONE WORD AND/OR A NUMBER"],
  ["1,500", ["1500"], "ONE WORD AND/OR A NUMBER"],
  ["twenty-five", ["25"], "ONE WORD AND/OR A NUMBER"],
  ["7:30", ["7.30"], "ONE WORD AND/OR A NUMBER"],
  ["7.30 am", ["7.30"], "A NUMBER"],
  ["12th March", ["12 March"], "ONE WORD AND/OR A NUMBER"],
  ["March 12", ["12 March"], "ONE WORD AND/OR A NUMBER"],
  ["river", ["the river"], "ONE WORD ONLY"],
  ["the river", ["river"], "NO MORE THAN TWO WORDS"],
  ["RIVER", ["river"], "ONE WORD ONLY"],
  ["well-known", ["well known"], "ONE WORD ONLY"],
  ["glass bottles", ["glass bottles"], "NO MORE THAN TWO WORDS"],
  ["half past six", ["6.30"], "ONE WORD AND/OR A NUMBER"],
  ["six thirty", ["6.30"], "ONE WORD AND/OR A NUMBER"],
  ["quarter to seven", ["6.45"], "ONE WORD AND/OR A NUMBER"],
  ["6 o'clock", ["6"], "A NUMBER"],
  ["one hundred and twenty", ["120"], "ONE WORD AND/OR A NUMBER"],
  ["07743 912865", ["07743912865"], "ONE WORD AND/OR A NUMBER"],
  ["Oak Street", ["Oak Street"], "NO MORE THAN TWO WORDS AND/OR A NUMBER"],
  ["14 Oak Street", ["14 Oak Street"], "NO MORE THAN TWO WORDS AND/OR A NUMBER"],
];
for (const [given, acc, lim] of right) ok(gapAnswerOk(given, acc, lim), `"${given}" should be right for ${acc.join("/")} (${lim})`);

const wrong: [string, string[], string?][] = [
  ["the river", ["river"], "ONE WORD ONLY"],
  ["a big river", ["river"], "NO MORE THAN TWO WORDS"],
  ["bottle", ["bottles"], "ONE WORD ONLY"],
  ["bottles", ["bottle"], "ONE WORD ONLY"],
  ["recieve", ["receive"], "ONE WORD ONLY"],
  ["speled", ["spelled"], "ONE WORD ONLY"],
  ["for", ["four"], "ONE WORD ONLY"],
  ["surprize", ["surprise"], "ONE WORD ONLY"],
  ["14", ["15"], "A NUMBER"],
  ["", ["river"], "ONE WORD ONLY"],
  ["river museum", ["river"], "ONE WORD AND/OR A NUMBER"],
  ["12 March 2025", ["12 March"], "ONE WORD AND/OR A NUMBER"],
  ["thirty six", ["6.30"], "ONE WORD AND/OR A NUMBER"],
  ["six thirty", ["36"], "A NUMBER"],
];
for (const [given, acc, lim] of wrong) ok(!gapAnswerOk(given, acc, lim), `"${given}" should be wrong for ${acc.join("/")} (${lim})`);
ok(withinLimit("glass", "ONE WORD ONLY") && !withinLimit("two words", "ONE WORD ONLY"), "word limit count");
ok(canon("the 12th of March") === canon("12 March"), "date forms");

// 2. Every test: all answers right = 40 and band 9; each accepted answer keeps its limit; T/F/NG typed forms;
//    every wrong answer scores 0; one wrong answer scores 39.
const tests: Test[] = [...READING_TESTS, ...LISTENING_TESTS];
for (const t of tests) {
  const key = keyOf(t);
  const all: Answers = {};
  const used = new Map<string, number>();
  for (const k of key) {
    if (k.set) {
      const i = used.get(k.set) ?? 0;
      all[k.n] = k.setAnswers![i];
      used.set(k.set, i + 1);
    } else all[k.n] = k.accept[0];
    if (k.type === "gap") for (const a of k.accept) ok(gapAnswerOk(a, k.accept, k.limit), `${t.id} Q${k.n}: accepted answer "${a}" fails its own limit ${k.limit}`);
  }
  const full = markTest(t, all);
  ok(full.score === 40 && full.band === 9, `${t.id}: full marks gives ${full.score}, band ${full.band}`);
  const lower: Answers = {};
  for (const k of key) lower[k.n] = String(all[k.n]).toLowerCase();
  ok(markTest(t, lower).score === 40, `${t.id}: lower-case answers do not all score`);
  const one = { ...all, [key[0].n]: "zzzz" };
  ok(markTest(t, one).score === 39, `${t.id}: one wrong answer does not give 39`);
  const junk: Answers = {};
  for (const k of key) junk[k.n] = "zzzz";
  ok(markTest(t, junk).score === 0, `${t.id}: wrong answers score`);
  // Choose-TWO: the same right letter twice scores once.
  for (const k of key) {
    if (!k.set) continue;
    const [a, b] = k.set.split("-").map(Number);
    const twice = { ...all, [a]: k.setAnswers![0], [b]: k.setAnswers![0] };
    ok(markTest(t, twice).score === 39, `${t.id}: a repeated letter in Q${k.set} scores twice`);
    const swapped = { ...all, [a]: k.setAnswers![1], [b]: k.setAnswers![0] };
    ok(markTest(t, swapped).score === 40, `${t.id}: letters in any order should score in Q${k.set}`);
    break;
  }
  for (const k of key) {
    if (k.type !== "tfng" && k.type !== "ynng") continue;
    const short = { TRUE: "T", FALSE: "F", "NOT GIVEN": "NG", YES: "Y", NO: "N" }[k.accept[0]]!;
    ok(markTest(t, { ...all, [k.n]: short }).score === 40, `${t.id} Q${k.n}: "${short}" not accepted`);
    break;
  }
}

// 2b. Level-check banks use the same marking: every accepted answer must keep its own word limit.
const asTest = (id: string, sections: Section[]) =>
  ({ id, skill: "reading", title: id, passages: [{ title: "", paragraphs: [], sections }] }) as unknown as ReadingTest;
const banks: [string, Section[]][] = [["level check IELTS language", languagePart().sections], ["level check English part 1", partOne().flatMap((b) => b.sections)]];
for (const lv of ["A1", "A2", "B1", "B2", "C1", "C2"] as const) {
  const p2 = partTwo(lv);
  banks.push([`level check ${lv} reading`, p2.reading.sections], [`level check ${lv} listening`, p2.listening.sections]);
}
let bankKeys = 0;
for (const [name, sections] of banks) {
  for (const k of keyOf(asTest(name, sections))) {
    bankKeys++;
    if (k.type === "gap") for (const a of k.accept) ok(gapAnswerOk(a, k.accept, k.limit), `${name} Q${k.n}: accepted answer "${a}" fails its own limit ${k.limit}`);
  }
}

// 3. Band tables, at every raw score (published conversion used by IDP / British Council practice materials).
const L = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
const R = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
for (let s = 4; s <= 40; s++) {
  const l = L.find(([m]) => s >= m)![1];
  const r = R.find(([m]) => s >= m)![1];
  ok(bandFor("listening", s) === l, `Listening ${s}/40 should be ${l}, is ${bandFor("listening", s)}`);
  ok(bandFor("reading", s) === r, `Reading ${s}/40 should be ${r}, is ${bandFor("reading", s)}`);
}
ok(bandFor("reading", 0) === 0, "0/40 should be band 0");

// 4. Overall band: average of four, .25 rounds up to .5 and .75 up to the next whole band.
ok(overallBand(6.5, 6.5, 5, 7) === 6.5, "6.25 should round to 6.5");
ok(overallBand(4, 3.5, 4, 4) === 4, "3.875 should round to 4");
ok(overallBand(6.5, 6.5, 5.5, 6) === 6, "6.125 should round to 6");
ok(overallBand(7, 7, 6.5, 7) === 7, "6.875 should round to 7");
ok(overallBand(7, 8, 7.5, 8) === 7.5, "7.625 should round to 7.5");
ok(overallBand(7.5, 7.5, 7, 8) === 7.5, "7.5 stays 7.5");
ok(overallBand(6, 6.5, 6, 6) === 6, "6.125 should round to 6");
ok(overallBand(6.5, 7, 6.5, 6) === 6.5, "6.5 stays 6.5");
ok(overallBand(8, 8.5, 7, 7.5) === 8, "7.75 should round to 8");
ok(writingBand(6, 7) === 6.5, "Writing: Task 2 counts double");
ok(writingBand(6.5, 7) === 7 && writingBand(7, 6) === 6.5, "Writing: weighted average to the nearest half band");
ok(criteriaBand([8, 8, 8, 8]) === 8 && criteriaBand([6, 6, 6, 7]) === 6 && criteriaBand([7, 7, 7, 6]) === 6.5 && criteriaBand([6, 6, 7, 7]) === 6.5, "criteria average goes down to the half band");
// Anchors printed by ielts.org ("IELTS scoring in detail").
for (const [skill, raw, band] of [["listening", 16, 5], ["listening", 23, 6], ["listening", 30, 7], ["listening", 35, 8], ["reading", 15, 5], ["reading", 23, 6], ["reading", 30, 7], ["reading", 35, 8]] as const)
  ok(bandFor(skill, raw) === band, `${skill} ${raw}/40 should be Band ${band}`);

if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
console.log(`Marking checked: answer rules, ${tests.length} tests, ${bankKeys} level-check questions, band tables 4–40, overall rounding. No problems found.`);
