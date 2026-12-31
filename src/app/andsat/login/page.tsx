import Link from "next/link";
import { redirect } from "next/navigation";
import { AdsatLogin } from "@/components/andsat/AuthForms";
import AuthShell from "@/components/andsat/AuthShell";
import { adsatHome } from "@/lib/andsat/site";
import { getSessionProfile } from "@/lib/auth";
import { DEMO } from "@/lib/demo/mode";

export const metadata = { title: { absolute: "Đăng nhập · ADSAT" }, robots: { index: false } };

export default async function AdsatLoginPage() {
  const { profile } = await getSessionProfile();
  if (profile) redirect(adsatHome(profile));
  return (
    <AuthShell title="Đăng nhập ADSAT" lead="Dùng chung tài khoản Aenglish. Tiến độ, sổ lỗi và bài thầy cô giao theo bạn trên mọi máy.">
      <AdsatLogin />
      <p className="mt-4 text-sm"><Link href="/andsat/quen-mat-khau" className="font-bold text-brand-700 underline">Quên mật khẩu</Link></p>
      {DEMO && <p className="mt-6 rounded-2xl bg-butter-100 p-4 text-sm">Tài khoản mẫu, mật khẩu bất kỳ: <code>minhanh</code>, <code>ha@demo.aenglish.online</code>, <code>an@demo.aenglish.online</code></p>}
      <p className="mt-8 border-t border-line pt-6 text-sm">Chưa có tài khoản? <Link href="/andsat/join" className="font-bold text-brand-700 underline">Tạo tài khoản học sinh</Link></p>
    </AuthShell>
  );
}
