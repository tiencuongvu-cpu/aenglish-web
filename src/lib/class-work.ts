/**
 * Class work helpers (server only): what a task is about, AI-drafted task notes and feedback
 * comments, and emails to students. The AI is the shared free one (Gemini or Groq); when it is
 * busy or not set up, a clear ready-made text is written instead, so the buttons always work.
 */
import { z } from "zod";
import { getTest, READING_TESTS } from "@/lib/ielts-tests";
import { readyListening } from "@/lib/ielts-tests/ready";
import { aiProviders, askJson, takeBudget } from "@/lib/ai/chat";
import { publishedPosts } from "@/lib/content/cache";
import { ieltsHref } from "@/lib/ielts-links";
import { sendMail } from "@/lib/mail";
import { getSet, mockSet, setTitle } from "@/lib/speaking";
import { getPrompt, TASK_RUBRIC } from "@/lib/writing";
import { SKILL_LABEL } from "@/lib/format";
import { findLessonPost } from "@/lib/course/lesson-source";
import { courseWorkOptions, lessonHref } from "@/lib/course/online";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online").replace(/\/$/, "");
export const emailDailyLimit = () => Number(process.env.CLASS_EMAIL_DAILY_LIMIT ?? 200) || 0;

export type TaskInfo = { kind: "lesson" | "writing" | "speaking" | "reading" | "listening" | "other"; title: string; what: string; href: string | null; level: string | null };

/** What a class task is (title, a short description for the AI, and where students open it). */
export async function describeTask(a: { title: string; instructions?: string | null; skill: string; ielts_kind?: string | null; ielts_item?: string | null }): Promise<TaskInfo> {
  if (a.ielts_kind === "lesson" && a.ielts_item) {
    const post = await findLessonPost(a.ielts_item);
    const sections = post ? [...post.body.matchAll(/^## (.+)$/gm)].map((m) => m[1]).join(", ") : "";
    // An IELTS course unit names the week's Writing language target (Grammar and Vocabulary books): the feedback checks it.
    const target = post ? /\*\*Language target this week:\*\* ([^\n]+?)\. Your teacher/.exec(post.body)?.[1] : undefined;
    const course = a.ielts_item.startsWith("course-i") ? "Academic IELTS course item" : a.ielts_item.startsWith("course-") ? "Core English course item" : "News Lesson";
    return { kind: "lesson", title: post?.title ?? a.title, what: `${course} "${post?.title ?? a.title}" (level ${post?.level ?? "?"}). ${post?.excerpt ?? ""} Sections: ${sections}.${target ? ` Language target for the writing this week: ${target}.` : ""}`, href: lessonHref(a.ielts_item), level: post?.level ?? null };
  }
  if (a.ielts_kind === "writing" && a.ielts_item) {
    const p = getPrompt(a.ielts_item);
    return {
      kind: "writing",
      title: p ? `IELTS Writing Task ${p.task}: ${p.title}` : a.title,
      what: p ? `Academic IELTS Writing Task ${p.task}. ${p.prompt} ${TASK_RUBRIC[p.task].after.join(" ")} The page has a plan, two Band 9 samples with notes and Language to remember; the AI examiner marks the answer.` : a.title,
      href: ieltsHref("writing", a.ielts_item),
      level: null,
    };
  }
  if ((a.ielts_kind === "reading" || a.ielts_kind === "listening") && a.ielts_item) {
    const t = getTest(a.ielts_kind, a.ielts_item);
    const what = t
      ? `A full Academic IELTS ${a.ielts_kind === "reading" ? "Reading test (3 passages, 40 questions, 60 minutes)" : "Listening test (4 parts, 40 questions, played once)"} at ${t.level}: ${t.topics.join(", ")}. The site marks it at once and shows the band, every answer with an explanation${a.ielts_kind === "listening" ? " and the script" : ""}.`
      : a.title;
    return { kind: a.ielts_kind, title: t?.title ?? a.title, what, href: ieltsHref(a.ielts_kind, a.ielts_item), level: null };
  }
  if (a.ielts_kind === "speaking" && a.ielts_item) {
    const s = a.ielts_item.startsWith("mock-") ? null : getSet(a.ielts_item);
    const m = a.ielts_item.startsWith("mock-") ? mockSet(a.ielts_item) : null;
    const what = s
      ? s.part === 1
        ? `IELTS Speaking Part 1 on "${s.title}": ${s.questions.map((q) => q.q).join(" ")}`
        : `IELTS Speaking Part 2 card "${s.cue} You should say: ${s.points.join("; ")}; ${s.explain}" followed by Part 3 questions.`
      : m
        ? `A full IELTS Speaking mock test: Part 1 on ${m.p1.title}, Part 2 card "${m.p2.cue}", and Part 3.`
        : a.title;
    return { kind: "speaking", title: `IELTS Speaking: ${setTitle(a.ielts_item)}`, what: `${what} Students answer aloud; the AI examiner marks it.`, href: ieltsHref("speaking", a.ielts_item), level: null };
  }
  return { kind: "other", title: a.title, what: `${SKILL_LABEL[a.skill] ?? a.skill} task: ${a.title}. ${a.instructions ?? ""}`, href: null, level: null };
}

const NoteSchema = z.object({ text: z.string().min(20).max(1600) });
const SYSTEM = `You help Aenglish teachers (teacher An's English school for Vietnamese learners) write short messages to students. Write warm, clear, simple English (about B1 level), no emojis except at most one, no markdown headings, no Vietnamese. Never invent facts about the student. Reply with ONE JSON object only.`;

/** A note for students when a task is set: what to do, how, and what a good answer looks like. */
export async function draftTaskNote(t: TaskInfo, ctx: { className: string; classLevel: string; due: string | null; teacher: string }): Promise<{ text: string; ai: boolean }> {
  const fallback = () => {
    const due = ctx.due ? ` by ${ctx.due}` : "";
    if (t.kind === "lesson")
      return `Please study the lesson "${t.title}"${due}. Read the story carefully, learn the key words, then do every exercise: the quiz, the gap fills and the IELTS Reading questions. Press "Check" after each one; your best score is sent to me automatically. Finish with the speaking and writing practice at the end. Good luck!`;
    if (t.kind === "writing")
      return `Please do this IELTS Writing task${due}. First read the question and the plan, then study ONE of the Band 9 answers and its "Language to remember". Close the samples and write your own answer in the box (keep to the word count and the time). The AI examiner marks it and your answer is handed in automatically. Read the feedback and try one more time if you have time.`;
    if (t.kind === "reading" || t.kind === "listening")
      return t.kind === "reading"
        ? `Please do this IELTS Reading test${due}. Find a quiet hour and do it in one go, like the real exam: 60 minutes, three passages, 40 questions. Copy spelling exactly from the passage. When you finish, the site marks it, gives your band and explains every answer; your result comes to me automatically. Then read the explanations for the questions you missed.`
        : `Please do this IELTS Listening test${due}. Use headphones in a quiet room and play it once only, like the real exam: four parts, 40 questions. Check your spelling at the end. The site marks it, gives your band and shows the script with every answer explained; your result comes to me automatically. Then listen again with the script for the questions you missed.`;
    if (t.kind === "speaking")
      return `Please do this IELTS Speaking practice${due}. Listen to each question, think for a few seconds, then answer aloud: give a direct answer, a reason and an example. Use a quiet room and speak clearly. The AI examiner marks your answers and they are handed in automatically. Afterwards, listen to the Band 9 answers and note two phrases you can use next time.`;
    return `Please complete "${t.title}"${due}. Read the instructions carefully and hand in your work on the task page.`;
  };
  const providers = aiProviders({ gemini: 2000, groq: 900 });
  if (!providers.length || !takeBudget("class-note", Number(process.env.CLASS_AI_DAILY_LIMIT ?? 60))) return { text: fallback(), ai: false };
  const r = await askJson({
    feature: "class-note",
    system: SYSTEM,
    user: `Write the instructions a teacher gives with this homework, addressed to the class ("you").
Class: ${ctx.className} (level ${ctx.classLevel}). Teacher: ${ctx.teacher || "your teacher"}. Deadline: ${ctx.due ?? "none"}.
The task: ${t.what.slice(0, 1500)}
How the website works: ${t.kind === "lesson" ? "students press Check on each exercise; their best score goes to the teacher automatically." : t.kind === "reading" || t.kind === "listening" ? "the site marks the whole test at once, shows the band and explains every answer; the result goes to the teacher automatically. Students may try again until the teacher marks it." : t.kind === "other" ? "students hand in their work on the task page." : "the AI examiner marks the answer and it is handed in automatically; students may try again until the teacher marks it."}
Write 60–110 words: one friendly opening line, 3–4 clear steps (as short sentences, each on a new line starting with "1.", "2."…), what a good answer includes, and a short encouraging close. Return {"text":""}.`,
    schema: NoteSchema,
    providers,
    timeoutMs: 30_000,
  });
  return r ? { text: r.data.text.trim(), ai: true } : { text: fallback(), ai: false };
}

const OwnTaskSchema = z.object({
  title: z.string().min(3).max(120),
  question: z.string().min(10).max(1800),
  instructions: z.string().min(10).max(1200),
});

const OWN_TASK_HINT: Record<string, string> = {
  writing: "a writing question (IELTS Writing Task 2 style for B2 and above, a short email, story or opinion paragraph for lower levels) with the word count",
  speaking: "4–6 speaking questions on the topic that students answer aloud and record, from easy to harder",
  reading: "a short reading text you write yourself (100–180 words, at the class level) followed by 4–5 questions (True/False/Not Given or short answers)",
  listening: "a listening task: students find or are given a short audio or video on the topic (write [link] where the teacher will paste it), then 4–5 questions to answer while listening",
};

/**
 * "My own task" on the class page: the AI drafts a title, the question and instructions on the
 * teacher's topic at the class level. No ready-made text: without the AI the teacher simply types it.
 */
export async function draftOwnTask(o: { topic: string; skill: string; className: string; classLevel: string; teacher: string }): Promise<{ title?: string; text?: string; ai: boolean; error?: string }> {
  const providers = aiProviders({ gemini: 2500, groq: 1400 });
  if (!providers.length) return { ai: false, error: "The AI is not set up on this server, so nothing was written. Type the task yourself in the boxes below." };
  if (!takeBudget("class-own-task", Number(process.env.CLASS_AI_DAILY_LIMIT ?? 60))) return { ai: false, error: "Today's AI limit is used up, so nothing was written. Type the task yourself, or try again tomorrow." };
  const r = await askJson({
    feature: "class-own-task",
    system: SYSTEM,
    user: `Write a homework task a teacher sets for an English class. Write everything yourself; do not copy any published exam or textbook material.
Class: ${o.className} (CEFR level ${o.classLevel}). Teacher: ${o.teacher || "the teacher"}. Skill: ${SKILL_LABEL[o.skill] ?? o.skill}.
The teacher's topic or idea: """${o.topic.slice(0, 300)}"""
"title": a short task title (max 10 words).
"question": ${OWN_TASK_HINT[o.skill] ?? OWN_TASK_HINT.writing}. Use language at level ${o.classLevel}. Put each question on a new line.
"instructions": 40–80 words to the students ("you"): what to do, how to hand it in on the task page, and what a good answer includes.
Return {"title":"","question":"","instructions":""}.`,
    schema: OwnTaskSchema,
    providers,
    timeoutMs: 30_000,
  });
  if (!r) return { ai: false, error: "The AI is busy right now, so nothing was written. Type the task yourself, or try again in a minute." };
  return { title: r.data.title.trim(), text: `${r.data.question.trim()}\n\n${r.data.instructions.trim()}`, ai: true };
}

export type FeedbackContext = {
  task: TaskInfo;
  student: string;
  score: number | null;
  max: number;
  answer: string;
  examiner: string; // AI examiner summary / bands for IELTS answers
  current: string; // what the teacher has typed so far
  /** How the hand-in compares with the deadline, from deadlineNote(). Empty = no deadline. */
  timing?: string;
};

/** "on time" / "late" wording for a hand-in, in whole hours or days (Vu, 14 Dec 2026). */
export function deadlineNote(dueAt: string | null | undefined, submittedAt: string | null | undefined): { text: string; late: boolean | null } {
  if (!dueAt) return { text: "", late: null };
  if (!submittedAt) return { text: "Not handed in yet.", late: null };
  const diff = new Date(submittedAt).getTime() - new Date(dueAt).getTime();
  const span = (ms: number) => {
    const h = Math.round(Math.abs(ms) / 3_600_000);
    if (h < 1) return "less than an hour";
    if (h < 48) return `${h} hour${h === 1 ? "" : "s"}`;
    const d = Math.round(h / 24);
    return `${d} days`;
  };
  return diff > 0 ? { text: `Handed in ${span(diff)} after the deadline (late).`, late: true } : { text: `Handed in on time, ${span(diff)} before the deadline.`, late: false };
}

/** A feedback comment the teacher can edit: praise, one or two things to improve, one next step. */
export async function draftFeedback(c: FeedbackContext): Promise<{ text: string; ai: boolean }> {
  const first = c.student.trim().split(/\s+/).pop() || "there";
  const fallback = () => {
    const pct = c.score != null && c.max ? Math.round((c.score / c.max) * 100) : null;
    const opener = pct == null ? `Thank you for your work, ${first}.` : pct >= 80 ? `Excellent work, ${first}!` : pct >= 60 ? `Good effort, ${first}.` : `Thank you for trying, ${first}. Let's keep working on this together.`;
    const next =
      c.task.kind === "writing"
        ? "Next step: read the examiner's corrections, rewrite one paragraph using them, and compare it with the Band 9 sample."
        : c.task.kind === "speaking"
          ? "Next step: listen to the Band 9 answers, note two useful phrases, and record your answer again using them."
          : c.task.kind === "reading" || c.task.kind === "listening"
            ? `Next step: read the explanation for every question you missed${c.task.kind === "listening" ? ", then listen to those parts again with the script" : ""}, and note the question types that cost you marks.`
            : c.task.kind === "lesson"
            ? "Next step: redo the exercises you got wrong and learn the key words with their example sentences."
            : "Next step: read my comments carefully and try the task again.";
    const timing = !c.timing ? "" : c.timing.includes("(late)") ? "This came in after the deadline, so please plan your time so the next task arrives on time." : c.timing.startsWith("Handed in on time") ? "Thank you for handing it in on time." : "";
    return [opener, timing, c.examiner ? `The AI examiner says: ${c.examiner.split(/(?<=\.)\s/)[0]}` : "", next].filter(Boolean).join(" ");
  };
  const providers = aiProviders({ gemini: 2000, groq: 1000 });
  if (!providers.length || !takeBudget("class-feedback", Number(process.env.CLASS_AI_DAILY_LIMIT ?? 60))) return { text: fallback(), ai: false };
  const r = await askJson({
    feature: "class-feedback",
    system: SYSTEM,
    user: `Write the teacher's feedback comment to a student, addressed to them ("you"), first name ${first}.
Task: ${c.task.what.slice(0, 900)}
Score: ${c.score ?? "not marked yet"} out of ${c.max}.
Deadline: ${c.timing || "no deadline was set"}
${c.examiner ? `The AI examiner's marking: ${c.examiner.slice(0, 1500)}` : ""}
The student's work: """${c.answer.slice(0, 2500) || "(not shown)"}"""
${c.current.trim() ? `The teacher has already written: """${c.current.slice(0, 600)}""" Keep its ideas and improve it.` : ""}
Write 50–100 words: specific praise (quote one good thing if you can), the one or two most important things to improve (with a short example of a better version where useful), and one clear next step. If the task names a language target, say in one short sentence whether the writing used it correctly. If there was a deadline, add one short sentence on how they met it (thank them for being on time, or kindly say it was late and how late, and how to plan better). Be honest and kind; do not repeat the score. Return {"text":""}.`,
    schema: NoteSchema,
    providers,
    timeoutMs: 30_000,
  });
  return r ? { text: r.data.text.trim(), ai: true } : { text: fallback(), ai: false };
}

// ---------------------------------------------------------------- emails

const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
const paras = (s: string) => s.split(/\n+/).filter(Boolean).map((p) => `<p style="margin:0 0 10px">${esc(p)}</p>`).join("");

function layout(title: string, body: string, button?: [string, string]) {
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#fbf7ee;border:2px solid #1b1a2e;border-radius:16px;color:#1b1a2e">
<p style="font-weight:bold;font-size:18px;margin:0 0 12px">Aenglish</p>
<h1 style="font-size:22px;margin:0 0 12px">${esc(title)}</h1>
${body}
${button ? `<p style="margin:24px 0"><a href="${button[1]}" style="background:#4f46e5;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:bold">${esc(button[0])}</a></p>` : ""}
<p style="font-size:12px;color:#6b6880;margin-top:24px">Sent by your teacher from aenglish.online</p></div>`;
}

export function taskEmail(o: { student: string; teacher: string; className: string; title: string; note: string; due: string | null; assignmentId: string; reminder: boolean }) {
  const first = o.student.trim().split(/\s+/).pop() || "there";
  const link = `${SITE}/student/assignments/${o.assignmentId}`;
  const subject = o.reminder ? `Reminder: ${o.title}${o.due ? ` (due ${o.due})` : ""}` : `New task from ${o.teacher || "your teacher"}: ${o.title}`;
  const lead = o.reminder ? `Hi ${first}, this is a friendly reminder: you haven't handed in this task yet.` : `Hi ${first}, ${o.teacher || "your teacher"} has set a new task for ${o.className}.`;
  const text = `${lead}\n\n${o.title}${o.due ? `\nDue: ${o.due}` : ""}\n\n${o.note}\n\nOpen it here: ${link}`;
  const html = layout(o.title, `<p>${esc(lead)}</p>${o.due ? `<p><b>Due:</b> ${esc(o.due)}</p>` : ""}${o.note ? `<div style="background:#fff;border-radius:12px;padding:12px 14px">${paras(o.note)}</div>` : ""}`, ["Open the task", link]);
  return { subject, text, html };
}

export function feedbackEmail(o: { student: string; teacher: string; title: string; score: number | null; max: number; feedback: string; assignmentId: string }) {
  const first = o.student.trim().split(/\s+/).pop() || "there";
  const link = `${SITE}/student/assignments/${o.assignmentId}`;
  const subject = `Feedback on ${o.title}`;
  const scoreLine = o.score != null ? `Score: ${o.score} out of ${o.max}` : "";
  const text = `Hi ${first},\n\n${o.teacher || "Your teacher"} has marked "${o.title}".\n${scoreLine}\n\n${o.feedback}\n\nSee it here: ${link}`;
  const html = layout(`Feedback on ${o.title}`, `<p>Hi ${esc(first)}, ${esc(o.teacher || "your teacher")} has marked your work.</p>${scoreLine ? `<p style="font-size:18px"><b>${esc(scoreLine)}</b></p>` : ""}<div style="background:#fff;border-radius:12px;padding:12px 14px">${paras(o.feedback)}</div>`, ["See my feedback", link]);
  return { subject, text, html };
}

/** Teacher feedback on a student's own IELTS practice (not a class task). */
export function practiceFeedbackEmail(o: { student: string; teacher: string; title: string; band: number | null; feedback: string; path: string }) {
  const first = o.student.trim().split(/\s+/).pop() || "there";
  const link = `${SITE}${o.path}`;
  const subject = `Feedback on your practice: ${o.title}`;
  const bandLine = o.band != null ? `Practice band: ${o.band.toFixed(1)}` : "";
  const text = `Hi ${first},\n\n${o.teacher || "Your teacher"} has read your practice "${o.title}" and left feedback.\n${bandLine}\n\n${o.feedback}\n\nSee it here: ${link}`;
  const html = layout(subject, `<p>Hi ${esc(first)}, ${esc(o.teacher || "your teacher")} has read your practice and left feedback.</p>${bandLine ? `<p style="font-size:18px"><b>${esc(bandLine)}</b></p>` : ""}<div style="background:#fff;border-radius:12px;padding:12px 14px">${paras(o.feedback)}</div>`, ["See my feedback", link]);
  return { subject, text, html };
}

export async function sendClassEmail(to: string, m: { subject: string; text: string; html: string }, replyTo?: string) {
  return sendMail(to, m.subject, m.text, m.html, replyTo);
}

/** Everything a teacher can set from the website's library, for the "Set work" picker. */
export async function libraryOptions(classLevel: string): Promise<{ value: string; label: string; group: string }[]> {
  const { PART1, PART2 } = await import("@/lib/speaking");
  const { TASK1, TASK2 } = await import("@/lib/writing");
  const { TYPE_LABEL } = await import("@/lib/writing/types");
  const posts = (await publishedPosts()).filter((p) => p.kind === "news");
  const levels = [...new Set(posts.map((p) => p.level ?? "Other"))].sort((a, b) => (a.includes(classLevel) ? -1 : b.includes(classLevel) ? 1 : a.localeCompare(b)));
  const mock = mockSet();
  const isNew = (id: string) => (/-x-/.test(id) ? " (new)" : "");
  return [
    ...courseWorkOptions(classLevel),
    ...levels.flatMap((lv) => posts.filter((p) => (p.level ?? "Other") === lv).map((p) => ({ value: `lesson:${p.slug}`, label: p.title, group: `Lessons · ${lv}${lv.includes(classLevel) ? " (this class)" : ""}` }))),
    ...TASK1.map((p) => ({ value: `writing:${p.id}`, label: `${p.title}${isNew(p.id)}`, group: `Task 1 · ${TYPE_LABEL[p.type]}` })),
    ...TASK2.map((p) => ({ value: `writing:${p.id}`, label: `${p.title}${isNew(p.id)}`, group: `Task 2 · ${TYPE_LABEL[p.type]}` })),
    { value: `speaking:${mock.id}`, label: `Full mock test (${mock.p1.title} + ${mock.p2.title})`, group: "Mock test" },
    ...PART1.map((s) => ({ value: `speaking:${s.id}`, label: `${s.title}${isNew(s.id)}`, group: "Part 1" })),
    ...PART2.map((s) => ({ value: `speaking:${s.id}`, label: `${s.title}${isNew(s.id)}`, group: "Parts 2 & 3" })),
    // Reading and Listening test banks (Vu, 18 Dec 2026). Listening only once its recordings exist.
    ...READING_TESTS.map((t) => ({ value: `reading:${t.id}`, label: `${t.title}: ${t.topics.join(", ")}`, group: `Reading · ${t.level}` })),
    ...readyListening().map((t) => ({ value: `listening:${t.id}`, label: `${t.title}: ${t.topics.join(", ")}`, group: `Listening · ${t.level}` })),
  ];
}
