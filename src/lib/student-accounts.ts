import { createAdminClient } from "@/lib/supabase/server";

/**
 * A student who already signs in with this email (their own account) must not get a second,
 * username account: the teacher's tasks would go to the account they never use (W501, 14 Dec 2026).
 * Returns that account, unless it is the username account being added.
 */
export async function emailAccount(email: string, username: string): Promise<{ id: string; full_name: string } | null> {
  const admin = createAdminClient();
  let id: string | null = null;
  try {
    const { data } = await admin.rpc("auth_user_id_by_email", { e: email });
    id = (data as string | null) ?? null;
  } catch {
    id = null; // the lookup is a safety net; never block adding a student because of it
  }
  if (!id) return null;
  const { data: p } = await admin.from("profiles").select("id, full_name, username, role").eq("id", id).maybeSingle();
  if (!p || p.role !== "student" || (p.username && p.username === username.toLowerCase())) return null;
  return { id: p.id as string, full_name: String(p.full_name ?? "").trim() || "This student" };
}
export const twoAccounts = (name: string, email: string) =>
  `${name} already has an account that signs in with ${email}. Add that account under "Pick from your students" (it shows as "email sign-in") instead of making a second one, so your tasks reach the account they use.`;

