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
      title="Teach with Aenglish"
      formTitle="Apply to teach"
      lead="Create classes, set work, mark it online and use our CEFR-aligned news lessons every week."
      points={["Create classes and share a 6-character join code", "Two new lessons a week from A1 to C2, plus our course units and books", "AI first marks for Writing and Speaking, a comment bank, homework tracking and reports"]}
    >
      <AuthPanel role="teacher" />
    </PortalShell>
  );
}
