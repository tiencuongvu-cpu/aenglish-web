/** The monthly letter to parents: the month's facts, and a first draft in both languages for the teacher to edit. */
import { dsatClasses, resultsOf, vnDate } from "@/lib/andsat/data";
import { skillName, SKILLS, type Stats } from "@/lib/andsat/engine";
import { courseName, type courseFacts } from "@/lib/andsat/course";
import { monthName } from "@/lib/parent-report";
import { viPeriod, type Bi } from "@/lib/bilingual";
import type { createClient } from "@/lib/supabase/server";

type Supa = Awaited<ReturnType<typeof createClient>>;
/** This month and the three before it, newest first ("2027-01"). */
export function letterMonths(now = new Date(Date.now() + 7 * 3600_000)) {
  return [0, 1, 2, 3].map((i) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1)).toISOString().slice(0, 7));
}

export async function monthOf(db: Supa, sid: string, period: string) {
  const inMonth = (iso: string | null | undefined) => !!iso && vnDate(iso).startsWith(period);
  const [{ data: prog }, results, { data: mem }, { data: subs }, all] = await Promise.all([
    db.from("andsat_progress").select("stats").eq("user_id", sid).maybeSingle(),
    resultsOf(db, [sid], 200),
    db.from("class_members").select("class_id").eq("student_id", sid),
    db.from("submissions").select("assignment_id").eq("student_id", sid),
    dsatClasses(db),
  ]);
  const inn = new Set((mem ?? []).map((m) => m.class_id as string)), ids = all.filter((c) => inn.has(c.id)).map((c) => c.id);
  const none = Promise.resolve({ data: [] as never[] });
  const [{ data: tasks }, { data: lessons }] = await Promise.all([
    ids.length ? db.from("assignments").select("id, due_at, created_at").in("class_id", ids).eq("ielts_kind", "dsat") : none,
    ids.length ? db.from("class_sessions").select("id, starts_at").in("class_id", ids).limit(400) : none,
  ]);
  const ls = ((lessons ?? []) as { id: string; starts_at: string }[]).filter((l) => inMonth(l.starts_at)).map((l) => l.id);
  const { data: att } = ls.length ? await db.from("attendance").select("status").eq("student_id", sid).in("session_id", ls) : { data: [] };
  const st = (prog?.stats ?? {}) as Partial<Stats>, done = new Set((subs ?? []).map((s) => s.assignment_id as string));
  const days = Object.entries(st.days ?? {}).filter(([d, n]) => d.startsWith(period) && n > 0);
  const due = ((tasks ?? []) as { id: string; due_at: string | null; created_at: string }[]).filter((t) => inMonth(t.due_at ?? t.created_at));
  const full = results.filter((r) => r.total), mine = full.filter((r) => inMonth(r.created_at));
  const before = full.find((r) => vnDate(r.created_at).slice(0, 7) < period);
  const sk = Object.entries(st.sk ?? {}).filter(([s, v]) => SKILLS[s] && v[1] !== null && v[2] >= 5).sort((a, b) => b[1][1]! - a[1][1]!);
  return {
    days: days.length, n: days.reduce((a, [, n]) => a + n, 0),
    set: due.length, done: due.filter((t) => done.has(t.id)).length,
    lessons: (att ?? []).length, came: (att ?? []).filter((a) => a.status === "present" || a.status === "late").length,
    score: mine[0]?.total ?? null, before: before?.total ?? null, goal: st.plan?.goal ?? null, tests: mine.length,
    strong: sk.filter(([, v]) => v[1]! >= 75).slice(0, 2).map(([s]) => skillName(s)),
    weak: sk.filter(([, v]) => v[1]! < 75).slice(-2).reverse().map(([s]) => skillName(s)),
  };
}
export type Month = Awaited<ReturnType<typeof monthOf>>;

const s = (n: number) => (n === 1 ? "" : "s");
export function draftLetter(name: string, period: string, m: Month, c?: ReturnType<typeof courseFacts>[number]): Bi {
  const up = m.score && m.before ? m.score - m.before : 0;
  const vi = [
    `Kính gửi phụ huynh em ${name},`,
    m.days ? `Trong ${viPeriod(period)}, em học ${m.days} ngày trên ADSAT và làm ${m.n} câu.` : `Trong ${viPeriod(period)}, em chưa tự luyện trên ADSAT.`,
    [m.lessons ? `Em đi học ${m.came} trên ${m.lessons} buổi.` : "", m.set ? `Em nộp ${m.done} trên ${m.set} bài được giao.` : ""].filter(Boolean).join(" "),
    c ? `Trong khóa ${courseName(c.key)}, em đã xong ${c.done} trên ${c.n} tuần${c.at ? ` và đang ở tuần ${c.at}` : ""}.` : "",
    m.score ? `Mock test gần nhất trong tháng em đạt ${m.score}/1600${m.before ? (up > 0 ? `, tăng ${up} điểm so với trước` : up < 0 ? `, thấp hơn lần trước ${-up} điểm` : ", bằng lần trước") : ""}.${m.goal ? ` Mục tiêu của em là ${m.goal}.` : ""}` : "Trong tháng em chưa thi mock test nào.",
    [m.strong.length ? `Em làm tốt: ${m.strong.join(", ")}.` : "", m.weak.length ? `Tháng tới em cần luyện thêm: ${m.weak.join(", ")}.` : ""].filter(Boolean).join(" "),
    "Ở nhà, gia đình giúp em giữ đều mỗi ngày khoảng 30 phút, và nhắc em làm lại các câu trong sổ lỗi.",
  ];
  const en = [
    `Dear parents of ${name},`,
    m.days ? `In ${monthName(period)}, ${name} studied on ADSAT on ${m.days} day${s(m.days)} and answered ${m.n} question${s(m.n)}.` : `In ${monthName(period)}, ${name} did not practise on ADSAT outside class.`,
    [m.lessons ? `Attendance: ${m.came} of ${m.lessons} lesson${s(m.lessons)}.` : "", m.set ? `Homework handed in: ${m.done} of ${m.set}.` : ""].filter(Boolean).join(" "),
    c ? `In ${courseName(c.key, "en")}, ${name} has finished ${c.done} of ${c.n} weeks${c.at ? ` and is now in week ${c.at}` : ""}.` : "",
    m.score ? `The latest practice test of the month was ${m.score}/1600${m.before ? (up > 0 ? `, ${up} points higher than before` : up < 0 ? `, ${-up} points lower than before` : ", the same as before") : ""}.${m.goal ? ` The goal is ${m.goal}.` : ""}` : "There was no full practice test this month.",
    [m.strong.length ? `Strong skills: ${m.strong.join(", ")}.` : "", m.weak.length ? `To practise next month: ${m.weak.join(", ")}.` : ""].filter(Boolean).join(" "),
    "At home, please help keep a steady 30 minutes a day, and ask for the questions in the error log to be done again.",
  ];
  return { vi: vi.filter(Boolean).join("\n\n"), en: en.filter(Boolean).join("\n\n") };
}
