/**
 * Parent details for paid classes (Vu, 17 Dec 2026; migration 027).
 * A student in a paid class (a class with a fee, or a course class) gives a date of birth.
 * Under 18, a parent's name, email and mobile are required before the class pages open.
 */
import type { SupabaseClient } from "@supabase/supabase-js";

export type ParentFields = {
  birth_date: string | null;
  parent_name: string | null;
  parent_email: string | null;
  parent_phone: string | null;
};

/** Age in whole years on today's date in Vietnam. */
export function ageOn(birth: string, now = Date.now()): number {
  const today = new Date(now + 7 * 3600_000).toISOString().slice(0, 10);
  const [y, m, d] = birth.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  return ty - y - (tm < m || (tm === m && td < d) ? 1 : 0);
}

/** Vietnamese mobile to 10 digits (0xxxxxxxxx), or null if it isn't one. */
export function normalizePhone(raw: string): string | null {
  let p = raw.replace(/[\s.\-()]/g, "");
  if (p.startsWith("+84")) p = `0${p.slice(3)}`;
  else if (p.startsWith("84") && p.length === 11) p = `0${p.slice(2)}`;
  return /^0(3|5|7|8|9)\d{8}$/.test(p) ? p : null;
}

export function showPhone(p: string | null | undefined) {
  return p && p.length === 10 ? `${p.slice(0, 4)} ${p.slice(4, 7)} ${p.slice(7)}` : (p ?? "");
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ParentState = {
  /** In at least one paid class. */
  paid: boolean;
  age: number | null;
  /** Under 18 or no date of birth yet, in a paid class: the form must be filled first. */
  required: boolean;
  /** Everything the rules ask for is there. */
  complete: boolean;
};

export function parentState(p: ParentFields | null, paid: boolean): ParentState {
  const age = p?.birth_date ? ageOn(p.birth_date) : null;
  const parentOk = !!(p?.parent_name && p?.parent_email && p?.parent_phone);
  const complete = age !== null && (age >= 18 || parentOk);
  return { paid, age, required: paid && !complete, complete };
}

/** Ids of the student's classes that are paid: a fee is set, or it is a course class. */
export async function paidClassIds(db: SupabaseClient, studentId: string): Promise<string[]> {
  const { data: mem } = await db.from("class_members").select("class_id").eq("student_id", studentId);
  const ids = ((mem ?? []) as { class_id: string }[]).map((m) => m.class_id);
  if (!ids.length) return [];
  const { data: cls } = await db.from("classes").select("id, fee_amount, course").in("id", ids);
  return ((cls ?? []) as { id: string; fee_amount: number | null; course: string | null }[]).filter((c) => (c.fee_amount ?? 0) > 0 || !!c.course).map((c) => c.id);
}

/** The student's parent details and whether they still need filling in. Never throws (before migration 027 it reports nothing needed). */
export async function loadParentState(db: SupabaseClient, studentId: string): Promise<{ fields: ParentFields | null; state: ParentState; paidIds: string[] }> {
  const [paidIds, { data, error }] = await Promise.all([paidClassIds(db, studentId), db.from("profiles").select("birth_date, parent_name, parent_email, parent_phone").eq("id", studentId).maybeSingle()]);
  if (error) return { fields: null, state: { paid: paidIds.length > 0, age: null, required: false, complete: false }, paidIds };
  const fields = data as ParentFields | null;
  return { fields, state: parentState(fields, paidIds.length > 0), paidIds };
}

/** For class pages: true when this paid class must wait for the parent details. */
export async function parentGate(db: SupabaseClient, studentId: string, classId: string): Promise<boolean> {
  const { state, paidIds } = await loadParentState(db, studentId);
  return state.required && paidIds.includes(classId);
}

export const PARENT_GATE_URL = "/student?details=1#parent-details";

/** Checks the student's form. Returns the values to save, or an error in English and Vietnamese. */
export function checkParentForm(
  f: { birth: string; name: string; email: string; phone: string },
  ownEmail: string | null,
  now = Date.now(),
): { error: string } | { ok: ParentFields } {
  const birth = f.birth.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birth) || Number.isNaN(Date.parse(birth))) return { error: "Please enter your date of birth. / Vui lòng nhập ngày sinh của bạn." };
  const age = ageOn(birth, now);
  if (birth < "1920-01-01" || age < 4) return { error: "Please check your date of birth. / Vui lòng kiểm tra lại ngày sinh." };
  const name = f.name.replace(/\s+/g, " ").trim().slice(0, 120);
  const email = f.email.trim().toLowerCase();
  const phoneRaw = f.phone.trim();
  if (age < 18 && (!name || !email || !phoneRaw))
    return { error: "You are under 18, so your parent's name, email and mobile are all needed. / Bạn dưới 18 tuổi nên cần đủ họ tên, email và số điện thoại của phụ huynh." };
  if (name && name.length < 2) return { error: "Please write your parent's full name. / Vui lòng ghi đủ họ tên phụ huynh." };
  if (email && (email.length > 254 || !EMAIL_RE.test(email))) return { error: "Please check your parent's email address. / Vui lòng kiểm tra lại email của phụ huynh." };
  const phone = phoneRaw ? normalizePhone(phoneRaw) : null;
  if (phoneRaw && !phone) return { error: "Please enter a Vietnamese mobile number, for example 0912 345 678. / Vui lòng nhập số di động Việt Nam, ví dụ 0912 345 678." };
  if (email && ownEmail && email === ownEmail.toLowerCase()) return { error: "This is your own email. Please give your parent's email. / Đây là email của bạn. Vui lòng nhập email của phụ huynh." };
  return { ok: { birth_date: birth, parent_name: name || null, parent_email: email || null, parent_phone: phone } };
}
