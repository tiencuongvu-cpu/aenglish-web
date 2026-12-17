"use server";

/**
 * Course registrations (update 021): the admin moves each one through new → contacted → placed (or declined).
 * Placing puts the learner's student account in a class that studies the course and makes their first bill at the
 * course price, with the early-bird price when they registered before the offer ended. Students take points off
 * that bill themselves. Everything runs on the admin's own database client, so Row Level Security still applies.
 */
import { revalidatePath } from "next/cache";
import { getPricing } from "@/lib/course/pricing-server";
import { registrationPrice } from "@/lib/registrations";
import { contactEmailFor } from "@/lib/contact-email";
import { notifyStudentDecision } from "@/lib/mail";
import { createClient } from "@/lib/supabase/server";

type Result = { ok?: string; error?: string };
const STATUSES = ["new", "contacted", "placed", "declined"] as const;

async function adminCtx() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
  return { supabase, userId: user.id };
}

const needs021 = (m: string) => (/status|placed_|fee_id|course/.test(m) ? "The site needs database update 021 for registrations." : m);
const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);
const vnDay = (iso: string) => new Date(new Date(iso).getTime() + 7 * 3600_000).toISOString().slice(0, 10);

function refresh() {
  revalidatePath("/admin/registrations");
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  revalidatePath("/admin/fees");
}

export async function setRegistrationStatus(messageId: string, status: string) {
  const { supabase } = await adminCtx();
  if (!(STATUSES as readonly string[]).includes(status) || status === "placed") throw new Error("Use Place in class to mark a registration as placed.");
  const { error } = await supabase.from("messages").update({ status, handled: status === "declined" }).eq("id", messageId);
  if (error) throw new Error(needs021(error.message));
  refresh();
}

export async function placeRegistration(messageId: string, _prev: Result | undefined, formData: FormData): Promise<Result> {
  try {
    const { supabase, userId } = await adminCtx();
    const classId = String(formData.get("class_id") ?? "");
    let studentId = String(formData.get("student_id") ?? "");
    const username = String(formData.get("username") ?? "").trim().toLowerCase();
    const due = String(formData.get("due") ?? "");
    if (!classId) return { error: "Pick the class." };
    if (!studentId && username) {
      const { data: u } = await supabase.from("profiles").select("id").eq("role", "student").eq("username", username).maybeSingle();
      if (!u) return { error: `No student has the username “${username}”.` };
      studentId = u.id as string;
    }
    if (!studentId) return { error: "Pick the learner's student account. If they have none yet, send them the class join code first." };
    if (!isDate(due)) return { error: "Pick the fee due date." };

    const { data: m, error: mErr } = await supabase.from("messages").select("id, name, email, topic, details, created_at, status, fee_id").eq("id", messageId).maybeSingle();
    if (mErr) return { error: needs021(mErr.message) };
    if (!m) return { error: "That registration doesn't exist any more." };
    if (m.status === "placed") return { error: "This registration is already placed." };
    const price = registrationPrice(m.details as Record<string, unknown> | null, m.created_at as string, await getPricing());
    if (!price.list) return { error: "This registration names no course price." };

    const [{ data: cls }, { data: p }] = await Promise.all([
      supabase.from("classes").select("id, name, course").eq("id", classId).maybeSingle(),
      supabase.from("profiles").select("id, full_name, role, status").eq("id", studentId).maybeSingle(),
    ]);
    if (!cls) return { error: "That class doesn't exist any more." };
    if (!p || p.role !== "student") return { error: "That account is not a student." };
    if (price.course && cls.course && cls.course !== price.course.level) return { error: `${cls.name} studies another course. Pick a class for ${price.course.name}, or change the class's course first.` };

    const { error: jErr } = await supabase.from("class_members").upsert({ class_id: cls.id, student_id: p.id });
    if (jErr) return { error: jErr.message };
    if (p.status !== "active") {
      const { error } = await supabase.from("profiles").update({ status: "active" }).eq("id", p.id).eq("role", "student");
      if (error) return { error: error.message };
      if (p.status === "pending") await notifyStudentDecision({ full_name: p.full_name, email: (await contactEmailFor(p.id)) ?? "" }, true, cls.name);
    }

    const period = (price.course?.name ?? "Course fee").slice(0, 40);
    // A bill made by an earlier try that stopped half-way is used again, never made twice.
    const { data: had } = await supabase.from("fee_records").select("id").eq("student_id", p.id).eq("class_id", cls.id).eq("period", period).limit(1).maybeSingle();
    const { data: bill, error: bErr } = had ? { data: had, error: null } : await supabase
      .from("fee_records")
      .insert({
        student_id: p.id,
        class_id: cls.id,
        period,
        amount: price.amount,
        discount: price.early,
        list_price: price.list,
        early_discount: price.early,
        due_date: due,
        status: price.amount === 0 ? "waived" : "due",
        note: `Registered ${vnDay(String((m.details as Record<string, unknown> | null)?.registeredAt ?? m.created_at))}${price.early ? ` · early-bird ${price.pct}% off` : ""}`,
        created_by: userId,
      })
      .select("id")
      .single();
    if (bErr) return { error: bErr.message };

    const { error: uErr } = await supabase
      .from("messages")
      .update({ status: "placed", handled: true, placed_class: cls.id, placed_student: p.id, fee_id: bill.id, placed_at: new Date().toISOString(), placed_by: userId })
      .eq("id", messageId);
    if (uErr) return { error: needs021(uErr.message) };
    refresh();
    revalidatePath(`/teacher/classes/${cls.id}`);
    return { ok: `${p.full_name} is in ${cls.name}. Their bill of ${price.amount.toLocaleString("en-US")}đ is due ${due.split("-").reverse().join("/")}; they can take points off it on their Fees page.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}
