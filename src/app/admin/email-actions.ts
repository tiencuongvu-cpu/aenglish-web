"use server";

/**
 * Admin email actions: answering Contact messages and the weekly story email.
 * Every action starts with adminCtx(). Emails go out ONLY when the admin presses Send.
 */
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { publishedPosts } from "@/lib/content/cache";
import { DEMO } from "@/lib/demo/mode";
import { firstName } from "@/lib/format";
import { mailReady, sendMail } from "@/lib/mail";
import { contactEmailFor } from "@/lib/contact-email";
import { draftStoryEmail, lessonFacts, lessonUrl, storyEmailMax, storyEmailPaceMs } from "@/lib/story-email";
import { fillName, storyEmailHtml, storyEmailText } from "@/lib/story-email-format";
import { storyAudience } from "@/lib/story-email-people";
import { createAdminClient, createClient } from "@/lib/supabase/server";

/** Signed in and the admin. */
async function adminCtx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("You are not signed in.");
  const { data: p } = await supabase.from("profiles").select("role, full_name").eq("id", user.id).single();
  if (p?.role !== "admin") throw new Error("Only the admin can do this.");
  return { supabase, userId: user.id, email: user.email ?? "", name: String(p.full_name ?? "") };
}

type Result = { ok?: string; error?: string };
const NO_MAIL = "Email is not set up on the server (SMTP_HOST, SMTP_USER, SMTP_PASS), so nothing was sent.";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Up to this many emails are sent while the admin waits; more are sent in the background. */
const INLINE_MAX = 20;

// ---------------------------------------------------------------- replies to Contact messages

/** Email the admin's (edited) reply to the person who wrote, then mark the message as done. */
export async function sendMessageReply(messageId: string, subject: string, body: string): Promise<Result> {
  const ctx = await adminCtx();
  const { data: m } = await ctx.supabase.from("messages").select("id, name, email").eq("id", messageId).maybeSingle();
  if (!m) return { error: "Message not found." };
  const sub = String(subject ?? "").replace(/\s+/g, " ").trim().slice(0, 200) || "Re: your message to Aenglish";
  const text = String(body ?? "").replace(/\r\n/g, "\n").trim().slice(0, 8000);
  if (text.length < 10) return { error: "Write the reply first." };
  if (/\[[^\]\n]{2,40}\]/.test(text)) return { error: "The reply still has a [placeholder] in square brackets. Fill it in or delete it first." };
  const to = String(m.email ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return { error: "This message has no valid email address to reply to." };
  if (DEMO) {
    await ctx.supabase.from("messages").update({ handled: true }).eq("id", messageId);
    revalidatePath("/admin", "layout");
    return { ok: `Demo mode: the reply would be emailed to ${to}. The message is marked as done.` };
  }
  if (!mailReady()) return { error: `${NO_MAIL} Use Copy and send it from your own email.` };
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;color:#1b1a2e">${text
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 12px;line-height:1.55">${esc(p).replace(/\n/g, "<br>")}</p>`)
    .join("")}</div>`;
  const r = await sendMail(to, sub, text, html, (await contactEmailFor(ctx.userId)) ?? undefined);
  if (!r.sent) return { error: r.reason };
  await ctx.supabase.from("messages").update({ handled: true }).eq("id", messageId);
  revalidatePath("/admin", "layout");
  return { ok: `Sent to ${to}. The message is marked as done.` };
}

// ---------------------------------------------------------------- weekly story email

async function lessonBySlug(slug: string) {
  return (await publishedPosts()).find((p) => p.slug === slug) ?? null;
}

/** "✨ Draft with AI": subject + body for the chosen lesson (or a ready-made one). */
export async function generateStoryEmail(slug: string): Promise<{ ai?: boolean; subject?: string; body?: string; error?: string }> {
  const ctx = await adminCtx();
  const post = await lessonBySlug(String(slug));
  if (!post) return { error: "Choose a published lesson first." };
  return draftStoryEmail(lessonFacts(post), ctx.name ? `Teacher ${firstName(ctx.name)}` : "Aenglish");
}

function check(subject: string, body: string) {
  const sub = String(subject ?? "").replace(/\s+/g, " ").trim().slice(0, 200);
  const text = String(body ?? "").replace(/\r\n/g, "\n").trim().slice(0, 10000);
  if (sub.length < 3) return { error: "Write a subject first." };
  if (text.length < 30) return { error: "Write the email first (or press Draft with AI)." };
  if (/\[[^\]\n]{2,40}\]/.test(text)) return { error: "The email still has a [placeholder] in square brackets. Fill it in or delete it first." };
  return { sub, text };
}

/** Send one copy to the admin's own address, with a sample name. */
export async function sendStoryTest(slug: string, subject: string, body: string): Promise<Result> {
  const ctx = await adminCtx();
  const post = await lessonBySlug(String(slug));
  if (!post) return { error: "Choose a published lesson first." };
  const c = check(subject, body);
  if ("error" in c) return { error: c.error };
  const me = await contactEmailFor(ctx.userId);
  if (!me) return { error: "Your account has no email address to send a test to. Add one in My account." };
  if (DEMO) return { ok: `Demo mode: a test would be emailed to ${me}.` };
  if (!mailReady()) return { error: NO_MAIL };
  const name = firstName(ctx.name);
  const r = await sendMail(me, `[Test] ${fillName(c.sub, name)}`, storyEmailText(c.text, name), storyEmailHtml(fillName(c.sub, name), c.text, name, lessonUrl(post.slug)));
  return r.sent ? { ok: `Test sent to ${me}. Check your inbox (and Spam).` } : { error: r.reason };
}

/**
 * Send the email to every student who opted in, one email each (never BCC), with a short pause
 * between emails. `expected` is the number the admin confirmed; if the list changed, nothing is sent.
 */
export async function sendStoryEmail(slug: string, subject: string, body: string, expected: number): Promise<Result> {
  const ctx = await adminCtx();
  const post = await lessonBySlug(String(slug));
  if (!post) return { error: "Choose a published lesson first." };
  const c = check(subject, body);
  if ("error" in c) return { error: c.error };
  const audience = await storyAudience();
  if (!audience.ready) return { error: audience.error ?? "Could not read who wants the email." };
  const list = audience.recipients;
  if (!list.length) return { error: "No student has turned on the weekly email yet (or none has a real email address)." };
  if (list.length !== Number(expected)) return { error: `The number of students changed: it is now ${list.length}. Reload the page, check, and press Send again.` };
  if (list.length > storyEmailMax()) return { error: `That is more than ${storyEmailMax()} emails (Gmail allows about 500 a day). Ask a developer to raise STORY_EMAIL_MAX or use a mailing service.` };

  const admin = createAdminClient();
  // A double press must not send twice.
  const since = new Date(Date.now() - 15 * 60_000).toISOString();
  const { data: recent } = await admin.from("story_emails").select("id").eq("slug", post.slug).gte("sent_at", since).limit(1);
  if (recent?.length) return { error: "This lesson's email was sent less than 15 minutes ago. It was not sent again." };

  if (!DEMO && !mailReady()) return { error: NO_MAIL };
  // The history row is written first (it also stops a second press) and gets the real count at the end.
  const { data: row, error } = await admin.from("story_emails").insert({ slug: post.slug, title: post.title.slice(0, 300), recipients: 0, sent_by: ctx.userId, sent_at: new Date().toISOString() }).select("id").single();
  if (error || !row) return { error: `Could not start: ${error?.message ?? "unknown error"}` };
  const rowId = String(row.id);

  const sendAll = async () => {
    let sent = 0;
    const pace = storyEmailPaceMs();
    for (const [i, r] of list.entries()) {
      if (DEMO) {
        sent++;
        continue;
      }
      if (i && pace) await sleep(pace);
      const name = firstName(r.name);
      const out = await sendMail(r.email, fillName(c.sub, name), storyEmailText(c.text, name), storyEmailHtml(fillName(c.sub, name), c.text, name, lessonUrl(post.slug)));
      if (out.sent) sent++;
    }
    // Nobody got it: take the row away again, so the history doesn't show it and it can be sent again.
    const { error: e } = sent ? await admin.from("story_emails").update({ recipients: sent }).eq("id", rowId) : await admin.from("story_emails").delete().eq("id", rowId);
    if (e) console.error("story_emails:", e.message);
    return sent;
  };

  // A big list is sent after the answer, so the page doesn't time out; the history shows the result.
  if (list.length > INLINE_MAX) {
    after(() => sendAll().catch((e) => console.error("story email:", (e as Error).message)));
    const minutes = Math.max(1, Math.ceil((list.length * (storyEmailPaceMs() + 1500)) / 60_000));
    return { ok: `Sending to ${list.length} students now, one by one (about ${minutes} minute${minutes === 1 ? "" : "s"}). Reload this page later: the history shows how many were sent.` };
  }
  const sent = await sendAll();
  revalidatePath("/admin/email");
  if (!sent) return { error: "The email server refused the messages. Check the SMTP settings." };
  const failed = list.length - sent;
  return { ok: `${DEMO ? "Demo mode (nothing really sent): " : ""}Sent to ${sent} student${sent === 1 ? "" : "s"}.${failed ? ` ${failed} could not be sent.` : ""}` };
}
