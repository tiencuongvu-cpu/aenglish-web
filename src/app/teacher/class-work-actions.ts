"use server";

import { revalidatePath } from "next/cache";
import { DEMO } from "@/lib/demo/mode";
import { deadlineNote, describeTask, draftFeedback, draftOwnTask, draftTaskNote, emailDailyLimit, feedbackEmail, sendClassEmail, taskEmail } from "@/lib/class-work";
import { contactEmailFor, contactEmails, nameList } from "@/lib/contact-email";
import { publishedPosts } from "@/lib/content/cache";
import { parseLesson } from "@/lib/lesson";
import { exercisesOf, type PartResult } from "@/lib/progress/study";
import { lessonWorkText } from "@/lib/progress/work";
import { fmtDate, SKILLS } from "@/lib/format";
import { loadCustomIelts } from "@/lib/ielts-custom";
import { mailReady } from "@/lib/mail";
import { setTitle } from "@/lib/speaking";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { canManage, classRole } from "@/lib/class-access";
import { getPrompt } from "@/lib/writing";
import { coursePost } from "@/lib/course/online";
import { findLessonPost } from "@/lib/course/lesson-source";
import { getTest } from "@/lib/ielts-tests";
import { readyListening } from "@/lib/ielts-tests/ready";
import { realAuthEmail } from "@/lib/school-accounts";

type Supa = Awaited<ReturnType<typeof createClient>>;

/** Active teacher or admin (same rule as the other teacher actions). */
async function teacherCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role, status, full_name").eq("id", user.id).single();
  if (!p || !["teacher", "admin"].includes(p.role) || p.status !== "active") throw new Error("Only approved teachers can do this.");
  return { supabase, userId: user.id, email: realAuthEmail(user.email), name: String(p.full_name ?? ""), isAdmin: p.role === "admin" };
}

/** The class, if the caller manages it (main teacher, full-rights teacher or admin; not "marking only"). */
async function myClass(supabase: Supa, classId: string) {
  if (!canManage(await classRole(supabase, classId))) return null;
  const { data } = await supabase.from("classes").select("id, name, level").eq("id", classId).maybeSingle();
  return data as { id: string; name: string; level: string } | null;
}

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const vnDue = (due: string | null) => (due ? fmtDate(due) : null);
type Result = { ok?: string; error?: string } | undefined;

/** Where a picked item comes from: "lesson:<slug>", "writing:<id>", "speaking:<id>". Returns its task title. */
async function checkItem(kind: string, item: string) {
  if (kind === "lesson") {
    const post = (await publishedPosts()).find((p) => p.slug === item && p.kind === "news");
    return post ? { title: `Lesson: ${post.title}`, skill: "reading", max: 10 } : null;
  }
  if (kind === "course") {
    const post = coursePost(item);
    return post ? { title: `Core English ${post.title}`, skill: "reading", max: 10 } : null;
  }
  if (kind === "reading" || kind === "listening") {
    const t = getTest(kind, item);
    if (!t || (kind === "listening" && !readyListening().some((x) => x.id === item))) return null;
    return { title: `IELTS ${kind === "reading" ? "Reading" : "Listening"}: ${t.title}`, skill: kind, max: 9 };
  }
  await loadCustomIelts();
  if (kind === "writing") {
    const p = getPrompt(item);
    return p ? { title: `IELTS Writing Task ${p.task}: ${p.title}`, skill: "writing", max: 9 } : null;
  }
  if (kind === "speaking") {
    const t = setTitle(item);
    return t !== item ? { title: `IELTS Speaking: ${t}`, skill: "speaking", max: 9 } : null;
  }
  return null;
}

/** Set a Library lesson, an IELTS Writing question or a Speaking set as a class task; optionally email the students. */
export async function assignWork(classId: string, _prev: unknown, formData: FormData): Promise<Result> {
  const ctx = await teacherCtx();
  const cls = await myClass(ctx.supabase, classId);
  if (!cls) return { error: "This is not one of your classes." };
  if (str(formData, "mode") === "own") return setOwnTask(ctx, classId, formData);
  const [picked, ...rest] = str(formData, "item").split(":");
  const item = rest.join(":");
  const info = await checkItem(picked, item);
  if (!info) return { error: "Please choose a lesson or question from the list." };
  // A Core English unit is a lesson task: same marking and automatic hand-in (ielts_item = "course-b1-03").
  const kind = picked === "course" ? "lesson" : picked;
  const due = str(formData, "due_at");
  const dueIso = due ? new Date(`${due}:00+07:00`).toISOString() : null;
  const max = kind === "lesson" ? Math.min(100, Math.max(1, Number(str(formData, "max_score")) || 10)) : 9;
  const instructions = str(formData, "instructions").slice(0, 4000);
  const { data: a, error } = await ctx.supabase
    .from("assignments")
    .insert({ class_id: classId, title: (str(formData, "title") || info.title).slice(0, 200), instructions, skill: info.skill, max_score: max, due_at: dueIso, ielts_kind: kind, ielts_item: item })
    .select("id")
    .single();
  if (error || !a) {
    if (kind === "lesson" && /check constraint|ielts_kind/i.test(error?.message ?? "")) return { error: "Lessons can be set as tasks after migration 009 is run in Supabase." };
    if ((kind === "reading" || kind === "listening") && /check constraint|ielts_kind/i.test(error?.message ?? "")) return { error: "Reading and Listening tests can be set as tasks once the database update (migration 033) is run." };
    return { error: `Could not set the task: ${error?.message ?? "unknown error"}` };
  }
  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath(`/teacher/classes/${classId}/dashboard`);
  let msg = "Task set. Students see it on their dashboard.";
  if (formData.get("email") === "on") {
    const r = await sendTaskEmails(ctx, a.id as string, "all");
    msg += ` ${r?.ok ?? r?.error ?? ""}`;
  }
  return { ok: msg };
}

/** "My own task" tab: the teacher's own title, skill, question/instructions, mark and deadline (no library item). */
async function setOwnTask(ctx: Ctx, classId: string, formData: FormData): Promise<Result> {
  const title = str(formData, "title").slice(0, 200);
  if (!title) return { error: "Please give the task a title." };
  const skill = str(formData, "skill");
  if (!(SKILLS as readonly string[]).includes(skill)) return { error: "Please choose a skill." };
  const instructions = str(formData, "instructions").slice(0, 4000);
  if (!instructions) return { error: "Please write the question or instructions for students." };
  const max = Math.min(100, Math.max(1, Math.round(Number(str(formData, "max_score")) || 10)));
  const due = str(formData, "due_at");
  const dueDate = due ? new Date(`${due}:00+07:00`) : null;
  if (dueDate && Number.isNaN(dueDate.getTime())) return { error: "The deadline is not a valid date." };
  const dueIso = dueDate ? dueDate.toISOString() : null;
  const { data: a, error } = await ctx.supabase.from("assignments").insert({ class_id: classId, title, instructions, skill, max_score: max, due_at: dueIso }).select("id").single();
  if (error || !a) return { error: `Could not set the task: ${error?.message ?? "unknown error"}` };
  revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath(`/teacher/classes/${classId}/dashboard`);
  let msg = "Task set. Students see it on their dashboard and hand in their work on the task page.";
  if (formData.get("email") === "on") {
    const r = await sendTaskEmails(ctx, a.id as string, "all");
    msg += ` ${r?.ok ?? r?.error ?? ""}`;
  }
  return { ok: msg };
}

/** "✨ Write with AI" on the My own task tab: a draft title + question + instructions on the teacher's topic. Nothing is saved. */
export async function aiOwnTask(classId: string, topic: string, skill: string): Promise<{ title?: string; text?: string; ai?: boolean; error?: string }> {
  const ctx = await teacherCtx();
  const cls = await myClass(ctx.supabase, classId);
  if (!cls) return { error: "This is not one of your classes." };
  const t = String(topic ?? "").trim();
  if (t.length < 3) return { error: "Type a topic or idea first (for example: city life, a holiday email, online learning)." };
  const sk = (SKILLS as readonly string[]).includes(skill) ? skill : "writing";
  return draftOwnTask({ topic: t.slice(0, 300), skill: sk, className: cls.name, classLevel: cls.level, teacher: ctx.name });
}

/** AI (or ready-made) instructions for the task the teacher is about to set. */
export async function aiTaskNote(classId: string, picked: string, due: string): Promise<{ text?: string; ai?: boolean; error?: string }> {
  const ctx = await teacherCtx();
  const cls = await myClass(ctx.supabase, classId);
  if (!cls) return { error: "This is not one of your classes." };
  const [kind, ...rest] = picked.split(":");
  const item = rest.join(":");
  const info = await checkItem(kind, item);
  if (!info) return { error: "Choose a lesson or question first." };
  const t = await describeTask({ title: info.title, skill: info.skill, ielts_kind: kind === "course" ? "lesson" : kind, ielts_item: item });
  return draftTaskNote(t, { className: cls.name, classLevel: cls.level, due: due ? fmtDate(new Date(`${due}:00+07:00`).toISOString()) : null, teacher: ctx.name });
}

/** AI (or ready-made) instructions for an existing task (on the task page). */
export async function aiNoteForTask(assignmentId: string): Promise<{ text?: string; ai?: boolean; error?: string }> {
  const ctx = await teacherCtx();
  const { data: a } = await ctx.supabase.from("assignments").select("*, classes(name, level)").eq("id", assignmentId).maybeSingle();
  if (!a) return { error: "Task not found." };
  await loadCustomIelts();
  const cls = a.classes as unknown as { name: string; level: string };
  return draftTaskNote(await describeTask(a), { className: cls.name, classLevel: cls.level, due: vnDue(a.due_at), teacher: ctx.name });
}

export async function saveTaskNote(assignmentId: string, _prev: unknown, formData: FormData): Promise<Result> {
  const ctx = await teacherCtx();
  const { error } = await ctx.supabase.from("assignments").update({ instructions: str(formData, "instructions").slice(0, 4000) }).eq("id", assignmentId);
  if (error) return { error: error.message };
  revalidatePath(`/teacher/assignments/${assignmentId}`);
  let msg = "Saved.";
  if (formData.get("email") === "on") {
    const r = await sendTaskEmails(ctx, assignmentId, "all");
    msg += ` ${r?.ok ?? r?.error ?? ""}`;
  }
  return { ok: msg };
}

/** AI (or ready-made) feedback for one handed-in piece of work. */
export async function aiFeedback(submissionId: string, current: string): Promise<{ text?: string; ai?: boolean; error?: string }> {
  const ctx = await teacherCtx();
  const { data: s } = await ctx.supabase.from("submissions").select("*, assignments(*), profiles(full_name)").eq("id", submissionId).maybeSingle();
  if (!s) return { error: "This work is not in your classes." };
  await loadCustomIelts();
  const a = s.assignments as unknown as { title: string; instructions: string; skill: string; max_score: number; ielts_kind: string | null; ielts_item: string | null; due_at: string | null };
  let examiner = "";
  const path = String(s.attempt_path ?? "");
  const m = /^\/(writing|speaking)\/attempts\/([0-9a-f-]{36})$/.exec(path);
  if (m) {
    const { data: att } = await ctx.supabase.from(m[1] === "writing" ? "writing_attempts" : "speaking_attempts").select("*").eq("id", m[2]).maybeSingle();
    const f = att?.feedback as { summary?: string; criteria?: Record<string, { band: number; weaknesses?: string[] }>; action_plan?: string[] } | null;
    if (att) {
      const bands = m[1] === "writing" ? `TA/TR ${att.ta}, CC ${att.cc}, LR ${att.lr}, GRA ${att.gra}` : `FC ${att.fc}, LR ${att.lr}, GRA ${att.gra}, P ${att.pr}`;
      examiner = `Band ${att.overall} (${bands}). ${f?.summary ?? ""} Main weaknesses: ${Object.values(f?.criteria ?? {}).flatMap((c) => c.weaknesses?.slice(0, 1) ?? []).join(" ")} Plan: ${(f?.action_plan ?? []).join(" ")}`;
    }
  }
  let answer = String(s.text_answer ?? "");
  // A lesson task: let the AI see what the student actually did in the lesson (scores, mistakes, writing).
  if (a.ielts_kind === "lesson" && a.ielts_item) {
    const slug = a.ielts_item;
    const [post, lr, lw] = await Promise.all([
      findLessonPost(slug),
      ctx.supabase.from("lesson_results").select("parts").eq("student_id", s.student_id).eq("slug", slug).maybeSingle(),
      ctx.supabase.from("lesson_writings").select("part, body").eq("student_id", s.student_id).eq("slug", slug),
    ]);
    if (post) {
      const work = lessonWorkText(exercisesOf(parseLesson(post.body)), (lr.data?.parts ?? null) as Record<string, PartResult> | null, (lw.data ?? []) as { part: string; body: string }[]);
      if (work) answer = `${answer ? `${answer}\n` : ""}${work}`;
    }
  }
  const t = await describeTask(a);
  const student = (s.profiles as unknown as { full_name: string } | null)?.full_name ?? "";
  const timing = deadlineNote(a.due_at, s.submitted_at).text;
  return draftFeedback({ task: t, student, score: s.score == null ? null : Number(s.score), max: Number(a.max_score), answer, examiner, current, timing });
}

// ---------------------------------------------------------------- emails

type Ctx = Awaited<ReturnType<typeof teacherCtx>>;

/** Where the teacher's replies go: their email for tasks and messages (or real sign-in email). */
async function replyTo(ctx: Ctx) {
  return (await contactEmailFor(ctx.userId)) ?? undefined;
}

async function sentToday(senderId: string) {
  const since = new Date(Date.now() - 24 * 3600_000).toISOString();
  const { count } = await createAdminClient().from("class_emails").select("id", { count: "exact", head: true }).eq("sender_id", senderId).gte("created_at", since);
  return count ?? 0;
}

async function logEmails(rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const { error } = await createAdminClient().from("class_emails").insert(rows);
  if (error) console.error("class_emails:", error.message);
}

async function sendTaskEmails(ctx: Ctx, assignmentId: string, mode: "all" | "missing"): Promise<Result> {
  const { data: a } = await ctx.supabase.from("assignments").select("id, title, instructions, due_at, class_id, classes(name)").eq("id", assignmentId).maybeSingle();
  if (!a) return { error: "Task not found." };
  const [{ data: members }, { data: subs }] = await Promise.all([
    ctx.supabase.from("class_members").select("student_id, profiles(full_name)").eq("class_id", a.class_id),
    ctx.supabase.from("submissions").select("student_id").eq("assignment_id", assignmentId),
  ]);
  const handed = new Set((subs ?? []).map((s) => s.student_id));
  const targets = (members ?? []).filter((m) => mode === "all" || !handed.has(m.student_id));
  if (!targets.length) return { ok: mode === "missing" ? "Everyone has handed in: no reminders needed." : "There are no students in this class yet." };
  const emails = await contactEmails(targets.map((t) => t.student_id));
  const nameOf = (t: (typeof targets)[number]) => (t.profiles as unknown as { full_name: string } | null)?.full_name ?? "";
  const without = targets.filter((t) => !emails.has(t.student_id)).map(nameOf);
  const tail = without.length
    ? ` ${without.length} student${without.length === 1 ? " has" : "s have"} no email yet (${nameList(without)}), so ${without.length === 1 ? "this student only sees" : "they only see"} it on the dashboard. Add an email on the class page (Students > Manage), or ask them to add one in My account.`
    : "";
  if (!emails.size) return { error: `None of these students has an email address yet.${tail}` };
  if (DEMO || !mailReady()) {
    const to = targets.filter((t) => emails.has(t.student_id)).map((t) => `${nameOf(t)} <${emails.get(t.student_id)}>`);
    return { ok: `${DEMO ? "Demo mode" : "Email is not set up on the server"}: ${emails.size} email${emails.size === 1 ? "" : "s"} would be sent, to ${nameList(to, 8)}.${tail}` };
  }
  if ((await sentToday(ctx.userId)) + emails.size > emailDailyLimit()) return { error: `That would pass today's limit of ${emailDailyLimit()} emails (Gmail allows about 500 a day). Try again tomorrow.` };
  const cls = a.classes as unknown as { name: string };
  const reply = await replyTo(ctx);
  let sent = 0;
  const log: Record<string, unknown>[] = [];
  for (const t of targets) {
    const to = emails.get(t.student_id);
    if (!to) continue;
    const m = taskEmail({ student: nameOf(t), teacher: ctx.name, className: cls.name, title: a.title, note: a.instructions ?? "", due: vnDue(a.due_at), assignmentId, reminder: mode === "missing" });
    const r = await sendClassEmail(to, m, reply);
    if (r.sent) {
      sent++;
      log.push({ sender_id: ctx.userId, student_id: t.student_id, assignment_id: assignmentId, kind: mode === "missing" ? "reminder" : "task", subject: m.subject.slice(0, 300) });
    }
  }
  await logEmails(log);
  revalidatePath(`/teacher/assignments/${assignmentId}`);
  const failed = emails.size - sent;
  return sent ? { ok: `Emailed ${sent} student${sent === 1 ? "" : "s"}.${failed ? ` ${failed} could not be sent.` : ""}${tail}` } : { error: "The email server refused the messages. Check the SMTP settings." };
}

export async function emailTask(assignmentId: string, mode: "all" | "missing"): Promise<Result> {
  return sendTaskEmails(await teacherCtx(), assignmentId, mode);
}

/** Email the saved score and feedback to one student. */
export async function emailFeedback(submissionId: string): Promise<Result> {
  const ctx = await teacherCtx();
  const { data: s } = await ctx.supabase.from("submissions").select("id, student_id, score, feedback, graded_at, assignment_id, assignments(title, max_score), profiles(full_name)").eq("id", submissionId).maybeSingle();
  if (!s) return { error: "This work is not in your classes." };
  if (!s.graded_at || !String(s.feedback ?? "").trim()) return { error: "Save the score and feedback first, then email it." };
  const to = await contactEmailFor(s.student_id);
  if (!to) return { error: "This student has no email yet, so they see the feedback on their dashboard only. Add their email on the class page (Students > Manage), or ask them to add one in My account." };
  if (DEMO || !mailReady()) return { ok: `${DEMO ? "Demo mode" : "Email is not set up on the server"}: the feedback would be emailed to ${to}.` };
  if ((await sentToday(ctx.userId)) >= emailDailyLimit()) return { error: `Today's limit of ${emailDailyLimit()} emails is reached. Try again tomorrow.` };
  const a = s.assignments as unknown as { title: string; max_score: number };
  const m = feedbackEmail({ student: (s.profiles as unknown as { full_name: string } | null)?.full_name ?? "", teacher: ctx.name, title: a.title, score: s.score == null ? null : Number(s.score), max: Number(a.max_score), feedback: String(s.feedback), assignmentId: s.assignment_id });
  const r = await sendClassEmail(to, m, await replyTo(ctx));
  if (!r.sent) return { error: r.reason };
  await logEmails([{ sender_id: ctx.userId, student_id: s.student_id, assignment_id: s.assignment_id, submission_id: s.id, kind: "feedback", subject: m.subject.slice(0, 300) }]);
  revalidatePath(`/teacher/assignments/${s.assignment_id}`);
  return { ok: `Emailed to ${to}.` };
}

/** Teacher bank (Round 3): set any bank item for one of the teacher's classes, picked on the bank page. */
export async function assignFromBank(_prev: unknown, formData: FormData): Promise<Result> {
  const classId = str(formData, "class_id");
  if (!classId) return { error: "Please choose a class." };
  formData.delete("mode");
  return assignWork(classId, _prev, formData);
}
