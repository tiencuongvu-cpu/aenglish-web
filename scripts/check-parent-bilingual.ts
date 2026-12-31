/** Checks the English + Vietnamese texts for parents (no AI, no network): JITI_ALIAS='{"@":"'$PWD'/src"}' npx jiti scripts/check-parent-bilingual.ts */
import { joinBi, looksVietnamese, missingNumbers, sortBi, splitBi, viPeriod } from "../src/lib/bilingual";
import { noticeMessage, lateListMessage, parentFooter, studentFooter } from "../src/lib/notices";
import { parentReportEmail, plainReport, type MonthFacts } from "../src/lib/parent-report";
import { templateReminder } from "../src/lib/fees";

let bad = 0;
const ok = (name: string, v: unknown) => {
  if (!v) bad++;
  console.log(`${v ? "ok  " : "FAIL"} ${name}`);
};
const en = "Dear parent,\n\nLinh studied on 12 days in December 2026.\n\nBest wishes,\nAn";
const vi = "Kính gửi phụ huynh,\n\nTháng 12/2026 con Linh đã học 12 ngày.\n\nTrân trọng,\nAn";
ok("join then split", JSON.stringify(splitBi(joinBi({ en, vi }))) === JSON.stringify({ en, vi }));
ok("old English letter", splitBi(en).en === en && splitBi(en).vi === "");
ok("Vietnamese-only letter", splitBi(vi).vi === vi && splitBi(vi).en === "");
ok("empty", joinBi({ en: "", vi: "" }) === "" && splitBi(null).en === "");
ok("Vietnamese typed in the English box", sortBi({ en: vi, vi: "" }).vi === vi);
ok("both boxes stay", sortBi({ en, vi }).en === en);
ok("names are not Vietnamese text", !looksVietnamese("Nguyễn Thị Hà Đỗ Đức did well"));
ok("Vietnamese text", looksVietnamese("con học rất tốt trong tháng này"));
ok("numbers kept", !missingNumbers("Band 6.5, 1,200,000đ, 12 days", "Band 6,5, 1.200.000 đ, 12 ngày").length);
ok("lost number found", missingNumbers("Band 6.5 and 3 tasks", "Band 6,0 và 3 bài")[0] === "6.5");
ok("tháng 12 to December", !missingNumbers("tháng 12 năm 2026", "December 2026").length);
ok("month names", viPeriod("December 2026") === "tháng 12/2026" && viPeriod("2026-01") === "tháng 1/2026" && viPeriod("Term 1") === "Term 1");

const f: MonthFacts = { student: "Nguyễn Minh Anh", month: "December 2026", studyDays: 12, lessons: 5, tasks: { handedIn: 4, set: 5, onTime: 3, late: 1, missing: 1, avgPct: 78 }, writing: { n: 2, avg: 6, best: 6.5 }, speaking: { n: 1, avg: 6, best: 6 }, teacherNotes: [], strengths: [], nextSteps: [] };
const r = plainReport(f, "An");
ok("ready-made letter has every number in both", !missingNumbers(r.en, r.vi).length && looksVietnamese(r.vi) && !looksVietnamese(r.en));
const m = parentReportEmail({ student: f.student, month: f.month, ...r });
ok("report email has both parts", m.text.includes(r.en) && m.text.includes(r.vi) && m.html.includes('lang="vi"') && /\|/.test(m.subject));

const d = { title: "Unit 4 homework", due: "15/12/2026", cls: "Class B1", link: "https://x", period: "December 2026", left: "1,000,000đ", when: "today", topic: "" };
for (const k of ["homework_late", "fee_soon", "fee_late", "report_new"] as const) {
  const n = noticeMessage(k, "parent", f.student, k === "report_new" ? { period: "2026-12" } : d, parentFooter("t"), "t");
  ok(`parent notice ${k}`, /Kính gửi phụ huynh/.test(n.text) && /Kính gửi phụ huynh/.test(n.html) && /Hello/.test(n.text) && /\|/.test(n.subject) && !/undefined/.test(n.text));
}
ok("late list", /Kính gửi phụ huynh/.test(lateListMessage("parent", f.student, ["a", "b"], parentFooter("t"), "t").html));
ok("students' notices stay English", !/Kính gửi|phụ huynh/.test(noticeMessage("fee_late", "student", f.student, d, studentFooter()).html));
const fee = splitBi(templateReminder({ lang: "both", student: "Linh", school: "Aenglish", items: [{ period: "December 2026", owed: 1_000_000, due: "2026-12-05" }], overdue: true }));
ok("fee reminder in both", fee.en.includes("1,000,000đ") && fee.vi.includes("1.000.000 đ") && fee.vi.includes("Tháng 12/2026"));
if (bad) process.exit(1);
console.log("All parent text checks passed.");
