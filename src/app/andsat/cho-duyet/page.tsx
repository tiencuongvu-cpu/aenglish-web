import { redirect } from "next/navigation";
import { signOut } from "@/app/auth/actions";
import AuthShell from "@/components/andsat/AuthShell";
import { A, adsatHome } from "@/lib/andsat/site";
import { getSessionProfile } from "@/lib/auth";

export const metadata = { title: { absolute: "Chờ duyệt · ADSAT" }, robots: { index: false } };

export default async function Waiting() {
  const { profile } = await getSessionProfile();
  if (!profile) redirect("/andsat/login");
  const to = adsatHome(profile);
  if (to !== "/andsat/cho-duyet") redirect(to);
  const no = profile.status === "rejected";
  return (
    <AuthShell title={no ? "Đăng ký chưa được duyệt" : "Đang chờ duyệt"} lead={no ? "Lần này ADSAT chưa duyệt được tài khoản. Nếu bạn nghĩ có nhầm lẫn, hãy trả lời email ADSAT đã gửi." : "Quản trị sẽ xem hồ sơ và gửi email cho thầy cô. Khi được duyệt, đăng nhập lại để mở lớp và giao bài."}>
      <p className="mb-6">Trong lúc chờ, bạn có thể xem chương trình từng tuần của hai khóa.</p>
      <div className="flex flex-wrap gap-3"><a href={A("khoa-hoc")} className="btn">Xem hai khóa học</a><form action={signOut}><button className="btn-ghost">Đăng xuất</button></form></div>
    </AuthShell>
  );
}
