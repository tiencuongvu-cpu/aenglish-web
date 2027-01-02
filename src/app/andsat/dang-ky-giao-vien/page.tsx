import Link from "next/link";
import { AdsatTeach } from "@/components/andsat/AuthForms";
import Go from "@/components/andsat/Go";
import AuthShell from "@/components/andsat/AuthShell";
import { adsatHome } from "@/lib/andsat/site";
import { getSessionProfile } from "@/lib/auth";

export const metadata = { title: { absolute: "Đăng ký dạy · ADSAT" }, robots: { index: false } };

export default async function TeachPage() {
  const { profile } = await getSessionProfile();
  if (profile) return <Go to={adsatHome(profile)} />;
  return (
    <AuthShell title="Đăng ký dạy ở ADSAT" lead="Quản trị xem hồ sơ rồi báo qua email. Được duyệt là thầy cô mở lớp và giao bài ngay.">
      <AdsatTeach />
      <p className="mt-8 border-t border-line pt-6 text-sm">Đã có tài khoản? <Link href="/andsat/login" className="font-bold text-brand-700 underline">Đăng nhập</Link></p>
    </AuthShell>
  );
}
