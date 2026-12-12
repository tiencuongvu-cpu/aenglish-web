import MembersOnly from "@/components/MembersOnly";

export const dynamic = "force-dynamic";

export default function DownloadsLayout({ children }: { children: React.ReactNode }) {
  return <MembersOnly skill="Downloads">{children}</MembersOnly>;
}
