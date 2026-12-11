import MembersOnly from "@/components/MembersOnly";

export const dynamic = "force-dynamic";

export default function SpeakingLayout({ children }: { children: React.ReactNode }) {
  return <MembersOnly skill="Speaking">{children}</MembersOnly>;
}
