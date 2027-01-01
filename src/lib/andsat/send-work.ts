/** Emails to an ADSAT class about its work. Call only after checking that the teacher manages the class. Server only. */
import { adsatMail, adsatTask, sendAdsat } from "@/lib/andsat/mail";
import { timeVi } from "@/lib/andsat/data";
import { emailDailyLimit } from "@/lib/class-work";
import { contactEmailFor, loadContactEmails } from "@/lib/contact-email";
import { DEMO } from "@/lib/demo/mode";
import { mailReady, SITE } from "@/lib/mail";
import { createAdminClient } from "@/lib/supabase/server";
import type { TeacherCtx } from "@/lib/teacher-ctx";

type Task = { id: string; title: string; instructions: string | null; due_at: string | null; classes: unknown };

export async function emailWork(ctx: TeacherCtx, classId: string, ids: string[], reminder: boolean): Promise<{ ok?: string; error?: string }> {
  if (!ids.length) return { error: "Không có bài nào để gửi." };
  const [{ data: rows }, { data: members }, { data: subs }] = await Promise.all([
    ctx.supabase.from("assignments").select("id, title, instructions, due_at, classes(name)").eq("class_id", classId).in("id", ids),
    ctx.supabase.from("class_members").select("student_id, profiles(full_name)").eq("class_id", classId),
    ctx.supabase.from("submissions").select("assignment_id, student_id").in("assignment_id", ids),
  ]);
  const tasks = (rows ?? []) as Task[];
  if (!tasks.length) return { error: "Không tìm thấy bài này." };
  const handed = new Set((subs ?? []).map((s) => `${s.assignment_id} ${s.student_id}`));
  const people = ((members ?? []) as unknown as { student_id: string; profiles: { full_name: string } | null }[])
    .map((m) => ({ id: m.student_id, name: m.profiles?.full_name ?? "", tasks: tasks.filter((t) => !reminder || !handed.has(`${t.id} ${m.student_id}`)) }))
    .filter((p) => p.tasks.length);
  if (!people.length) return { ok: reminder ? "Cả lớp đã nộp, không cần nhắc." : "Lớp chưa có học sinh." };
  const emails = await loadContactEmails(people.map((p) => p.id));
  const to = people.flatMap((p) => { const e = emails.get(p.id)?.email; return e ? [{ ...p, email: e }] : []; });
  const none = people.filter((p) => !emails.get(p.id)?.email).map((p) => p.name.split(" ").at(-1));
  const tail = none.length ? ` Chưa có email: ${none.slice(0, 5).join(", ")}${none.length > 5 ? "…" : ""}.` : "";
  if (!to.length) return { error: `Chưa em nào có email.${tail} Các em vẫn thấy bài khi đăng nhập.` };
  if (DEMO || !mailReady()) return { ok: `${DEMO ? "Bản thử không gửi thật" : "Máy chủ chưa cài email"}: ${to.length} em sẽ nhận email.${tail}` };
  const db = createAdminClient();
  const { count } = await db.from("class_emails").select("id", { count: "exact", head: true }).eq("sender_id", ctx.userId).gte("created_at", new Date(Date.now() - 86_400_000).toISOString());
  if ((count ?? 0) + to.length > emailDailyLimit()) return { error: `Hôm nay đã gần hết ${emailDailyLimit()} email mỗi ngày. Hãy gửi vào ngày mai.` };
  const reply = (await contactEmailFor(ctx.userId)) ?? undefined, log: Record<string, unknown>[] = [];
  for (const p of to) {
    const t = p.tasks[0];
    const m = adsatTask({ student: p.name, teacher: ctx.name, className: (t.classes as { name: string }).name, titles: p.tasks.map((x) => x.title), note: reminder ? "" : (t.instructions ?? ""), due: t.due_at ? timeVi(t.due_at) : null, reminder });
    if ((await sendAdsat(p.email, m, reply)).sent) log.push({ sender_id: ctx.userId, student_id: p.id, assignment_id: t.id, kind: reminder ? "reminder" : "task", subject: m.subject.slice(0, 300) });
  }
  if (log.length) await db.from("class_emails").insert(log);
  return log.length ? { ok: `Đã gửi email cho ${log.length} em.${tail}` } : { error: "Máy chủ email chưa gửi được. Hãy thử lại sau." };
}

/** Tells a student that a teacher marked their work. Silent when there is no address; the page shows it anyway. */
export async function emailGraded(ctx: TeacherCtx, o: { studentId: string; taskId: string; title: string; score: string | null; feedback: string }) {
  if (DEMO || !mailReady()) return;
  const [to, { data: p }] = await Promise.all([contactEmailFor(o.studentId), ctx.supabase.from("profiles").select("full_name").eq("id", o.studentId).maybeSingle()]);
  if (!to) return;
  const db = createAdminClient();
  const { count } = await db.from("class_emails").select("id", { count: "exact", head: true }).eq("sender_id", ctx.userId).gte("created_at", new Date(Date.now() - 86_400_000).toISOString());
  if ((count ?? 0) >= emailDailyLimit()) return;
  const m = adsatMail({ subject: `Đã chấm: ${o.title}`, title: "Thầy cô đã chấm bài của em", lead: [`Chào ${String(p?.full_name ?? "em").split(" ").at(-1)}, bài "${o.title}" đã được chấm${o.score ? `: ${o.score}` : ""}.`, ...o.feedback.split(/\n+/).filter(Boolean)], button: ["Xem bài", `${SITE}/andsat/bai-nop/${o.taskId}`] });
  if ((await sendAdsat(to, m, (await contactEmailFor(ctx.userId)) ?? undefined)).sent) await db.from("class_emails").insert({ sender_id: ctx.userId, student_id: o.studentId, assignment_id: o.taskId, kind: "feedback", subject: m.subject.slice(0, 300) });
}
