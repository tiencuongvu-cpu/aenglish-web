"use server";

/**
 * Aenglish points actions (migration 020). Every action uses the signed-in user's own database client:
 * the database functions and Row Level Security decide what is allowed (a student spends only their own
 * points on their own unpaid bill; a teacher awards only students they teach, 1–100 points at a time).
 */
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { MAX_AWARD } from "@/lib/points";
import { vnd } from "@/lib/fees";

type Result = { ok?: string; error?: string };
const NOT_ON = "Aenglish points need the database update first (update 020). Ask the admin to run it.";
const friendly = (m: string) =>
  /points_ledger|student_points|redeem_points|set_points_board|points_board|function .* does not exist|schema cache/i.test(m) ? NOT_ON : /row-level security|permission/i.test(m) ? "You can only give points to students in your own classes." : m;

async function me() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  return { supabase, uid: user.id };
}

/** A student joins or leaves the public points board (only their given name is ever shown). */
export async function setBoardVisible(show: boolean): Promise<Result> {
  try {
    const { supabase } = await me();
    const { error } = await supabase.rpc("set_points_board", { show });
    if (error) return { error: friendly(error.message) };
    revalidatePath("/points");
    revalidatePath("/student");
    return { ok: show ? "You are on the points board." : "You are off the points board. Your points still count." };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** A student uses their points on one of their own unpaid bills. */
export async function spendPointsOnBill(feeId: string): Promise<Result> {
  try {
    const { supabase } = await me();
    const { data, error } = await supabase.rpc("redeem_points", { fid: feeId });
    if (error) return { error: friendly(error.message) };
    const r = (Array.isArray(data) ? data[0] : data) as { percent: number; points_used: number; off_amount: number; new_amount: number } | null;
    revalidatePath("/student");
    revalidatePath("/points");
    revalidatePath("/admin/fees");
    revalidatePath("/teacher/fees");
    if (!r) return { ok: "Points used." };
    return { ok: `${r.percent}% off: ${vnd(r.off_amount)} taken off for ${r.points_used} points. You now owe ${vnd(r.new_amount)}.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}

/** A teacher (or the admin) gives a student extra points for great work, effort or helping others. */
export async function awardPoints(studentId: string, form: FormData): Promise<Result> {
  try {
    const { supabase, uid } = await me();
    const points = Math.round(Number(form.get("points")));
    const reason = String(form.get("reason") ?? "").trim().slice(0, 200);
    if (!Number.isFinite(points) || points < 1 || points > MAX_AWARD) return { error: `Give between 1 and ${MAX_AWARD} points.` };
    if (!reason) return { error: "Write a short reason. The student sees it." };
    const { error } = await supabase.from("points_ledger").insert({ student_id: studentId, points, kind: "award", reason, created_by: uid });
    if (error) return { error: friendly(error.message) };
    revalidatePath(`/teacher/students/${studentId}`);
    revalidatePath("/student");
    revalidatePath("/points");
    return { ok: `${points} points given.` };
  } catch (e) {
    return { error: (e as Error).message };
  }
}
