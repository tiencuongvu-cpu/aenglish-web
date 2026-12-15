"use server";

/** Fee records (keeping track only: no money moves here). Admin only; Row Level Security also allows only the admin to write. */
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type Result = { ok?: string; error?: string };

async function adminCtx() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
  return { supabase, userId: user.id };
}

const missing = (m: string) => (m.includes("fee_records") ? "Fee records are not switched on yet (database update 015)." : m.includes("due_date") ? "Due dates need database update 017 first." : m);
const today = () => new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);

export async function addFees(form: { studentIds: string[]; classId: string; period: string; amount: number; due?: string; status?: string; note: string }): Promise<Result> {
  try {
    const { supabase, userId } = await adminCtx();
    const period = form.period.trim().slice(0, 40);
    const amount = Math.round(Number(form.amount));
    const ids = [...new Set(form.studentIds)].slice(0, 200);
    if (!ids.length) return { error: "Pick at least one student." };
    if (!period) return { error: "Write what the fee is for, e.g. “January 2027”." };
    if (!Number.isFinite(amount) || amount < 0 || amount > 1e9) return { error: "Write the amount in đồng, e.g. 1200000." };
    const status = ["due", "paid", "waived"].includes(form.status ?? "") ? form.status! : "due";
    const due = form.due && /^\d{4}-\d{2}-\d{2}$/.test(form.due) ? form.due : null;
    const rows = ids.map((student_id) => ({
      student_id,
      class_id: form.classId || null,
      period,
      amount,
      status,
      paid_on: status === "paid" ? today() : null,
      ...(due ? { due_date: due } : {}),
      note: form.note.trim().slice(0, 300) || null,
      created_by: userId,
    }));
    const { error } = await supabase.from("fee_records").insert(rows);
    if (error) return { error: missing(error.message) };
    revalidatePath("/admin/fees");
    revalidatePath("/student");
    return { ok: ids.length === 1 ? "Fee added." : `Fee added for ${ids.length} students.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

export async function setFeeStatus(id: string, status: "due" | "paid" | "waived"): Promise<Result> {
  try {
    const { supabase } = await adminCtx();
    if (!["due", "paid", "waived"].includes(status)) return { error: "Unknown status." };
    const { error } = await supabase.from("fee_records").update({ status, paid_on: status === "paid" ? today() : null }).eq("id", id);
    if (error) return { error: missing(error.message) };
    revalidatePath("/admin/fees");
    return { ok: status === "paid" ? "Marked as paid." : status === "waived" ? "Marked as waived." : "Marked as due." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** Removes a record typed by mistake. Records are only notes the admin wrote here. */
export async function deleteFee(id: string): Promise<Result> {
  try {
    const { supabase } = await adminCtx();
    const { error } = await supabase.from("fee_records").delete().eq("id", id);
    if (error) return { error: missing(error.message) };
    revalidatePath("/admin/fees");
    return { ok: "Removed." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}
