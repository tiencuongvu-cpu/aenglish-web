import Link from "next/link";
import { saveMyEmail } from "@/app/account/actions";
import ContactEmailForm from "@/components/ContactEmailForm";
import { getSessionProfile } from "@/lib/auth";
import { contactEmailOf } from "@/lib/contact-email";

/**
 * Shown at the top of /student, /teacher and /pending while a student or teacher (approved or
 * waiting) has no email for tasks and messages. A reminder, never a lock: everything else works.
 * Disappears as soon as an address is saved. Server component with no props.
 */
export default async function EmailReminderCard() {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile || profile.role === "admin" || !["active", "pending"].includes(profile.status)) return null;
  const { data, error } = await supabase.from("profiles").select("contact_email").eq("id", user.id).maybeSingle();
  if (error && /contact_email/.test(error.message)) return null; // database update not run yet: nowhere to save it
  if (contactEmailOf(data as { contact_email?: string | null } | null, user.email)) return null;
  const student = profile.role === "student";
  return (
    <section className="card-pop border-2 border-tang-500 bg-butter-100 text-left" aria-labelledby="email-reminder" data-email-reminder>
      <div className="flex flex-wrap items-start gap-4">
        <span className="text-3xl" aria-hidden="true">✉️</span>
        <div className="min-w-0 flex-1 space-y-3">
          <div>
            <h2 id="email-reminder" className="font-display text-xl font-bold">Add your email for tasks and messages</h2>
            <p className="text-sm text-ink-2">
              {student
                ? "Your teacher sends new tasks, reminders and feedback by email. Add an address you check, so nothing is missed. You can still use everything without it."
                : "The admin sends you tasks and messages by email, and your students' replies to class emails come to this address."}{" "}
              It doesn&apos;t change how you sign in.
            </p>
          </div>
          <ContactEmailForm action={saveMyEmail.bind(null, "reminder")} id="reminder-email" label="Your email" />
          <p className="text-xs text-mute">You can change it any time in <Link href="/account" className="font-bold underline">My account</Link>.</p>
        </div>
      </div>
    </section>
  );
}
