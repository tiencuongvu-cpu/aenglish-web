import WeeklyEmailToggle from "@/components/student/WeeklyEmailToggle";
import { setNotices } from "@/app/student/email-actions";
import { getSessionProfile } from "@/lib/auth";

/**
 * Student dashboard: "Email notices: on/off" (late homework, fees). The notices' stop link points to #email-notices.
 * Hidden until database update 024 adds the switch.
 */
export default async function NoticesCard() {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || profile?.role !== "student") return null;
  const { data, error } = await supabase.from("email_prefs").select("notices").eq("student_id", user.id).maybeSingle();
  if (error) return null;
  const on = (data as { notices?: boolean } | null)?.notices ?? true;
  return (
    <section id="email-notices" className="card scroll-mt-24 space-y-2">
      <h2 className="font-display text-xl font-bold">🔔 Email notices</h2>
      <p className="text-sm text-mute">A short email if a task from your teacher is late or a fee is due soon. Never more than one about the same thing.</p>
      <WeeklyEmailToggle initial={on} action={setNotices} label="Email notices" />
    </section>
  );
}
