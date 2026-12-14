// Members-only: each page checks with membersGate("Tests") itself (see MembersOnly.tsx).
export const dynamic = "force-dynamic";

export default function TestsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
