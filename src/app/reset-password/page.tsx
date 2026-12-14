import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import { NewPasswordForm } from "@/components/PasswordResetForms";
import { getSessionProfile } from "@/lib/auth";

export const metadata = { title: "Set a new password", robots: { index: false } };

/** Reached from the emailed link (which signs the person in once); also works for anyone signed in. */
export default async function ResetPasswordPage() {
  const { user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/forgot?error=link");
  return (
    <main className="dot-grid flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="card-pop w-full max-w-md space-y-5 p-8 text-center sm:p-10">
        <div className="flex justify-center"><Logo /></div>
        <h1 className="font-display text-3xl font-bold">Set a new password</h1>
        <p className="text-ink-2">Choose a new password for {profile.username ? <b>{profile.username}</b> : "your account"}. You&apos;ll use it the next time you sign in.</p>
        <NewPasswordForm />
      </div>
    </main>
  );
}
