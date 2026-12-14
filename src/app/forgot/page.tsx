import Link from "next/link";
import Logo from "@/components/Logo";
import { ForgotForm } from "@/components/PasswordResetForms";

export const metadata = { title: "Forgot your password?", robots: { index: false } };

export default async function ForgotPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="dot-grid flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="card-pop w-full max-w-md space-y-5 p-8 text-center sm:p-10">
        <div className="flex justify-center"><Logo /></div>
        <h1 className="font-display text-3xl font-bold">Forgot your password?</h1>
        <p className="text-ink-2">Type your email or the username your teacher gave you. We&apos;ll email a link to set a new password to the email saved on your account.</p>
        {error === "link" && <p className="rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">That link has expired or was already used. Ask for a new one below.</p>}
        <ForgotForm />
        <p className="text-sm text-mute">No email on your account? Ask your teacher to set a new password for you. <Link href="/login" className="font-bold text-brand-600 underline">Back to sign in</Link></p>
      </div>
    </main>
  );
}
