"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { loginToEmail } from "@/lib/auth";

export async function signIn(_prev: { error?: string } | undefined, formData: FormData) {
  const login = String(formData.get("login") || "");
  const password = String(formData.get("password") || "");
  if (!login || !password) return { error: "Vui lòng nhập tên đăng nhập và mật khẩu." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: loginToEmail(login),
    password,
  });
  if (error || !data.user) return { error: "Tên đăng nhập hoặc mật khẩu không đúng." };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();
  redirect(profile?.role === "teacher" ? "/teacher" : "/student");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
