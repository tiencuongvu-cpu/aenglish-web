"use server";

import { revalidatePath } from "next/cache";
import { contactEmailFor } from "@/lib/contact-email";
import { DEMO } from "@/lib/demo/mode";
import { mailReady, sendMail } from "@/lib/mail";
import { normalizeNotices, runNotices, sampleNotices } from "@/lib/notices";
import { createClient } from "@/lib/supabase/server";

type Result = { ok?: string; error?: string } | undefined;

async function admin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  return me?.role === "admin" ? { supabase, userId: user.id } : null;
}

/** Admin > Email notices: the main switch, which kinds, parent copies and how many days before a fee. */
export async function saveNotices(_prev: Result, formData: FormData): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can change email notices." };
  const on = (k: string) => formData.get(k) === "on";
  const value = normalizeNotices({
    enabled: on("enabled"),
    homework: on("homework"),
    fees: on("fees"),
    reports: on("reports"),
    classes: on("classes"),
    parents: on("parents"),
    feeDaysBefore: Number(formData.get("feeDaysBefore")),
  });
  const { error } = await ctx.supabase.from("site_settings").upsert({ key: "notices", value, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) return { error: error.message };
  revalidatePath("/admin/notices");
  return { ok: value.enabled ? "Saved. Notices go out once an hour between 8 AM and 8 PM." : "Saved. Automatic notices are off." };
}

/** "Send a test to me" (one sample of every notice to the admin) or "Send due notices now". */
export async function noticeAction(_prev: Result, formData: FormData): Promise<Result> {
  const ctx = await admin();
  if (!ctx) return { error: "Only the admin can do this." };
  if (formData.get("do") === "test") {
    const to = await contactEmailFor(ctx.userId);
    if (!to) return { error: "Add your own email in My account first, so the test has somewhere to go." };
    if (DEMO || !mailReady()) return { ok: `${DEMO ? "Demo mode" : "Email is not set up on the server"}: 6 sample emails would go to ${to}.` };
    let n = 0;
    for (const m of sampleNotices()) {
      const r = await sendMail(to, `[Test] ${m.subject}`, m.text, m.html);
      if (r.sent) n++;
    }
    return n ? { ok: `Sent ${n} sample emails to ${to}. They use a made-up student.` } : { error: "The email server did not send the samples. Please try again later." };
  }
  const r = await runNotices();
  revalidatePath("/admin/notices");
  if (r.error) return { error: r.error };
  return { ok: `Done: ${r.sent} sent${r.failed ? `, ${r.failed} could not be sent` : ""}${r.skipped ? `, ${r.skipped} skipped` : ""}.` };
}
