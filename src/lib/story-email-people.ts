/**
 * Who gets the weekly story email (server only, service role; call only after an admin check).
 * Active students with email_prefs.weekly = true and a real email address.
 */
import { createAdminClient } from "@/lib/supabase/server";
import { isRealEmail } from "./story-email";

export type Recipient = { id: string; name: string; email: string };
export type Audience = { ready: boolean; optedIn: number; noEmail: number; recipients: Recipient[]; error?: string };

export async function storyAudience(): Promise<Audience> {
  const admin = createAdminClient();
  const { data: prefs, error } = await admin.from("email_prefs").select("student_id").eq("weekly", true);
  if (error) return { ready: false, optedIn: 0, noEmail: 0, recipients: [], error: /email_prefs/.test(error.message) ? "Run supabase/migrations/010-engagement.sql in Supabase first." : error.message };
  const ids = [...new Set((prefs ?? []).map((p) => String(p.student_id)))];
  if (!ids.length) return { ready: true, optedIn: 0, noEmail: 0, recipients: [] };
  const { data: people } = await admin.from("profiles").select("id, full_name, role, status").in("id", ids);
  const active = ((people ?? []) as { id: string; full_name: string; role: string; status: string }[]).filter((p) => p.role === "student" && p.status === "active");
  const recipients: Recipient[] = [];
  // Profiles have no email column: read each account's email, a few at a time.
  for (let i = 0; i < active.length; i += 10) {
    const batch = await Promise.all(
      active.slice(i, i + 10).map(async (p) => {
        const { data } = await admin.auth.admin.getUserById(p.id);
        const email = data?.user?.email ?? "";
        return isRealEmail(email) ? { id: p.id, name: String(p.full_name ?? ""), email } : null;
      }),
    );
    recipients.push(...batch.filter((r): r is Recipient => r !== null));
  }
  return { ready: true, optedIn: active.length, noEmail: active.length - recipients.length, recipients };
}
