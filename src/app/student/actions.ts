"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function joinClass(_prev: unknown, formData: FormData) {
  const code = String(formData.get("code") ?? "").trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(code)) return { error: "Mã lớp gồm 6 ký tự, ví dụ 3FA9C2." };
  const supabase = await createClient();
  const { error } = await supabase.rpc("join_class", { code });
  if (error) return { error: "Không tìm thấy lớp với mã này. Kiểm tra lại với giáo viên." };
  revalidatePath("/student");
  return { ok: "Đã vào lớp!" };
}
