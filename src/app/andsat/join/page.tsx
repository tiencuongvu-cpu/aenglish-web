import Link from "next/link";
import { AdsatJoin } from "@/components/andsat/AuthForms";
import Go from "@/components/andsat/Go";
import AuthShell from "@/components/andsat/AuthShell";
import StillIn from "@/components/andsat/StillIn";
import { adsatHome } from "@/lib/andsat/site";
import { getSessionProfile } from "@/lib/auth";

export const metadata = { title: { absolute: "Tạo tài khoản · ADSAT" }, robots: { index: false } };

export default async function AdsatJoinPage({ searchParams }: { searchParams: Promise<{ khac?: string }> }) {
  const { khac } = await searchParams;
  const { profile } = await getSessionProfile();
  // "?khac=1": someone signed in wants to use or create another account.
  if (profile && !khac) return <Go to={adsatHome(profile)} />;
  return (
    <AuthShell title="Tạo tài khoản học sinh" lead="Lưu tiến độ và sổ lỗi, vào lớp bằng mã thầy cô đưa.">
      {profile && <StillIn profile={profile} />}
      <AdsatJoin />
      <p className="mt-8 border-t border-line pt-6 text-sm">Đã có tài khoản? <Link href={khac ? "/andsat/login?khac=1" : "/andsat/login"} className="font-bold text-brand-700 underline">Đăng nhập</Link></p>
    </AuthShell>
  );
}
