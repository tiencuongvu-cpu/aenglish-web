import MembersOnly from "@/components/MembersOnly";

export const dynamic = "force-dynamic";

export default function WritingLayout({ children }: { children: React.ReactNode }) {
  return <MembersOnly skill="Writing">{children}</MembersOnly>;
}
