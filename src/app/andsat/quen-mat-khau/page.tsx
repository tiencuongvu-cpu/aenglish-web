import Link from "next/link";
import AuthShell from "@/components/andsat/AuthShell";
import { AskReset } from "@/components/andsat/ResetForms";

export const metadata = { title: { absolute: "Quên mật khẩu · ADSAT" }, robots: { index: false } };

export default async function Forgot({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <AuthShell title="Quên mật khẩu" lead="Điền email hoặc tên đăng nhập. ADSAT gửi link đặt mật khẩu mới tới email đã lưu trong tài khoản. Mật khẩu Aenglish không thay đổi.">
      {error === "link" && <p className="mb-4 rounded-xl bg-rose-100 px-3 py-2 text-sm font-semibold text-rose-500">Link đã hết hạn hoặc đã dùng rồi. Hãy xin link mới bên dưới.</p>}
      <AskReset />
      <p className="mt-6 text-sm">Tài khoản không có email? Nhờ thầy cô đặt mật khẩu mới. <Link href="/andsat/login" className="font-bold text-brand-700 underline">Về trang đăng nhập</Link></p>
    </AuthShell>
  );
}
