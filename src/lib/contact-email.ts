/**
 * "Email for tasks and messages" (server only).
 *
 * Every class email (task notices, reminders, feedback, the weekly story, approval notes) goes to
 * ONE address per person, worked out here:
 *   1. profiles.contact_email, if the person (or their teacher, or the admin) saved one;
 *   2. else the real address they signed up with (on either platform, see school-accounts.ts);
 *   3. else nothing (username accounts: <username>@STUDENT_EMAIL_DOMAIN is not a real mailbox).
 * contact_email never changes how anyone signs in.
 */
import { isInternal, realAuthEmail } from "@/lib/school-accounts";
import { createAdminClient } from "@/lib/supabase/server";

const STUDENT_DOMAIN = (process.env.STUDENT_EMAIL_DOMAIN || "students.aenglish.online").toLowerCase();

/** A real mailbox: not empty and not the internal address of a username account. */
export const isRealEmail = (email: string | null | undefined) => !!email && email.includes("@") && !email.toLowerCase().endsWith(`@${STUDENT_DOMAIN}`);

const PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Checks a typed address. Empty means "no address" (email: null).
 * Same rule as the database check: at most 254 characters, lower case, something@something.something.
 */
export function cleanEmail(raw: unknown): { email: string | null; error?: undefined } | { email?: undefined; error: string } {
  const v = String(raw ?? "").trim().toLowerCase();
  if (!v) return { email: null };
  if (v.length > 254) return { error: "That email address is too long." };
  if (!PATTERN.test(v)) return { error: `"${v.slice(0, 80)}" is not a valid email address. It should look like name@example.com.` };
  if (v.endsWith(`@${STUDENT_DOMAIN}`) || isInternal(v)) return { error: "That is the website's internal sign-in address, not a real mailbox. Please type an email address you can open." };
  return { email: v };
}

/** The address to send to: the saved contact email, else a real sign-in email, else null. */
export function contactEmailOf(profile: { contact_email?: string | null } | null | undefined, authEmail: string | null | undefined): string | null {
  const own = profile?.contact_email?.trim();
  if (own) return own;
  const signIn = realAuthEmail(authEmail);
  return isRealEmail(signIn) ? signIn.toLowerCase() : null;
}

export type EmailInfo = { email: string | null; source: "contact" | "signin" | null };

/** True when a database error means migration 010 section 6 (profiles.contact_email) has not been run. */
export const missingColumn = (message: string | undefined) => /contact_email/.test(message ?? "");
export const MIGRATION_HINT = "Saving an email needs the database update first: run supabase/migrations/010-engagement.sql in Supabase.";

/**
 * Where each person's emails go, for many people at once (service role; call only after checking
 * the caller may email these people). One query for the saved addresses; the sign-in email is read
 * only for people without one, a few at a time.
 */
export async function loadContactEmails(ids: string[]): Promise<Map<string, EmailInfo>> {
  const unique = [...new Set(ids.filter(Boolean))];
  const out = new Map<string, EmailInfo>();
  if (!unique.length) return out;
  const admin = createAdminClient();
  const saved = new Map<string, string>();
  for (let i = 0; i < unique.length; i += 100) {
    const { data, error } = await admin.from("profiles").select("id, contact_email").in("id", unique.slice(i, i + 100));
    if (error) {
      // Before the migration there is no contact_email column: fall back to sign-in emails only.
      if (!missingColumn(error.message)) console.error("contact emails:", error.message);
      break;
    }
    for (const r of (data ?? []) as { id: string; contact_email: string | null }[]) if (r.contact_email) saved.set(r.id, r.contact_email);
  }
  const rest: string[] = [];
  for (const id of unique) {
    const e = saved.get(id);
    if (e) out.set(id, { email: e, source: "contact" });
    else rest.push(id);
  }
  for (let i = 0; i < rest.length; i += 10) {
    await Promise.all(
      rest.slice(i, i + 10).map(async (id) => {
        const { data } = await admin.auth.admin.getUserById(id);
        const e = contactEmailOf(null, data?.user?.email);
        out.set(id, e ? { email: e, source: "signin" } : { email: null, source: null });
      }),
    );
  }
  return out;
}

/** Only the people who have an address: id -> email. */
export async function contactEmails(ids: string[]): Promise<Map<string, string>> {
  const all = await loadContactEmails(ids);
  const out = new Map<string, string>();
  for (const [id, info] of all) if (info.email) out.set(id, info.email);
  return out;
}

/** One person's address (for example a teacher's reply-to, or the student in an approval note). */
export async function contactEmailFor(id: string): Promise<string | null> {
  return (await loadContactEmails([id])).get(id)?.email ?? null;
}

/** "Lan, Minh and 3 more" */
export function nameList(names: string[], max = 5) {
  const n = names.filter(Boolean);
  if (n.length <= max) return n.length > 1 ? `${n.slice(0, -1).join(", ")} and ${n[n.length - 1]}` : (n[0] ?? "");
  return `${n.slice(0, max).join(", ")} and ${n.length - max} more`;
}
