// Members-only: each page checks with membersGate("Downloads") itself (see MembersOnly.tsx), so nothing
// hidden is ever rendered for visitors.
export const dynamic = "force-dynamic";

export default function DownloadsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
