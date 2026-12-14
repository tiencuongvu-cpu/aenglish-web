import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginFields } from "@/components/AuthPanel";
import PortalShell from "@/components/PortalShell";
import { getSessionProfile, homeFor } from "@/lib/auth";
import { DEMO } from "@/lib/demo/mode";

export const metadata = { title: "Sign in" };

/** One sign-in for everyone: the account decides where you land (admin, teacher or student). */
export default async function LoginPage() {
  const { profile } = await getSessionProfile();
  if (profile) redirect(homeFor(profile));
  return (
    <PortalShell
      title="Welcome back"
      formTitle="Sign in"
      lead="One sign-in for everyone. We'll take you straight to your own dashboard."
      points={["Students: tasks, scores, feedback and progress", "Teachers: classes, assignments and marking", "Admin: teachers, posts and the whole school"]}
    >
      <div className="w-full max-w-md">
        <p className="mb-6 text-sm text-mute">If your teacher created your account, sign in with the username they gave you.</p>
        <LoginFields />
        <p className="mt-3 text-sm"><Link href="/forgot" className="font-bold text-brand-600 underline" data-forgot-link>Forgot your password?</Link></p>
        {DEMO && (
          <div className="mt-6 rounded-2xl border-2 border-dashed border-ink bg-butter-100 p-4 text-sm">
            <p className="font-bold">Demo accounts (any password)</p>
            <p className="mt-1">Student: <code className="font-bold">minhanh</code> · Teacher: <code className="font-bold">ha@demo.aenglish.online</code> · Admin: <code className="font-bold">an@demo.aenglish.online</code> · Pending teacher: <code className="font-bold">huy@demo.aenglish.online</code></p>
          </div>
        )}
        <div className="mt-8 border-t-2 border-line pt-6 text-sm">
          <p className="font-bold">New here?</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Link href="/join" className="btn-ghost">I&apos;m a student</Link>
            <Link href="/teach" className="btn-ghost">I&apos;m a teacher</Link>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
