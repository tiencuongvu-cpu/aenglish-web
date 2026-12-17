"use server";

import { revalidatePath } from "next/cache";
import { contactEmailFor } from "@/lib/contact-email";
import { checkParentForm } from "@/lib/parent-details";
import { createClient } from "@/lib/supabase/server";

type Result = { ok?: string; error?: string } | undefined;

/**
 * A student saves their date of birth and their parent's details (migration 027).
 * Under 18 the parent's name, email and mobile are required. The student edits their own profile
 * (RLS "profiles self edit"), so nobody else's row can be touched.
 */
export async function saveParentDetails(_prev: Result, formData: FormData): Promise<Result> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Please sign in again. / Vui lòng đăng nhập lại." };
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (!me || me.role !== "student") return { error: "Only students fill in this form. / Chỉ học sinh điền mẫu này." };

  const checked = checkParentForm(
    {
      birth: String(formData.get("birth_date") ?? ""),
      name: String(formData.get("parent_name") ?? ""),
      email: String(formData.get("parent_email") ?? ""),
      phone: String(formData.get("parent_phone") ?? ""),
    },
    await contactEmailFor(user.id),
  );
  if ("error" in checked) return { error: checked.error };

  const { error } = await supabase
    .from("profiles")
    .update({ ...checked.ok, parent_details_at: new Date().toISOString() })
    .eq("id", user.id);
  if (error) return { error: /birth_date|parent_name|parent_phone/.test(error.message) ? "This form is not switched on yet. Please try again later. / Mẫu này chưa được bật, vui lòng thử lại sau." : "Could not save. Please try again. / Chưa lưu được, vui lòng thử lại." };
  revalidatePath("/student");
  return { ok: "Saved. Thank you! / Đã lưu. Cảm ơn bạn!" };
}
