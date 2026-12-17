/**
 * Notices when a signed-in student finishes a level check. The one place to add the dashboard notification
 * once the site has one; for now cô An (APPROVAL_EMAIL) gets an email with the result and a link.
 * The student sees the result on screen at once and on their dashboard.
 */
import { approvalEmail, esc, layout, sendMail, SITE } from "@/lib/mail";
import { courseIntro } from "./store";
import { resultHref, type Placement } from "./types";

export async function notifyPlacement(p: { id: string; studentId: string; name: string; result: Placement }) {
  const to = approvalEmail();
  if (!to) return { sent: false as const };
  const r = p.result;
  const course = courseIntro(r.course);
  const what = r.kind === "ielts" ? `IELTS level check: about Band ${r.band?.toFixed(1)}` : `Level check: secure at ${r.level}`;
  const link = `${SITE}${resultHref(p.id)}`;
  const people = `${SITE}/admin/people/${p.studentId}`;
  const subject = `${p.name || "A student"}: ${what}${course ? ` → ${course.name}` : ""}`;
  const skills = Object.values(r.skills)
    .map((s) => `${s.label}: ${s.score}/${s.total}${s.band != null ? `, Band ${s.band.toFixed(1)}` : s.level ? `, ${s.level}` : ""}`)
    .join("\n");
  const text = `${p.name || "A student"} finished the ${r.kind === "ielts" ? "Academic IELTS" : "General English"} level check.\n\n${r.summary}\n\n${skills}\n\nResult: ${link}\nStudent: ${people}`;
  const html = layout(
    r.kind === "ielts" ? "New IELTS level check" : "New level check",
    `<p><b>${esc(p.name || "A student")}</b> finished the ${r.kind === "ielts" ? "Academic IELTS" : "General English"} level check.</p>
<p>${esc(r.summary)}</p>
<ul>${Object.values(r.skills)
      .map((s) => `<li>${esc(s.label)}: ${s.score}/${s.total}${s.band != null ? `, Band ${s.band.toFixed(1)}` : s.level ? `, ${esc(s.level)}` : ""}</li>`)
      .join("")}</ul>
<p><a href="${people}">Open the student in Admin</a> to place them in a class.</p>`,
    ["See the result", link],
  );
  return sendMail(to, subject, text, html);
}
