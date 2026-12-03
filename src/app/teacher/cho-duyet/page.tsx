import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import { signOut } from "@/app/auth/actions";
import { getSessionProfile, homeFor } from "@/lib/auth";

export const metadata = { title: "Chờ duyệt" };

export default async function WaitingPage() {
  const { profile } = await getSessionProfile();
  if (!profile) redirect("/giao-vien");
  if (profile.role === "student" || profile.status === "active") redirect(homeFor(profile));
  const rejected = profile.status === "rejected";
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-5">
      <div className="card max-w-lg space-y-5 text-center">
        <div className="flex justify-center"><Logo /></div>
        <span className="mx-auto grid h-12 w-12 grid-cols-2 overflow-hidden rounded-lg" aria-hidden="true"><span className="bg-lv-a2" /><span className="bg-lv-b1" /><span className={rejected ? "bg-line" : "bg-sun-400"} /><span className="bg-lv-c1" /></span>
        <h1 className="font-display text-3xl font-semibold">{rejected ? "Hồ sơ chưa được duyệt" : `Cảm ơn ${profile.full_name || "thầy/cô"}!`}</h1>
        <p className="text-mute">
          {rejected
            ? "Rất tiếc, hồ sơ giáo viên của bạn chưa phù hợp ở thời điểm này. Nếu cần trao đổi thêm, hãy liên hệ An English qua email."
            : "Hồ sơ giáo viên của bạn đã được gửi. Quản trị An English sẽ xem và duyệt sớm. Sau khi được duyệt, bạn đăng nhập lại là vào được khu vực giáo viên."}
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/" className="btn-ghost">Về trang chủ</Link>
          <form action={signOut}><button className="btn">Đăng xuất</button></form>
        </div>
      </div>
    </main>
  );
}
