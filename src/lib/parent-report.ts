/**
 * Monthly progress report for parents (Vu, 14 Dec 2026). The facts come from the student's saved
 * work for one month (Vietnam time); the AI only turns them into a short, warm letter that the
 * teacher reads and edits. Nothing is ever sent without the teacher pressing Send.
 */
import { z } from "zod";
import { aiProviders, askJson, takeBudget } from "@/lib/ai/chat";
import { joinBi, viPeriod, type Bi } from "@/lib/bilingual";
import { deadlineNote } from "@/lib/class-work";
import { createAdminClient } from "@/lib/supabase/server";
import { translateText } from "@/lib/translate";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online").replace(/\/$/, "");
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "YYYY-MM" of now in Vietnam time, or of the month before. */
export function vnMonth(offset = 0, now = Date.now()) {
  const d = new Date(now + 7 * 3600_000);
  const m = d.getUTCMonth() + offset;
  const y = d.getUTCFullYear() + Math.floor(m / 12);
  return `${y}-${String(((m % 12) + 12) % 12 + 1).padStart(2, "0")}`;
}
export const isPeriod = (p: string) => /^\d{4}-(0[1-9]|1[0-2])$/.test(p);
export const monthName = (p: string) => `${MONTHS[Number(p.slice(5, 7)) - 1]} ${p.slice(0, 4)}`;

/** Start and end (exclusive) of a "YYYY-MM" month in Vietnam time, as ISO instants and as days. */
export function monthRange(p: string) {
  const y = Number(p.slice(0, 4));
  const m = Number(p.slice(5, 7));
  const from = new Date(Date.UTC(y, m - 1, 1) - 7 * 3600_000);
  const to = new Date(Date.UTC(y, m, 1) - 7 * 3600_000);
  const day = (d: Date) => new Date(d.getTime() + 7 * 3600_000).toISOString().slice(0, 10);
  return { from: from.toISOString(), to: to.toISOString(), fromDay: day(from), toDay: day(to) };
}

export type MonthFacts = {
  student: string;
  month: string;
  studyDays: number;
  lessons: number;
  tasks: { handedIn: number; set: number; onTime: number; late: number; missing: number; avgPct: number | null };
  writing: { n: number; avg: number | null; best: number | null };
  speaking: { n: number; avg: number | null; best: number | null };
  teacherNotes: string[];
  strengths: string[];
  nextSteps: string[];
};

const avg = (v: number[]) => (v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : null);

/** Gathers one month of a student's work (service role; call only after checking the teacher). */
export async function monthFacts(studentId: string, studentName: string, period: string): Promise<MonthFacts> {
  const db = createAdminClient();
  const r = monthRange(period);
  const { data: members } = await db.from("class_members").select("class_id").eq("student_id", studentId);
  const classIds = ((members ?? []) as { class_id: string }[]).map((m) => m.class_id);
  const [log, lessons, assignments, subs, w, s, notes, sum] = await Promise.all([
    db.from("study_log").select("day").eq("student_id", studentId).gte("day", r.fromDay).lt("day", r.toDay),
    db.from("lesson_results").select("slug").eq("student_id", studentId).gte("updated_at", r.from).lt("updated_at", r.to),
    classIds.length ? db.from("assignments").select("id, due_at, max_score").in("class_id", classIds).gte("due_at", r.from).lt("due_at", r.to) : Promise.resolve({ data: [] }),
    db.from("submissions").select("assignment_id, score, submitted_at, assignments(due_at, max_score)").eq("student_id", studentId).gte("submitted_at", r.from).lt("submitted_at", r.to),
    db.from("writing_attempts").select("overall").eq("user_id", studentId).gte("created_at", r.from).lt("created_at", r.to),
    db.from("speaking_attempts").select("overall").eq("user_id", studentId).gte("created_at", r.from).lt("created_at", r.to),
    db.from("student_notes").select("body").eq("student_id", studentId).gte("created_at", r.from).lt("created_at", r.to).limit(5),
    db.from("progress_summaries").select("summary").eq("student_id", studentId).maybeSingle(),
  ]);
  const subRows = (subs.data ?? []) as unknown as { assignment_id: string; score: number | null; submitted_at: string; assignments: { due_at: string | null; max_score: number } | null }[];
  let onTime = 0;
  let late = 0;
  const pcts: number[] = [];
  for (const x of subRows) {
    const t = deadlineNote(x.assignments?.due_at, x.submitted_at);
    if (t.late === true) late++;
    else if (t.late === false) onTime++;
    if (x.score != null && x.assignments?.max_score) pcts.push((Number(x.score) / Number(x.assignments.max_score)) * 100);
  }
  const setRows = (assignments.data ?? []) as { id: string; due_at: string | null }[];
  const handedIds = new Set(subRows.map((x) => x.assignment_id));
  // Tasks due this month that are still not handed in (any time), and whose deadline has passed.
  const { data: everSubs } = setRows.length ? await db.from("submissions").select("assignment_id").eq("student_id", studentId).in("assignment_id", setRows.map((a) => a.id)) : { data: [] };
  const ever = new Set(((everSubs ?? []) as { assignment_id: string }[]).map((x) => x.assignment_id));
  const missing = setRows.filter((a) => !ever.has(a.id) && !handedIds.has(a.id) && a.due_at && Date.parse(a.due_at) < Date.now()).length;
  const nums = (rows: unknown) => ((rows ?? []) as { overall: number | null }[]).map((x) => x.overall).filter((v): v is number => v != null).map(Number);
  const wb = nums(w.data);
  const sb = nums(s.data);
  const summary = (sum.data?.summary ?? null) as { strengths?: string[]; next_steps?: string[] } | null;
  return {
    student: studentName,
    month: monthName(period),
    studyDays: new Set(((log.data ?? []) as { day: string }[]).map((x) => x.day)).size,
    lessons: new Set(((lessons.data ?? []) as { slug: string }[]).map((x) => x.slug)).size,
    tasks: { handedIn: subRows.length, set: setRows.length, onTime, late, missing, avgPct: pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : null },
    writing: { n: wb.length, avg: avg(wb), best: wb.length ? Math.max(...wb) : null },
    speaking: { n: sb.length, avg: avg(sb), best: sb.length ? Math.max(...sb) : null },
    teacherNotes: ((notes.data ?? []) as { body: string }[]).map((n) => n.body.slice(0, 300)),
    strengths: (summary?.strengths ?? []).slice(0, 3),
    nextSteps: (summary?.next_steps ?? []).slice(0, 3),
  };
}

/** Plain facts as short lines (shown to the AI, and used for the ready-made letter). */
export function factLines(f: MonthFacts) {
  const t = f.tasks;
  return [
    `Days with study on the website: ${f.studyDays}`,
    `News Lessons worked on: ${f.lessons}`,
    `Class tasks handed in: ${t.handedIn}${t.onTime || t.late ? ` (${t.onTime} on time, ${t.late} late)` : ""}${t.avgPct != null ? `, average mark ${t.avgPct}%` : ""}`,
    t.missing ? `Class tasks due this month and not handed in: ${t.missing}` : "",
    f.writing.n ? `IELTS Writing practice: ${f.writing.n} answers, average band ${f.writing.avg}, best ${f.writing.best}` : "",
    f.speaking.n ? `IELTS Speaking practice: ${f.speaking.n} sets, average band ${f.speaking.avg}, best ${f.speaking.best}` : "",
  ].filter(Boolean);
}

/** The same facts in Vietnamese. */
export function factLinesVi(f: MonthFacts) {
  const t = f.tasks;
  return [
    `Số ngày có học trên trang web: ${f.studyDays}`,
    `Số bài News Lesson đã học: ${f.lessons}`,
    `Số bài tập lớp đã nộp: ${t.handedIn}${t.onTime || t.late ? ` (${t.onTime} bài đúng hạn, ${t.late} bài muộn)` : ""}${t.avgPct != null ? `, điểm trung bình ${t.avgPct}%` : ""}`,
    t.missing ? `Số bài tập đến hạn trong tháng mà chưa nộp: ${t.missing}` : "",
    f.writing.n ? `Luyện IELTS Writing: ${f.writing.n} bài, band trung bình ${f.writing.avg}, cao nhất ${f.writing.best}` : "",
    f.speaking.n ? `Luyện IELTS Speaking: ${f.speaking.n} lần, band trung bình ${f.speaking.avg}, cao nhất ${f.speaking.best}` : "",
  ].filter(Boolean);
}

/** A ready-made letter in both languages when the AI is not available. */
export function plainReport(f: MonthFacts, teacher: string): Bi {
  const first = f.student.trim().split(/\s+/).slice(-2).join(" ");
  const list = (lines: string[]) => lines.map((l) => `- ${l}`).join("\n");
  const nothing = f.studyDays === 0 && f.tasks.handedIn === 0;
  const en = [
    "Dear parent,",
    `Here is ${first || "your child"}'s English progress for ${f.month} at Aenglish.`,
    list(factLines(f)),
    nothing ? `${first || "Your child"} did not study on the website this month. A short, regular routine at home (15 minutes a day) would help a lot.` : "",
    "Thank you for your support at home. Please reply to this email if you have any questions.",
    `Best wishes,\n${teacher || "Your child's teacher"}`,
  ];
  const vi = [
    "Kính gửi phụ huynh,",
    `Aenglish xin gửi kết quả học tiếng Anh ${viPeriod(f.month)} của con${first ? ` ${first}` : ""}.`,
    list(factLinesVi(f)),
    nothing ? "Tháng này con chưa học trên trang web. Nếu con có thói quen học ngắn và đều ở nhà (15 phút mỗi ngày) thì sẽ tiến bộ rất nhiều." : "",
    "Cảm ơn gia đình đã đồng hành cùng con ở nhà. Nếu có câu hỏi, phụ huynh cứ trả lời email này.",
    `Trân trọng,\n${teacher || "Giáo viên của con"}`,
  ];
  return { en: en.filter(Boolean).join("\n\n"), vi: vi.filter(Boolean).join("\n\n") };
}

const ReportSchema = z.object({ text: z.string().min(80).max(3000) });

/**
 * An AI letter from the facts, in English and Vietnamese (falls back to the ready-made one).
 * The teacher reads and edits both before sending. If only the translation fails, `vi` is empty.
 */
export async function draftParentReport(f: MonthFacts, teacher: string, current: Bi): Promise<Bi & { ai: boolean; notes: string[] }> {
  const ready = { ...plainReport(f, teacher), ai: false, notes: ["Ready-made letter in both languages from the month's numbers (the AI is busy or not set up). Edit it as you like."] };
  const providers = aiProviders({ gemini: 2500, groq: 1400 });
  if (!providers.length || !takeBudget("parent-report", Number(process.env.CLASS_AI_DAILY_LIMIT ?? 60))) return ready;
  const written = [current.en, current.vi].map((x) => x.trim().slice(0, 1500)).filter(Boolean).join("\n\n");
  const r = await askJson({
    feature: "parent-report",
    system: `You help an English teacher in Vietnam write a monthly progress letter to a student's parents. Write warm, clear, simple English (about B1 level), no emojis, no markdown. Use ONLY the facts given; never invent scores, events or behaviour. Reply with ONE JSON object only.`,
    user: `Student: ${f.student}. Month: ${f.month}. Teacher: ${teacher || "the teacher"}.
Facts from the website:
${factLines(f).map((l) => `- ${l}`).join("\n")}
${f.strengths.length ? `Strengths (from the progress summary): ${f.strengths.join("; ")}` : ""}
${f.nextSteps.length ? `Next steps (from the progress summary): ${f.nextSteps.join("; ")}` : ""}
${f.teacherNotes.length ? `The teacher's notes to the student this month: ${f.teacherNotes.join(" | ")}` : ""}
${written ? `The teacher has already written (in English, Vietnamese or both): """${written}""" Keep its ideas and improve it, in English.` : ""}
Write a letter of 150–230 words to the parents, starting "Dear parent," and ending with "Best wishes," and the teacher's name on the next line. Cover: how much the student studied, how they did on class tasks (mention on time / late if given), IELTS practice if any, one or two specific strengths, one or two things to work on, and one simple way the family can help at home. If there was little or no activity, say so kindly and clearly. Use short paragraphs. Return {"text":""}.`,
    schema: ReportSchema,
    providers,
    timeoutMs: 30_000,
  });
  if (!r) return ready;
  const en = r.data.text.trim();
  const tr = await translateText(en, "vi");
  return {
    en,
    vi: tr?.text ?? "",
    ai: true,
    notes: tr
      ? ["Drafted by AI in English and Vietnamese from the month's saved work. Read and edit both before you send.", ...tr.notes]
      : ["Drafted by AI in English. The Vietnamese translation didn't work this time: press Translate into Vietnamese again in a minute."],
  };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

const paras = (body: string) =>
  body
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 12px">${esc(p).replace(/\n/g, "<br>")}</p>`)
    .join("");

/** The letter by email: English first, then Vietnamese, with a line at the top that points to the Vietnamese part. */
export function parentReportEmail(o: { student: string; month: string } & Bi) {
  const titleEn = `${o.student}'s English progress: ${o.month}`;
  const titleVi = `Kết quả học tiếng Anh ${viPeriod(o.month)} của ${o.student}`;
  const both = !!o.en && !!o.vi;
  const subject = both ? `${titleEn} | ${titleVi}` : o.vi ? titleVi : titleEn;
  const pointer = "Phụ huynh xem bản tiếng Việt ở phần dưới của email này.";
  const text = `${both ? `${pointer}\n\n` : ""}${joinBi(o)}\n\n--\nAenglish · ${SITE}`;
  const part = (title: string, body: string, lang: string) => `<div lang="${lang}"><h2 style="margin:0 0 12px;font-size:20px">${esc(title)}</h2>${paras(body)}</div>`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#1c1917;line-height:1.6">${both ? `<p lang="vi" style="margin:0 0 16px;color:#57534e;font-size:14px">${pointer}</p>` : ""}${o.en ? part(titleEn, o.en, "en") : ""}${both ? `<hr style="border:0;border-top:2px solid #1b1a2e;margin:24px 0">` : ""}${o.vi ? part(titleVi, o.vi, "vi") : ""}<p style="color:#78716c;font-size:12px">Aenglish · <a href="${SITE}">${SITE.replace(/^https?:\/\//, "")}</a></p></div>`;
  return { subject, text, html };
}
