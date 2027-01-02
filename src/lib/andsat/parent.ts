/** What a parent is told about one student: the same facts feed the parent page and the message a teacher copies. */
import { Eng, skillName, SKILLS, type Progress, type Stats } from "@/lib/andsat/engine";
import { daysAgo, dsatClasses, latestScore, resultsOf, week } from "@/lib/andsat/data";
import { courseFacts, courseKey, courseName, progOf } from "@/lib/andsat/course";
import { learnOf, workOf, workSum } from "@/lib/andsat/work";
import { billState, owed, vnd, vndVi } from "@/lib/fees";
import { loadFees } from "@/lib/fees-data";
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;
export type Lang = "vi" | "en";

/** db: the service role on the private parent page (after the token check), or a teacher's own client. */
export async function parentFacts(db: Supa, sid: string) {
  const [{ data: prog }, results, { data: mem }, { data: notes }, fee] = await Promise.all([
    db.from("andsat_progress").select("data, stats").eq("user_id", sid).maybeSingle(),
    resultsOf(db, [sid], 60),
    db.from("class_members").select("class_id").eq("student_id", sid),
    db.from("student_notes").select("id, kind, body, author_name, created_at").eq("student_id", sid).order("created_at", { ascending: false }).limit(4),
    loadFees(db, { studentId: sid }),
  ]);
  const inn = new Set((mem ?? []).map((m) => m.class_id as string));
  const classes = (await dsatClasses(db)).filter((c) => inn.has(c.id)), ids = classes.map((c) => c.id);
  const none = Promise.resolve({ data: [] as never[] });
  const [work, { data: sessions }] = await Promise.all([
    workOf(db, classes, [sid], results),
    ids.length ? db.from("class_sessions").select("id, class_id, starts_at, minutes, topic").in("class_id", ids).order("starts_at").limit(400) : none,
  ]);
  const se = (sessions ?? []) as { id: string; class_id: string; starts_at: string; minutes: number; topic: string | null }[];
  const mine = work.by.get(sid)!, sum = workSum(work), learn = learnOf(prog?.data as never, (prog?.stats as Partial<Stats> | undefined)?.voc);
  const T = mine.hw.map(([i, state, , mark, at]) => ({ id: work.tasks[i].id, title: work.tasks[i].n, due: work.tasks[i].d, state, mark, at }));
  const st = (prog?.stats ?? {}) as Partial<Stats>, m = mine.att.map(([i, status]) => ({ status, day: work.ses[i].d, title: work.ses[i].n }));
  const month = Object.entries(st.days ?? {}).filter(([d]) => d >= daysAgo(30));
  const sk = Object.entries(st.sk ?? {}).filter(([s, v]) => SKILLS[s] && v[1] !== null).sort((a, b) => b[1][1]! - a[1][1]!);
  const bills = fee.bills.filter((b) => inn.has(b.class_id ?? "") && ids.includes(b.class_id ?? "")), open = bills.filter((b) => owed(b, fee.payments) > 0);
  return {
    classes, st, results, score: latestScore(results), week: week(st),
    courses: courseFacts(progOf(st, (prog?.data ?? null) as Progress | null), [...new Set(classes.map((c) => courseKey(c.course)))]),
    month: { days: month.length, n: month.reduce((a, [, n]) => a + n, 0) },
// The same numbers as on the student's and the teacher's dashboards: only work whose deadline has come, or that is handed in.
    tasks: { set: sum.want, done: sum.done, onTime: sum.done - sum.late, late: T.filter((t) => t.state === 3), recent: T.filter((t) => t.state > 0).sort((a, b) => ((b.due ?? b.at ?? "") < (a.due ?? a.at ?? "") ? -1 : 1)).slice(0, 8) },
    learn: learn.n, missed: m.filter((x) => x.status === "absent" || x.status === "excused").slice(-4).reverse(),
    came: m.filter((x) => x.status === "present" || x.status === "late").length, marked: m.filter((x) => x.status !== "excused").length, absent: m.filter((x) => x.status === "absent").length,
    next: se.find((s) => Date.parse(s.starts_at) + s.minutes * 60_000 > Date.now()),
    strong: sk.filter(([, v]) => v[1]! >= 75).slice(0, 3).map(([s]) => skillName(s)),
    weak: sk.filter(([, v]) => v[1]! < 75).slice(-3).reverse().map(([s]) => skillName(s)),
    says: prog?.data ? Eng.insight(prog.data as Progress).slice(0, 3).map((x) => x[1]) : [],
    notes: (notes ?? []) as { id: string; kind: string; body: string; author_name: string; created_at: string }[],
    fees: { list: open.map((b) => ({ id: b.id, period: b.period, due: b.due_date ?? null, owed: owed(b, fee.payments), late: billState(b, fee.payments) === "overdue" })), any: bills.length > 0 },
  };
}
export type Facts = Awaited<ReturnType<typeof parentFacts>>;

/** A message for Zalo or email, in both languages (Vu's rule for every text to parents). */
export function parentMessage(name: string, f: Facts, link: string | null) {
  const c = f.courses[0];
  const vi = [
    `Kính gửi phụ huynh em ${name},`,
    `7 ngày qua em học ${f.week.days} ngày và làm ${f.week.n} câu trên ADSAT.${f.score ? ` Điểm thi thử gần nhất: ${f.score.total}/1600${f.st.plan?.goal ? `, mục tiêu ${f.st.plan.goal}` : ""}.` : ""}`,
    f.marked ? `Em đã đi học ${f.came}/${f.marked} buổi${f.tasks.set ? ` và nộp ${f.tasks.done}/${f.tasks.set} bài` : ""}.` : f.tasks.set ? `Em đã nộp ${f.tasks.done}/${f.tasks.set} bài.` : "",
    c ? `Khóa ${courseName(c.key)}: đã xong ${c.done}/${c.n} tuần${c.at ? `, đang ở tuần ${c.at}` : ""}.` : "",
    f.weak.length ? `Phần cần luyện thêm: ${f.weak.join(", ")}.` : "",
    link ? `Phụ huynh xem đầy đủ tại: ${link}` : "",
  ];
  const en = [
    `Dear parents of ${name},`,
    `In the last 7 days ${name} studied on ${f.week.days} day${f.week.days === 1 ? "" : "s"} and answered ${f.week.n} questions on ADSAT.${f.score ? ` Latest practice test: ${f.score.total}/1600${f.st.plan?.goal ? `, goal ${f.st.plan.goal}` : ""}.` : ""}`,
    f.marked ? `Attendance: ${f.came} of ${f.marked} lessons${f.tasks.set ? `. Homework: ${f.tasks.done} of ${f.tasks.set}` : ""}.` : f.tasks.set ? `Homework: ${f.tasks.done} of ${f.tasks.set}.` : "",
    c ? `${courseName(c.key, "en")}: ${c.done} of ${c.n} weeks finished${c.at ? `, now in week ${c.at}` : ""}.` : "",
    f.weak.length ? `To practise more: ${f.weak.join(", ")}.` : "",
    link ? `Full report: ${link}?lang=en` : "",
  ];
  return `${vi.filter(Boolean).join("\n")}\n\n${en.filter(Boolean).join("\n")}`;
}
export const money = (n: number, l: Lang) => (l === "vi" ? vndVi(n) : vnd(n));
