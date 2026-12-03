"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { homeFor, loginToEmail, type Profile } from "@/lib/auth";

export type AuthState = { error?: string; ok?: string } | undefined;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const login = str(formData, "login");
  const password = String(formData.get("password") ?? "");
  if (!login || !password) return { error: "Vui lòng nhập email (hoặc tên đăng nhập) và mật khẩu." };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email: loginToEmail(login), password });
  if (error || !data.user) {
    if (error?.message?.toLowerCase().includes("confirm")) return { error: "Bạn cần xác nhận email trước. Hãy kiểm tra hộp thư." };
    return { error: "Email/tên đăng nhập hoặc mật khẩu không đúng." };
  }
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, status")
    .eq("id", data.user.id)
    .single<Pick<Profile, "role" | "status">>();
  redirect(profile ? homeFor(profile) : "/");
}

async function signUp(formData: FormData, role: "student" | "teacher"): Promise<AuthState> {
  const full_name = str(formData, "full_name");
  const email = str(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const bio = str(formData, "bio");
  if (!full_name || !email) return { error: "Vui lòng nhập họ tên và email." };
  if (password.length < 8) return { error: "Mật khẩu cần ít nhất 8 ký tự." };
  if (role === "teacher" && bio.length < 20) {
    return { error: "Hãy giới thiệu ngắn về bằng cấp, kinh nghiệm dạy (ít nhất 20 ký tự) để quản trị duyệt." };
  }
  const h = await headers();
  const origin = h.get("origin") ?? `https://${h.get("host")}`;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
      data: { full_name, role, bio },
    },
  });
  if (error) {
    if (error.message.toLowerCase().includes("registered")) return { error: "Email này đã có tài khoản. Hãy đăng nhập." };
    return { error: `Không đăng ký được: ${error.message}` };
  }
  if (data.session) {
    redirect(role === "student" ? "/student" : "/teacher/cho-duyet");
  }
  return {
    ok:
      role === "student"
        ? "Đăng ký thành công! Hãy mở email để xác nhận tài khoản, rồi đăng nhập."
        : "Đã gửi đăng ký! Hãy xác nhận email. Quản trị sẽ duyệt hồ sơ giáo viên của bạn và bạn sẽ dùng được khu vực giáo viên ngay sau đó.",
  };
}

export async function signUpStudent(prev: AuthState, formData: FormData) {
  return signUp(formData, "student");
}

export async function signUpTeacher(prev: AuthState, formData: FormData) {
  return signUp(formData, "teacher");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
