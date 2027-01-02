import Link from "next/link";
import { AdsatJoin } from "@/components/andsat/AuthForms";
import Go from "@/components/andsat/Go";
import AuthShell from "@/components/andsat/AuthShell";
import { adsatHome } from "@/lib/andsat/site";
import { getSessionProfile } from "@/lib/auth";

export const metadata = { title: { absolute: "Tạo tài khoản · ADSAT" }, robots: { index: false } };

export default async function AdsatJoinPage() {
  const { profile } = await getSessionProfile();
  if (profile) return <Go to={adsatHome(profile)} />;
  return (
    <AuthShell title="Tạo tài khoản học sinh" lead="Lưu tiến độ và sổ lỗi, vào lớp bằng mã thầy cô đưa.">
      <AdsatJoin />
      <p className="mt-8 border-t border-line pt-6 text-sm">Đã có tài khoản? <Link href="/andsat/login" className="font-bold text-brand-700 underline">Đăng nhập</Link></p>
    </AuthShell>
  );
}
