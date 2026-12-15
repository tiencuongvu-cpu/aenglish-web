/** Server-side loading of fee data (migration 017). Row Level Security decides which rows each person sees. */
import type { createClient } from "@/lib/supabase/server";
import type { Bill, Discount, Payment } from "@/lib/fees";

type Supa = Awaited<ReturnType<typeof createClient>>;

export type FeeData = { enabled: boolean; bills: Bill[]; payments: Payment[]; discounts: Discount[] };

/** Bills (newest first), their payments and discounts. enabled = false until database update 017 has been run. */
export async function loadFees(supabase: Supa, opts: { classIds?: string[]; studentId?: string } = {}): Promise<FeeData> {
  if (opts.classIds && !opts.classIds.length) return { enabled: true, bills: [], payments: [], discounts: [] };
  let bq = supabase.from("fee_records").select("*").order("created_at", { ascending: false }).limit(5000);
  let dq = supabase.from("fee_discounts").select("class_id, student_id, kind, value, reason");
  if (opts.classIds) {
    bq = bq.in("class_id", opts.classIds);
    dq = dq.in("class_id", opts.classIds);
  }
  if (opts.studentId) {
    bq = bq.eq("student_id", opts.studentId);
    dq = dq.eq("student_id", opts.studentId);
  }
  const [{ data: bills, error: bErr }, { data: discounts, error: dErr }] = await Promise.all([bq, dq]);
  if (bErr) return { enabled: false, bills: [], payments: [], discounts: [] };
  const list = (bills ?? []) as Bill[];
  if (dErr) return { enabled: false, bills: list, payments: [], discounts: [] };
  const payments: Payment[] = [];
  const ids = list.map((b) => b.id);
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await supabase.from("fee_payments").select("id, fee_id, amount, paid_on, method, note, created_at").in("fee_id", ids.slice(i, i + 200));
    if (error) return { enabled: false, bills: list, payments: [], discounts: [] };
    payments.push(...((data ?? []) as Payment[]));
  }
  return { enabled: true, bills: list, payments, discounts: (discounts ?? []) as Discount[] };
}
