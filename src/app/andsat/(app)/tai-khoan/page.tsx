import Link from "next/link";
import { redirect } from "next/navigation";
import { changePassword, saveEmail, switchNotices } from "@/app/andsat/ops";
import AdsatHeader from "@/components/andsat/AdsatHeader";
import Switch from "@/components/andsat/Switch";
import VForm from "@/components/andsat/VForm";
import { getSessionProfile } from "@/lib/auth";
import { contactEmailOf } from "@/lib/contact-email";
import { realAuthEmail } from "@/lib/school-accounts";

/** Clears the site cookie and redirects, so it needs a normal page load. */
const SWITCH = "/site/aenglish";
export const metadata = { title: "Tài khoản" };

export default async function Account() {
  const { supabase, user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/andsat/login");
  const { data } = await supabase.from("profiles").select("contact_email, username").eq("id", user.id).maybeSingle();
  const pref = profile.role === "student" ? await supabase.from("email_prefs").select("notices").eq("student_id", user.id).maybeSingle() : null;
  return (
    <>
      <AdsatHeader name={profile.full_name} role={profile.role} />
      <main className="container-x max-w-3xl space-y-10 py-8 sm:py-10">
        <div><h1 className="h1">Tài khoản</h1><p className="mt-2">{profile.full_name}, {profile.role === "admin" ? "quản trị" : profile.role === "teacher" ? "giáo viên" : "học sinh"}. Đăng nhập bằng <b>{(data?.username as string | null) ?? realAuthEmail(user.email)}</b>.</p><p className="mt-3"><Link href="/andsat/login?khac=1" className="font-bold text-brand-700 underline">Đăng nhập tài khoản khác</Link></p></div>
        <section><h2 className="h2 text-2xl">Email nhận tin</h2><VForm action={saveEmail} label="Lưu email" className="card mt-4 space-y-4" reset={false}><label className="block"><span className="label">{profile.role === "student" ? "Thầy cô gửi bài mới và lời nhắc tới địa chỉ này" : "ADSAT gửi thông báo tới địa chỉ này"}</span><input name="contact_email" type="email" className="input" defaultValue={contactEmailOf(data as { contact_email: string | null } | null, user.email) ?? ""} /></label></VForm></section>
        {pref && !pref.error && <section id="email-nhac" className="scroll-mt-24"><h2 className="h2 text-2xl">Email nhắc</h2><p className="mt-2 mb-3">Email ngắn khi bài quá hạn, học phí tới hạn hoặc sắp tới giờ học.</p><Switch initial={(pref.data as { notices?: boolean } | null)?.notices !== false} action={switchNotices} words={["Đang bật", "Đang tắt"]} /></section>}
        <section><h2 className="h2 text-2xl">App ADSAT</h2><p className="mt-3">Cài ADSAT lên điện thoại hoặc máy tính để mở là vào thẳng trang của bạn. <Link href="/andsat/cai-app" className="font-bold underline">Xem cách cài</Link></p></section>
        <section><h2 className="h2 text-2xl">Đổi mật khẩu</h2><VForm action={changePassword} label="Đổi mật khẩu" className="card mt-4 grid gap-4 sm:grid-cols-3"><label><span className="label">Mật khẩu hiện tại</span><input name="now" type="password" className="input" required autoComplete="current-password" /></label><label><span className="label">Mật khẩu mới</span><input name="next" type="password" className="input" required minLength={8} autoComplete="new-password" /></label><label><span className="label">Nhập lại mật khẩu mới</span><input name="again" type="password" className="input" required minLength={8} autoComplete="new-password" /></label></VForm>{profile.role === "admin" && <p className="mt-3 text-sm text-mute">Tài khoản quản trị dùng cho cả hai trang, nên mật khẩu đổi ở cả hai nơi. <a href={SWITCH} target="_blank" rel="noopener" className="font-bold underline">Mở Aenglish</a></p>}</section>
      </main>
    </>
  );
}
