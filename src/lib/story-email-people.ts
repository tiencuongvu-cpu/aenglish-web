/**
 * Who gets the weekly story email (server only, service role; call only after an admin check).
 * Active students with email_prefs.weekly = true and an email for tasks and messages
 * (their saved contact email, else a real sign-in email: see src/lib/contact-email.ts).
 */
import { createAdminClient } from "@/lib/supabase/server";
import { contactEmails } from "./contact-email";

export type Recipient = { id: string; name: string; email: string };
export type Audience = { ready: boolean; optedIn: number; noEmail: number; recipients: Recipient[]; error?: string };

export async function storyAudience(): Promise<Audience> {
  const admin = createAdminClient();
  const { data: prefs, error } = await admin.from("email_prefs").select("student_id").eq("weekly", true);
  if (error) return { ready: false, optedIn: 0, noEmail: 0, recipients: [], error: /email_prefs/.test(error.message) ? "Run supabase/migrations/010-engagement.sql in Supabase first." : error.message };
  const ids = [...new Set((prefs ?? []).map((p) => String(p.student_id)))];
  if (!ids.length) return { ready: true, optedIn: 0, noEmail: 0, recipients: [] };
  const { data: people } = await admin.from("profiles").select("id, full_name, role, status, is_test").in("id", ids);
  // Test accounts never get the weekly email.
  const active = ((people ?? []) as { id: string; full_name: string; role: string; status: string; is_test?: boolean }[]).filter((p) => p.role === "student" && p.status === "active" && !p.is_test);
  const emails = await contactEmails(active.map((p) => p.id));
  const recipients: Recipient[] = active.filter((p) => emails.has(p.id)).map((p) => ({ id: p.id, name: String(p.full_name ?? ""), email: emails.get(p.id)! }));
  return { ready: true, optedIn: active.length, noEmail: active.length - recipients.length, recipients };
}
