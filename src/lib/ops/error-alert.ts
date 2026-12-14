/**
 * Email the site owner when a page or server action crashes on the live site (free: uses the site's own SMTP).
 * Sends to ERROR_ALERT_EMAIL, or APPROVAL_EMAIL when that is not set. Never more than one email per kind of
 * error per hour and 12 a day, so a broken page can't flood the inbox. Nothing is sent in demo mode or without SMTP.
 */
import { approvalEmail, mailReady, sendMail } from "@/lib/mail";

const HOUR = 3_600_000;
const seen = new Map<string, number>();
let day = "";
let sentToday = 0;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
// Keep secrets out of the email, in case an error message quotes a key or a password.
const scrub = (s: string) => s.replace(/(eyJ[\w-]{10,}\.[\w-]+\.[\w-]+)|((?:key|token|secret|pass(?:word)?)=?[:=]\s*\S+)/gi, "[hidden]");

export type ErrorInfo = { message: string; stack?: string; digest?: string; path: string; method: string; routePath?: string; routeType?: string };

export function shouldSend(key: string, now = Date.now()) {
  const today = new Date(now + 7 * HOUR).toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    sentToday = 0;
  }
  const last = seen.get(key);
  if (last && now - last < HOUR) return false;
  if (sentToday >= 12) return false;
  seen.set(key, now);
  sentToday++;
  if (seen.size > 500) seen.clear();
  return true;
}

export async function sendErrorAlert(e: ErrorInfo) {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "1" || !mailReady()) return;
  const to = (process.env.ERROR_ALERT_EMAIL || approvalEmail()).trim();
  if (!to) return;
  const message = scrub(e.message || "Unknown error").slice(0, 500);
  if (!shouldSend(`${e.routePath ?? e.path}|${message.slice(0, 120)}`)) return;
  const stack = scrub(e.stack ?? "").split("\n").slice(0, 8).join("\n");
  const when = new Date().toLocaleString("en-GB", { timeZone: "Asia/Ho_Chi_Minh" });
  const lines = [
    `A page on aenglish.online had an error at ${when} (Vietnam time).`,
    `Page: ${e.method} ${e.path}`,
    e.routePath ? `Route: ${e.routePath} (${e.routeType ?? "page"})` : "",
    `Error: ${message}`,
    e.digest ? `Code: ${e.digest}` : "",
    "",
    "Students may have seen the 'Something went wrong' page. You get at most one email an hour about the same error.",
  ].filter((l, i) => l || i === 5);
  const text = `${lines.join("\n")}\n\n${stack}`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:640px;color:#1b1a2e"><p style="font-weight:bold">A* English: site error</p>${lines.map((l) => `<p style="margin:4px 0">${esc(l)}</p>`).join("")}${stack ? `<pre style="font-size:12px;background:#f5f5f8;padding:12px;border-radius:8px;white-space:pre-wrap">${esc(stack)}</pre>` : ""}</div>`;
  await sendMail(to, `Site error: ${e.routePath ?? e.path}`.slice(0, 120), text, html);
}
