"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/posts";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

async function ctx() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Chưa đăng nhập.");
  const { data: p } = await supabase.from("profiles").select("role, status").eq("id", user.id).single();
  if (!p || !["teacher", "admin"].includes(p.role) || p.status !== "active") throw new Error("Không có quyền.");
  return { supabase, userId: user.id, isAdmin: p.role === "admin" };
}

/** Teachers save drafts; the admin can publish straight away. */
export async function savePost(_prev: unknown, formData: FormData) {
  const { supabase, userId, isAdmin } = await ctx();
  const title = str(formData, "title");
  if (!title) return { error: "Bài viết cần có tiêu đề." };
  const kind = str(formData, "kind") || "blog";
  const publish = isAdmin && formData.get("publish") === "on";
  const { error } = await supabase.from("posts").insert({
    kind,
    title,
    slug: `${slugify(title)}-${Date.now().toString(36).slice(-4)}`,
    excerpt: str(formData, "excerpt"),
    body: str(formData, "body"),
    level: str(formData, "level") || null,
    author_id: userId,
    published: publish,
    published_at: publish ? new Date().toISOString() : null,
  });
  if (error) return { error: `Không lưu được: ${error.message}` };
  revalidatePath("/teacher/bai-viet");
  revalidatePath("/quan-tri");
  revalidatePath("/");
  return { ok: publish ? "Đã đăng lên trang chủ." : "Đã lưu bản nháp. Quản trị sẽ duyệt và đăng." };
}

export async function deleteDraft(postId: string) {
  const { supabase } = await ctx();
  await supabase.from("posts").delete().eq("id", postId);
  revalidatePath("/teacher/bai-viet");
  revalidatePath("/quan-tri");
}
