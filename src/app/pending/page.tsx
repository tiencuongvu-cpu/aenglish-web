import Link from "next/link";
import { redirect } from "next/navigation";
import EmailReminderCard from "@/components/EmailReminderCard";
import Logo from "@/components/Logo";
import LevelSync from "@/components/progress/LevelSync";
import CvUpload from "@/components/teacher/CvUpload";
import { signOut } from "@/app/auth/actions";
import { getSessionProfile, homeFor } from "@/lib/auth";
import { firstName } from "@/lib/format";
import { placementLine, placementsOf } from "@/lib/placement/store";
import { resultHref } from "@/lib/placement/types";
import { findCv } from "@/lib/teacher-cv";

export const metadata = { title: "Waiting for approval" };

export default async function PendingPage() {
  const { supabase, profile } = await getSessionProfile();
  if (!profile) redirect("/login");
  if (profile.status === "active" || (profile.role === "student" && profile.status === "pending")) redirect(homeFor(profile));
  const rejected = profile.status === "rejected";
  const student = profile.role === "student";
  const hasCv = !student && !rejected ? !!(await findCv(profile.id)) : false;
  const placed = student && !rejected ? (await placementsOf(supabase, profile.id, 5)).find((r) => r.result) ?? null : null;
  return (
    <main className="dot-grid flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-10">
      {!rejected && (
        <div className="w-full max-w-lg">
          <EmailReminderCard />
        </div>
      )}
      <div className="card-pop max-w-lg space-y-5 p-8 text-center sm:p-10">
        <div className="flex justify-center"><Logo /></div>
        <p className="font-hand text-3xl text-tang-600">{rejected ? "Sorry!" : "Thank you!"}</p>
        <h1 className="font-display text-4xl font-bold">
          {rejected ? (student ? "Your sign-up wasn't accepted" : "Your application wasn't approved") : `Nice to meet you, ${firstName(profile.full_name)}`}
        </h1>
        <p className="text-ink-2">
          {rejected
            ? student
              ? "Your teacher couldn't accept your request this time. If you think this is a mistake, please contact Aenglish."
              : "Unfortunately your teacher profile isn't a match for us right now. If you'd like to talk about it, please contact Aenglish."
            : student
              ? "Your request has been sent to your teacher, who will put you in a class or give you free-learner access. We'll email you when it's done, then sign in again to open your student area."
              : "We've received your teacher application. The Aenglish admin will review it soon. Once it's approved, sign in again to open the teacher area."}
        </p>
        {!rejected && student && (
          <p className="text-sm text-mute">
            {placed ? (
              <>
                Your level check: <Link href={resultHref(placed.id)} className="font-bold text-brand-700 underline">{placementLine(placed)}</Link>. Your teacher and cô An see it too. The{" "}
              </>
            ) : (
              <>
                While you wait, take a <Link href="/level-test" className="font-bold text-brand-700 underline">level check</Link> (English A1 to C2, or IELTS): your teacher and cô An see the result and the course it recommends. The{" "}
              </>
            )}
            <Link href="/library" className="font-bold text-brand-700 underline">free News Lessons</Link> and the{" "}
            <Link href="/word-game" className="font-bold text-brand-700 underline">Word of the Week</Link> game are open to everyone.
            <LevelSync />
          </p>
        )}
        {!rejected && !student && <CvUpload has={hasCv} />}
        {rejected && <p><Link href="/contact" className="font-bold text-brand-700 underline">Contact Aenglish</Link></p>}
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-ghost">Back to home</Link>
          {!rejected && <Link href="/account" className="btn-ghost">My account</Link>}
          <form action={signOut}><button className="btn">Sign out</button></form>
        </div>
      </div>
    </main>
  );
}
