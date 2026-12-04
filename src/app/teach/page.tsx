import { redirect } from "next/navigation";
import AuthPanel from "@/components/AuthPanel";
import PortalShell from "@/components/PortalShell";
import { getSessionProfile, homeFor } from "@/lib/auth";

export const metadata = { title: "Teach with us" };

export default async function TeachPage() {
  const { profile } = await getSessionProfile();
  if (profile) redirect(homeFor(profile));
  return (
    <PortalShell
      tone="lilac"
      title="Teach with An English"
      formTitle="Apply to teach"
      lead="Create classes, set work, mark it online and use our CEFR-aligned news lessons every week."
      points={["Create classes and share a 6-character join code", "Weekly news lessons at three levels, plus materials", "Online marking with a comment bank, reports and shout-outs"]}
    >
      <AuthPanel role="teacher" />
    </PortalShell>
  );
}
