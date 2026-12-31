"use server";

/**
 * Fee tracking actions for the admin and for class teachers (migration 017). A record book only: no money moves.
 * Every action uses the signed-in user's own database client, so Row Level Security decides what each person may
 * change (admin: everything; main or full teacher: bills of students in their own classes). The checks here only
 * give clearer messages. Deleting stays with the admin.
 */
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { canManage, classRole } from "@/lib/class-access";
import { aiProviders, askJson, takeBudget } from "@/lib/ai/chat";
import { joinBi } from "@/lib/bilingual";
import { translateText } from "@/lib/translate";
import { applyDiscount, billState, earlyBirdOff, dmy, owed, templateReminder, vnd, vnToday, type Bill, type Discount, type FeeCycle, type Payment } from "@/lib/fees";

type Result = { ok?: string; error?: string };

const NOT_ON = "Fee tracking needs the database update first (update 017). Ask the admin to run it.";
const NOT_ON_020 = "Early-bird prices, points and teacher pay need the database update first (update 020). Ask the admin to run it.";
const friendly = (m: string) => (/fee_payments|fee_discounts|due_date|fee_amount|fee_cycle|reminded_at|discount/.test(m) ? NOT_ON : /row-level security|permission/i.test(m) ? "You can only change fees for students in classes you manage." : m);

async function ctx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role, status").eq("id", user.id).single();
  if (!p || p.status !== "active" || (p.role !== "admin" && p.role !== "teacher")) throw new Error("Only teachers and the admin can do this.");
  return { supabase, userId: user.id, isAdmin: p.role === "admin" };
}

async function managerOf(classId: string) {
  const c = await ctx();
  if (!c.isAdmin && !canManage(await classRole(c.supabase, classId))) throw new Error("Only a lead teacher of the class or the admin can manage fees for this class.");
  return c;
}

function refresh(classId?: string | null) {
  revalidatePath("/admin/fees");
  if (classId) revalidatePath(`/teacher/classes/${classId}`);
  revalidatePath("/teacher/fees");
  revalidatePath("/student");
}

const money = (v: unknown) => {
  const n = Math.round(Number(String(v ?? "").replace(/[^\d]/g, "")));
  return Number.isFinite(n) && n >= 0 && n <= 1e9 ? n : null;
};
const isDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);

/** Set a class's fee plan: amount per cycle, the day bills are due, and an early-bird offer (update 020). */
export async function setClassPlan(classId: string, form: { amount: string; cycle: string; dueDay: string; earlyPercent?: string; earlyUntil?: string }): Promise<Result> {
  try {
    const { supabase } = await managerOf(classId);
    const amount = form.amount.trim() ? money(form.amount) : null;
    if (form.amount.trim() && amount == null) return { error: "Write the fee in đồng, e.g. 1200000." };
    const cycle = (["month", "term", "course"] as const).includes(form.cycle as FeeCycle) ? form.cycle : "month";
    const day = Math.min(28, Math.max(1, Number(form.dueDay) || 5));
    const pct = Math.round(Number(form.earlyPercent || 0));
    if (!Number.isFinite(pct) || pct < 0 || pct > 100) return { error: "The early-bird discount is a percentage from 0 to 100." };
    const until = pct && amount != null ? form.earlyUntil ?? "" : "";
    if (pct && amount != null && !isDate(until)) return { error: "Pick the last day to register for the early-bird price." };
    const row: Record<string, unknown> = { fee_amount: amount, fee_cycle: amount == null ? null : cycle, fee_due_day: amount == null ? null : day };
    if (form.earlyPercent !== undefined) Object.assign(row, { fee_early_percent: pct && amount != null ? pct : null, fee_early_until: pct && amount != null ? until : null });
    const { error } = await supabase.from("classes").update(row).eq("id", classId);
    if (error) return { error: /fee_early/.test(error.message) ? NOT_ON_020 : friendly(error.message) };
    refresh(classId);
    const per = cycle === "month" ? "per month" : cycle === "term" ? "per term" : "per course";
    return { ok: amount == null ? "Fee plan cleared." : `Fee plan saved: ${vnd(amount)} ${per}, due on day ${day}.${pct ? ` Early-bird: ${pct}% off for students who join by ${dmy(until)}.` : ""}` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** The admin sets the teacher's share of the fees received for a class (teacher pay, update 020). */
export async function setTeacherShare(classId: string, share: string): Promise<Result> {
  try {
    const { supabase, isAdmin } = await ctx();
    if (!isAdmin) return { error: "Only the admin sets teacher pay." };
    const n = share.trim() === "" ? null : Math.round(Number(share));
    if (n != null && (!Number.isFinite(n) || n < 0 || n > 100)) return { error: "The teacher's share is a percentage from 0 to 100." };
    const { error } = await supabase.from("classes").update({ teacher_share: n }).eq("id", classId);
    if (error) return { error: /teacher_share/.test(error.message) ? NOT_ON_020 : friendly(error.message) };
    refresh(classId);
    revalidatePath("/admin/fees");
    return { ok: n == null ? "Teacher share cleared." : `The teacher gets ${n}% of the fees received for this class.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** Give one student a discount in a class (percent or a fixed amount), or remove it with value 0. */
export async function setDiscount(classId: string, studentId: string, form: { kind: string; value: string; reason: string }): Promise<Result> {
  try {
    const { supabase, userId } = await managerOf(classId);
    const kind = form.kind === "amount" ? "amount" : "percent";
    const value = money(form.value) ?? 0;
    if (kind === "percent" && value > 100) return { error: "A percentage discount can be at most 100%." };
    if (!value) {
      const { error } = await supabase.from("fee_discounts").delete().eq("class_id", classId).eq("student_id", studentId);
      if (error) return { error: friendly(error.message) };
      refresh(classId);
      return { ok: "Discount removed." };
    }
    const { error } = await supabase
      .from("fee_discounts")
      .upsert({ class_id: classId, student_id: studentId, kind, value, reason: form.reason.trim().slice(0, 200) || null, updated_by: userId, updated_at: new Date().toISOString() }, { onConflict: "class_id,student_id" });
    if (error) return { error: friendly(error.message) };
    refresh(classId);
    return { ok: "Discount saved. It is taken off new bills." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/**
 * Create bills for a class from its plan (or a one-off amount), after each student's discount.
 * Students who already have a bill with the same name in this class are skipped, so pressing twice is safe.
 */
export async function createBills(classId: string, form: { period: string; due: string; amount: string; studentIds: string[]; note: string }): Promise<Result> {
  try {
    const { supabase, userId } = await managerOf(classId);
    const period = form.period.trim().slice(0, 40);
    if (!period) return { error: "Write what the bill is for, e.g. “January 2027”." };
    if (!isDate(form.due)) return { error: "Pick a due date." };
    const [{ data: cls }, { data: members }, { data: discounts, error: dErr }, { data: existing, error: eErr }] = await Promise.all([
      supabase.from("classes").select("*").eq("id", classId).single(),
      supabase.from("class_members").select("student_id, joined_at").eq("class_id", classId),
      supabase.from("fee_discounts").select("class_id, student_id, kind, value, reason").eq("class_id", classId),
      supabase.from("fee_records").select("student_id").eq("class_id", classId).eq("period", period),
    ]);
    if (dErr || eErr) return { error: friendly((dErr ?? eErr)!.message) };
    const plan = (cls ?? {}) as { fee_amount?: number | null; fee_early_percent?: number | null; fee_early_until?: string | null };
    const base = form.amount.trim() ? money(form.amount) : (plan.fee_amount ?? null);
    if (base == null) return { error: "Set the class fee plan first, or write an amount for this bill." };
    // Update 020 adds the early-bird columns; before it, bills are made the old way.
    const has020 = "fee_early_percent" in plan;
    const joined = new Map((members ?? []).map((m) => [m.student_id as string, String((m as { joined_at?: string }).joined_at ?? "")]));
    const inClass = new Set(joined.keys());
    const already = new Set((existing ?? []).map((r) => r.student_id));
    const wanted = (form.studentIds.length ? form.studentIds : [...inClass]).filter((id) => inClass.has(id));
    const ids = [...new Set(wanted)].filter((id) => !already.has(id)).slice(0, 300);
    if (!ids.length) return { error: wanted.length ? `Everyone picked already has a bill for “${period}”.` : "There are no students in this class yet." };
    const disc = new Map(((discounts ?? []) as Discount[]).map((d) => [d.student_id, d]));
    let earlyCount = 0;
    const rows = ids.map((student_id) => {
      const early = earlyBirdOff(base, plan.fee_early_percent, plan.fee_early_until, joined.get(student_id));
      if (early) earlyCount++;
      const { amount, discount } = applyDiscount(base - early, disc.get(student_id));
      return {
        student_id,
        class_id: classId,
        period,
        amount,
        discount: discount + early,
        ...(has020 ? { list_price: base, early_discount: early } : {}),
        due_date: form.due,
        status: amount === 0 ? "waived" : "due",
        note: form.note.trim().slice(0, 300) || null,
        created_by: userId,
      };
    });
    const { error } = await supabase.from("fee_records").insert(rows);
    if (error) return { error: friendly(error.message) };
    refresh(classId);
    const skipped = wanted.length - ids.length;
    return { ok: `${ids.length} bill${ids.length === 1 ? "" : "s"} created for “${period}”, due ${dmy(form.due)}.${earlyCount ? ` ${earlyCount} with the early-bird price.` : ""}${skipped ? ` ${skipped} student${skipped === 1 ? " already had" : "s already had"} one.` : ""}` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

async function loadBill(supabase: Awaited<ReturnType<typeof createClient>>, id: string) {
  const [{ data: bill }, { data: pays, error }] = await Promise.all([
    supabase.from("fee_records").select("*").eq("id", id).maybeSingle(),
    supabase.from("fee_payments").select("id, fee_id, amount, paid_on, method, note").eq("fee_id", id),
  ]);
  return { bill: bill as Bill | null, payments: (pays ?? []) as Payment[], error };
}

/** Record money received for a bill. When the bill is covered it becomes paid. */
export async function recordPayment(feeId: string, form: { amount: string; paidOn: string; method: string; note: string }): Promise<Result> {
  try {
    const { supabase, userId } = await ctx();
    const { bill, payments, error: pErr } = await loadBill(supabase, feeId);
    if (pErr) return { error: friendly(pErr.message) };
    if (!bill) return { error: "That bill was not found." };
    if (bill.status !== "due") return { error: "This bill is already closed (paid or waived)." };
    const left = owed(bill, payments);
    const amount = form.amount.trim() ? money(form.amount) : left;
    if (!amount) return { error: "Write the amount received in đồng." };
    const paidOn = isDate(form.paidOn) ? form.paidOn : vnToday();
    const method = ["cash", "bank", "other"].includes(form.method) ? form.method : "cash";
    const { error } = await supabase.from("fee_payments").insert({ fee_id: feeId, amount, paid_on: paidOn, method, note: form.note.trim().slice(0, 300) || null, created_by: userId });
    if (error) return { error: friendly(error.message) };
    const nowLeft = left - amount;
    if (nowLeft <= 0) {
      const { error: uErr } = await supabase.from("fee_records").update({ status: "paid", paid_on: paidOn }).eq("id", feeId);
      if (uErr) return { error: friendly(uErr.message) };
    }
    refresh(bill.class_id);
    return { ok: nowLeft <= 0 ? `${vnd(amount)} recorded. The bill is paid${nowLeft < 0 ? ` (${vnd(-nowLeft)} more than the bill)` : ""}.` : `${vnd(amount)} recorded. ${vnd(nowLeft)} still to pay.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** Waive a bill, or open it again. */
export async function setBillStatus(feeId: string, status: "due" | "waived"): Promise<Result> {
  try {
    const { supabase } = await ctx();
    if (status !== "due" && status !== "waived") return { error: "Unknown status." };
    const { data, error } = await supabase.from("fee_records").update({ status, paid_on: null }).eq("id", feeId).select("class_id").maybeSingle();
    if (error) return { error: friendly(error.message) };
    if (!data) return { error: "That bill was not found, or you can't change it." };
    refresh(data.class_id);
    return { ok: status === "waived" ? "Bill waived." : "Bill opened again." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** Change a bill's amount, due date, name or note. */
export async function editBill(feeId: string, form: { period: string; amount: string; due: string; note: string }): Promise<Result> {
  try {
    const { supabase } = await ctx();
    const amount = money(form.amount);
    if (amount == null) return { error: "Write the amount in đồng." };
    const period = form.period.trim().slice(0, 40);
    if (!period) return { error: "Write what the bill is for." };
    const { data, error } = await supabase
      .from("fee_records")
      .update({ period, amount, due_date: isDate(form.due) ? form.due : null, note: form.note.trim().slice(0, 300) || null })
      .eq("id", feeId)
      .select("class_id")
      .maybeSingle();
    if (error) return { error: friendly(error.message) };
    if (!data) return { error: "That bill was not found, or you can't change it." };
    refresh(data.class_id);
    return { ok: "Bill updated." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** Admin only: remove a payment typed by mistake. */
export async function deletePayment(paymentId: string): Promise<Result> {
  try {
    const { supabase, isAdmin } = await ctx();
    if (!isAdmin) return { error: "Only the admin can remove a payment. Ask cô An if one was typed by mistake." };
    const { data: pay } = await supabase.from("fee_payments").select("fee_id").eq("id", paymentId).maybeSingle();
    if (!pay) return { error: "That payment was not found." };
    const { error } = await supabase.from("fee_payments").delete().eq("id", paymentId);
    if (error) return { error: friendly(error.message) };
    const { bill, payments } = await loadBill(supabase, pay.fee_id);
    if (bill && bill.status === "paid" && payments.reduce((a, p) => a + p.amount, 0) < bill.amount) {
      await supabase.from("fee_records").update({ status: "due", paid_on: null }).eq("id", bill.id);
    }
    refresh(bill?.class_id);
    return { ok: "Payment removed." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

const ReminderSchema = z.object({ message: z.string().min(60).max(1500) });

/**
 * Draft a fee reminder for one student. The AI writes it; the teacher or admin reads, edits and sends it
 * themselves. Nothing is sent from here. "both" = one message in English, then Vietnamese (for parents). When the free AI is busy, a ready-made polite message is used.
 */
export async function draftReminder(studentId: string, classId: string | null, lang: "en" | "vi" | "both"): Promise<Result & { text?: string; byAi?: boolean; feeIds?: string[] }> {
  try {
    const { supabase } = classId ? await managerOf(classId) : await ctx();
    let q = supabase.from("fee_records").select("*").eq("student_id", studentId).eq("status", "due");
    if (classId) q = q.eq("class_id", classId);
    const [{ data: bills, error }, { data: who }] = await Promise.all([q, supabase.from("profiles").select("full_name").eq("id", studentId).maybeSingle()]);
    if (error) return { error: friendly(error.message) };
    const open = (bills ?? []) as Bill[];
    if (!open.length) return { error: "This student has nothing left to pay." };
    const { data: pays } = await supabase.from("fee_payments").select("id, fee_id, amount, paid_on, method, note").in("fee_id", open.map((b) => b.id));
    const payments = (pays ?? []) as Payment[];
    const today = vnToday();
    const items = open.map((b) => ({ period: b.period, owed: owed(b, payments), due: b.due_date ?? null, state: billState(b, payments, today) })).filter((i) => i.owed > 0);
    if (!items.length) return { error: "This student has nothing left to pay." };
    const student = (who?.full_name || "student").trim();
    const overdue = items.some((i) => i.state === "overdue");
    const base = { lang, student, school: "Aenglish", items, overdue };
    const fallback = templateReminder(base);
    const feeIds = open.map((b) => b.id);
    const providers = aiProviders({ gemini: 900, groq: 900 });
    if (!providers.length || !takeBudget("fee-reminder", Number(process.env.FEE_AI_DAILY_LIMIT) || 60)) return { ok: "Draft ready.", text: fallback, byAi: false, feeIds };
    const total = items.reduce((a, i) => a + i.owed, 0);
    const facts = [
      `Student: ${student}`,
      `School: Aenglish (an English school in Hanoi)`,
      `Today: ${dmy(today)}`,
      ...items.map((i) => `Fee: ${i.period}, still to pay ${vnd(i.owed)}${i.due ? `, due date ${dmy(i.due)}` : ""}${i.state === "overdue" ? " (past its due date)" : i.state === "partial" ? " (part already paid)" : ""}`),
      `Total still to pay: ${vnd(total)}`,
    ].join("\n");
    const r = await askJson({
      feature: "fee-reminder",
      providers,
      timeoutMs: 30_000,
      schema: ReminderSchema,
      system:
        `You write short fee reminder messages that a teacher at a small English school will copy into a chat app or email to a student and their parents. ` +
        `Write in ${lang === "vi" ? "Vietnamese, polite and warm, addressing \"phụ huynh và em <name>\"" : "clear, simple English, polite and warm, addressing the student and their family"}. ` +
        `Use only the facts given: the exact amounts (written like 1.200.000 đ), periods and dates. Never invent bank details, fines, threats, deadlines or other numbers. ` +
        `Be kind and never shaming; if a fee is past its due date say so gently. Say that if they have already paid they can ignore the message and tell the school, and that they can reply if they need more time. ` +
        `At most 120 words. No subject line, no placeholders like [Name], no sign-off name. Answer as JSON: {"message": "..."}`,
      user: facts,
    });
    const text = r?.data.message.trim();
    // Keep the AI draft only if every amount it must mention is there; otherwise use the safe template.
    const amountsIn = (t: string) => {
      const plain = t.replace(/(\d)[.,\s](?=\d{3}(?!\d))/g, "$1");
      return items.every((i) => plain.includes(String(i.owed)));
    };
    if (!text || !amountsIn(text)) return { ok: "Draft ready.", text: fallback, byAi: false, feeIds };
    if (lang === "both") {
      const tr = await translateText(text, "vi");
      const vi = tr && !tr.notes.length && amountsIn(tr.text) ? tr.text : templateReminder({ ...base, lang: "vi" });
      return { ok: "Draft ready.", text: joinBi({ en: text, vi }), byAi: true, feeIds };
    }
    return { ok: "Draft ready.", text, byAi: true, feeIds };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** After staff send a reminder themselves, note the date on the bills. */
export async function markReminded(feeIds: string[]): Promise<Result> {
  try {
    const { supabase } = await ctx();
    const ids = [...new Set(feeIds)].slice(0, 50);
    if (!ids.length) return { error: "Nothing to mark." };
    const { data, error } = await supabase.from("fee_records").update({ reminded_at: new Date().toISOString() }).in("id", ids).select("class_id");
    if (error) return { error: friendly(error.message) };
    refresh(data?.[0]?.class_id);
    return { ok: "Noted: reminder sent today." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** The admin writes down money paid to a teacher for a month (teacher pay, update 020). No money moves on the site. */
export async function recordPayout(form: { teacherId: string; month: string; amount: string; paidOn: string; method: string; note: string }): Promise<Result> {
  try {
    const { supabase, isAdmin, userId } = await ctx();
    if (!isAdmin) return { error: "Only the admin records teacher pay." };
    const amount = money(form.amount);
    if (!amount) return { error: "Write the amount paid in đồng, e.g. 3000000." };
    if (!/^\d{4}-\d{2}$/.test(form.month)) return { error: "Pick the month this pay is for." };
    if (!isDate(form.paidOn)) return { error: "Pick the day it was paid." };
    const method = ["cash", "bank", "other"].includes(form.method) ? form.method : "bank";
    const { error } = await supabase.from("teacher_payouts").insert({ teacher_id: form.teacherId, month: form.month, amount, paid_on: form.paidOn, method, note: form.note.trim().slice(0, 300) || null, created_by: userId });
    if (error) return { error: /teacher_payouts/.test(error.message) ? NOT_ON_020 : friendly(error.message) };
    revalidatePath("/admin/fees");
    revalidatePath("/teacher/fees");
    return { ok: `Teacher pay of ${vnd(amount)} recorded for ${form.month}.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** The admin removes a teacher pay record written by mistake. */
export async function deletePayout(id: string): Promise<Result> {
  try {
    const { supabase, isAdmin } = await ctx();
    if (!isAdmin) return { error: "Only the admin changes teacher pay." };
    const { error } = await supabase.from("teacher_payouts").delete().eq("id", id);
    if (error) return { error: friendly(error.message) };
    revalidatePath("/admin/fees");
    revalidatePath("/teacher/fees");
    return { ok: "Removed." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}
