import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import { signOut } from "@/app/auth/actions";
import { getSessionProfile, homeFor } from "@/lib/auth";
import { firstName } from "@/lib/format";

export const metadata = { title: "Application received" };

export default async function PendingPage() {
  const { profile } = await getSessionProfile();
  if (!profile) redirect("/teach");
  if (profile.role === "student" || profile.status === "active") redirect(homeFor(profile));
  const rejected = profile.status === "rejected";
  return (
    <main className="dot-grid flex min-h-screen items-center justify-center px-4">
      <div className="card-pop max-w-lg space-y-5 p-8 text-center sm:p-10">
        <div className="flex justify-center"><Logo /></div>
        <p className="font-hand text-3xl text-tang-600">{rejected ? "Sorry!" : "Thank you!"}</p>
        <h1 className="font-display text-4xl font-semibold">{rejected ? "Your application wasn't approved" : `Nice to meet you, ${firstName(profile.full_name)}`}</h1>
        <p className="text-ink-2">
          {rejected
            ? "Unfortunately your teacher profile isn't a match for us right now. If you'd like to talk about it, please contact An English."
            : "We've received your teacher application. The An English admin will review it soon. Once it's approved, sign in again to open the teacher area."}
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/" className="btn-ghost">Back to home</Link>
          <form action={signOut}><button className="btn">Sign out</button></form>
        </div>
      </div>
    </main>
  );
}
