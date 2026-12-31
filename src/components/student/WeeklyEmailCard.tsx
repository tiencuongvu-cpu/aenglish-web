import WeeklyEmailToggle from "@/components/student/WeeklyEmailToggle";
import { getSessionProfile } from "@/lib/auth";
import Link from "next/link";
import { contactEmailOf } from "@/lib/contact-email";

/**
 * Student dashboard: "Weekly story email: on/off". Server component with no props:
 * place <WeeklyEmailCard /> anywhere on /student. The email's unsubscribe link points to #weekly-email.
 */
export default async function WeeklyEmailCard() {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || profile?.role !== "student" || profile.status !== "active") return null;
  const [{ data, error }, { data: me }] = await Promise.all([
    supabase.from("email_prefs").select("weekly").eq("student_id", user.id).maybeSingle(),
    supabase.from("profiles").select("contact_email").eq("id", user.id).maybeSingle(),
  ]);
  if (error) return null; // migration 010 not run yet: show nothing
  const address = contactEmailOf(me as { contact_email?: string | null } | null, user.email);
  return (
    <section id="weekly-email" className="card scroll-mt-24 space-y-2">
      <h2 className="font-display text-xl font-bold">📬 Weekly story email</h2>
      <p className="text-sm text-mute">One short email a week with the new news story, 3 key words and a link to the Word of the Week game. You can turn it off any time.</p>
      {address ? (
        <>
          <WeeklyEmailToggle initial={!!data?.weekly} />
          <p className="text-xs text-mute">
            It goes to <b>{address}</b>. <Link href="/account" className="font-bold text-brand-700 underline">Change it in My account</Link>
          </p>
        </>
      ) : (
        <p className="rounded-xl bg-paper-2 p-3 text-sm">
          You have no email address yet, so we can&apos;t send you emails. <Link href="/account" className="font-bold text-brand-700 underline">Add your email in My account</Link>.
        </p>
      )}
    </section>
  );
}
