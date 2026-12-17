import Link from "next/link";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import ContactEmailForm from "@/components/ContactEmailForm";
import Logo from "@/components/Logo";
import { getSessionProfile, homeFor } from "@/lib/auth";
import { contactEmailOf, isRealEmail } from "@/lib/contact-email";
import { saveMyEmail } from "./actions";

export const metadata = { title: "My account", robots: { index: false } };
export const dynamic = "force-dynamic";

const ROLE: Record<string, string> = { admin: "Admin", teacher: "Teacher", student: "Student" };
const WHO: Record<string, string> = {
  student: "Your teacher sends new tasks, reminders and feedback to this address.",
  teacher: "The admin sends you tasks and messages here, and your students' replies to class emails come here.",
  admin: "Test emails and replies to the emails you send from the website come here.",
};

/** My account: name, how I sign in, and my email for tasks and messages (for every signed-in role). */
export default async function AccountPage() {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/login");
  if (profile.status === "rejected") redirect("/pending");
  // Read separately (and forgivingly), so the page still opens before the database update is run.
  const { data: row, error } = await supabase.from("profiles").select("contact_email").eq("id", user.id).maybeSingle();
  const saved = error ? null : ((row as { contact_email: string | null } | null)?.contact_email ?? null);
  const signIn = isRealEmail(user.email) ? user.email!.toLowerCase() : null;
  const address = contactEmailOf({ contact_email: saved }, user.email);
  const active = profile.status === "active";

  return (
    <>
      {active ? (
        <AppHeader name={profile.full_name} role={profile.role} />
      ) : (
        <header className="border-b border-line bg-paper">
          <div className="container-x flex h-16 items-center justify-between">
            <Logo />
            <Link href="/pending" className="btn-soft">← Back</Link>
          </div>
        </header>
      )}
      <main className="container-x max-w-3xl space-y-6 py-8 sm:py-10">
        <div>
          <Link href={homeFor(profile)} className="text-sm font-bold text-brand-600 hover:underline">← {active ? "My dashboard" : "Back"}</Link>
          <h1 className="h1 mt-2">My account</h1>
        </div>

        <section className="card space-y-3" aria-labelledby="acc-me">
          <h2 id="acc-me" className="font-display text-xl font-bold">About me</h2>
          <dl className="grid gap-3 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-bold text-mute uppercase">Name</dt>
              <dd className="font-bold">{profile.full_name || "–"}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-mute uppercase">Account</dt>
              <dd className="font-bold">{ROLE[profile.role]}{active ? "" : " (waiting for approval)"}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-bold text-mute uppercase">I sign in with</dt>
              <dd className="truncate font-bold">{profile.username ? `Username: ${profile.username}` : (signIn ?? user.email ?? "–")}</dd>
            </div>
          </dl>
          {profile.role === "student" && profile.username && <p className="text-xs text-mute">To change your name or password, ask your teacher.</p>}
        </section>

        <section id="email" className="card scroll-mt-24 space-y-3" aria-labelledby="acc-email">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="acc-email" className="font-display text-xl font-bold">✉️ Email for tasks and messages</h2>
            {address ? <span className="badge bg-lime-300">Set</span> : <span className="badge bg-tang-100">Not set yet</span>}
          </div>
          <p className="text-sm text-ink-2">{WHO[profile.role]} It doesn&apos;t change how you sign in.</p>
          <ContactEmailForm action={saveMyEmail.bind(null, "account")} initial={address ?? ""} />
          <p className="text-xs text-mute">
            {saved
              ? signIn && signIn !== saved
                ? `You sign in with ${signIn}, but emails go to ${saved}. Clear the box and save to use your sign-in email again.`
                : "Clear the box and save to remove it."
              : signIn
                ? "This is your sign-in email. Type another address and save if you'd like emails to go somewhere else."
                : profile.role === "student"
                  ? "You sign in with a username, so the website has no email for you yet. Without one you'll still see every task on your dashboard."
                  : "Add an address you check often."}
          </p>
          {error && /contact_email/.test(error.message) && <p className="rounded-xl bg-butter-100 p-3 text-sm">The website needs a small database update before it can save this. Please tell the admin.</p>}
        </section>

        {profile.role === "student" && active && (
          <p className="text-sm text-mute">
            Want one short email a week with the new story? Turn on the <Link href="/student?tab=work#weekly-email" className="font-bold text-brand-700 underline">weekly story email</Link> on your dashboard.
          </p>
        )}
      </main>
    </>
  );
}
