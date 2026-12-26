import { redirect } from "next/navigation";
import AuthPanel from "@/components/AuthPanel";
import PortalShell from "@/components/PortalShell";
import { getSessionProfile, homeFor } from "@/lib/auth";

export const metadata = { title: "Join as a student" };

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { profile } = await getSessionProfile();
  if (profile) redirect(homeFor(profile));
  const { error } = await searchParams;
  return (
    <PortalShell
      title="Start learning with Aenglish"
      formTitle="Join as a student"
      lead="Join a course or practise for free: News Lessons, IELTS practice with detailed marking, and a dashboard that shows how you are improving."
      points={["Free News Lessons and IELTS practice at your level, with Aenglish points for each one", "Your own dashboard with lessons picked for you and your scores", "Hand in writing and speaking online and get feedback"]}
    >
      <AuthPanel role="student" notice={error ? "That confirmation link has expired or is not valid. Please sign in again." : undefined} />
    </PortalShell>
  );
}
