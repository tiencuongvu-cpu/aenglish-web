import nodemailer from "nodemailer";

/**
 * Email from the website (server only). Uses any SMTP mailbox; Aenglish sends from the teacher's Gmail:
 * SMTP_HOST=smtp.gmail.com, SMTP_PORT=465, SMTP_USER=anvuthai0212@gmail.com, SMTP_PASS=<16-letter Google app password>.
 * Without SMTP settings nothing is sent and the request only shows in Admin > People.
 */
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://aenglish.online").replace(/\/$/, "");

/** Who approves new students. Set APPROVAL_EMAIL in the hosting settings; several addresses can be comma-separated. */
export function approvalEmail() {
  return (process.env.APPROVAL_EMAIL || "").trim();
}

export function mailReady() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendMail(to: string, subject: string, text: string, html: string, replyTo?: string) {
  if (!to || !mailReady()) return { sent: false as const, reason: "Email is not set up." };
  const port = Number(process.env.SMTP_PORT || 465);
  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transport.sendMail({ from: process.env.MAIL_FROM || `Aenglish <${process.env.SMTP_USER}>`, to, subject, text, html, ...(replyTo ? { replyTo } : {}) });
    return { sent: true as const };
  } catch (e) {
    console.error("[mail] could not send:", e instanceof Error ? e.message : e);
    return { sent: false as const, reason: "The email server refused the message." };
  }
}

export function layout(title: string, body: string, button?: [string, string]) {
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#fbf7ee;border:2px solid #1b1a2e;border-radius:16px;color:#1b1a2e">
<p style="font-weight:bold;font-size:18px;margin:0 0 12px">Aenglish</p>
<h1 style="font-size:22px;margin:0 0 12px">${esc(title)}</h1>
${body}
${button ? `<p style="margin:24px 0"><a href="${button[1]}" style="background:#4f46e5;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:bold">${esc(button[0])}</a></p>` : ""}
<p style="font-size:12px;color:#6b6880;margin-top:24px">Sent by aenglish.online</p></div>`;
}

/** Tell the teacher that a new student is waiting. The link opens the approval card (admin sign-in needed). */
export async function notifyNewStudent(s: { id: string; full_name: string; email: string }) {
  const link = `${SITE}/admin/people/${s.id}`;
  const subject = `New student waiting for approval: ${s.full_name}`;
  const text = `${s.full_name} (${s.email}) has signed up on Aenglish and is waiting for your approval.\n\nOpen this page to put them in a class, make them a free learner, or decline:\n${link}\n\nAll waiting students: ${SITE}/admin/people`;
  const html = layout(
    "A new student is waiting",
    `<p><b>${esc(s.full_name)}</b> (${esc(s.email)}) has signed up and can't use the student area until you approve them.</p>
<p>You can put them in a class, make them a free learner, or decline the request.</p>`,
    ["Review this student", link],
  );
  return sendMail(approvalEmail(), subject, text, html);
}

/** Tell the admin a teacher has applied (with or without a CV). */
export async function notifyNewTeacher(t: { id: string; full_name: string; email: string; cv: boolean; later?: boolean }) {
  const link = `${SITE}/admin/people/${t.id}`;
  const subject = t.later ? `CV sent by teacher applicant: ${t.full_name}` : `New teacher application: ${t.full_name}`;
  const cvLine = t.cv ? "They sent a CV: open it from their page." : "They didn't send a CV.";
  const text = `${t.full_name} (${t.email}) has applied to teach on Aenglish. ${cvLine}\n\nReview the application, then approve or decline:\n${link}`;
  const html = layout(
    "A new teacher has applied",
    `<p><b>${esc(t.full_name)}</b> (${esc(t.email)}) has applied to teach on Aenglish.</p>
<p>${t.cv ? "They sent a CV. You can open it from their page in Admin &gt; People." : "They didn't send a CV."}</p>`,
    ["Review this application", link],
  );
  return sendMail(approvalEmail(), subject, text, html);
}

/** Tell the student the result (only for students who signed up with a real email). */
export async function notifyStudentDecision(s: { full_name: string; email: string }, approved: boolean, className?: string) {
  if (!s.email || s.email.endsWith(`@${process.env.STUDENT_EMAIL_DOMAIN || "students.aenglish.online"}`)) return { sent: false as const };
  const subject = approved ? "Your Aenglish account is ready" : "About your Aenglish sign-up";
  const where = className ? `You are in the class <b>${esc(className)}</b>.` : "You are a free learner: lessons, practice and the games are open to you.";
  const text = approved
    ? `Hi ${s.full_name},\n\nYour teacher has approved your account. ${className ? `You are in the class ${className}.` : "You are a free learner."}\nSign in here: ${SITE}/login`
    : `Hi ${s.full_name},\n\nThank you for signing up. Your teacher couldn't accept your request this time. If you think this is a mistake, please write to us: ${SITE}/contact`;
  const html = approved
    ? layout("Welcome to Aenglish!", `<p>Hi ${esc(s.full_name)}, your teacher has approved your account. ${where}</p>`, ["Sign in", `${SITE}/login`])
    : layout("About your sign-up", `<p>Hi ${esc(s.full_name)}, thank you for signing up. Your teacher couldn't accept your request this time. If you think this is a mistake, please <a href="${SITE}/contact">write to us</a>.</p>`);
  return sendMail(s.email, subject, text, html);
}
