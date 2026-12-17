"use server";

/**
 * Free trial lesson requests (migration 013). Saved as a contact message with topic 'trial', so the
 * admin sees them in Admin > Messages, and emailed to the teacher when email is set up.
 */
import { DEMO } from "@/lib/demo/mode";
import { approvalEmail, mailReady, sendMail } from "@/lib/mail";
import { createAdminClient } from "@/lib/supabase/server";
import { allowForm, HOUR } from "@/lib/ops/rate-limit";
import { TRIAL_GOALS, TRIAL_LEVELS, TRIAL_WHO } from "@/lib/trial";

export type TrialState = { error?: string; ok?: string } | undefined;


const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online").replace(/\/$/, "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function requestTrial(_prev: TrialState, formData: FormData): Promise<TrialState> {
  const get = (k: string, max = 200) => String(formData.get(k) ?? "").trim().slice(0, max);
  if (get("website")) return { ok: "Thank you! We will be in touch soon." };
  const name = get("name", 120);
  const email = get("email");
  const phone = get("phone", 40).replace(/[^\d+()\s.-]/g, "");
  const who = TRIAL_WHO.find(([v]) => v === get("who"))?.[1] ?? "Me";
  const learner = who === "My child" ? get("learner", 120) : "";
  const age = who === "My child" ? get("age", 3).replace(/\D/g, "") : "";
  const level = (TRIAL_LEVELS as readonly string[]).includes(get("level")) ? get("level") : "Not sure";
  const goal = TRIAL_GOALS.find(([v]) => v === get("goal"))?.[1] ?? "General English";
  const band = goal === "Academic IELTS" ? get("band", 4).replace(/[^\d.]/g, "") : "";
  const times = get("times", 300);
  const note = get("note", 1500);

  if (!name || !email) return { error: "Please write your name and email so we can reply." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Please check your email address." };
  if (!times) return { error: "Tell us when you are free for the trial lesson (days and times)." };
  if (who === "My child" && !learner) return { error: "Please write your child's name." };

  const lines = [
    `Free trial lesson for: ${who === "My child" ? `${learner}${age ? ` (age ${age})` : ""}, child of ${name}` : name}`,
    `Level: ${level}`,
    `Goal: ${goal}${band ? `, target band ${band}` : ""}`,
    `Free times: ${times}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    ...(note ? ["", note] : []),
  ];
  const body = lines.join("\n");

  if (DEMO) return { ok: "Thank you! (Demo mode: requests are not saved.)" };

  if (!(await allowForm("trial", 5, HOUR))) return { error: "You have sent several requests already. Please try again in an hour, or email us." };
  // Saved by the server after the checks above; visitors can no longer write to the table directly (migration 018).
  const supabase = createAdminClient();
  const { error } = await supabase.from("messages").insert({
    name,
    email,
    topic: "trial",
    body,
    phone: phone || null,
    details: { who, learner: learner || null, age: age || null, level, goal, band: band || null, times },
  });
  if (error) {
    // Before migration 013 the table has no trial topic, phone or details: save it as a course message.
    const again = await supabase.from("messages").insert({ name, email, topic: "course", body: `[Free trial lesson request]\n${body}` });
    if (again.error) return { error: "Sorry, we could not send your request. Please try again or email us." };
  }

  if (mailReady() && approvalEmail()) {
    const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#fbf7ee;border:2px solid #1b1a2e;border-radius:16px;color:#1b1a2e">
<p style="font-weight:bold;font-size:18px;margin:0 0 12px">Aenglish</p><h1 style="font-size:22px;margin:0 0 12px">New free trial lesson request</h1>
<p style="white-space:pre-wrap">${esc(body)}</p><p>Email: ${esc(email)}</p>
<p style="margin:24px 0"><a href="${SITE}/admin/messages" style="background:#4f46e5;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:bold">Open in Admin</a></p></div>`;
    await sendMail(approvalEmail(), `Free trial lesson request: ${who === "My child" ? learner : name}`, `${body}\nEmail: ${email}\n\n${SITE}/admin/messages`, html, email);
  }
  return { ok: `Thank you, ${name.split(" ").pop()}! We will email ${email} within one working day to book a time.` };
}
