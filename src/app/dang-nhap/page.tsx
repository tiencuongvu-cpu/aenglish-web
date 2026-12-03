import Link from "next/link";
import { redirect } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import PortalShell from "@/components/PortalShell";
import { getSessionProfile, homeFor } from "@/lib/auth";

export const metadata = { title: "Đăng nhập" };

/** One sign-in for everyone: the account decides where you land (admin, teacher or student). */
export default async function LoginPage() {
  const { profile } = await getSessionProfile();
  if (profile) redirect(homeFor(profile));
  return (
    <PortalShell
      title="Chào mừng trở lại"
      formTitle="Đăng nhập"
      lead="Một nút đăng nhập cho mọi người. Hệ thống tự đưa bạn đến đúng trang của mình."
      points={[
        "Quản trị: duyệt giáo viên, đăng bài, xem toàn trang",
        "Giáo viên: lớp học, bài tập, chấm bài",
        "Học viên: bài tập, điểm, nhận xét và tiến độ",
      ]}
    >
      <div className="w-full max-w-md">
        <p className="mb-6 text-sm text-mute">Học viên được giáo viên cấp tài khoản có thể dùng tên đăng nhập thay cho email.</p>
        <LoginForm />
        <div className="mt-8 border-t border-line pt-6 text-sm">
          <p className="font-semibold">Chưa có tài khoản?</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Link href="/hoc-vien" className="btn-ghost justify-center">Đăng ký học viên</Link>
            <Link href="/giao-vien" className="btn-ghost justify-center">Đăng ký giáo viên</Link>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
