"use server";

import { revalidatePath } from "next/cache";
import { cleanEmail, contactEmailOf, MIGRATION_HINT, missingColumn } from "@/lib/contact-email";
import { createAdminClient, createClient } from "@/lib/supabase/server";

type Result = { ok?: string; error?: string; value?: string };

function refresh() {
  for (const p of ["/account", "/student", "/teacher", "/pending", "/admin"]) revalidatePath(p);
}

/**
 * Save MY email for tasks and messages. Only the signed-in person, only their own row, only the
 * contact_email column (service role after the check, so nothing else in the profile can change).
 * Students and teachers who are approved or still waiting can do it; a declined account cannot.
 * From the reminder card ("reminder") the dashboard is not refreshed, so the card stays to show the
 * thank-you line; it is gone on the next visit (the dashboards are rendered fresh every time).
 */
export async function saveMyEmail(where: "account" | "reminder", _prev: unknown, formData: FormData): Promise<Result> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Please sign in again." };
  const value = String(formData.get("contact_email") ?? "").trim();
  const { data: p } = await supabase.from("profiles").select("status").eq("id", user.id).maybeSingle();
  if (!p || !["active", "pending"].includes(String(p.status))) return { error: "This account can't be changed.", value };
  const c = cleanEmail(value);
  if (c.error !== undefined) return { error: c.error, value };

  const admin = createAdminClient();
  const { data: cur, error: readErr } = await admin.from("profiles").select("contact_email").eq("id", user.id).maybeSingle();
  if (readErr) return { error: missingColumn(readErr.message) ? MIGRATION_HINT : "Could not save. Please try again later.", value };
  const before = (cur as { contact_email: string | null } | null)?.contact_email ?? null;
  if (!c.email && !before) return { error: "Please type your email address first.", value };
  if (c.email === before) return { ok: "That is already your email for tasks and messages.", value: c.email ?? "" };

  const { error } = await admin.from("profiles").update({ contact_email: c.email }).eq("id", user.id);
  if (error) return { error: missingColumn(error.message) && !/check/i.test(error.message) ? MIGRATION_HINT : "Could not save. Please check the address and try again.", value };
  if (where === "reminder") {
    if (c.email) return { ok: `Thank you! Tasks and messages will now come to ${c.email}. You can change it any time in My account.`, value: c.email };
  } else refresh();
  if (c.email) return { ok: `Saved. Tasks and messages will go to ${c.email}.`, value: c.email };
  const fallback = contactEmailOf(null, user.email);
  return {
    ok: fallback ? `Removed. Emails will go to your sign-in email, ${fallback}.` : "Removed. You have no email for tasks now, so you'll only see new tasks on your dashboard.",
    value: fallback ?? "",
  };
}
