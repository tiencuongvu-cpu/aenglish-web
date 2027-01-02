"use server";

/**
 * Self-service password reset (Vu, 14 Dec 2026). Works for username students too: the link goes to
 * the account's email for tasks and messages (contact_email, else a real sign-in email). The answer
 * is the same whether or not an account matched, so nobody can use this page to find accounts.
 */
import { redirect } from "next/navigation";
import { adsatReset, BRAND } from "@/lib/andsat/mail";
import { contactEmailOf } from "@/lib/contact-email";
import { DEMO } from "@/lib/demo/mode";
import { mailReady, sendMail } from "@/lib/mail";
import { adsatLogin } from "@/lib/school-accounts";
import { belongs, type School } from "@/lib/school";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import { adsatHome } from "@/lib/andsat/site";
import { getSessionProfile, homeFor } from "@/lib/auth";
import { allowForm, HOUR } from "@/lib/ops/rate-limit";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online").replace(/\/$/, "");
const PER_HOUR = 3;
const SAME =
  "If that matches an account with an email, we have sent it a link to set a new password. The link works once, within one hour. No email? Check your spam folder, or ask your teacher to set a new password for you.";
type Who = { role: string; school?: School | null };
type Result = { ok?: string; error?: string; go?: string } | undefined;

const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

/** Each platform finds only its own accounts (the admin belongs to both), so one email can have two passwords. */
async function findAccount(v: string, school: School): Promise<string | null> {
  const admin = createAdminClient();
  if (!v.includes("@")) {
    const { data } = await admin.from("profiles").select("*").eq("username", v).maybeSingle();
    return data && belongs(data as Who, school) ? (data.id as string) : null;
  }
  const signIn = async (e: string) => {
    const { data: id } = await admin.rpc("auth_user_id_by_email", { e });
    if (!id) return null;
    const { data } = await admin.from("profiles").select("*").eq("id", id as string).maybeSingle();
    return data && belongs(data as Who, school) ? (id as string) : null;
  };
  // An ADSAT sign-up with exactly this email comes first.
  if (school === "adsat") {
    const own = await signIn(adsatLogin(v));
    if (own) return own;
  }
  const { data: byContact } = await admin.from("profiles").select("*").eq("contact_email", v).limit(20);
  const hit = (byContact ?? []).find((p) => belongs(p as Who, school));
  return hit ? (hit.id as string) : signIn(v);
}

export async function requestPasswordReset(_prev: unknown, formData: FormData): Promise<Result> {
  const v = String(formData.get("login") ?? "").trim().toLowerCase().slice(0, 254);
  const asked = formData.get("site") === "andsat";
  if (!v) return { error: "Type your email or username." };
  if (DEMO) return { ok: `Demo mode: no email is sent. ${SAME}` };
  // Per visitor as well as per account (below), so nobody can use this form to send lots of emails.
  if (!(await allowForm("reset", 10, HOUR))) return { ok: SAME };
  try {
    const id = await findAccount(v, asked ? "adsat" : "aenglish");
    if (!id) return { ok: SAME };
    const admin = createAdminClient();
    const since = new Date(Date.now() - 3600_000).toISOString();
    const { count } = await admin.from("password_reset_log").select("id", { count: "exact", head: true }).eq("user_id", id).gte("sent_at", since);
    if ((count ?? 0) >= PER_HOUR) return { ok: SAME };
    const [{ data: u }, { data: p }] = await Promise.all([admin.auth.admin.getUserById(id), admin.from("profiles").select("*").eq("id", id).maybeSingle()]);
    const dsat = asked;
    const authEmail = u?.user?.email ?? null;
    const to = contactEmailOf(p as { contact_email?: string | null } | null, authEmail);
    if (!authEmail || !to || !mailReady()) return { ok: SAME };
    const { data: link, error } = await admin.auth.admin.generateLink({ type: "recovery", email: authEmail });
    const token = link?.properties?.hashed_token;
    if (error || !token) return { ok: SAME };
    const url = `${SITE}/auth/confirm?token_hash=${encodeURIComponent(token)}&type=recovery${dsat ? "&site=andsat" : ""}`;
    const name = String(p?.full_name ?? "").trim().split(/\s+/).pop() || "there";
    const who = p?.username ? ` (username ${p.username})` : "";
    const text = `Hi ${name},\n\nSomeone asked to set a new password for your Aenglish account${who}. To do it, open this link within one hour:\n${url}\n\nIf it wasn't you, you can ignore this email: your password stays the same.\n\nAenglish`;
    const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;line-height:1.6;color:#1c1917"><p>Hi ${esc(name)},</p><p>Someone asked to set a new password for your Aenglish account${esc(who)}. To do it, press the button within one hour.</p><p><a href="${url}" style="display:inline-block;background:#1c1917;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:bold">Set a new password</a></p><p>If it wasn't you, you can ignore this email: your password stays the same.</p><p style="color:#78716c;font-size:12px">Aenglish</p></div>`;
    const vi = dsat ? adsatReset(String(p?.full_name ?? ""), (p?.username as string | null) ?? null, url) : null;
    const r = vi ? await sendMail(to, vi.subject, vi.text, vi.html, undefined, BRAND) : await sendMail(to, "Set a new password for Aenglish", text, html);
    if (r.sent) await admin.from("password_reset_log").insert({ user_id: id });
  } catch (e) {
    console.error("password reset:", e instanceof Error ? e.message : e);
  }
  return { ok: SAME };
}

export async function setNewPassword(_prev: unknown, formData: FormData): Promise<Result> {
  const { user, profile } = await getSessionProfile();
  if (!user || !profile) return { error: "This link has expired. Ask for a new one on the Forgot password page." };
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) return { error: "Use at least 8 characters." };
  if (password !== String(formData.get("confirm") ?? "")) return { error: "The two passwords are not the same." };
  if (DEMO) return { ok: "Demo mode: the password would be changed now." };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: /same/i.test(error.message) ? "That is your old password. Please choose a new one." : "The password could not be changed. Ask for a new link and try again." };
  if (formData.get("site") === "andsat") return { go: adsatHome(profile) };
  redirect(`${homeFor(profile)}?password=changed`);
}
