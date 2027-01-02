import Link from "next/link";
import { AdsatLogin } from "@/components/andsat/AuthForms";
import Go from "@/components/andsat/Go";
import AuthShell from "@/components/andsat/AuthShell";
import StillIn from "@/components/andsat/StillIn";
import { adsatHome } from "@/lib/andsat/site";
import { getSessionProfile } from "@/lib/auth";
import { DEMO } from "@/lib/demo/mode";

export const metadata = { title: { absolute: "Đăng nhập · ADSAT" }, robots: { index: false } };

export default async function AdsatLoginPage({ searchParams }: { searchParams: Promise<{ error?: string; khac?: string }> }) {
  const { error, khac } = await searchParams;
  const { profile } = await getSessionProfile();
  // "?khac=1": someone signed in wants to use or create another account.
  if (profile && !khac) return <Go to={adsatHome(profile)} />;
  return (
    <AuthShell title="Đăng nhập ADSAT" lead="Tiến độ, sổ lỗi và bài thầy cô giao theo bạn trên mọi máy.">
      {error === "link" && <p className="mb-4 rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">Link xác nhận đã hết hạn hoặc đã dùng rồi. Nếu chưa đăng nhập được, hãy đăng ký lại bằng chính email đó để nhận link mới.</p>}
      {profile && <StillIn profile={profile} />}
      <AdsatLogin />
      <p className="mt-4 text-sm"><Link href="/andsat/quen-mat-khau" className="font-bold text-brand-700 underline">Quên mật khẩu</Link></p>
      {DEMO && <p className="mt-6 rounded-2xl bg-butter-100 p-4 text-sm">Tài khoản mẫu, mật khẩu bất kỳ: <code>nam.adsat</code>, <code>lan@demo.adsat</code>, <code>an@demo.aenglish.online</code></p>}
      <p className="mt-8 border-t border-line pt-6 text-sm">Chưa có tài khoản ADSAT? <Link href={khac ? "/andsat/join?khac=1" : "/andsat/join"} className="font-bold text-brand-700 underline">Tạo tài khoản học sinh</Link><span className="mt-1 block text-ink-2">Email đã dùng ở Aenglish vẫn đăng ký được.</span><span className="mt-2 block">Muốn dạy ở ADSAT? <Link href="/andsat/dang-ky-giao-vien" className="font-bold text-brand-700 underline">Gửi hồ sơ giáo viên</Link></span></p>
    </AuthShell>
  );
}
