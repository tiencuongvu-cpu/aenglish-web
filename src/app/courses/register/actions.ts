"use server";

/**
 * Course registrations: saved as a contact message (topic 'course'), so the admin (cô An) sees them in
 * Admin > Messages, and emailed when email is set up. No payment here: the school confirms the place,
 * class times and fee by email, then the student gets a class code and the course opens.
 */
import { DEMO } from "@/lib/demo/mode";
import { approvalEmail, mailReady, sendMail } from "@/lib/mail";
import { createAdminClient } from "@/lib/supabase/server";
import { allowForm, HOUR } from "@/lib/ops/rate-limit";
import { courseBySlug, vnd } from "@/lib/course/catalogue";
import { listPrice, offerLabel, offerOpen, offerPrice } from "@/lib/course/pricing";
import { getPricing } from "@/lib/course/pricing-server";

export type RegisterState = { error?: string; ok?: string } | undefined;

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online").replace(/\/$/, "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function registerCourse(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  const get = (k: string, max = 200) => String(formData.get(k) ?? "").trim().slice(0, max);
  if (get("website")) return { ok: "Thank you! We will be in touch soon." };
  const course = courseBySlug(get("course", 40));
  const name = get("name", 120);
  const email = get("email");
  const phone = get("phone", 40).replace(/[^\d+()\s.-]/g, "");
  const forChild = get("who") === "child";
  const learner = forChild ? get("learner", 120) : "";
  const age = forChild ? get("age", 3).replace(/\D/g, "") : "";
  const times = get("times", 300);
  const level = get("level", 120);
  const note = get("note", 1500);

  if (!course) return { error: "Please choose a course." };
  if (!name || !email) return { error: "Please write your name and email so we can reply." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Please check your email address." };
  if (!times) return { error: "Tell us which days and times suit you for classes." };
  if (forChild && !learner) return { error: "Please write your child's name." };

  const pricing = await getPricing();
  const list = listPrice(course, pricing);
  const offer = offerOpen(pricing);
  const lines = [
    `Course registration: ${course.name}`,
    `Student: ${forChild ? `${learner}${age ? ` (age ${age})` : ""}, child of ${name}` : name}`,
    `Price: ${vnd(list)}${offer ? `; ${pricing.offer.name.toLowerCase()} (registered by ${offerLabel(pricing)}): ${vnd(offerPrice(list, pricing))}` : ""}`,
    ...(level ? [`Level now: ${level}`] : []),
    `Free times for classes: ${times}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    ...(note ? ["", note] : []),
  ];
  const body = lines.join("\n");

  if (DEMO) return { ok: "Thank you! (Demo mode: registrations are not saved.)" };
  if (!(await allowForm("course-register", 5, HOUR))) return { error: "You have sent several registrations already. Please try again in an hour, or email us." };

  const supabase = createAdminClient();
  const { error } = await supabase.from("messages").insert({
    name,
    email,
    topic: "course",
    body,
    phone: phone || null,
    details: { kind: "course-registration", course: course.slug, courseName: course.name, price: list, offer: offer ? pricing.offer.pct : 0, learner: learner || null, age: age || null, level: level || null, times, registeredAt: new Date().toISOString() },
  });
  if (error) {
    const again = await supabase.from("messages").insert({ name, email, topic: "course", body: `[Course registration]\n${body}` });
    if (again.error) return { error: "Sorry, we could not send your registration. Please try again or email us." };
  }

  if (mailReady() && approvalEmail()) {
    const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#fbf7ee;border:2px solid #1b1a2e;border-radius:16px;color:#1b1a2e">
<p style="font-weight:bold;font-size:18px;margin:0 0 12px">Aenglish</p><h1 style="font-size:22px;margin:0 0 12px">New course registration</h1>
<p style="white-space:pre-wrap">${esc(body)}</p><p>Email: ${esc(email)}</p>
<p style="margin:24px 0"><a href="${SITE}/admin/registrations" style="background:#4f46e5;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:bold">Open in Admin</a></p></div>`;
    await sendMail(approvalEmail(), `Course registration: ${course.short}, ${forChild ? learner : name}`, `${body}\nEmail: ${email}\n\n${SITE}/admin/registrations`, html, email);
  }
  return { ok: `Thank you, ${name.split(" ").pop()}! You're registered for ${course.name}. We will email ${email} within one working day to confirm your place, the class times and the fee.` };
}
