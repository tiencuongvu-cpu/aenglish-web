import { redirect } from "next/navigation";
import AuthShell from "@/components/andsat/AuthShell";
import { NewPassword } from "@/components/andsat/ResetForms";
import { getSessionProfile } from "@/lib/auth";

export const metadata = { title: { absolute: "Đặt mật khẩu mới · ADSAT" }, robots: { index: false } };

/** Reached from the emailed link, which signs the person in once. */
export default async function SetPassword() {
  const { user, profile } = await getSessionProfile();
  if (!user || !profile) redirect("/andsat/quen-mat-khau?error=link");
  return <AuthShell title="Đặt mật khẩu mới" lead={`Mật khẩu mới cho tài khoản của ${profile.full_name}. Lần sau đăng nhập bằng mật khẩu này.`}><NewPassword /></AuthShell>;
}
