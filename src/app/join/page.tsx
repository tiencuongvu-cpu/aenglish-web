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
      lead="Learn English from the news every week, hand in your work online and watch your progress grow."
      points={["At least one new story every week at your level", "Hand in writing and voice recordings online", "Scores, feedback, streaks and skill charts"]}
    >
      <AuthPanel role="student" notice={error ? "That confirmation link has expired or is not valid. Please sign in again." : undefined} />
    </PortalShell>
  );
}
